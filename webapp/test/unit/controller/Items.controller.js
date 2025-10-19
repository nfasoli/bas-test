/*global QUnit*/

sap.ui.define([
	"seidor/com/items/controller/Items.controller"
], function (Controller) {
	"use strict";

	QUnit.module("Items Controller");

	QUnit.test("I should test the Items controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
