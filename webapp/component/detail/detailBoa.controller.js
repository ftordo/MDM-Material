sap.ui.define([
	"wema/mdmmat/component/detail/detailRoot",
	"wema/masterdata/bc/js/formatter/formatterBc",
	"wema/bc/component/js/service/keyStoreSrv"
], function (Controller, FormatterBc, KeyStoreSrv) {
	"use strict";

	return Controller.extend("wema.mdmmat.component.detail.detailBoa", {

		/**
		 * Called when a controller is instantiated and its View controls (if available) are already created.
		 * Can be used to modify the View before it is displayed, to bind event handlers and do other one-time initialization.
		 * @memberOf wema.masterdata.component.create.view.overview
		 */
		onInit: function () {
			this._init("ZMDMMATBOA", "dt", "detailBoa");
		},

		onPressDesc: function(oEvent) {
			if (this._newMatModel) {
				let mat = this._newMatModel.getDataItem();
				var path = "/matboardSet(Object='ZMDMMATBRD',Id='" + mat.Id + "')/matboaDesc";
				this.oModel.read(path, { success: this.onSuccessLoadDesc.bind(this), error: this.onError.bind(this) });			
			}
		},
		
		onFormatPlant: function(p1, p2, p3, p4) {
			var back = "";
			try {
				back = p1 ? back + p1 : back;
				if (p2)  {
					back = p1 ? back + " / " + p2 : back + p2;
				}
				if (p3) {
					back = p1 || p2 ? back + " / " + p3 : back + p3;
				}
				if (p4) {
					back = p1 || p2 || p3 ? back + " / " + p4 : back + p4;
				} 
			} catch (e) {
				back = "";
			}
			return back;
			
		},
		
		onSuccessSave: function(oData) {
			
		},
		
		onPressItemReq: function(oEvent) {
			let data = this._getDataFromReqListItemEvent(oEvent);
			this._routerObj.navToBoardRequestRead({id: this._matId, reqId: data.Reqid });
		},
		
		onRouteMatched: function(oEvent) {
			var oArgs = oEvent.getParameter("arguments");
			this._matId = oArgs.id;
			var path = "/matboardSet(Object='ZMDMMATBRD',Id='" + oArgs.id + "')";
			this.oModel.read(path, { success: this.onSuccessLoadDetail.bind(this), error: this.onError.bind(this) });
			this.oModel.read(path + "/BOAREQ",{ error: this.onError.bind(this), success: this.onSuccessReq.bind(this) });
			this.getView().setBusy(true);
		}
	});

});