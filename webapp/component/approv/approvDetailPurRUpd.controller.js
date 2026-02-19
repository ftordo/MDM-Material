sap.ui.define([
	"wema/mdmmat/component/approv/approvDetailPurUpd.controller",
	"sap/m/MessageToast"
], function (Controller, MessageToast) {
	"use strict";

	return Controller.extend("wema.mdmmat.component.approv.approvDetailPurRUpd", {

		/**
		 * Called when a controller is instantiated and its View controls (if available) are already created.
		 * Can be used to modify the View before it is displayed, to bind event handlers and do other one-time initialization.
		 * @memberOf wema.masterdata.component.create.view.overview
		 */
		onInit: function () {
			this._init("reqMatPurchRUpd", "ZMDMMATPUR", "au", true);				
		},

		onExit: function () {
			
		},
		
		onRouteMatched: function(oEvent) {
			var oArgs = oEvent.getParameter("arguments");
			this._reqId = oArgs.id;
			this._newMatModel.bcInitModel();
			this._loadAllData();
		},	

		onPressSave: function(oEvent) {
			if (this._newMatModel.bcCheckData() === false ) {
				let dataReq = this._mapReqData();
				if (dataReq) {
					dataReq.Reqid = this._dataReq.Reqid;
					let path = "/requestDataSet(Dataid=guid'" + dataReq.Dataid + "',Mdmobj='" + dataReq.Mdmobj + "')";
					this._oDataModel.update(path, dataReq, {	success: this.onSuccSave.bind(this), error: this.onError.bind(this) });	
				}				
			}
		},

		onSuccSave: function(oEvent) {
			var msg = this.getOwnerComponent().getModel("i18n").getProperty("sucSaveReq");
			MessageToast.show(msg);
		},

		onShowDiff: function() {
			let data = this._newMatModel.getDataItem();
			this._routerObj.navToPurchaseRequestAprUpdRead({id: data.Id, reqId: this._reqId});
		},

		_getRouteDiff: function() {
			return "requestPurAprRUpd";
		},

		_mapReqData: function() {
			let back;
			this._reqData.req = this._newMatModel.mapDataToRequest();
			if ( this._dataReq.REQDAT ) {
				this._dataReq.REQDAT.Json = JSON.stringify(this._reqData);
				back = this._dataReq.REQDAT;
			}
			return back;
		},

		_setEditableAfterLoad: function(data) {
			const reqSave = data.Json === "reqrsave=x" ? true : false;
			this._spezModel.setProperty("/IsEditable", reqSave );
			if (data.State === 'CR') {
				this._newMatModel.setEditable(reqSave);
			} else {
				this._newMatModel.setEditable(false);				
			}		
		}
				
	});
});