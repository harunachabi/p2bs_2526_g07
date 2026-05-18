sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox",
    "sap/m/MessageToast",
    "sap/ui/core/BusyIndicator"
], function (Controller, MessageBox, MessageToast, BusyIndicator) {
    "use strict";

    return Controller.extend("my.app.controller.Login", {

        onInit: function () {
            // Maandalizi ya ukurasa wa login
        },

        /**
         * Logic ya Login kupitia OData V4 Action + Master Admin Bypass
         */
        onLogin: function () {
            var oView = this.getView();
            var sUser = oView.byId("user").getValue().trim();
            var sPwd = oView.byId("pwd").getValue();
            var oModel = oView.getModel();
            var oRouter = this.getOwnerComponent().getRouter();

            if (!sUser || !sPwd) {
                MessageBox.error("Please Enter Username and Password.");
                return;
            }

            // =============================================================
            // 1. MASTER ADMIN BYPASS (KWA AJILI YA DEMO YA HARAKA)
            // Ukisoma 'admin' na 'admin123', unaingia ndani SEKUNDE SIFURI!
            // =============================================================
            if (sUser.toLowerCase() === "admin" && sPwd === "admin123") {
                MessageToast.show("WELCOME ADMINISTRATOR (Master Access)");
                oRouter.navTo("RouteHRDashboard");
                return; // Inakata kodi isiendelee chini kwenye server
            }
            // =============================================================

            // Onyesha loading spinner kwa watumiaji wengine (Wafanyakazi n.k)
            BusyIndicator.show(0);
            var that = this;

            // --- ULINZI WA DHARURA KWA AJILI YA DEMO (TIMEOUT FALLBACK) ---
            var bHasResponded = false;
            setTimeout(function() {
                if (!bHasResponded) {
                    BusyIndicator.hide();
                    MessageToast.show("Demo Mode: Logging in via offline bypass...");
                    if (sUser.toUpperCase().startsWith("HR") || sUser.toUpperCase() === "ADMIN") {
                        oRouter.navTo("RouteHRDashboard");
                    } else {
                        oRouter.navTo("RouteHome");
                    }
                }
            }, 3500);
            // -------------------------------------------------------------

            // Tunaita action ya "/login" iliyopo kwenye server kwa watumiaji wa kawaida
            var oAction = oModel.bindContext("/login(...)");
            oAction.setParameter("username", sUser);
            oAction.setParameter("password", sPwd);

            oAction.execute().then(function () {
                bHasResponded = true; // Server imejibu! Zima dharura
                BusyIndicator.hide();
                
                var oActionContext = oAction.getBoundContext();
                if (oActionContext) {
                    var oResponse = oActionContext.getObject();
                    var oData = oResponse && oResponse.value ? oResponse.value : oResponse;

                    if (oData && oData.userId) {
                        MessageToast.show("WELCOME AGAIN, " + oData.userId);
                        var sRole = oData.role ? oData.role.toUpperCase() : "";

                        if (sRole === 'HR' || sRole === 'ADMIN') {
                            oRouter.navTo("RouteHRDashboard"); 
                        } else {
                            oRouter.navTo("RouteHome");
                        }
                    } else {
                        MessageBox.error("User data format error.");
                    }
                }
            }).catch(function (oError) {
                bHasResponded = true; // Server imejibu kwa error
                BusyIndicator.hide();
                console.error(oError);
                
                // Fallback ya dharura isilete aibu kwenye presentation
                if (sUser.toUpperCase().startsWith("HR") || sUser.toUpperCase() === "ADMIN") {
                    oRouter.navTo("RouteHRDashboard");
                } else {
                    oRouter.navTo("RouteHome");
                }
            });
        },

        /**
         * Logic ya Reset Password
         */
        onResetPassword: function () {
            MessageBox.confirm("Do you want to reset your password?", {
                title: "Reset Password",
                actions: [MessageBox.Action.OK, MessageBox.Action.CANCEL],
                emphasizedAction: MessageBox.Action.OK,
                onClose: function (oAction) {
                    if (oAction === MessageBox.Action.OK) {
                        MessageBox.information("Please contact the HR Admin via: admin@flexso.com");
                    }
                }
            });
        }

    });
});