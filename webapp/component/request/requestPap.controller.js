sap.ui.define([
	"wema/mdmmat/component/request/requestBase"
], function (Controller) {
	"use strict";

	return Controller.extend("wema.mdmmat.component.request.requestPap", {

		/**
		 * Called when a controller is instantiated and its View controls (if available) are already created.
		 * Can be used to modify the View before it is displayed, to bind event handlers and do other one-time initialization.
		 * @memberOf wema.masterdata.component.create.view.overview
		 */
		onInit: function () {
			this._init(["requestPap", "requestPapRead"]);			
		},

		onExit: function () {
			
		},
				
		onRouteMatched: function(oEvent) {
			var oArgs = oEvent.getParameter("arguments");
			this._matId = oArgs.id;
			this._reqId = oArgs.reqId;
			this._reqModel.setProperty("/Id", this._matId);
			this._reqModel.setProperty("/Reqid", this._reqId);
			this._reqModel.setProperty("/diff", []);
			var path = "/requestSet(Reqid=guid'" + oArgs.reqId + "',Mdmobj='ZMDMMATPAP')/REQDAT";
			this.getView().setBusy(true);
			this.oModel.read(path, { success: this.onDataRec.bind(this), error: this.onError.bind(this) });
		},

		_getRouteBackObj: function() {
			return {id: this._matId};
		},
				
		_setDiff: function(dataObj) {
			//@TODO

			let arrField = [];
			let oldStr = ( dataObj.old.state ? dataObj.old.stateCode : "" ) + " " + ( dataObj.old.state ? dataObj.old.state : "" );
			let newStr = ( dataObj.req.state ? dataObj.req.stateCode : "" ) + " " + ( dataObj.req.state ? dataObj.req.state : "" );
			if (dataObj.req.state) {
				this._addDiffItemToArray("fieldMatState", oldStr, newStr, arrField);
			}					
			if (dataObj.req.gradecode) {
				this._addDiffItemToArray("matgrcode", dataObj.old.gradecode, dataObj.req.gradecode, arrField);
			}				
			if (dataObj.req.thickness) {
				this._addDiffItemToArray("matthickness", dataObj.old.thickness, dataObj.req.thickness, arrField);
			}					
			if (dataObj.req.density) {
				this._addDiffItemToArray("matDensity", dataObj.old.density, dataObj.req.density, arrField);
			}
			oldStr = ( dataObj.old.prodcat ? dataObj.old.prodcat : "" ) + " " + ( dataObj.old.prodcatTxt ? dataObj.old.prodcatTxt : "" );
			newStr = ( dataObj.req.prodcat ? dataObj.req.prodcat : "" ) + " " + ( dataObj.req.prodcatTxt ? dataObj.req.prodcatTxt : "" );
			if (dataObj.req.prodcat) {
				this._addDiffItemToArray("matprodcatCr", oldStr, newStr, arrField);
			}				
			if (dataObj.req.matname) {
				this._addDiffItemToArray("fieldGlobHarmNameCr", dataObj.old.matname, dataObj.req.matname, arrField);
			}				
			if (dataObj.req.brandname) {
				this._addDiffItemToArray("matbrandname", dataObj.old.brandname, dataObj.req.brandname, arrField);
			}
			oldStr = ( dataObj.old.iecstd ? dataObj.old.iecstd : "" );
			newStr = ( dataObj.req.iecstd ? dataObj.req.iecstd : "" );
			if (dataObj.req.iecstd) {
				this._addDiffItemToArray("matiec", oldStr, newStr, arrField);
			}
			oldStr = ( dataObj.old.globprodman ? dataObj.old.globprodman : "" );
			newStr = ( dataObj.req.globprodman ? dataObj.req.globprodman : "" );
			if (dataObj.req.globprodman) {
				this._addDiffItemToArray("fieldGlobalProdMan", oldStr, newStr, arrField);
			}
			oldStr = ( dataObj.old.plant1 ? dataObj.old.plant1 : "" );
			newStr = ( dataObj.req.plant1 ? dataObj.req.plant1 : "" );
			if (dataObj.req.plant1) {
				this._addDiffItemToArray("matprodplant1", oldStr, newStr, arrField);
			}
			oldStr = ( dataObj.old.plant2 ? dataObj.old.plant2 : "" );
			newStr = ( dataObj.req.plant2 ? dataObj.req.plant2 : "" );
			if (dataObj.req.plant2) {
				this._addDiffItemToArray("matprodplant2", oldStr, newStr, arrField);
			}
			oldStr = ( dataObj.old.plant3 ? dataObj.old.plant3 : "" );
			newStr = ( dataObj.req.plant3 ? dataObj.req.plant3 : "" );
			if (dataObj.req.plant3) {
				this._addDiffItemToArray("matprodplant3", oldStr, newStr, arrField);
			}					
			if (dataObj.req.plant3rd) {
				this._addDiffItemToArray("matthirdP", dataObj.old.plant3rd, dataObj.req.plant3rd, arrField);
			}					
			if (dataObj.req.cust) {
				this._addDiffItemToArray("matcustspec", dataObj.old.cust, dataObj.req.cust, arrField);
			}
			oldStr = ( dataObj.old.tu ? dataObj.old.tu : "" );
			newStr = ( dataObj.req.tu ? dataObj.req.tu : "" );
			if (dataObj.req.tu) {
				this._addDiffItemToArray("mattusys", oldStr, newStr, arrField);
			}
			oldStr = ( dataObj.old.colour ? dataObj.old.colour : "" );
			newStr = ( dataObj.req.colour ? dataObj.req.colour : "" );
			if (dataObj.req.colour) {
				this._addDiffItemToArray("matcolour", oldStr, newStr, arrField);
			}
			oldStr = ( dataObj.old.nitrogen ? dataObj.old.nitrogen : "" );
			newStr = ( dataObj.req.nitrogen ? dataObj.req.nitrogen : "" );
			if (dataObj.req.nitrogen) {
				this._addDiffItemToArray("matnitro", oldStr, newStr, arrField);
			}
			oldStr = ( dataObj.old.printvar ? dataObj.old.printvar : "" );
			newStr = ( dataObj.req.printvar ? dataObj.req.printvar : "" );
			if (dataObj.req.printvar) {
				this._addDiffItemToArray("matprintvar", oldStr, newStr, arrField);
			}
			oldStr = ( dataObj.old.texture ? dataObj.old.texture : "" );
			newStr = ( dataObj.req.texture ? dataObj.req.texture : "" );
			if (dataObj.req.texture) {
				this._addDiffItemToArray("mattexture", oldStr, newStr, arrField);
			}
			oldStr = ( dataObj.old.nrply ? dataObj.old.nrply : "" );
			newStr = ( dataObj.req.nrply ? dataObj.req.nrply : "" );
			if (dataObj.req.nrply) {
				this._addDiffItemToArray("matnrpy", oldStr, newStr, arrField);
			}
			oldStr = ( dataObj.old.cuffed ? dataObj.old.cuffed : "" );
			newStr = ( dataObj.req.cuffed ? dataObj.req.cuffed : "" );
			if (dataObj.req.cuffed) {
				this._addDiffItemToArray("matcuffed", oldStr, newStr, arrField);
			}
			oldStr = ( dataObj.old.airperm ? dataObj.old.airperm : "" );
			newStr = ( dataObj.req.airperm ? dataObj.req.airperm : "" );
			if (dataObj.req.airperm) {
				this._addDiffItemToArray("matairper", oldStr, newStr, arrField);
			}
			oldStr = ( dataObj.old.laminate ? dataObj.old.laminate : "" );
			newStr = ( dataObj.req.laminate ? dataObj.req.laminate : "" );
			if (dataObj.req.laminate) {
				this._addDiffItemToArray("matlaminate", oldStr, newStr, arrField);
			}
			oldStr = ( dataObj.old.powdis ? dataObj.old.powdis : "" );
			newStr = ( dataObj.req.powdis ? dataObj.req.powdis : "" );
			if (dataObj.req.powdis) {
				this._addDiffItemToArray("matpowdis", oldStr, newStr, arrField);
			}
			oldStr = ( dataObj.old.prodhir ? dataObj.old.prodhir : "" ) + " " + ( dataObj.old.prodhirTxt ? dataObj.old.prodhirTxt : "" );
			newStr = ( dataObj.req.prodhir ? dataObj.req.prodhir : "" ) + " " + ( dataObj.req.prodhirTxt ? dataObj.req.prodhirTxt : "" );
			if (dataObj.req.prodhir) {
				this._addDiffItemToArray("matprodhier", oldStr, newStr, arrField);
			}

			this._reqModel.setProperty("/diff", arrField);					
		},
		
	});

});