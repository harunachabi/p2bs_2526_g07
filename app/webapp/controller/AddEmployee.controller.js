sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/m/MessageBox",
    "sap/ui/core/BusyIndicator"
], function (Controller, MessageToast, MessageBox, BusyIndicator) {
    "use strict";

    return Controller.extend("my.app.controller.AddEmployee", {

        onInit: function () {
            var oRouter = this.getOwnerComponent().getRouter();
            oRouter.getRoute("RouteRegisterEmployee").attachPatternMatched(this._onObjectMatched, this);
        },

        _onObjectMatched: function () {
            var oView = this.getView();
            var oModel = oView.getModel();
            
            // Tunalazimisha kutumia kikundi cha utumaji wa papo hapo cha $auto
            this.oListBinding = oModel.bindList("/Employees", null, null, null, { $$updateGroupId: "$auto" });

            this.oNewContext = this.oListBinding.create({
                "ID": "",
                "name": "",
                "email": "",
                "phone": "",
                "role": "Software Developer",
                "totalLeaveDays": 28,
                "leaveBalance": 28
            }, false); 

            oView.byId("newEmployeeForm").setBindingContext(this.oNewContext);
        },

        onSaveEmployee: function () {
            var oView = this.getView();
            var oModel = oView.getModel();
            var oRouter = this.getOwnerComponent().getRouter();

            var sId = oView.byId("empId").getValue().trim();
            var sName = oView.byId("empName").getValue().trim();
            var sEmail = oView.byId("empEmail").getValue().trim();

            if (!sId || !sName || !sEmail) {
                MessageBox.error("Tafadhali jaza Employee ID, Full Name na Email.");
                return;
            }

            BusyIndicator.show(0);
            var that = this;

            oModel.submitBatch("$auto").then(function () {
                BusyIndicator.hide();
                MessageToast.show("Mfanyakazi amehifadhiwa kulingana na muundo wa Flexso!");
                oRouter.navTo("RouteEmployeeList");
            }).catch(function (oError) {
                BusyIndicator.hide();
                MessageBox.error("Imeshindwa kusave backend: " + oError.message);
            });
        },

        onNavBack: function () {
            if (this.oNewContext) { this.oNewContext.delete(); }
            this.getOwnerComponent().getRouter().navTo("RouteHRDashboard");
        }
    });
});