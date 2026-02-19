sap.ui.define([
	"wema/mdmmat/src/js/model/baseModel"
], function (BaseObject) {
	"use strict";

	return BaseObject.extend("wema.mdmmat.src.js.model.boardModel", {
		
		constructor: function(viewObject, viewCase, objName) {
			this._objectName = objName;
			
			if (BaseObject.prototype.constructor) {
				BaseObject.prototype.constructor.call(this, viewObject, viewCase);
			}
			
			this.bcInitModel();
		},
		
		mapFromRequest: function(itemReq) {
			//@TODO
		},

		mapDataToRequest: function() {
			var data  = this.getDataItem();	
			//@TODO
			return {
				
			}
		},
		
		setEditable: function(inpEditable) {
			var data = this.bcGetDataItem();
			data.reqfield = inpEditable === true ? this._getInitialReqFld() : this._getInitialStruc(inpEditable);
			data.editfield = inpEditable === true ? this._getInitialEditFld() : this._getInitialStruc(inpEditable);
			this.bcSetDataItem(data);
		},
		
		_getInitialData: function() {
			var initStruc = this._getInitialStruc("");
			initStruc.Refdocid = "MB" + new Date().getTime();
			initStruc.Object = this._objectName;
			return initStruc;
		},
		
		_getInitialState: function() {
			return this._getInitialStruc("None");
		},
		
		_getInitialReqFld: function() {
			var reqFields = this._getInitialStruc(false);
			return reqFields;
		},
		
		_getInitialEditFld: function() {
			if (this._viewCase === "cr" ) {
				return this._getInitialStruc(true);
			} else {
				return this._getInitialStruc(false);
			}
		},

		_getInitialVisFld: function() {
			var back = this._getInitialStruc(true);
			// switch (this._viewCase) {
			// 	case "up":
					
			// 		break;		
			// }
			return back;
		},
		
		_getInitialStruc: function(inp) {
			return {
				Addtxt1: inp,
				Addtxt10: inp,
				Addtxt2: inp,
				Addtxt3: inp,
				Addtxt4: inp,
				Addtxt5: inp,
				Addtxt6: inp,
				Addtxt7: inp,
				Addtxt8: inp,
				Addtxt9: inp,
				Boardma: inp,
				BoardmaCode: inp,
				Brandname: inp,
				Descri: inp,
				Density: inp,
				Globprodman: inp,
				Gr: inp,
				Gradecode: inp,
				Gre: inp,
				GreTxt: inp,
				GrTxt: inp,
				Id: inp,
				Iecstd: inp,
				Matname: inp,
				Matnr: inp,
				Object: inp,
				Plant1: inp,
				Plant2: inp,
				Plant3: inp,
				Prodcat: inp,
				ProdcatTxt: inp,
				Prodhir: inp,
				ProdhirTxt: inp,
				Search: inp,
				Standard: inp,
				StandardTxt: inp,
				State: inp,
				StateCode: inp,
				Thickness: inp
			};
		}

	});

});