sap.ui.define([
	"wema/mdmmat/component/request/requestBase"
], function (Controller) {
	"use strict";

	return Controller.extend("wema.mdmmat.component.request.requestPur", {

		/**
		 * Called when a controller is instantiated and its View controls (if available) are already created.
		 * Can be used to modify the View before it is displayed, to bind event handlers and do other one-time initialization.
		 * @memberOf wema.masterdata.component.create.view.overview
		 */
		onInit: function () {
			this._init(["requestPur", "requestPurRead"]);			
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
			var path = "/requestSet(Reqid=guid'" + oArgs.reqId + "',Mdmobj='ZMDMMATPUR')/REQDAT";
			this.getView().setBusy(true);
			this.oModel.read(path, { success: this.onDataRec.bind(this), error: this.onError.bind(this) });
		},

		_getRouteBackObj: function() {
			return {id: this._matId};
		},
				
		_setDiff: function(dataObj) {

			let arrField = [];
			if (dataObj.req.descri) {
				this._addDiffItemToArray("fieldMatDesc", dataObj.old.descri, dataObj.req.descri, arrField);
			}
			if (dataObj.req.potxt) {
				this._addDiffItemToArray("fieldPoTxt", dataObj.old.potxt, dataObj.req.potxt, arrField);
			}				
			if (dataObj.req.mfrpn) {
				this._addDiffItemToArray("fieldMatExManu", dataObj.old.mfrpn, dataObj.req.mfrpn, arrField);
			}
			let oldStr = ( dataObj.old.mtart ? dataObj.old.mtart : "" ) + " " + ( dataObj.old.mtartTxt ? dataObj.old.mtartTxt : "" );
			let newStr = ( dataObj.req.mtart ? dataObj.req.mtart : "" ) + " " + ( dataObj.req.mtartTxt ? dataObj.req.mtartTxt : "" );
			if (dataObj.req.mtart) {
				this._addDiffItemToArray("fieldMatTyp", oldStr, newStr, arrField);
			}
			oldStr = ( dataObj.old.matkl ? dataObj.old.matkl : "" ) + " " + ( dataObj.old.matklTxt ? dataObj.old.matklTxt : "" );
			newStr = ( dataObj.req.matkl ? dataObj.req.matkl : "" ) + " " + ( dataObj.req.matklTxt ? dataObj.req.matklTxt : "" );
			if (dataObj.req.matkl) {
				this._addDiffItemToArray("fieldMatGroup", oldStr, newStr, arrField);
			}
			oldStr = ( dataObj.old.meins ? dataObj.old.meins : "" ) + " " + ( dataObj.old.meinsTxt ? dataObj.old.meinsTxt : "" );
			newStr = ( dataObj.req.meins ? dataObj.req.meins : "" ) + " " + ( dataObj.req.meinsTxt ? dataObj.req.meinsTxt : "" );
			if (dataObj.req.meins) {
				this._addDiffItemToArray("fieldMatUom", oldStr, newStr, arrField);
			}
			oldStr = ( dataObj.old.storlocEp ? dataObj.old.storlocEp : "" ) + " " + ( dataObj.old.storlocEpTxt ? dataObj.old.storlocEpTxt : "" );
			newStr = ( dataObj.req.storlocEp ? dataObj.req.storlocEp : "" ) + " " + ( dataObj.req.storlocEpTxt ? dataObj.req.storlocEpTxt : "" );
			if (dataObj.req.storlocEp) {
				this._addDiffItemToArray("fieldMatLGFSB", oldStr, newStr, arrField);
			}
			oldStr = ( dataObj.old.storlocProd ? dataObj.old.storlocProd : "" ) + " " + ( dataObj.old.storlocProdTxt ? dataObj.old.storlocProdTxt : "" );
			newStr = ( dataObj.req.storlocProd ? dataObj.req.storlocProd : "" ) + " " + ( dataObj.req.storlocProdTxt ? dataObj.req.storlocProdTxt : "" );
			if (dataObj.req.storlocProd) {
				this._addDiffItemToArray("fieldMatLGPRO", oldStr, newStr, arrField);
			}
			oldStr = ( dataObj.old.mrpCon ? dataObj.old.mrpCon : "" ) + " " + ( dataObj.old.mrpConTxt ? dataObj.old.mrpConTxt : "" );
			newStr = ( dataObj.req.mrpCon ? dataObj.req.mrpCon : "" ) + " " + ( dataObj.req.mrpConTxt ? dataObj.req.mrpConTxt : "" );
			if (dataObj.req.mrpCon) {
				this._addDiffItemToArray("fieldMatDISPO", oldStr, newStr, arrField);
			}				
			if (dataObj.req.eisbe) {
				this._addDiffItemToArray("fieldMatEISBE", dataObj.old.eisbe, dataObj.req.eisbe, arrField);
			}				
			if (dataObj.req.bstrf) {
				this._addDiffItemToArray("fieldMatBSTRF", dataObj.old.bstrf, dataObj.req.bstrf, arrField);
			}				
			if (dataObj.req.bstmi) {
				this._addDiffItemToArray("fieldMatBSTMI", dataObj.old.bstmi, dataObj.req.bstmi, arrField);
			}
			oldStr = ( dataObj.old.stawn ? dataObj.old.stawn : "" ) + " " + ( dataObj.old.stawnTxt ? dataObj.old.stawnTxt : "" );
			newStr = ( dataObj.req.stawn ? dataObj.req.stawn : "" ) + " " + ( dataObj.req.stawnTxt ? dataObj.req.stawnTxt : "" );
			if (dataObj.req.stawn) {
				this._addDiffItemToArray("fieldMatSTAWN", oldStr, newStr, arrField);
			}
			oldStr = ( dataObj.old.herkl ? dataObj.old.herkl : "" ) + " " + ( dataObj.old.herklTxt ? dataObj.old.herklTxt : "" );
			newStr = ( dataObj.req.herkl ? dataObj.req.herkl : "" ) + " " + ( dataObj.req.herklTxt ? dataObj.req.herklTxt : "" );
			if (dataObj.req.herkl) {
				this._addDiffItemToArray("fieldMatHERKL", oldStr, newStr, arrField);
			}						
			if (dataObj.req.vendor) {
				this._addDiffItemToArray("vendor", dataObj.old.vendor, dataObj.req.vendor, arrField);
			}					
			if (dataObj.req.vendorName1) {
				this._addDiffItemToArray("vendorName", dataObj.old.vendorName1, dataObj.req.vendorName1, arrField);
			}					
			if (dataObj.req.vendorPn) {
				this._addDiffItemToArray("vendorPn", dataObj.old.vendorPn, dataObj.req.vendorPn, arrField);
			}
			if (dataObj.req.vendorPuom) {
				this._addDiffItemToArray("vendorPr", "" + dataObj.old.vendorPuom + dataObj.old.vendorPuomTxt, "" + dataObj.req.vendorPuom + dataObj.req.vendorPuomTxt, arrField);
			}				
			if (dataObj.req.vendorDeliv) {
				this._addDiffItemToArray("vendorPlanDelTime", dataObj.old.vendorDeliv, dataObj.req.vendorDeliv, arrField);
			}				
			if (dataObj.req.vendorSpec) {
				this._addDiffItemToArray("vendorSpecDt", dataObj.old.vendorSpec, dataObj.req.vendorSpec, arrField);
			}

			this._reqModel.setProperty("/diff", arrField);					
		},
		
	});

});