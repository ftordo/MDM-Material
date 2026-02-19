sap.ui.define([
	"wema/mdmmat/component/create/createBase",
	"sap/ui/model/json/JSONModel",
	"wema/masterdata/bc/component/dialogWorkflow/dialogWorkflowSrv",
	"wema/masterdata/bc/js/util/clsHelper",
	"wema/bc/component/js/service/keyStoreSrv",
	"sap/ui/core/BusyIndicator",
	"sap/m/MessageToast"
], function (Controller, JSONModel, DialogWorkflowSrv, ClsHelper, KeyStoreSrv, BusyIndicator, MessageToast) {
	"use strict";

	return Controller.extend("wema.mdmmat.component.create.createPap", {

		/**
		 * Called when a controller is instantiated and its View controls (if available) are already created.
		 * Can be used to modify the View before it is displayed, to bind event handlers and do other one-time initialization.
		 * @memberOf wema.masterdata.component.create.view.overview
		 */
			onInit: function() {
				this._init("ZMDMMATPAP", "cr", "createPap");
				this._modelFlt.setProperty("/matpaphreftemp", this._getMatpapUrl());
			},
			
			onPressCreate: function(oEvent) {
				if (this._checkFieldsHasError("pap") === false) {
					var pressEvent = oEvent.getParameter("pressEvent");
					var newData = this._newMatModel.bcGetDataItem();
					newData.material.Kwfremark = DialogWorkflowSrv.getInstance().getRemark();
					newData.material.Thickness = "" + newData.material.Thickness;
					newData.material.Density = "" + newData.material.Density;
					this._oDataModel.create("/matpaperSet", newData.material, {success: this.onSuccess.bind(this), error: this.onError.bind(this)} );
				}				
			},

			onRouteMatched: function(oEvent) {
				this._newMatModel.bcInitModel();
				this._setDialogWorkflow();
			},
			
			onSuccess: function(oData) {
				window.setTimeout(this.onShowSuccMsg.bind(this));
				this._routerObj.navToOverviewDetail();
			},
			
			onShowSuccMsg: function() {
				var msg = this.getOwnerComponent().getModel("i18n").getProperty("sucCrtMatPapR");
				MessageToast.show(msg);
			},

			onProcessAfterHlpDft: function(data) {
				var classData = this._hlpDataObj.getModel().getProperty("/dflt/classPaper");
					if (classData) {
						try {
							var parseClassData = JSON.parse(classData);
							this._hlpDataObj.getModel().setProperty("/dflt/classPaper", parseClassData);
							this._storeJsonClas(parseClassData, "classPaper");
							this._setHelpViewItemFromClasPaper();
						} catch (e) { }						
					}
			},
			
			_getMatpapUrl: function() {
				return "" + window.location.origin + "/sap/public/bc/mdm/temppaper.xlsx";
			},

			_getHlpDfltKey: function() {
				return { dfltKey: "dflt", dfltPath: "/dflt", pathCls: "/dflt/classPaper", keyCls: "classPaper" };
			},

			_getHlpCrtKey: function() {
				return { keyHlp: "createMatPap", path: "/createMatPap", pathCls: "/createMatPap/class", keyStore: "classPaperCr" };
			},
	
			_getHelpCrtPath: function() {
				return "/ZBCOBJSet('ZMDMMATPACRHLP')/hlpview";
			},
	
			_getHelpDfltPath: function() {
				return "/ZBCOBJSet('ZMDMMATDFLHLP')/hlpview";
			}
			
	});

});