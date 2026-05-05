sap.ui.define([
    "sap/ui/core/mvc/Controller"
], function (Controller) {
    "use strict";

    return Controller.extend("my.app.controller.HRDashboard", {
        onNavToEmployees: function () { this.getOwnerComponent().getRouter().navTo("RouteEmployeeList"); },
        onNavToApplyLeave: function () { this.getOwnerComponent().getRouter().navTo("RouteApplyLeave"); },
        onGoToAbsence: function () { this.getOwnerComponent().getRouter().navTo("RouteHRAbsence"); },
        
        // Hii ndio kazi ya controller hii kwa "Register Employee"
        onOpenAddDialog: function () {
            this.getOwnerComponent().getRouter().navTo("RouteAddNewEmployee");
        },

        onLogout: function () { this.getOwnerComponent().getRouter().navTo("RouteLogin"); }
    });
});