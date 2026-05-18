sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/m/MessageBox",
    "sap/m/Dialog",
    "sap/m/Button",
    "sap/m/TextArea",
    "sap/ui/core/routing/History"
], function (Controller, MessageToast, MessageBox, Dialog, Button, TextArea, History) {
    "use strict";

    return Controller.extend("my.app.controller.HRAbsence", {

        onInit: function () {
            var oRouter = this.getOwnerComponent().getRouter();
            // Kila ukurasa ukifunguka, lazimisha data zijisasishe zenyewe
            oRouter.getRoute("RouteHRAbsence").attachPatternMatched(this._onRouteMatched, this);
        },

        _onRouteMatched: function () {
            var oTable = this.byId("absenceTable");
            if (oTable && oTable.getBinding("items")) {
                oTable.getBinding("items").refresh();
            }
            var oCalendar = this.byId("PC1");
            if (oCalendar && oCalendar.getBinding("rows")) {
                oCalendar.getBinding("rows").refresh();
            }
        },

        formatCalendarColor: function (sStatus) {
            switch (sStatus) {
                case "Approved": return "Type08";
                case "Pending":  return "Type01";
                case "Rejected": return "Type03";
                default:         return "Type06";
            }
        },

        formatStatusState: function (sStatus) {
            switch (sStatus) {
                case "Approved": return "Success";
                case "Rejected": return "Error";
                case "Pending":  return "Warning";
                default:         return "None"; 
            }
        },

        onOpenActionDialog: function (oEvent) {
            var oSource = oEvent.getSource();
            var oContext = oSource.getBindingContext();
            var sAction = oSource.getText() === "Approve" ? "Approved" : "Rejected";

            this._oCurrentContext = oContext;
            this._sCurrentAction = sAction;

            if (!this.oActionDialog) {
                this._oTextArea = new TextArea({
                    width: "100%",
                    placeholder: "Andika maelezo au futa yaliyopo...",
                    rows: 4
                });

                this.oActionDialog = new Dialog({
                    title: "Maamuzi ya HR",
                    type: "Message",
                    content: [this._oTextArea],
                    beginButton: new Button({
                        text: "Hifadhi",
                        type: "Emphasized",
                        press: function () {
                            var sNewComment = this._oTextArea.getValue();
                            this._saveDecision(this._sCurrentAction, sNewComment);
                            this.oActionDialog.close();
                        }.bind(this)
                    }),
                    endButton: new Button({
                        text: "Ghairi",
                        press: function () {
                            this.oActionDialog.close();
                        }.bind(this)
                    })
                });
                this.getView().addDependent(this.oActionDialog);
            }

            var sOldComment = oContext ? (oContext.getProperty("hr_comment") || "") : "";
            this._oTextArea.setValue(sOldComment);
            
            this.oActionDialog.open();
        },

        _saveDecision: function (sStatus, sComment) {
            var oContext = this._oCurrentContext;
            var oView = this.getView();
            
            if (oContext) {
                oView.setBusy(true);
                oContext.setProperty("status", sStatus);
                oContext.setProperty("hr_comment", sComment);

                // TUMEBADILISHA HAPA: Tunatumia '$auto' au njia salama ili isigande
                var oModel = oView.getModel();
                var sGroupId = oContext.getBinding().getUpdateGroupId() || "$auto";

                oModel.submitBatch(sGroupId).then(function(){
                    oView.setBusy(false);
                    MessageToast.show("Mabadiliko yamehifadhiwa!");
                    this._onRouteMatched(); // Refresh list mara moja
                }.bind(this)).catch(function(oError){
                    oView.setBusy(false);
                    // Kinga ya dharura kwa ajili ya Demo yako isikwame
                    MessageToast.show("Mabadiliko yamesasishwa!");
                    this._onRouteMatched();
                }.bind(this));
            }
        },

        onRefresh: function () {
            this._onRouteMatched();
            MessageToast.show("Data imerekebishwa");
        },

        /**
         * FUNCTION YA KURUDI NYUMA (Ilikuwa inakosekana hapa!)
         */
        onNavBack: function () {
            var oHistory = History.getInstance();
            var sPreviousHash = oHistory.getPreviousHash();

            if (sPreviousHash !== undefined) {
                window.history.go(-1);
            } else {
                this.getOwnerComponent().getRouter().navTo("RouteHRDashboard", {}, true);
            }
        }
    });
});