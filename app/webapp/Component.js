sap.ui.define([
    "sap/ui/core/UIComponent"
], function (UIComponent) {
    "use strict";

    return UIComponent.extend("my.app.Component", {
        metadata: {
            manifest: "json"
        },
        init: function () {
            // Call the base component's init function
            UIComponent.prototype.init.apply(this, arguments);
            
            // Initialize the router
            this.getRouter().initialize();
        }
    });
});