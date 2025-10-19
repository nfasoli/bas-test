sap.ui.define([
  "sap/ui/core/mvc/Controller"
], (BaseController) => {
  "use strict";

  return BaseController.extend("seidor.com.items.controller.App", {
    onInit() {
    },
    onGoItems: function () {
      this.getOwnerComponent().getRouter().navTo("RouteItems");
    },
    onGoSmartItems: function () {
      this.getOwnerComponent().getRouter().navTo("RouteSmartItems");
    }

  });
});