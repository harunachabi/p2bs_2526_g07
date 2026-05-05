sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/routing/History",
    "sap/m/MessageToast"
], function (Controller, History, MessageToast) {
    "use strict";

    return Controller.extend("my.app.controller.EmployeeDetail", {
        
        onInit: function () {
            var oRouter = this.getOwnerComponent().getRouter();
            oRouter.getRoute("EmployeeDetailRoute").attachPatternMatched(this._onObjectMatched, this);
        },

        _onObjectMatched: function (oEvent) {
            var sID = oEvent.getParameter("arguments").employeeID;
            var oView = this.getView();
            
            // Tunatumia IsActiveEntity=true kwa sababu ya Draft Mode kwenye CAP
            oView.bindElement({
                path: "/Employees(ID='" + sID + "',IsActiveEntity=true)",
                parameters: { 
                    "$expand": "dept" 
                },
                events: {
                    dataRequested: function () {
                        oView.setBusy(true);
                    },
                    dataReceived: function () {
                        oView.setBusy(false);
                    }
                }
            });
        },

        onNavBack: function () {
            var oHistory = History.getInstance();
            var sPreviousHash = oHistory.getPreviousHash();

            if (sPreviousHash !== undefined) {
                window.history.go(-1);
            } else {
                this.getOwnerComponent().getRouter().navTo("RouteEmployeeList", {}, true);
            }
        },

        onSave: function () {
            var oModel = this.getView().getModel();
            
            // OData V4 submitBatch inatumia jina la kundi (GroupId) 
            // Tunatumia "$auto" au jina lolote ulilopanga kwenye manifest
            oModel.submitBatch("$auto").then(function(){
                MessageToast.show("Taarifa zimehifadhiwa!");
            }).catch(function(oError){
                MessageToast.show("Imeshindwa kuhifadhi: " + oError.message);
            });
        }
    });
});