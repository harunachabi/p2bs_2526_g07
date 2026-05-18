sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox",
    "sap/m/MessageToast",
    "sap/ui/core/routing/History"
], function (Controller, MessageBox, MessageToast, History) {
    "use strict";

    return Controller.extend("my.app.controller.ProjectAllocation", {

        onInit: function () {
            // Initialization logic for the allocation perspective
        },

        /**
         * Triggers OData v4 POST request to assign an employee to a project
         */
        onAssignProject: function () {
            var oView = this.getView();
            var sEmployeeId = oView.byId("allocEmployeeSelect").getSelectedKey();
            var sProjectId   = oView.byId("allocProjectSelect").getSelectedKey();
            var sRole        = oView.byId("allocRoleSelect").getSelectedKey();

            var oModel = this.getOwnerComponent().getModel();
            var oListBinding = oModel.bindList("/ProjectAssignments");

            oView.setBusy(true);

            // Execute creation on the database entity
            oListBinding.create({
                employee_ID: sEmployeeId,
                project_ID: sProjectId,
                role: sRole
            }, true);

            oListBinding.attachEventOnce("createCompleted", function (oEvent) {
                oView.setBusy(false);
                var bSuccess = oEvent.getParameter("success");

                if (bSuccess) {
                    MessageToast.show("Resource successfully assigned to the project!");
                    this.onRefresh();
                } else {
                    MessageBox.error("Database write operation failed.");
                }
            }, this);
        },

        /**
         * Refreshes the allocation table bindings
         */
        onRefresh: function () {
            var oTable = this.byId("allocationTable");
            if (oTable && oTable.getBinding("items")) {
                oTable.getBinding("items").refresh();
            }
        },

        /**
         * Standard navigation back to the HR Dashboard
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