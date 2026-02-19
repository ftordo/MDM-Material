sap.ui.define([
	"wema/mdmmat/src/js/model/baseModel"
], function (BaseObject) {
	"use strict";

	return BaseObject.extend("wema.mdmmat.src.js.model.fmatModel", {
		
		constructor: function(viewObject, viewCase, objName) {
			this._objectName = objName;
			
			if (BaseObject.prototype.constructor) {
				BaseObject.prototype.constructor.call(this, viewObject, viewCase);
			}
			
			this.bcInitModel();
		},
		
		setEditable: function(inpEditable) {
			var data = this.bcGetDataItem();
			data.reqfield = inpEditable === true ? this._getInitialReqFld() : this._getInitialStruc(inpEditable);
			data.editfield = inpEditable === true ? this._getInitialEditFld() : this._getInitialStruc(inpEditable);
			this.bcSetDataItem(data);
		},
		
		mapFromRequest: function(itemReq) {
			var data = this.bcGetDataItem();
			if (itemReq) {							
				var initData = this._getInitialStruc("");		
				initData.Addtxt1 = itemReq.addtxt1;
				initData.Addtxt10 = itemReq.addtxt10; 
				initData.Addtxt2 = itemReq.addtxt2;
				initData.Addtxt3 = itemReq.addtxt3;
				initData.Addtxt4 = itemReq.addtxt4;
				initData.Addtxt5 = itemReq.addtxt5;
				initData.Addtxt6 = itemReq.addtxt6;
				initData.Addtxt7 = itemReq.addtxt7;
				initData.Addtxt8 = itemReq.addtxt8;
				initData.Addtxt9 = itemReq.addtxt9;
				initData.Airperm = itemReq.airperm;
				initData.Brandname = itemReq.brandname;
				initData.Colour = itemReq.colour;
				initData.Cuffed = itemReq.cuffed;
				initData.Cust = itemReq.cust;
				initData.Density = itemReq.density ? itemReq.density : 0;
				initData.Descri = itemReq.descri;
				initData.Globprodman = itemReq.globprodman;
				initData.Gradecode = itemReq.gradecode;
				initData.Gre = itemReq.gre;
				initData.Id = itemReq.id;
				initData.Iecstd = itemReq.iecstd;
				initData.Kwfremark = itemReq.kwfremark;
				initData.Laminate = itemReq.laminate;
				initData.Matname = itemReq.matname;
				initData.Matnr = itemReq.matnr;
				initData.Nitrogen = itemReq.nitrogen;
				initData.Nrply = itemReq.nrply;
				initData.Object = itemReq.object;
				initData.Plant1 = itemReq.plant1;
				initData.Plant2 = itemReq.plant2;
				initData.Plant3 = itemReq.plant3;
				initData.Plant3rd = itemReq.plant3rd;
				initData.Printvar = itemReq.printvar;
				initData.Prodcat = itemReq.prodcat;
				initData.ProdcatTxt = itemReq.prodcattxt;
				initData.Prodhir = itemReq.prodhir;
				initData.ProdhirTxt = itemReq.prodhirtxt;
				initData.State = itemReq.state;
				initData.StateCode = itemReq.statecode;
				initData.Texture = itemReq.texture;
				initData.Thickness = itemReq.thickness ? itemReq.thickness : 0;
				initData.Tu = itemReq.tu;
				data.material = initData;
			}
			this.bcSetDataItem(data);
		},

		mapDataToRequest: function() {
			var data  = this.getDataItem();	
			//@TODO
			return {
				
			}
		},
		
		_getInitialData: function() {
			var initStruc = this._getInitialStruc("");
			initStruc.Refdocid = "MP" + new Date().getTime();
			initStruc.Object = this._objectName;
			return initStruc;
		},
		
		_getInitialState: function() {
			return this._getInitialStruc("None");
		},
		
		_getInitialReqFld: function() {
			var reqFields = this._getInitialStruc(false);
			if (this._viewCase === "cr" ) {
				reqFields.Plant1 = true;
				reqFields.Globprodman = true;
				reqFields.Matname = true;
				reqFields.Prodcat = true;
				reqFields.Density = true;
				reqFields.Thickness = true;
				reqFields.Gradecode = true;
				reqFields.State = true;
				reqFields.Prodhir = true;
			}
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
				Airperm: inp,
				Brandname: inp,
				Colour: inp,
				Cuffed: inp,
				Cust: inp,
				Density: inp,
				Descri: inp,
				Globprodman: inp,
				Gradecode: inp,
				Gre: inp,
				Id: inp,
				Iecstd: inp,
				Kwfremark: inp,
				Laminate: inp,
				Matname: inp,
				Matnr: inp,
				Nitrogen: inp,
				Nrply: inp,
				Object: inp,
				Plant1: inp,
				Plant2: inp,
				Plant3: inp,
				Plant3rd: inp,
				Printvar: inp,
				Prodcat: inp,
				ProdcatTxt: inp,
				Prodhir: inp,
				ProdhirTxt: inp,
				Refdocid: inp,
				Search: inp,
				State: inp,
				StateCode: inp,
				Texture: inp,
				Thickness: inp,
				Tu: inp
			};
		}

	});

});