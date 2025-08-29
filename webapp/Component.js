sap.ui.define([
	"sap/ui/core/UIComponent",
	"sap/ui/Device",
	"sap/ui/model/json/JSONModel" // Import JSONModel
], function(UIComponent, Device, JSONModel) {
	"use strict";

	return UIComponent.extend("converted.registerview.Component", {
		metadata: {
			manifest: "json"
		},

		init: function() {
			UIComponent.prototype.init.apply(this, arguments);

			this.setModel(new JSONModel(Device), "device");
			this.getRouter().initialize();
		}
	});
});

