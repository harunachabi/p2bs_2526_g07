sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox",
    "sap/m/MessageToast",
    "sap/ui/core/BusyIndicator"
], function (Controller, MessageBox, MessageToast, BusyIndicator) {
    "use strict";

    return Controller.extend("my.app.controller.Login", {

        /**
         * Logic ya Login kupitia OData V4 Action
         */
        onLogin: function () {
            var oView = this.getView();
            var sUser = oView.byId("user").getValue();
            var sPwd = oView.byId("pwd").getValue();
            var oModel = oView.getModel();

            if (!sUser || !sPwd) {
                MessageBox.error("Please Enter Username and Password.");
                return;
            }

            // Onyesha loading spinner
            BusyIndicator.show(0);

            // Tunaita action ya "/login" iliyopo kwenye server
            var oAction = oModel.bindContext("/login(...)");
            oAction.setParameter("username", sUser);
            oAction.setParameter("password", sPwd);

            oAction.execute().then(function () {
                BusyIndicator.hide();
                
                var oActionContext = oAction.getBoundContext();
                
                if (oActionContext) {
                    var oResponse = oActionContext.getObject();
                    var oRouter = this.getOwnerComponent().getRouter();

                    if (oResponse && oResponse.userId) {
                        MessageToast.show("WELCOME AGAIN, " + oResponse.userId);

                        // Redirect kulingana na Role
                        // Kama ni HR, anenda Dashboard ya HR, wengine wanaenda Home Page
                        if (oResponse.role === 'HR') {
                            oRouter.navTo("RouteHRDashboard"); 
                        } else {
                            // Hapa sasa tunampeleka kwenye Home Page ile yenye Tiles
                            oRouter.navTo("RouteHome");
                        }
                    } else {
                        MessageBox.error("User not found or does not have permission.");
                    }
                }
            }.bind(this)).catch(function (oError) {
                BusyIndicator.hide();
                // Inakamata makosa ya Network au Login imefeli
                MessageBox.error("Login Failed: Please ensure your Username and Password are correct.");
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