sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("seidor.com.items.controller.Items", {
        onInit() {
        },

        onGoBP: function () {
            // Naviga verso la route che mostra SmartItems.view.xml
            this.getOwnerComponent().getRouter().navTo("RouteBP");
        }

    });
});