sap.ui.define([
	"wema/mdmmat/component/create/createBase",
	"wema/masterdata/bc/component/dialogWorkflow/dialogWorkflowSrv",
	"sap/ui/model/Filter",
	"sap/m/MessageToast",
	"wema/masterdata/bc/component/vendorSrc/vendorSrcController"
], function (Controller, DialogWorkflowSrv, Filter, MessageToast, VendorSrc) {
	"use strict";

	return Controller.extend("wema.mdmmat.component.create.createPur", {

		/**
		 * Called when a controller is instantiated and its View controls (if available) are already created.
		 * Can be used to modify the View before it is displayed, to bind event handlers and do other one-time initialization.
		 * @memberOf wema.masterdata.component.create.view.overview
		 */
			onInit: function() {
				this._init("ZMDMMATPUR", "cr", "createPur");
			},
			
			onPressCreate: function(oEvent) {
				if (this._newMatModel.bcCheckData() === false  && this._newMatModel.checkSpecial(this._hlpDataObj.getModel()) === false ) {
					var pressEvent = oEvent.getParameter("pressEvent");
					var newData = this._newMatModel.bcGetDataItem();
					newData.material.Kwfremark = DialogWorkflowSrv.getInstance().getRemark();
					newData.material.VendorSrcBtn = false;
					newData.material.Eisbe = newData.material.Eisbe ? "" + newData.material.Eisbe : "0";
					newData.material.Bstrf = newData.material.Bstrf ? "" + newData.material.Bstrf : "0";
					newData.material.Bstmi = newData.material.Bstmi ? "" + newData.material.Bstmi : "0";
					newData.material.VendorPuom = newData.material.VendorPuom ? "" + newData.material.VendorPuom : "";
					newData.material.VendorDeliv = newData.material.VendorDeliv ? "" + newData.material.VendorDeliv : "";
					this._oDataModel.create("/materialSet", newData.material, {success: this.onSuccess.bind(this), error: this.onError.bind(this)} );
				}				
			},

			onRouteMatched: function(oEvent) {
				var oArgs = oEvent.getParameter("arguments");
				var oQuery = oArgs["?query"];
				this._newMatModel.bcInitModel();
				this._setDialogWorkflow();
				if (oQuery && oQuery.matnr) {
					this._queryTmpl = this._lastMatnr = oQuery.matnr;
					this._loadQueryTmpl();
				}				
			},
			
			onSuccess: function(oData) {
				this._newMatModel.setEditable(false);
				window.setTimeout(this.onShowSuccMsg.bind(this));
				this._routerObj.navToOverviewDetail();
			},
			
			onShowSuccMsg: function() {
				var msg = this.getOwnerComponent().getModel("i18n").getProperty("sucCrtMatPurR");
				MessageToast.show(msg);
			},

			onProcessAfterHlpCrt: function() {
				this._loadQueryTmpl();
			},

			onProcessAfterHlpDft: function(data) {
				this._loadQueryTmpl();
			},
			
			onChangeTmpMatnr: function(oEvent) {
				var newVal = oEvent.getParameter("newValue");
				this._loadTempMatnr(newVal);			
			},
			
			onSuccessTmpMat: function(oData) {
				this._setNewMatnr(oData.results);
			},
			
			onChangeWerk: function(oEvent) {
				var selItem = oEvent.getParameter("selectedItem");
				if (selItem) {
					var key = selItem.getKey();
					var actW = this._getActWerk(key);
					var allTmpMatnr = this._modelFlt.getProperty("/tmp/tmpMatnr");
					for (var i = 0; i < allTmpMatnr.length; i++) {
						if (allTmpMatnr[i].MainWerk === actW.Hlpkey) {
							this._modelFlt.setProperty("/tmp/actTmpMatnr", allTmpMatnr[i]);
							this._setNewDataMatnr(allTmpMatnr[i]);
							this._setSpezHlp();
							break;
						}
					}
				} 					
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

			_getRouteBackObj: function() {
				return { id: this._lastMatnr };
			},
			
			_loadQueryTmpl: function() {
				if (this._queryTmpl && this._hlpDataObj.isKeyLoaded("createMatPur") && this._hlpDataObj.isKeyLoaded("dflt") ) {
					this._loadTempMatnr(this._queryTmpl);
					this._queryTmpl = "";
				}
			},
			
			_setNewMatnr: function(inputData) {
				this._modelFlt.setProperty("/tmp/tmpMatnr", inputData);
				var aWerks = [];
				for (var i = 0; i < inputData.length; i++) {
					aWerks.push(inputData[i].MainWerk);
				}
				this._setMainWerks(aWerks);
				if (inputData.length > 0) {
					this._modelFlt.setProperty("/tmp/actTmpMatnr", inputData[0]);
					this._setNewDataMatnr(inputData[0]);
				}
				this._setSpezHlp();
			},
			
			_setNewDataMatnr: function(inpNewData) {
				var modelData = this._newMatModel.bcGetDataItem();
				
				modelData.material.TmpMatnr = inpNewData.TmpMatnr;
				modelData.material.MainWerk = inpNewData.MainWerk;				
				modelData.material.Descri = inpNewData.Descri;
				modelData.material.OtherDescri = inpNewData.OtherDescri;				
				modelData.material.Potxt = inpNewData.Potxt;				
				modelData.material.Mfrpn = inpNewData.Mfrpn;				
				modelData.material.Matkl = inpNewData.Matkl;
				modelData.material.Mtart = inpNewData.Mtart;
				modelData.material.Meins = inpNewData.Meins;				
				modelData.material.StorlocEp = inpNewData.StorlocEp;
				modelData.material.StorlocProd = inpNewData.StorlocProd;
				modelData.material.StorlocEpTxt = inpNewData.StorlocEpTxt;
				modelData.material.StorlocProdTxt = inpNewData.StorlocProdTxt;				
				modelData.material.MrpCon = inpNewData.MrpCon;				
				modelData.material.Eisbe = inpNewData.Eisbe;				
				modelData.material.Bstrf = inpNewData.Bstrf;				
				modelData.material.Bstmi = inpNewData.Bstmi;				
				modelData.material.Stawn = inpNewData.Stawn;				
				modelData.material.Herkl = inpNewData.Herkl;
				
				this._newMatModel.bcSetDataItem(modelData);			
			},			
			
			_setSpezHlp: function() {
				var actTmp = this._modelFlt.getProperty("/tmp/actTmpMatnr");
				var actW = this._getActWerk(actTmp.MainWerk);
				var hlpHerkl = [];
				var hlpStawn = [];
				var hlpDispo = [];
				var hlpStloc = [];
				if (actW) {
					var hlpAllDispo = this._hlpDataObj.getModel().getProperty("/createMatPur/dispo");
					for (var i = 0; i < hlpAllDispo.length; i++) {
						if (hlpAllDispo[i].Hlpval1 === actW.Hlpkey) {
							hlpDispo.push(hlpAllDispo[i]);
						}
					}
					var hlpAllStloc = this._hlpDataObj.getModel().getProperty("/createMatPur/storeLoc");
					hlpAllStloc = !hlpAllStloc ? [] : hlpAllStloc;
					for (var i = 0; i < hlpAllStloc.length; i++) {
						if (hlpAllStloc[i].Hlpval1 === actW.Hlpkey) {
							hlpStloc.push(hlpAllStloc[i]);
						}
					}					
					var hlpAllHerkl = this._hlpDataObj.getModel().getProperty("/createMatPur/herkl");
					hlpHerkl = !hlpAllHerkl ? [] : hlpAllHerkl;
				
					var hlpAllStawn = this._hlpDataObj.getModel().getProperty("/createMatPur/stawn");
					hlpAllStawn = !hlpAllStawn ? [] : hlpAllStawn;
					for (var i = 0; i < hlpAllStawn.length; i++) {
						if (hlpAllStawn[i].Hlpval1 === actW.Hlpval2) {
							hlpStawn.push(hlpAllStawn[i]);
						}
					}
				}
				this._modelFlt.setProperty("/tmp/storeloc", hlpStloc);
				this._modelFlt.setProperty("/tmp/dispo", hlpDispo);
				this._modelFlt.setProperty("/tmp/herkl", hlpHerkl);
				this._modelFlt.setProperty("/tmp/stawn", hlpStawn);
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
			
			_loadTempMatnr: function(tmpMatnr) {
				if (tmpMatnr && tmpMatnr !== "") {
					var aFilter = [];
					aFilter.push(new Filter("Object", "EQ", "ZMDMMATPUR"));
					aFilter.push(new Filter("Matnr", "EQ", "" + tmpMatnr));
					this._oDataModel.read("/matpurtmpSet", { success: this.onSuccessTmpMat.bind(this), error: this.onError.bind(this), filters: aFilter	});
				}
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