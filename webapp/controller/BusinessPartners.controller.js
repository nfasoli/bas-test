sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("seidor.com.items.controller.BP", {
        onInit() {
        },

        onGoItems: function () {
            // Naviga verso la route che mostra SmartItems.view.xml
            this.getOwnerComponent().getRouter().navTo("RouteItems");
        }

    });
});