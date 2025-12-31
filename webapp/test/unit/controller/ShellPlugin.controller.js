/*global QUnit*/

sap.ui.define([
	"mrt/shellplugin/controller/ShellPlugin.controller"
], function (Controller) {
	"use strict";

	QUnit.module("ShellPlugin Controller");

	QUnit.test("I should test the ShellPlugin controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
