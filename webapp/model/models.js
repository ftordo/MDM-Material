sap.ui.define([
	"sap/ui/model/json/JSONModel",
	"sap/ui/Device"
], function (JSONModel, Device) {
	"use strict";

	return {

		createDeviceModel: function () {
			var oModel = new JSONModel(Device);
			oModel.setDefaultBindingMode("OneWay");
			return oModel;
		},
		
		createDataModel: function() {
			var oModel = new JSONModel();
			oModel.loadData(jQuery.sap.getModulePath("wema.mdmmat.model", "/model.json"), null, false);
			return oModel;
		}
	};
});