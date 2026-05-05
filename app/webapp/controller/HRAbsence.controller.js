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

            // Hapa tunapakia yale maneno ya zamani ("...hujatuma cheti")
            // ili uweze kuyafuta kwa backspace.
            var sOldComment = oContext.getProperty("hr_comment") || "";
            this._oTextArea.setValue(sOldComment);
            
            this.oActionDialog.open();
        },

        _saveDecision: function (sStatus, sComment) {
            var oContext = this._oCurrentContext;
            if (oContext) {
                // Ikiwa sComment ni "" (tupu), itafuta maneno yaliyokuwepo kwenye database
                oContext.setProperty("status", sStatus);
                oContext.setProperty("hr_comment", sComment);

                this.getView().getModel().submitBatch("updateGroup").then(function(){
                    MessageToast.show("Mabadiliko yamehifadhiwa!");
                }).catch(function(oError){
                    MessageBox.error("Kosa: " + oError.message);
                });
            }
        },

        onRefresh: function () {
            var oTable = this.byId("absenceTable");
            if (oTable) { oTable.getBinding("items").refresh(); }
            MessageToast.show("Data imerekebishwa");
        }
    });
});