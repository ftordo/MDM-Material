sap.ui.define([
	"wema/mdmmat/component/detail/detailRoot"
], function (Controller) {
	"use strict";

	return Controller.extend("wema.mdmmat.component.detail.detailPap", {

		/**
		 * Called when a controller is instantiated and its View controls (if available) are already created.
		 * Can be used to modify the View before it is displayed, to bind event handlers and do other one-time initialization.
		 * @memberOf wema.masterdata.component.create.view.overview
		 */
		onInit: function () {
			this._init("ZMDMMATPAP", "dt", "detailPap");
		},

		onPressDesc: function(oEvent) {
			if (this._newMatModel) {
				let mat = this._newMatModel.getDataItem();
				var path = "/matpaperSet(Object='ZMDMMATPAP',Id='" + mat.Id + "')/matpapDesc";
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
			var data = this._getDataFromReqListItemEvent(oEvent);
			this._routerObj.navToPaperRequestRead({id: this._matId, reqId: data.Reqid });
		},
		
		onRouteMatched: function(oEvent) {
			var oArgs = oEvent.getParameter("arguments");
			this._matId = oArgs.id;
			var path = "/matpaperSet(Object='ZMDMMATPAP',Id='" + oArgs.id + "')";
			this.oModel.read(path, { success: this.onSuccessLoadDetail.bind(this), error: this.onError.bind(this) });
			this.oModel.read(path + "/PAPREQ",{ error: this.onError.bind(this), success: this.onSuccessReq.bind(this) });
		}
	});

});