sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/m/MessageBox",
    "sap/ui/core/routing/History"
], function (Controller, MessageToast, MessageBox, History) {
    "use strict";

    return Controller.extend("my.app.controller.ApplyLeave", {

        /**
         * FORMATTER: Inabadilisha neno la Status kuwa Rangi (State) kwenye Table
         */
        formatStatusColor: function (sStatus) {
            if (!sStatus) return "None";
            
            switch (sStatus) {
                case "Approved":
                    return "Success"; // Green
                case "Rejected":
                    return "Error";   // Red
                case "Pending":
                    return "Warning"; // Yellow
                default:
                    return "None";    // Grey
            }
        },

        /**
         * Inaficha au kuonyesha sehemu ya cheti cha daktari
         */
        onTypeChange: function (oEvent) {
            var sKey = oEvent.getSource().getSelectedKey();
            var bIsSickLeave = (sKey === "Sickness");
            this.byId("labelCert").setVisible(bIsSickLeave);
            this.byId("fileUploader").setVisible(bIsSickLeave);
        },

        /**
         * Inatuma maombi mapya kwenda OData Server
         */
        onSubmit: function () {
            var oView = this.getView();
            var oModel = oView.getModel();
            
            // 1. Pata Binding ya list ya AbsenceRequests
            var oListBinding = oModel.bindList("/AbsenceRequests");

            // 2. Chukua thamani kutoka kwenye fomu
            var sEmployeeID = oView.byId("employeeSelect").getSelectedKey();
            var sType = oView.byId("leaveType").getSelectedKey();
            var sStart = oView.byId("start").getValue();
            var sEnd = oView.byId("end").getValue();

            // Validation: Angalia kama tarehe zimejawa
            if (!sEmployeeID || !sStart || !sEnd) {
                MessageBox.warning("Please fill in all required fields.");
                return;
            }

            // Validation: Hakikisha End Date siyo ndogo kuliko Start Date
            if (new Date(sEnd) < new Date(sStart)) {
                MessageBox.error("End date cannot be earlier than start date!");
                return;
            }

            sap.ui.core.BusyIndicator.show(0);

            // 3. Tengeneza rekodi mpya
            var oContext = oListBinding.create({
                "employee_ID": sEmployeeID,
                "type": sType,
                "startDate": sStart,
                "endDate": sEnd,
                "status": "Pending"
            });

            // 4. Sikiliza majibu kutoka server
            oContext.created().then(function () {
                sap.ui.core.BusyIndicator.hide();
                MessageToast.show("Leave request for " + sType + " submitted!");
                
                // REFRESH TABLE: Inavuta data mpya kwenye historia
                this.getView().byId("leaveTable").getBinding("items").refresh();
                
                // RESET FORM: Inasafisha fomu kwa ajili ya ombi lingine
                this._resetForm();
                
            }.bind(this), function (oError) {
                sap.ui.core.BusyIndicator.hide();
                MessageBox.error("Server error: " + oError.message);
            });
        },

        /**
         * Function ya kusafisha fomu (Internal helper)
         */
        _resetForm: function () {
            var oView = this.getView();
            oView.byId("start").setValue("");
            oView.byId("end").setValue("");
            oView.byId("leaveType").setSelectedKey("Annual");
            oView.byId("labelCert").setVisible(false);
            oView.byId("fileUploader").setVisible(false);
        },

        /**
         * Back to Dashboard ya Employee
         */
        onNavBack: function () {
            var oHistory = History.getInstance();
            var sPreviousHash = oHistory.getPreviousHash();
            if (sPreviousHash !== undefined) {
                window.history.go(-1);
            } else {
                // Back to Dashboard 
                this.getOwnerComponent().getRouter().navTo("RouteHome", {}, true);
            }
        }
    });
});