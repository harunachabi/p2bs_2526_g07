sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox",
    "sap/m/MessageToast",
    "sap/ui/core/routing/History"
], function (Controller, MessageBox, MessageToast, History) {
    "use strict";

    return Controller.extend("my.app.controller.ApplyLeave", {

        onInit: function () {
            // Ukurasa ukifunguka unaweza kuweka logic hapa kama ikihitajika mbeleni
        },

        /**
         * 1. FORMATTER YA RANGI ZA STATUS ZA LIKIZO
         */
        formatStatusState: function (sStatus) {
            if (!sStatus) return "None";
            var sStatusUpper = sStatus.toUpperCase();

            switch (sStatusUpper) {
                case "APPROVED":
                    return "Success"; // Kijani
                case "PENDING":
                    return "Warning"; // Njano
                case "REJECTED":
                    return "Error";   // Nyekundu
                default:
                    return "None";
            }
        },

        /**
         * 2. FUNCTION YA KUSAJILI LIKIZO MPYA BACKEND (Inajumuisha Comment Field ya Flexso)
         */
        onSubmitLeaveRequest: function () {
            var oView = this.getView();

            // Kusoma data kutoka kwenye fomu ya XML
            var sEmployeeId = oView.byId("employeeSelect").getSelectedKey();
            var sLeaveType  = oView.byId("leaveTypeSelect").getSelectedKey();
            var sStartDate  = oView.byId("startDatePicker").getValue();
            var sEndDate    = oView.byId("endDatePicker").getValue();
            var sComment    = oView.byId("commentTextArea").getValue(); // Flexso Nice-to-have field

            // Validation ya haraka: Hakikisha tarehe zimejazwa
            if (!sStartDate || !sEndDate) {
                MessageBox.error("Tafadhali jaza tarehe ya kuanza na tarehe ya kuisha kwa likizo!");
                return;
            }

            // Kupata OData V4 List Binding ya AbsenceRequests
            var oModel = this.getOwnerComponent().getModel();
            var oListBinding = oModel.bindList("/AbsenceRequests");

            // Kuonyesha Loading indicator
            oView.setBusy(true);

            // Kutuma data kwenda db.sqlite kupitia CAP Service
            oListBinding.create({
                employee_ID: sEmployeeId, // Association link column halisi
                type: sLeaveType,
                startDate: sStartDate,
                endDate: sEndDate,
                status: "Pending",        // Default status kama ilivyo kwenye schema
                hr_comment: sComment      // Inatuma ile comment kwenda backend
            }, true);

            // Kusikiliza kama data imesaveka kwa mafanikio
            oListBinding.attachEventOnce("createCompleted", function (oEvent) {
                oView.setBusy(false);
                var bSuccess = oEvent.getParameter("success");

                if (bSuccess) {
                    MessageToast.show("Ombi la likizo limesajiliwa kwa mafanikio!");
                    
                    // Kusafisha fomu baada ya kufanikiwa kusave
                    oView.byId("startDatePicker").setValue("");
                    oView.byId("endDatePicker").setValue("");
                    oView.byId("commentTextArea").setValue("");
                    
                    // Refresh table ili kuona ombi jipya lililoingia
                    this.onRefresh();
                } else {
                    MessageBox.error("Imeshindikana kusajili likizo backend. Angalia terminal.");
                }
            }, this);
        },

        /**
         * 3. REFRESH SERVICE
         */
        onRefresh: function () {
            var oTable = this.byId("leaveTable");
            if (oTable) {
                var oBinding = oTable.getBinding("items");
                if (oBinding) {
                    oBinding.refresh();
                }
            }
        },

        /**
         * NAVIGATION BACK
         */
        onNavBack: function () {
            var oHistory = History.getInstance();
            var sPreviousHash = oHistory.getPreviousHash();

            if (sPreviousHash !== undefined) {
                window.history.go(-1);
            } else {
                var oRouter = this.getOwnerComponent().getRouter();
                oRouter.navTo("RouteHRDashboard", {}, true);
            }
        }
    });
});