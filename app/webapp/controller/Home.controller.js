sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], function (Controller, MessageToast) {
    "use strict";

    return Controller.extend("my.app.controller.Home", {
        
        onInit: function () {
            // Inapakia dashboard
        },

        /**
         * Inampeleka mfanyakazi kwenye taarifa zake binafsi
         */
        onNavToProfile: function () {
            var oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("RouteProfile");
            MessageToast.show("Opening My Profile...");
        },

        /**
         * MPYA: Inafungua sehemu ya Team Tasks (Kazi za timu)
         */
        onNavToTasks: function () {
            var oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("RouteTasks");
            MessageToast.show("Opening your tasks...");
        },

        /**
         * Inampeleka mtumiaji kwenye fomu ya kuomba ruhusa
         */
        onNavToTime: function () {
            var oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("RouteApplyLeave");
            MessageToast.show("Opening Leave Request form...");
        },

        /**
         * Inafungua habari za kampuni (Latest Updates)
         */
        onNavToNews: function () {
            var oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("RouteNews");
            MessageToast.show("Loading Flexso News...");
        },

        /**
         * Logout: Inarudisha mtumiaji mlangoni
         */
        onLogout: function () {
            var oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("RouteLogin");
            MessageToast.show("Logged out successfully");
        }
    });
});