sap.ui.define([
	"wema/mdmmat/src/js/base/baseControler",
	"sap/ui/core/Fragment",
	"wema/masterdata/bc/js/formatter/formatterBc",
	"wema/bc/component/js/service/keyStoreSrv",
	"sap/ui/model/json/JSONModel",
	"sap/ui/core/BusyIndicator"
], function (Controller, Fragment, FormatterBc, KeyStoreSrv, JSONModel, BusyIndicator ) {
	"use strict";

	return Controller.extend("wema.mdmmat.component.detail.detailRoot", {
				
		onSuccessLoadDetail: function(oData) {
			if (oData && this._newMatModel) {
				this._newMatModel.setDataItem(oData);
			}
			this.getView().setBusy(false);
		},

		onSuccessLoadDesc: function(oData) {
			if (oData && this._newMatModel) {
				this._newMatModel.setDescriptions(oData.results);
			}
			this.getView().setBusy(false);
			if (this._oDescDial) {
				this._oDescDial.open();
			} else {
				Fragment.load({ type: "XML", name: "wema.mdmmat.component.share.matDesc", controller: this }).then(function(oDialog) {
					this._oDescDial = oDialog;
					this.getView().addDependent(oDialog);
					oDialog.open();
				}.bind(this));
			}			
		},

		onCloseDescDial: function(oEvent) {
			this._oDescDial.close();
		},

		onSuccessReq: function(oData) {
			this._spezModel.setProperty("/req", oData.results ? oData.results : []);
			BusyIndicator.hide();
		},
		
		formatCaseText: function(sInput) {
			return this._formatterBc.formatCase(sInput);
		},
		
		formatStateReq: function(inputState) {
			return this._formatterBc.formatReqState(inputState);			
		},

		_getDataFromReqListItemEvent: function(event) {
			let source = event.getParameter("listItem");
			let ctx = source.getBindingContext("cuSpez");
			return ctx.getModel().getObject(ctx.getPath());
		},
		
		_init: function(keyCase, procKey, route) {
			this.oModel = this.getOwnerComponent().getModel();
			this.getView().setModel(this.oModel);

			this._spezModel = new JSONModel({req: []});
			this._spezModel.setSizeLimit(10000);
			this.getView().setModel(this._spezModel, "cuSpez");
						
			this._formatterBc = new FormatterBc();
			
			this._storeData = KeyStoreSrv.getInstance();
			
			this._newMatModel = this._getInitModel(keyCase, procKey);
			
			this._initRouterObject();
			this._routerObj.attachRouteMatched(route, this, this.onRouteMatched);	
		}
	});

});