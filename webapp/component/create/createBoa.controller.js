sap.ui.define([
	"wema/mdmmat/component/create/createBase",
	"sap/ui/model/json/JSONModel",
	"wema/masterdata/bc/component/dialogWorkflow/dialogWorkflowSrv",
	"wema/masterdata/bc/js/util/clsHelper",
	"wema/bc/component/js/service/keyStoreSrv",
	"sap/ui/core/BusyIndicator"
], function (Controller, JSONModel, DialogWorkflowSrv, ClsHelper, KeyStoreSrv, BusyIndicator) {
	"use strict";

	return Controller.extend("wema.mdmmat.component.create.createBoa", {

		/**
		 * Called when a controller is instantiated and its View controls (if available) are already created.
		 * Can be used to modify the View before it is displayed, to bind event handlers and do other one-time initialization.
		 * @memberOf wema.masterdata.component.create.view.overview
		 */
			onInit: function() {
				this._init("ZMDMMATBOA", "cr", "createBoa");
			},
			
			onPressCreate: function(oEvent) {
				if (this._checkFieldsHasError() === false) {
					var pressEvent = oEvent.getParameter("pressEvent");
					var newData = this._newMatModel.bcGetDataItem();
					newData.material.Kwfremark = DialogWorkflowSrv.getInstance().getRemark();
					this._oDataModel.create("/materialSet", newData.material, {success: this.onSuccess.bind(this), error: this.onError.bind(this)} );
				}				
			},

			onRouteMatched: function(oEvent) {
				this._newMatModel.bcInitModel();
				this._setDialogWorkflow();
			},
			
			onSuccess: function(oData) {
				this._routerObj.navToOverviewDetail();
			},

			onProcessAfterHlpDft: function(data) {
				var classData = this._hlpDataObj.getModel().getProperty("/dflt/classBoard");
				if (classData) {
					try {
						var parseClassData = JSON.parse(classData);
						this._hlpDataObj.getModel().setProperty("/dflt/classBoard", parseClassData);
						this._storeJsonClas(parseClassData, "classBoard");
						this._setHelpViewItemFromClasPaper();
					} catch (e) { }						
				}
			},

			_getHlpDfltKey: function() {
				return { dfltKey: "dflt", dfltPath: "/dflt", pathCls: "/dflt/classBoard", keyCls: "classBoard" };
			},

			_getHlpCrtKey: function() {
				return { keyHlp: "createMatBoa", path: "/createMatBoa", pathCls: "/createMatBoa/class", keyStore: "classBoardCr" };
			},
	
			_getHelpCrtPath: function() {
				return "/ZBCOBJSet('ZMDMMATBOCRHLP')/hlpview";
			},
	
			_getHelpDfltPath: function() {
				return "/ZBCOBJSet('ZMDMMATDFLHLP')/hlpview";
			}			
	});

});