sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox",
    "sap/m/MessageToast",
    "sap/ui/core/routing/History"
], function (Controller, MessageBox, MessageToast, History) {
    "use strict";

    return Controller.extend("my.app.controller.AddEmployee", {

        /**
         * Function ya kuhifadhi mfanyakazi mpya
         */
        onSaveEmployee: function () {
            var oView = this.getView();
            var oModel = oView.getModel();
            
            // Kuchukua data kutoka kwenye View
            var oData = {
                ID: oView.byId("empId").getValue(),
                name: oView.byId("empName").getValue(),
                email: oView.byId("empEmail").getValue(),
                phone: oView.byId("empPhone").getValue(),
                dept_ID: oView.byId("empDept").getSelectedKey()
            };

            // Uhakiki wa awali (Validation)
            if (!oData.ID || !oData.name) {
                MessageBox.error("Please fill in the ID and Name fields.");
                return;
            }

            // Onyesha alama ya 'Busy' ili mtumiaji asibonyeze mara mbili
            oView.setBusy(true);

            // Kutengeneza List Binding kuelekea entity ya /Employees
            var oListBinding = oModel.bindList("/Employees", null, null, null, {
                "$$updateGroupId": "$auto"
            });

            // Kujaribu kutengeneza rekodi mpya
            var oContext = oListBinding.create(oData);

            // Kusubiri majibu kutoka Backend (OData V4)
            oContext.created().then(function () {
                // IKIFANIKIWA:
                oView.setBusy(false);
                MessageToast.show("Employee Registered Successfully");
                this.onNavBack(); // Rudi Dashboard
            }.bind(this)).catch(function (oError) {
                // IKIFELI (Mfano: ID tayari ipo):
                oView.setBusy(false);
                
                // Angalia kama kosa ni la Duplicate Key (ID ipo)
                var sErrorMessage = oError.message;
                if (sErrorMessage.includes("already exists") || oError.status === 400) {
                    MessageBox.error("Error: Employee with ID '" + oData.ID + "' already exists in the system.");
                } else {
                    MessageBox.error("Incorrect: " + sErrorMessage);
                }
            });
        },

        /**
         * Function ya kurudi kwenye ukurasa uliopita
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