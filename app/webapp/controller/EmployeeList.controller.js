sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/m/MessageBox",
    "sap/ui/core/routing/History"
], function (Controller, MessageToast, MessageBox, History) {
    "use strict";

    return Controller.extend("my.app.controller.EmployeeList", {

        /**
         * Validation ya Jina: Inapiga rangi nyekundu jina likiwa tupu
         */
        onNameChange: function (oEvent) {
            var oInput = oEvent.getSource();
            var sValue = oEvent.getParameter("value");

            if (!sValue || sValue.trim() === "") {
                oInput.setValueState("Error"); // Inakuwa nyekundu
            } else {
                oInput.setValueState("None");  // Inarudi kawaida
            }
        },

        /**
         * Function ya kufuta mfanyakazi
         */
        onDeleteEmployee: function (oEvent) {
            var oButton = oEvent.getSource();
            var oContext = oButton.getBindingContext();

            if (!oContext) {
                MessageToast.show("Data haijapatikana!");
                return;
            }

            var sName = oContext.getProperty("name");

            MessageBox.confirm("Je, una uhakika unataka kumfuta " + sName + "?", {
                onClose: function (sAction) {
                    if (sAction === MessageBox.Action.OK) {
                        oContext.delete().then(function () {
                            MessageToast.show("Mfanyakazi amefutwa.");
                        }).catch(function (oError) {
                            MessageBox.error("Imeshindikana: " + oError.message);
                        });
                    }
                }
            });
        },

        /**
         * Kuelekea kwenye ukurasa wa kusajili mfanyakazi mpya
         */
        onAddEmployee: function () {
            this.getOwnerComponent().getRouter().navTo("RouteAddNewEmployee");
        },

        /**
         * Kurudi nyuma (Navigation Back)
         */
        onNavBack: function () {
            var oHistory = History.getInstance();
            var sPreviousHash = oHistory.getPreviousHash();
            if (sPreviousHash !== undefined) {
                window.history.go(-1);
            } else {
                this.getOwnerComponent().getRouter().navTo("RouteHRDashboard", {}, true);
            }
        },

        /**
         * Kurefresh table ili kuona mabadiliko mapya
         */
        onRefresh: function () {
            var oTable = this.byId("employeeTable");
            var oBinding = oTable.getBinding("items");
            if (oBinding) {
                oBinding.refresh();
            }
        }
    });
});