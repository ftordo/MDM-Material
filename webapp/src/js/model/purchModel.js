sap.ui.define([
	"wema/mdmmat/src/js/model/baseModel"
], function (BaseObject) {
	"use strict";

	return BaseObject.extend("wema.mdmmat.src.js.model.purchModel", {
		
		constructor: function(viewObject, viewCase, objName) {
			this._objectName = objName;
			
			if (BaseObject.prototype.constructor) {
				BaseObject.prototype.constructor.call(this, viewObject, viewCase);
			} 
			
			this.bcInitModel();
		},
		
		mapFromRequest: function(itemReq) {
			var data = this.bcGetDataItem();
			if (itemReq) {	
				var initData = this._getInitialStruc("");
				initData.Bstmi = itemReq.bstmi ? itemReq.bstmi : "";
				initData.Bstrf = itemReq.bstrf ? itemReq.bstrf : "";
				initData.Descri = itemReq.descri ? itemReq.descri : "";
				initData.OtherDescri = itemReq.otherDescri ? itemReq.otherDescri : "";
				initData.Eisbe = itemReq.eisbe ? itemReq.eisbe : "";
				initData.ExtWerk = itemReq.extWerk ? itemReq.extWerk : "";
				initData.Extwg = itemReq.extwg ? itemReq.extwg : "";
				initData.ExtwgTxt = itemReq.extwgTxt ? itemReq.extwgTxt : "";
				initData.Herkl = itemReq.herkl ? itemReq.herkl : "";
				initData.HerklTxt = itemReq.herklTxt ? itemReq.herklTxt : "";
				initData.Id = itemReq.id ? itemReq.id : "";
				initData.Kwfremark = itemReq.kwfremark ? itemReq.kwfremark : "";
				initData.MainWerk = itemReq.mainWerk ? itemReq.mainWerk : "";
				initData.Matkl = itemReq.matkl ? itemReq.matkl : "";
				initData.MatklTxt = itemReq.matklTxt ? itemReq.matklTxt : "";
				initData.Matnr = itemReq.matnr ? itemReq.matnr : "";
				initData.Meins = itemReq.meins ? itemReq.meins : "";
				initData.MeinsTxt = itemReq.meinsTxt ? itemReq.meinsTxt : "";
				initData.Mfrpn = itemReq.mfrpn ? itemReq.mfrpn : "";
				initData.MrpCon = itemReq.mrpCon ? itemReq.mrpCon : "";
				initData.MrpConTxt = itemReq.mrpConTxt ? itemReq.mrpConTxt : "";
				initData.Mtart = itemReq.mtart ? itemReq.mtart : "";
				initData.MtartTxt = itemReq.mtartTxt ? itemReq.mtartTxt : "";
				initData.Object = itemReq.object ? itemReq.object : "";
				initData.Plantscodeline = itemReq.plantscodeline ? itemReq.plantscodeline : "";
				initData.Potxt = itemReq.potxt ? itemReq.potxt : "";
				initData.Refdocid = itemReq.refdocid ? itemReq.refdocid : "MA" + new Date().getTime();
				initData.Search = '';
				initData.StateCode = itemReq.stateCode ? itemReq.stateCode : "";
				initData.Stawn = itemReq.stawn ? itemReq.stawn : "";
				initData.StawnTxt = itemReq.stawnTxt ? itemReq.stawnTxt : "";
				initData.StorlocEp = itemReq.storlocEp ? itemReq.storlocEp : "";
				initData.StorlocEpTxt = itemReq.storlocEpTxt ? itemReq.storlocEpTxt : "";
				initData.StorlocProd = itemReq.storlocProd ? itemReq.storlocProd : "";
				initData.StorlocProdTxt = itemReq.storlocProdTxt ? itemReq.storlocProdTxt : "";
				initData.TmpMatnr = itemReq.tmpMatnr ? itemReq.tmpMatnr : "";
				initData.Vendor = itemReq.vendor ? itemReq.vendor : "";
				initData.VendorDeliv = itemReq.vendorDeliv ? itemReq.vendorDeliv : "";
				initData.VendorPn = itemReq.vendorPn ? itemReq.vendorPn : "";
				initData.VendorPuom = itemReq.vendorPuom ? itemReq.vendorPuom : "";
				initData.VendorPuomTxt = itemReq.vendorPuomTxt ? itemReq.vendorPuomTxt : "";
				initData.VendorSpec = itemReq.vendorSpec ? itemReq.vendorSpec : "";
				initData.VendorName1 = itemReq.vendorName1 ? itemReq.vendorName1 : "";
				data.material = initData;
			}
			this.bcSetDataItem(data);			
		},

		mapDataToRequest: function() {
			var data  = this.getDataItem();	
			return {
				bstmi : data.Bstmi ? data.Bstmi : undefined, bstrf : data.Bstrf ? data.Bstrf : undefined,
				descri : data.Descri ? data.Descri : undefined, otherDescri : data.OtherDescri ? data.OtherDescri : undefined,
				eisbe : data.Eisbe ? data.Eisbe : undefined, extWerk : data.ExtWerk ? data.ExtWerk : undefined,
				extwg : data.Extwg ? data.Extwg : undefined, extwgTxt : data.ExtwgTxt ? data.ExtwgTxt : undefined,
				herkl : data.Herkl ? data.Herkl : undefined, herklTxt : data.HerklTxt ? data.HerklTxt : undefined,
				id : data.Id ? data.Id : undefined, kwfremark : data.Kwfremark ? data.Kwfremark : undefined,
				mainWerk : data.MainWerk ? data.MainWerk : undefined, matkl : data.Matkl ? data.Matkl : undefined,
				matklTxt : data.MatklTxt ? data.MatklTxt : undefined, matnr : data.Matnr ? data.Matnr : undefined,
				meins : data.Meins ? data.Meins : undefined, meinsTxt : data.MeinsTxt ? data.MeinsTxt : undefined,
				mfrpn : data.Mfrpn ? data.Mfrpn : undefined, mrpCon : data.MrpCon ? data.MrpCon : undefined,
				mrpConTxt : data.MrpConTxt ? data.MrpConTxt : undefined, mtart : data.Mtart ? data.Mtart : undefined,
				mtartTxt : data.MtartTxt ? data.MtartTxt : undefined, object : data.Object ? data.Object : undefined,
				plantscodeline : data.Plantscodeline ? data.Plantscodeline : undefined, potxt : data.Potxt ? data.Potxt : undefined,
				refdocid : data.Refdocid ? data.Refdocid : undefined, stateCode : data.StateCode ? data.StateCode : undefined,
				stawn : data.Stawn ? data.Stawn : undefined, stawnTxt : data.StawnTxt ? data.StawnTxt : undefined,
				storlocEp : data.StorlocEp ? data.StorlocEp : undefined, storlocEpTxt : data.StorlocEpTxt ? data.StorlocEpTxt : undefined,
				storlocProd : data.StorlocProd ? data.StorlocProd : undefined, storlocProdTxt : data.StorlocProdTxt ? data.StorlocProdTxt : undefined,
				tmpMatnr : data.TmpMatnr ? data.TmpMatnr : undefined, vendor : data.Vendor ? data.Vendor : undefined,
				vendorDeliv : data.VendorDeliv ? data.VendorDeliv : undefined, vendorPn : data.VendorPn ? data.VendorPn : undefined,
				vendorPuom : data.VendorPuom ? data.VendorPuom : undefined, vendorPuomTxt : data.VendorPuomTxt ? data.VendorPuomTxt : undefined,
				vendorSpec : data.VendorSpec ? data.VendorSpec : undefined, vendorName1 : data.VendorName1 ? data.VendorName1 : undefined
			}
		},
		
		setEditable: function(inpEditable) {
			var data = this.bcGetDataItem();
			data.reqfield = inpEditable === true ? this._getInitialReqFld() : this._getInitialStruc(inpEditable);
			data.editfield = inpEditable === true ? this._getInitialEditFld() : this._getInitialStruc(inpEditable);
			this.bcSetDataItem(data);
		},
				
		_checkSpecial: function(inpHlpMod) {
			var back = false;
			try {
				var data  = this.bcGetDataItem();
				var checkVal = this._checkValInArray(inpHlpMod.getProperty("/dflt/purType"), data.material.Mtart);
				if (checkVal === false) {
					back = true;
					data.material.Mtart = "";
					data.state.Mtart = "Error";
				}
				checkVal = this._checkValInArray(inpHlpMod.getProperty("/dflt/matGr"), data.material.Matkl);
				if (checkVal === false) {
					back = true;
					data.material.Matkl = ""
					data.state.Matkl = "Error";
				}
				checkVal = this._checkValInArray(inpHlpMod.getProperty("/dflt/unitCr"), data.material.Meins);
				if (checkVal === false) {
					back = true;
					data.material.Meins = ""
					data.state.Meins = "Error";
				}
				if (back) {
					this.bcSetDataItem(data);
				}
			} catch (e) {
				back = true;
			}			
			return back;
		},
		
		_checkValInArray: function(dataArray, inpVal) {
			var back = false;
			for (var i = 0; i < dataArray.length; i++) {
				if (dataArray[i].Hlpkey === inpVal) {
					return true;
				}
			}
			return back;
		},		
		
		_getInitialData: function() {
			var initStruc = this._getInitialStruc("");
			initStruc.Refdocid = "MA" + new Date().getTime();
			initStruc.Object = this._objectName;
			return initStruc;
		},
		
		_getInitialState: function() {
			return this._getInitialStruc("None");
		},
		
		_getInitialReqFld: function() {
			var reqFields = this._getInitialStruc(false);
			switch (this._viewCase) {
				case "cr":
					reqFields.TmpMatnr = true; 
					reqFields.MainWerk = true; 
					reqFields.Descri = true; 
					reqFields.Mtart = true; 
					reqFields.Matkl = true; 
					reqFields.Meins = true; 
					reqFields.StorlocEp = true;
					break;
				case "ap": 
					reqFields.Descri = true; 
					reqFields.Mtart = true; 
					reqFields.Matkl = true; 
					reqFields.Meins = true; 
					reqFields.StorlocEp = true;
					break;
				case "au": 
					reqFields.Descri = true;
					reqFields.Matkl = true; 
					break;
				case "up": 
					reqFields.Descri = true; 
					reqFields.Matkl = true;
					break;		
			}
			
			return reqFields;
		},
		
		_getInitialEditFld: function() {
			var back = this._getInitialStruc(false);
			switch (this._viewCase) {
				case "cr":
					back = this._getInitialStruc(true);
					back.Vendor = false;
					back.VendorName1 = false;
					back.TmpMatnr = false;
					break;
				case "ap": 
					back = this._getInitialStruc(true);
					back.MainWerk = false;
					back.Vendor = false;
					back.VendorName1 = false;
					back.TmpMatnr = false; 
					back.Matnr = false;
					break;
				case "au":
					back.Descri = true;
					back.Potxt = true;
					back.Mfrpn = true;
					back.Matkl = true;
					break;
				case "up":
					back.Descri = true;
					back.Potxt = true;
					back.Mfrpn = true;
					back.Matkl = true;
					break;
			}
			return back;
		},

		_getInitialVisFld: function() {
			var back = this._getInitialStruc(true);
			switch (this._viewCase) {
				case "ap":
					break;
				case "au":
					back = this._getInitialStruc(false);
					back.Matnr = back.Descri = back.Potxt = true;
					back.Mfrpn = back.Matkl = true;
					break;
				case "up":
					back = this._getInitialStruc(false);
					back.Matnr = back.Descri = back.Potxt = true;
					back.Mfrpn = back.Matkl = true;
					break;
				case "cr":
					back.Matnr = false;
					break;	
			}
			return back;
		},
		
		_getInitialStruc: function(inp) {
			return {
				Bstmi: inp,
				Bstrf: inp,
				Descri: inp,
				OtherDescri: inp,
				Eisbe: inp,
				ExtWerk: inp,
				Extwg: inp,
				ExtwgTxt: inp,
				Herkl: inp,
				HerklTxt: inp,
				Id: inp,
				Kwfremark: inp,
				MainWerk: inp,
				Matkl: inp,
				MatklTxt: inp,
				Matnr: inp,
				Meins: inp,
				MeinsTxt: inp,
				Mfrpn: inp,
				MrpCon: inp,
				MrpConTxt: inp,
				Mtart: inp,
				MtartTxt: inp,
				Object: inp,
				Plantscodeline: inp,
				Potxt: inp,
				Refdocid: inp,
				Search: inp,
				StateCode: inp,
				Stawn: inp,
				StawnTxt: inp,
				StorlocEp: inp,
				StorlocEpTxt: inp,
				StorlocProd: inp,
				StorlocProdTxt: inp,
				TmpMatnr: inp,
				Vendor: inp,
				VendorDeliv: inp,
				VendorPn: inp,
				VendorPuom: inp,
				VendorPuomTxt: inp,
				VendorSpec: inp,
				VendorSrcBtn: inp,
				VendorName1: inp
			};
		}

	});

});