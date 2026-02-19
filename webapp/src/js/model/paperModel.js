sap.ui.define([
	"wema/mdmmat/src/js/model/baseModel"
], function (BaseObject) {
	"use strict";

	return BaseObject.extend("wema.mdmmat.src.js.model.paperModel", {
		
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
				initData.Addtxt1 = itemReq.addtxt1 ? itemReq.addtxt1 : "";
				initData.Addtxt10 = itemReq.addtxt10 ? itemReq.addtxt10 : ""; 
				initData.Addtxt2 = itemReq.addtxt2 ? itemReq.addtxt2 : "";
				initData.Addtxt3 = itemReq.addtxt3 ? itemReq.addtxt3 : "";
				initData.Addtxt4 = itemReq.addtxt4 ? itemReq.addtxt4 : "";
				initData.Addtxt5 = itemReq.addtxt5 ? itemReq.addtxt5 : "";
				initData.Addtxt6 = itemReq.addtxt6 ? itemReq.addtxt6 : "";
				initData.Addtxt7 = itemReq.addtxt7 ? itemReq.addtxt7 : "";
				initData.Addtxt8 = itemReq.addtxt8 ? itemReq.addtxt8 : "";
				initData.Addtxt9 = itemReq.addtxt9 ? itemReq.addtxt9 : "";
				initData.Airperm = itemReq.airperm ? itemReq.airperm : "";
				initData.Brandname = itemReq.brandname ? itemReq.brandname : "";
				initData.Colour = itemReq.colour ? itemReq.colour : "";
				initData.Cuffed = itemReq.cuffed ? itemReq.cuffed : "";
				initData.Cust = itemReq.cust ? itemReq.cust : "";
				initData.Density = itemReq.density ? itemReq.density : 0;
				initData.Descri = itemReq.descri ? itemReq.descri : "";
				initData.Globprodman = itemReq.globprodman ? itemReq.globprodman : "";
				initData.Gradecode = itemReq.gradecode ? itemReq.gradecode : "";
				initData.Gre = itemReq.gre ? itemReq.gre : "";
				initData.Id = itemReq.id ? itemReq.id : "";
				initData.Iecstd = itemReq.iecstd ? itemReq.iecstd : "";
				initData.Kwfremark = itemReq.kwfremark ? itemReq.kwfremark : "";
				initData.Laminate = itemReq.laminate ? itemReq.laminate : "";
				initData.Matname = itemReq.matname ? itemReq.matname : "";
				initData.Matnr = itemReq.matnr ? itemReq.matnr : "";
				initData.Nitrogen = itemReq.nitrogen ? itemReq.nitrogen : "";
				initData.Nrply = itemReq.nrply ? itemReq.nrply : "";
				initData.Object = itemReq.object ? itemReq.object : "";
				initData.Plant1 = itemReq.plant1 ? itemReq.plant1 : "";
				initData.Plant2 = itemReq.plant2 ? itemReq.plant2 : "";
				initData.Plant3 = itemReq.plant3 ? itemReq.plant3 : "";
				initData.Plant3rd = itemReq.plant3rd ? itemReq.plant3rd : "";
				initData.Printvar = itemReq.printvar ? itemReq.printvar : "";
				initData.Prodcat = itemReq.prodcat ? itemReq.prodcat : "";
				initData.ProdcatTxt = itemReq.prodcattxt ? itemReq.prodcattxt : "";
				initData.Prodhir = itemReq.prodhir ? itemReq.prodhir : "";
				initData.ProdhirTxt = itemReq.prodhirtxt ? itemReq.prodhirtxt : "";
				initData.State = itemReq.state ? itemReq.state : "";
				initData.StateCode = itemReq.statecode ? itemReq.statecode : "";
				initData.Texture = itemReq.texture ? itemReq.texture : "";
				initData.Thickness = itemReq.thickness ? itemReq.thickness : 0;
				initData.Tu = itemReq.tu ? itemReq.tu : "";
				initData.Powdis = itemReq.powdis ? itemReq.powdis : "";
				data.material = initData ? initData : "";
			}
			this.bcSetDataItem(data);
		},

		mapDataToRequest: function() {
			var data  = this.getDataItem();	
			return {
				addtxt1 : data.Addtxt1 ? data.Addtxt1 : undefined, addtxt10 : data.Addtxt10 ? data.Addtxt10 : undefined,
				addtxt2 : data.Addtxt2 ? data.Addtxt2 : undefined, addtxt3 : data.Addtxt3 ? data.Addtxt3 : undefined,
				addtxt4 : data.Addtxt4 ? data.Addtxt4 : undefined, addtxt5 : data.Addtxt5 ? data.Addtxt5 : undefined,
				addtxt6 : data.Addtxt6 ? data.Addtxt6 : undefined, addtxt7 : data.Addtxt7 ? data.Addtxt7 : undefined,
				addtxt8 : data.Addtxt8 ? data.Addtxt8 : undefined, addtxt9 : data.Addtxt9 ? data.Addtxt9 : undefined,
				airperm : data.Airperm ? data.Airperm : undefined, brandname : data.Brandname ? data.Brandname : undefined,
				colour : data.Colour ? data.Colour : undefined, cuffed : data.Cuffed ? data.Cuffed : undefined,
				cust : data.Cust ? data.Cust : undefined, density : data.Density ? data.Density : undefined,
				descri : data.Descri ? data.Descri : undefined, globprodman : data.Globprodman ? data.Globprodman : undefined,
				gradecode : data.Gradecode ? data.Gradecode : undefined, gre : data.Gre ? data.Gre : undefined,
				id : data.Id ? data.Id : undefined, iecstd : data.Iecstd ? data.Iecstd : undefined,
				kwfremark : data.Kwfremark ? data.Kwfremark : undefined, laminate : data.Laminate ? data.Laminate : undefined,
				matname : data.Matname ? data.Matname : undefined, matnr : data.Matnr ? data.Matnr : undefined,
				nitrogen : data.Nitrogen ? data.Nitrogen : undefined, nrply : data.Nrply ? data.Nrply : undefined,
				object : data.Object ? data.Object : undefined, plant1 : data.Plant1 ? data.Plant1 : undefined,
				plant2 : data.Plant2 ? data.Plant2 : undefined, plant3 : data.Plant3 ? data.Plant3 : undefined,
				plant3rd : data.Plant3rd ? data.Plant3rd : undefined, printvar : data.Printvar ? data.Printvar : undefined,
				prodcat : data.Prodcat ? data.Prodcat : undefined, prodcattxt : data.ProdcatTxt ? data.Prodcattxt : undefined,
				prodhir : data.Prodhir ? data.Prodhir : undefined, prodhirtxt : data.ProdhirTxt ? data.Prodhirtxt : undefined,
				state : data.State ? data.State : undefined, statecode : data.StateCode ? data.Statecode : undefined,
				texture : data.Texture ? data.Texture : undefined, thickness : data.Thickness ? data.Thickness : undefined,
				tu : data.Tu ? data.Tu : undefined, powdis : data.Powdis ? data.Powdis : undefined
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
			switch (this._viewCase) {
				case "cr":
					reqFields.Plant1 = true;
					reqFields.Globprodman = true;
					reqFields.Matname = true;
					reqFields.Prodcat = true;
					reqFields.Density = true;
					reqFields.Thickness = true;
					reqFields.Gradecode = true;
					reqFields.State = true;
					reqFields.Prodhir = true;
					break;
				case "ap": 
					reqFields.Plant1 = true;
					reqFields.Globprodman = true;
					reqFields.Matname = true;
					reqFields.Prodcat = true;
					reqFields.Density = true;
					reqFields.Thickness = true;
					reqFields.Gradecode = true;
					reqFields.State = true;
					reqFields.Prodhir = true;
					break;
				case "au":  
					break;
				case "up": 
					break;		
			}
			
			return reqFields;
		},
		
		_getInitialEditFld: function() {
			var back = this._getInitialStruc(false);
			switch (this._viewCase) {
				case "cr":
					back = this._getInitialStruc(true);
					break;
				case "ap": 
					back = this._getInitialStruc(true);
					back.Matnr = false;
					break;
				case "au":
					break;
				case "up":
					break;
			}
			return back;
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
				Powdis: inp,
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