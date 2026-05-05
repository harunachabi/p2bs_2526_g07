sap.ui.define([
    "sap/ui/core/mvc/Controller"
], function (Controller) {
    "use strict";

    return Controller.extend("my.app.controller.App", {
        
        onInit: function () {
            // Hapa ni kwa ajili ya initialization
        },

        onNavToEmployees: function () {
            // Tunatumia Router ya SAPUI5, siyo window.location
            this.getOwnerComponent().getRouter().navTo("RouteEmployeeList");
        },

        onNavToAbsences: function () {
            // Tunatumia Router ya SAPUI5
            this.getOwnerComponent().getRouter().navTo("RouteHRAbsence");
        }
    });
});