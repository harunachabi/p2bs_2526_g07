sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/m/MessageBox",
    "sap/ui/core/routing/History"
], function (Controller, MessageToast, MessageBox, History) {
    "use strict";

    return Controller.extend("my.app.controller.EmployeeList", {

        // 1. KILICHOPUNGUA: Kila ukurasa unapofunguka, table ijirefreshe yenyewe ili kumwona Lina Karoli
        onInit: function () {
            var oRouter = this.getOwnerComponent().getRouter();
            oRouter.getRoute("RouteEmployeeList").attachPatternMatched(this._onObjectMatched, this);
        },

        _onObjectMatched: function () {
            // Inalazimisha table kuvuta data mpya kutoka backend ya CAP kila unapoingia hapa
            this.onRefresh();
        },

        /**
         * Validation ya Jina
         */
        onNameChange: function (oEvent) {
            var oInput = oEvent.getSource();
            var sValue = oEvent.getParameter("value");

            if (!sValue || sValue.trim() === "") {
                oInput.setValueState("Error");
            } else {
                oInput.setValueState("None");
            }
        },

        /**
         * Function ya kufuta mfanyakazi (Imeboreshwa scope yake)
         */
        onDeleteEmployee: function (oEvent) {
            var oButton = oEvent.getSource();
            var oContext = oButton.getBindingContext();

            if (!oContext) {
                MessageToast.show("Data haijapatikana!");
                return;
            }

            var sName = oContext.getProperty("name");
            var that = this; // Tunasave 'this' ili isipotee ndani ya MessageBox

            MessageBox.confirm("Je, una uhakika unataka kumfuta " + sName + "?", {
                actions: [MessageBox.Action.OK, MessageBox.Action.CANCEL],
                onClose: function (sAction) {
                    if (sAction === MessageBox.Action.OK) {
                        // Tunatumia oContext moja kwa moja kufuta backend
                        oContext.delete().then(function () {
                            MessageToast.show("Mfanyakazi amefutwa kwa mafanikio.");
                            that.onRefresh(); // Refresh table baada ya kufuta
                        }).catch(function (oError) {
                            MessageBox.error("Imeshindikana kufuta: " + oError.message);
                        });
                    }
                }
            });
        },

        /**
         * Kuelekea kwenye ukurasa wa kusajili mfanyakazi mpya (IMEREKEBISHWA NJIA)
         */
        onAddEmployee: function () {
            // Njia imebadilishwa kutoka RouteAddNewEmployee kwenda RouteRegisterEmployee ili ilingane na manifest.json
            this.getOwnerComponent().getRouter().navTo("RouteRegisterEmployee");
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
            if (oTable) {
                var oBinding = oTable.getBinding("items");
                if (oBinding) {
                    oBinding.refresh();
                }
            }
        }
    });
});