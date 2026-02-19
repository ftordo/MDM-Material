sap.ui.define([
	"sap/ui/core/UIComponent",
	"wema/mdmmat/model/models",
	"wema/mdmmat/src/js/service/routerObject"
], function (UIComponent, Models, RouterObject) {
	"use strict";

	return UIComponent.extend("wema.mdmmat.Component", {

		metadata: {
			manifest: "json"
		},

		/**
		 * The component is initialized by UI5 automatically during the startup of the app and calls the init method once.
		 * @public
		 * @override
		 */
		init: function () {
			UIComponent.prototype.init.apply(this, arguments);
			jQuery.sap.registerModulePath('wema.bc.component', window.location.origin + '/sap/bc/ui5_ui5/sap/zbcwdcomp/webapp');
			jQuery.sap.registerModulePath('wema.masterdata.bc', window.location.origin + '/sap/bc/ui5_ui5/sap/zwdmdm_bc/webapp');

			this.getRouter().initialize();
			let routerObj = RouterObject.getInstance();
			routerObj.setRouter(this.getRouter());		
			
			var hlpModel = this.getModel("hlpview");
			hlpModel.setSizeLimit(10000);
									
			var odataModel = this.getModel();
			odataModel.setSizeLimit(100);
			odataModel.setHeaders({"zmatpurtop": "100","zmatpaptop": "100"});
			
			this.setModel(Models.createDeviceModel(), "device");
		},
		
		getHelpInfoObj: function() {
			if (!this._info) {
				this._info = {
					modelOdata: this.getModel("hlpview"),
					path: "/ZBCOBJSet('ZMDMHELPMATERIAL')/hlpview",
					key: "helpInfoTxtMat"
				};
			}			
			return this._info;
		}
	});
});