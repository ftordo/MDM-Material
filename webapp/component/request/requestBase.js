sap.ui.define([
	"wema/mdmmat/src/js/base/baseControler",
	"sap/ui/model/json/JSONModel",
	"wema/bc/component/js/service/keyStoreSrv"
], function (Controller, JSONModel, KeyStoreSrv ) {
	"use strict";

	return Controller.extend("wema.mdmmat.component.request.requestBase", {
		
		onDataRec: function(oData) {
			this.getView().setBusy(false);
			this._setModelFromData(oData);
		},
		
		_getInitModel: function() {
			return {
				Id: "",
				Reqid: "",
				oldItem: {},
				newItem: {},
				diff: []
			}
		},

		_init: function(routeInpArr) {
			this.oModel = this.getOwnerComponent().getModel();
			this.oModelI18n = this.getOwnerComponent().getModel("i18n");
			this.getView().setModel(this.oModel);
			this._reqModel = new JSONModel(this._getInitModel());
			this.getView().setModel(this._reqModel, "req");

			this._storeData = KeyStoreSrv.getInstance();
			
			this._initRouterObject();
			for (let i = 0; i < routeInpArr.length; i++) {
				this._routerObj.attachRouteMatched(routeInpArr[i], this, this.onRouteMatched);
			}			
		},
		
		_setModelFromData: function(inputData) {
			try {
				if (inputData.Json) {
					var data = JSON.parse(inputData.Json);
					if (data.req) {
						this._reqModel.setProperty("/newItem", data.req);
					}
					if (data.old) {
						this._reqModel.setProperty("/oldItem", data.old);
					} 
					if (data.Name) {
						this._reqModel.setProperty("/newItem", data);
					}
					this._setDiff(data);
				}
			} catch (e) { }
		},

		_setDiff: function(dataObj) {
							
		},

		_addDiffItemToArray: function(i18nName, oldVal, newVal, arrayDiff) {
			let oldv = oldVal ? oldVal : "";
			let newv = newVal ? newVal : "";
			arrayDiff.push( { name: this.oModelI18n.getProperty(i18nName), oldItem: oldv, newItem: newv, state: oldv === newv ? "None" : "Warning" } );
		}

	});

});