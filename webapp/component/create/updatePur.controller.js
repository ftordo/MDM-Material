sap.ui.define([
	"wema/mdmmat/component/create/createBase",
	"wema/masterdata/bc/component/dialogWorkflow/dialogWorkflowSrv",
	"sap/m/MessageToast"
], function (Controller, DialogWorkflowSrv, MessageToast ) {
	"use strict";

	return Controller.extend("wema.mdmmat.component.create.updatePur", {

		/**
		 * Called when a controller is instantiated and its View controls (if available) are already created.
		 * Can be used to modify the View before it is displayed, to bind event handlers and do other one-time initialization.
		 * @memberOf wema.masterdata.component.create.view.overview
		 */
		onInit: function () {
			this._init("ZMDMMATPUR", "up", "updatePur");
		},
		
		onPressSave: function(oEvent) {
			if (this._newMatModel.bcCheckData() === false) {
				var newData = this._newMatModel.bcGetDataItem();
				newData.material.Kwfremark = DialogWorkflowSrv.getInstance().getRemark();
				this.getView().setBusy(true);	
				this.oModel.update(this._getPathObj(this._matId), newData.material, {success: this.onSuccess.bind(this), error: this.onError.bind(this)} );
			}
		},

		onPressDesc: function(oEvent) {
			this.oModel.read( this._getPathObj(this._matId) + "/matpurDesc", { success: this.onSuccessLoadDesc.bind(this), error: this.onError.bind(this) });
		},
		
		onRouteMatched: function(oEvent) {
			var oArgs = oEvent.getParameter("arguments");
			this._matId = oArgs.id;
			this.oModel.read(this._getPathObj(oArgs.id), { success: this.onSuccessLoadDetail.bind(this), error: this.onError.bind(this)	});
			this.getView().setBusy(true);
		},

		onSuccessLoadDetail: function(oData) {			
			if (oData) {
				var modelData = this._newMatModel.bcGetDataItem();
				modelData.material = oData;
				modelData.material.Refdocid = "MA" + new Date().getTime();
				this._newMatModel.bcSetDataItem(modelData);	
			}
			this._setDialogWorkflow();
			this.getView().setBusy(false);	
		},

		onSuccess: function(oData) {
			this.getView().setBusy(false);	
			this._newMatModel.setEditable(false);
			window.setTimeout(this.onShowSuccMsg.bind(this));
			this._routerObj.navToPurchaseDetailCreate({ id: this._matId });
		},

		onShowSuccMsg: function() {
			var msg = this.getOwnerComponent().getModel("i18n").getProperty("sucUpdMatPurR");
			MessageToast.show(msg);
		},

		_getRouteBackObj: function() {
			return { id: this._matId };
		},

		_getPathObj: function(idObj) {
			return "/materialSet(Id='" + idObj + "',Object='ZMDMMATPUR')";
		},

		_getHlpCrtKey: function() {
			return { keyHlp: "createMatPur", path: "/createMatPur", pathCls: "/createMatPur/class", keyStore: "classPurCr" };
		},

		_getHelpCrtPath: function() {
			return "/ZBCOBJSet('ZMDMMATPUCRHLP')/hlpview";
		},

		_getHelpDfltPath: function() {
			return "/ZBCOBJSet('ZMDMMATDFLHLP')/hlpview";
		}
		
	});

});