sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/ui/model/Sorter",
    "sap/m/MessageToast",
    "sap/ui/core/UIComponent"
], function (Controller, Filter, FilterOperator, Sorter, MessageToast, UIComponent) {
    "use strict";

    return Controller.extend("my.app.controller.HRDashboard", {

        /**
         * Helper function to easily retrieve the router instance
         */
        getRouter: function () {
            return UIComponent.getRouterFor(this);
        },

        onInit: function () {
            // Initializing safe check to sort the project table by end date upon data update
            var oTable = this.byId("projectTable");
            if (oTable) {
                oTable.attachEventOnce("updateFinished", function () {
                    var oBinding = oTable.getBinding("items");
                    if (oBinding) {
                        oBinding.sort(new Sorter("endDate", false)); 
                    }
                });
            }
        },

        // --- FORMATTERS ---
        formatCalendarColor: function (sStatus) {
            if (!sStatus) return "Type09";
            var sStatusUpper = sStatus.toUpperCase();
            switch (sStatusUpper) {
                case "APPROVED": return "Type08"; // Green
                case "PENDING":  return "Type05"; // Yellow
                case "REJECTED": return "Type01"; // Red
                default:         return "Type09"; 
            }
        },

        formatProjectStatus: function (sStatus) {
            if (!sStatus) return "None";
            var sStatusUpper = sStatus.toUpperCase().replace(/\s+/g, '');
            switch (sStatusUpper) {
                case "COMPLETED": case "DONE":       return "Success";
                case "INPROGRESS": case "ACTIVE":    return "Warning";
                case "OVERDUE": case "DELAYED":     return "Error";
                default:                             return "None";
            }
        },

        // --- ACTIONS ---
        onGlobalSearch: function (oEvent) {
            var sQuery = oEvent.getParameter("query") || oEvent.getParameter("newValue");
            
            var oCriticalTable = this.byId("criticalLeaveTable");
            if (oCriticalTable && oCriticalTable.getBinding("items")) {
                // FIXED: Changed filter path from "name" to "employeeName" to accurately match your OData view schema mapping
                var aFilter = sQuery ? [new Filter("employeeName", FilterOperator.Contains, sQuery)] : [];
                oCriticalTable.getBinding("items").filter(aFilter);
            }
            
            var oProjectTable = this.byId("projectTable");
            if (oProjectTable && oProjectTable.getBinding("items")) {
                var aProjFilter = sQuery ? [new Filter("projectName", FilterOperator.Contains, sQuery)] : [];
                oProjectTable.getBinding("items").filter(aProjFilter);
            }
        },

        // --- NAVIGATION SERVICES ---
        onNavToEmployees: function () { 
            this._logActivity("Navigation", "Viewed Employee List");
            this.getRouter().navTo("RouteEmployeeList"); 
        },

        onOpenAddDialog: function () {
            this._logActivity("Action", "Started Employee Registration");
            this.getRouter().navTo("RouteRegisterEmployee");
        },

        onNavToHRAbsence: function () {
            this._logActivity("Navigation", "Viewed Absence Approvals");
            this.getRouter().navTo("RouteHRAbsence");
        },

        /**
         * Navigation to Project Allocation View (Flexso Requirement)
         */
        onNavToProjectAllocation: function () {
            this._logActivity("Navigation", "Viewed Project Allocations");
            this.getRouter().navTo("RouteProjectAllocation");
        },

        onLogout: function () { 
            MessageToast.show("Logging out...");
            this.getRouter().navTo("RouteLogin"); 
        },

        // --- PRIVATE METHODS ---
        _logActivity: function (sAction, sDetails) {
            console.log("[Flexso Log] Action: " + sAction + " | Details: " + sDetails);
        }
    });
});