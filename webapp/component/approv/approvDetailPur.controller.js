sap.ui.define([
	"wema/mdmmat/component/approv/approvBaseDet",
	"sap/ui/core/BusyIndicator",
	"wema/masterdata/bc/component/vendorSrc/vendorSrcController",
	"wema/masterdata/bc/component/dialogWorkflow/dialogWorkflowDecision"
], function (Controller, BusyIndicator, VendorSrc, DialogWorkflowDecision) {
	"use strict";

	return Controller.extend("wema.mdmmat.component.approv.approvDetailPur", {

		/**
		 * Called when a controller is instantiated and its View controls (if available) are already created.
		 * Can be used to modify the View before it is displayed, to bind event handlers and do other one-time initialization.
		 * @memberOf wema.masterdata.component.create.view.overview
		 */
		onInit: function () {
			this._init("reqMatPurch", "ZMDMMATPUR", "ap", true);				
		},

		onExit: function () {
			
		},
		
		onRouteMatched: function(oEvent) {
			this._dialogWkfDecision = new DialogWorkflowDecision(this.getView(), this.callbackDecisionSend.bind(this));
			this._dialogWkfRejDecision = new DialogWorkflowDecision(this.getView(), this.callbackRejectSend.bind(this));
			var oArgs = oEvent.getParameter("arguments");
			this._reqId = oArgs.id;
			this._newMatModel.bcInitModel();
			this._loadAllData();
		},		
		
		onProcessAfterHlpCrt: function() {
			this._hlpLoadCreate("purch");
		},

		onProcessAfterHlpDft: function() {
			
		},
				
		onPressAcc: function(oEvent) {
			if (this._newMatModel.bcCheckData() === false && this._newMatModel.checkSpecial(this._hlpDataObj.getModel()) === false ) {
				this._dialogWkfDecision.openDialogWorkflowDecision();
			}			
		},
		
		onShowSuccMsg: function() {
			this._showSuccMsg(this.getOwnerComponent(),"sucCrtMatPur");
		},

		onShowDiff: function() {
			let data = this._newMatModel.getDataItem();
			this._routerObj.navToPurchaseRequestApr({id: data.Id, reqId: this._reqId});
		},
				
		onPressSrcVendor: function(oEvent) {
			if (!this._vendorSrcCtr) {
				this._vendorSrcCtr = new VendorSrc( this._oDataModel, this.onCallbackVendor.bind(this), this.getOwnerComponent().getModel("i18n"), "/vendorSet", "Search" );
			}
			this._vendorSrcCtr.openDialog();
		},
		
		onCallbackVendor: function(data) {
			var modelData = this._newMatModel.bcGetDataItem();
			modelData.material.Vendor = data.Lifnr;
			modelData.material.VendorName1 = data.Name;
			this._newMatModel.bcSetDataItem(modelData);	
		},

		callbackDecisionSend: function(decisionNote) {
			var dataApprov = this._newMatModel.getDataItem();
			dataApprov.Kwfremark = decisionNote;
			dataApprov.Reqid = this._reqId;
			dataApprov.VendorSrcBtn = false;
			dataApprov.Eisbe = dataApprov.Eisbe ? "" + dataApprov.Eisbe : "0";
			dataApprov.Bstrf = dataApprov.Bstrf ? "" + dataApprov.Bstrf : "0";
			dataApprov.Bstmi = dataApprov.Bstmi ? "" + dataApprov.Bstmi : "0";
			BusyIndicator.show(0);
			var path = "/materialSet";
			this._oDataModel.create(path, dataApprov, { success: this.onSuccApp.bind(this),	error: this.onError.bind(this) });	
		},

		callbackRejectSend: function(decisionNote) {
			this._dataReq.Rejecttxt = decisionNote;
			this._dataReq.State = 'RE';
			if (this._dataReq.REQDAT) {
				this._dataReq.REQDAT = undefined;
			}			
			if (this._dataReq.reqDescr) {
				this._dataReq.reqDescr = undefined;
			}
			var path = "/requestSet(Reqid=guid'" + this._reqId + "',Mdmobj='ZMDMMATPUR')";
			BusyIndicator.show(0);
			this._oDataModel.update(path, this._dataReq, { success: this.onSuccRej.bind(this), error: this.onError.bind(this) });	
		},

		getMdmObj: function() {
			return "ZMDMMATPUR";
		},

		processAfterLoadData: function() {
			this._loadData();
		},

		_setSpezHlp: function() {
			var actW = this._getActWerk(this._reqData.req.mainWerk);
			var hlpHerkl = [];
			var hlpStawn = [];
			var hlpDispo = [];
			var hlpStloc = [];
			if (actW) {
				var hlpAllDispo = this._hlpDataObj.getModel().getProperty("/createMatPur/dispo");
				this._setHelpArray(hlpAllDispo, actW.Hlpkey, hlpDispo);

				var hlpAllStloc = this._hlpDataObj.getModel().getProperty("/createMatPur/storeLoc");
				hlpAllStloc = !hlpAllStloc ? [] : hlpAllStloc;
				this._setHelpArray(hlpAllStloc, actW.Hlpkey, hlpStloc);

				var hlpAllHerkl = this._hlpDataObj.getModel().getProperty("/createMatPur/herkl");
				hlpHerkl = !hlpAllHerkl ? [] : hlpAllHerkl;
				
				var hlpAllStawn = this._hlpDataObj.getModel().getProperty("/createMatPur/stawn");
				hlpAllStawn = !hlpAllStawn ? [] : hlpAllStawn;
				this._setHelpArray(hlpAllStawn, actW.Hlpval2 ,hlpStawn);
			}
			this._modelFlt.setProperty("/tmp/storeloc", hlpStloc);
			this._modelFlt.setProperty("/tmp/dispo", hlpDispo);
			this._modelFlt.setProperty("/tmp/herkl", hlpHerkl);
			this._modelFlt.setProperty("/tmp/stawn", hlpStawn);
		},

		_setHelpArray: function(hlpArray, keyVal, dataArray) {
			for (var i = 0; i < hlpArray.length; i++) {
				if (hlpArray[i].Hlpval1 === keyVal) {
					dataArray.push(hlpArray[i]);
				}
			}
		},
		
		_getActWerk: function(actWerks) {
			var aWerks = this._modelFlt.getProperty("/tmp/werks");
			var back;
			for (var i = 0; i < aWerks.length; i++) {
				if (aWerks[i].Hlpkey === actWerks) {
					back = aWerks[i];
					break;
				}
			}
			return back;
		},
		
		_loadData: function() {
			if (this._hlpDataObj.isKeyLoaded("createMatPur") && this._reqData && this._reqData.req && this._reqData.req.mainWerk ) {
				this._setMainWerks([this._reqData.req.mainWerk]);
				this._setSpezHlp();
			}
		},
		
		_setMainWerks: function(arrayWerks) {
			var aWerksHlp = this._hlpDataObj.getModel().getProperty("/createMatPur/werk");
			var aNewWerks = [];
			for (var i = 0; i < arrayWerks.length; i++) {
				for (var y = 0; y < aWerksHlp.length; y++) {
					if (aWerksHlp[y].Hlpkey === arrayWerks[i]) {
						aNewWerks.push(aWerksHlp[y]);
						break;
					}
				}
			}
			this._modelFlt.setProperty("/tmp/werks", aNewWerks);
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