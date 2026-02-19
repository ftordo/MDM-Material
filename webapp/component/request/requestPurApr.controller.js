sap.ui.define([
	"wema/mdmmat/component/request/requestPur.controller"
], function (Controller) {
	"use strict";

	return Controller.extend("wema.mdmmat.component.request.requestPurApr", {

		/**
		 * Called when a controller is instantiated and its View controls (if available) are already created.
		 * Can be used to modify the View before it is displayed, to bind event handlers and do other one-time initialization.
		 * @memberOf wema.masterdata.component.create.view.overview
		 */
		onInit: function () {
			this._init(["requestPurAprCrt", "requestPurAprRUpd", "requestPurAprUpd", "requestPurAprRCrt"]);			
		},

		onExit: function () {
			
		},

		_getRouteBackObj: function() {
			return {id: this._reqId};
		}
		
	});

});