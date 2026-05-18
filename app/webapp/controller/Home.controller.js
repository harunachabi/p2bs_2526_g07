sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], function (Controller, MessageToast) {
    "use strict";

    return Controller.extend("my.app.controller.Home", {

        onInit: function () {
            // Ukurasa wa nyumbani umefunguka vyema
        },

        /**
         * 1. My Profile Tile
         */
        onNavToProfile: function () {
            // Inampeleka mfanyakazi kwenye ukurasa wake wa taarifa binafsi
            this.getOwnerComponent().getRouter().navTo("RouteEmployeeDetailView");
        },

        /**
         * 2. Team Tasks Tile
         */
        onNavToTasks: function () {
            // Inampeleka kuona kalenda ya timu au orodha ya majukumu
            this.getOwnerComponent().getRouter().navTo("RouteHRAbsence");
        },

        /**
         * 3. Leave Requests Tile
         */
        onNavToTime: function () {
            // Inampeleka kwenye fomu ya kuomba likizo
            this.getOwnerComponent().getRouter().navTo("RouteApplyLeave");
        },

        /**
         * 4. Company News / Company View Tile
         */
        onNavToNews: function () {
            // Inampeleka kwenye orodha kuu ya wafanyakazi wote wa kampuni
            this.getOwnerComponent().getRouter().navTo("RouteEmployeeList");
        },

        /**
         * 5. Logout Button Logic
         */
        onLogout: function () {
            MessageToast.show("Logging out...");
            // Inamrudisha mtumiaji kwenye geti kuu la Login
            this.getOwnerComponent().getRouter().navTo("RouteLogin");
        }

    });
});