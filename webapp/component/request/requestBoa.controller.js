sap.ui.define([
	"wema/mdmmat/component/request/requestBase"
], function (Controller) {
	"use strict";

	return Controller.extend("wema.mdmmat.component.request.requestBoa", {

		/**
		 * Called when a controller is instantiated and its View controls (if available) are already created.
		 * Can be used to modify the View before it is displayed, to bind event handlers and do other one-time initialization.
		 * @memberOf wema.masterdata.component.create.view.overview
		 */
		onInit: function () {
			this._init(["requestBoa", "requestBoaRead"]);			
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
			var path = "/requestSet(Reqid=guid'" + oArgs.reqId + "',Mdmobj='ZMDMMATBRD')/REQDAT";
			this.getView().setBusy(true);
			this.oModel.read(path, { success: this.onDataRec.bind(this), error: this.onError.bind(this) });
		},

		_getRouteBackObj: function() {
			return {id: this._matId};
		},
				
		_setDiff: function(dataObj) {
			//@TODO

			let arrField = [];
			// this._addDiffItemToArray("name", dataObj.old.name, dataObj.req.name, arrField);
			// this._addDiffItemToArray("name2", dataObj.old.name2, dataObj.req.name2, arrField);
			// this._addDiffItemToArray("name3", dataObj.old.name3, dataObj.req.name3, arrField);
			// this._addDiffItemToArray("name4", dataObj.old.name4, dataObj.req.name4, arrField);
			// let oldStr = ( dataObj.old.street ? dataObj.old.street : "" ) + " " + ( dataObj.old.streetNo ? dataObj.old.streetNo : "" );
			// let newStr = ( dataObj.req.street ? dataObj.req.street : "" ) + " " + ( dataObj.req.streetNo ? dataObj.req.streetNo : "" );
			// this._addDiffItemToArray("StrasseNr", oldStr, newStr, arrField);
			// this._addDiffItemToArray("street2", dataObj.old.street2, dataObj.req.street2, arrField);
			// this._addDiffItemToArray("street3", dataObj.old.street3, dataObj.req.street3, arrField);
			// this._addDiffItemToArray("street4", dataObj.old.street4, dataObj.req.street4, arrField);
			// this._addDiffItemToArray("street5", dataObj.old.street5, dataObj.req.street5, arrField);
			// let plzOrtOld = ( dataObj.old.postlCode ? dataObj.old.postlCode : "" ) + " " + ( dataObj.old.city ? dataObj.old.city : "" );
			// let plzOrtNew = ( dataObj.req.postlCode ? dataObj.req.postlCode : "" ) + " " + ( dataObj.req.city ? dataObj.req.city : "" );
			// this._addDiffItemToArray("PlzOrt", plzOrtOld, plzOrtNew, arrField);
			// this._addDiffItemToArray("pobox", dataObj.old.sapPoBox, dataObj.req.sapPoBox, arrField);
			// this._addDiffItemToArray("Land", dataObj.old.countryTxt, dataObj.req.countryTxt, arrField);
			// let searchOld = ( dataObj.old.searchTerm ? dataObj.old.searchTerm : "" ) + " " + ( dataObj.old.searchTerm2 ? dataObj.old.searchTerm2 : "" );
			// let searchNew = ( dataObj.req.searchTerm ? dataObj.req.searchTerm : "" ) + " " + ( dataObj.req.searchTerm2 ? dataObj.req.searchTerm2 : "" );
			// this._addDiffItemToArray("SearchTermLine", searchOld, searchNew, arrField);
			// this._addDiffItemToArray("language", dataObj.old.sapLanguTxt, dataObj.req.sapLanguTxt, arrField);
			// this._addDiffItemToArray("Ktokd", dataObj.old.ktokd, dataObj.req.ktokd, arrField);
			// this._addDiffItemToArray("CustHirar", dataObj.old.cuHierDesc, dataObj.req.cuHierDesc, arrField);
			// this._addDiffItemToArray("CustAct", dataObj.old.cuActivityDesc, dataObj.req.cuActivityDesc, arrField);
			// this._addDiffItemToArray("MarkeSeg", dataObj.old.marketSegmentDesc, dataObj.req.marketSegmentDesc, arrField);
			// let accOld = ( dataObj.old.accountManager ? dataObj.old.accountManager : "" ) + " " + ( dataObj.old.accountManagerDec ? dataObj.old.accountManagerDec : "" );
			// let accNew = ( dataObj.req.accountManager ? dataObj.req.accountManager : "" ) + " " + ( dataObj.req.accountManagerDec ? dataObj.req.accountManagerDec : "" );
			// this._addDiffItemToArray("GlobAccMng", accOld, accNew, arrField);

			this._reqModel.setProperty("/diff", arrField);					
		},
		
	});

});