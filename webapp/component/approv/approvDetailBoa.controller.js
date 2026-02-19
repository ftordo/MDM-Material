sap.ui.define([
	"wema/mdmmat/component/approv/approvBaseDet",
	"sap/ui/core/BusyIndicator",
	"wema/masterdata/bc/component/dialogWorkflow/dialogWorkflowDecision"
], function (Controller, BusyIndicator, DialogWorkflowDecision) {
	"use strict";

	return Controller.extend("wema.mdmmat.component.approv.approvDetailBoa", {

		/**
		 * Called when a controller is instantiated and its View controls (if available) are already created.
		 * Can be used to modify the View before it is displayed, to bind event handlers and do other one-time initialization.
		 * @memberOf wema.masterdata.component.create.view.overview
		 */
		onInit: function () {
			this._init("reqMatBoard", "ZMDMMATBOA", "ap", false);				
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
			this._hlpLoadCreate("board");
		},
		
		onProcessAfterHlpDft: function() {
			var classData = this._hlpDataObj.getModel().getProperty("/dflt/classBoard");
			if (classData) {
				try {
					var parseClassData = JSON.parse(classData);
					this._hlpDataObj.getModel().setProperty("/dflt/classBoard", parseClassData);
					this._storeJsonClas(parseClassData, "classBoard");
					this._setHelpViewItemFromClasPaper();
				} catch (e) { }						
			}
		},
		
		onShowSuccMsg: function() {
			this._showSuccMsg(this.getOwnerComponent(),"sucCrtMatBoa");
		},

		callbackDecisionSend: function(decisionNote) {
			var dataApprov = this._newMatModel.getDataItem();
			dataApprov.Kwfremark = decisionNote;
			dataApprov.Reqid = this._reqId;
			dataApprov.Density = "" + dataApprov.Density;
			dataApprov.Thickness = "" + dataApprov.Thickness;
			BusyIndicator.show(0);
			var path = "/matboardSet";
			this._oDataModel.create(path, dataApprov, {	success: this.onSuccApp.bind(this),	error: this.onError.bind(this) });	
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
			var path = "/requestSet(Reqid=guid'" + this._reqId + "',Mdmobj='ZMDMMATBRD')";
			BusyIndicator.show(0);
			this._oDataModel.update(path, this._dataReq, { success: this.onSuccRej.bind(this), error: this.onError.bind(this) });	
		},

		getMdmObj: function() {
			return "ZMDMMATBRD";
		},

		processAfterLoadData: function() {
			
		},

		onShowDiff: function() {
			let data = this._newMatModel.getDataItem();
			this._routerObj.navToBoardRequestApr({id: data.Id, reqId: this._reqId});
		},

		_getHlpCrtKey: function() {
			return { keyHlp: "createMatBoa", path: "/createMatBoa", pathCls: "/createMatBoa/class", keyStore: "classBoardCr" };
		},

		_getHelpCrtPath: function() {
			return "/ZBCOBJSet('ZMDMMATBOCRHLP')/hlpview";
		},

		_getHelpDfltPath: function() {
			return "/ZBCOBJSet('ZMDMMATDFLHLP')/hlpview";
		}
		
	});

});