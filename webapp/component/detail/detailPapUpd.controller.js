sap.ui.define([
	"wema/mdmmat/component/detail/detailRoot"
], function (Controller) {
	"use strict";

	return Controller.extend("wema.mdmmat.component.detail.detailPapUpd", {

		/**
		 * Called when a controller is instantiated and its View controls (if available) are already created.
		 * Can be used to modify the View before it is displayed, to bind event handlers and do other one-time initialization.
		 * @memberOf wema.masterdata.component.create.view.overview
		 */
		onInit: function () {
			this._init("ZMDMMATPAP", "dt", "detailPapUpd");
		},

		onPressUpd: function(oEvent) {
			this._routerObj.navToPaperUpdate({ id: this._matId });
		},
		
		onPressItemReq: function(oEvent) {
			var data = this._getDataFromReqListItemEvent(oEvent);
			this._routerObj.navToPaperRequest({id: this._matId, reqId: data.Reqid });
		},

		onPressDesc: function(oEvent) {
			if (this._newMatModel) {
				let mat = this._newMatModel.getDataItem();
				var path = "/materialSet(Object='ZMDMMATPAP',Id='" + mat.Id + "')/matpapDesc";
				this.oModel.read(path, { success: this.onSuccessLoadDesc.bind(this), error: this.onError.bind(this) });			
			}
		},
		
		onRouteMatched: function(oEvent) {
			var oArgs = oEvent.getParameter("arguments");
			this._matId = oArgs.id;
			var path = "/matpaperSet(Object='ZMDMMATPAP',Id='" + oArgs.id + "')";
			this.oModel.read(path, { success: this.onSuccessLoadDetail.bind(this), error: this.onError.bind(this) });
			this.oModel.read(path + "/PAPREQ",{ error: this.onError.bind(this), success: this.onSuccessReq.bind(this) });
			this.getView().setBusy(true);
		}		
	});

});