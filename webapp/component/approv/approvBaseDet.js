sap.ui.define([
	"wema/mdmmat/component/create/createBase",
	"sap/m/MessageToast",
	"sap/ui/core/BusyIndicator",
	"sap/ui/model/json/JSONModel",
	"wema/bc/component/js/service/keyStoreSrv",
	"wema/masterdata/bc/js/util/clsHelper"
], function (Controller, MessageToast, BusyIndicator, JSONModel, KeyStoreSrv, ClsHelper) {
	"use strict";

	return Controller.extend("wema.mdmmat.component.approv.approvBaseDet", {	

		onLoadAllData: function(oData) {
			BusyIndicator.hide();
			this._dataReq = oData;
			if (oData.REQDAT && oData.REQDAT.Json) {
				this._reqData = JSON.parse(oData.REQDAT.Json)
			} else {
				this._reqData = {
						old: {},
						req: {}
				}
			}
			if (!this._reqData.req.matnr && this._dataReq.Typeid) {
				this._reqData.req.matnr = this._dataReq.Typeid;
			}	
			
			this._newMatModel.mapFromRequest(this._reqData.req);

			this._onlyReq =  this._dataReq.OnlyApprov ?  this._dataReq.OnlyApprov : false;

			this._setEditableAfterLoad(oData);
			this._setSpezValueAfterLoad(oData);	
			
			this.processAfterLoadData();
		},

		onSuccApp: function(oData) {
			BusyIndicator.hide();
			this._newMatModel.setEditable(false);
			this._spezModel.setProperty("/IsEditable", false );
			this._loadAllData();
			this.onShowSuccMsg();
		},

		onSuccRej: function(oData) {
			BusyIndicator.hide();
			this._newMatModel.setEditable(false);
			this._spezModel.setProperty("/IsEditable", false );
			this._loadAllData();
		},

		onLoadDataAfterSucc: function(oData) {
			BusyIndicator.hide();
			this._dataReq = oData;
			this._spezModel.setProperty("/Matnr", this._dataReq.Typeid );
			var dataApprov = this._newMatModel.getDataItem();
			dataApprov.Matnr = this._dataReq.Typeid;
			this._newMatModel.setDataItem( dataApprov );
		},

		onPressRej: function(oEvent) {
			this._dialogWkfRejDecision.openDialogWorkflowDecision();
		},

		onPressAcc: function(oEvent) {
			if (this._newMatModel.bcCheckData() === false ) {
				this._dialogWkfDecision.openDialogWorkflowDecision();
			}
		},

		_getRouteDiff: function() {
			return "";
		},

		_setSpezValueAfterLoad: function(data) {				
			let afterMapData = this._newMatModel.getDataItem();
			this._spezModel.setProperty("/Kwfremark", afterMapData.Kwfremark ? afterMapData.Kwfremark : "");				
			this._spezModel.setProperty("/Decisions", data.reqDescr.results ? data.reqDescr.results : []);
			this._spezModel.setProperty("/Matnr", this._dataReq.Typeid );
		},

		_setEditableAfterLoad: function(data) {
			this._spezModel.setProperty("/IsEditable", this._dataReq.ShowBtnAct );
			if (data.State === 'AP') {
				this._spezModel.setProperty("/IsEditable", false );	
				this._newMatModel.setEditable(false);
			} else {
				if (data.State === 'RE') {
					this._newMatModel.setEditable(false);
				} else {
					this._newMatModel.setEditable(this._onlyReq === true ? false : true);
				}				
			}		
		},

		_hlpLoadCreate: function(keyCase) {
			try {
				if (keyCase === "paper") {
					this._setHelpViewItemFromClasPaper();
				}
				if (keyCase === "board") {
					this._setHelpViewItemFromClasBoard();
				}				
			} catch (e) { }					
			this._loadData();
		},

		_loadData: function() {

		},

		_init: function(route, modelObj, caseVal, processCustMsg) {
			this._oDataModel = this.getOwnerComponent().getModel();

			if (processCustMsg === true) {				
				this._oDataModel.attachRequestCompleted(this._processCustMsg.bind(this));
			}			
			
			this._modelFlt = new JSONModel( this._getDataModelFltInit() );
			this._modelFlt.setSizeLimit(1000);
			this.getView().setModel(this._modelFlt, "flt");
			
			this._infoModel = new JSONModel({});
			this.getView().setModel(this._infoModel, "helpInfo");
			
			this.oModelHelp = this.getOwnerComponent().getModel("hlpview");
			this.getView().setModel(this.oModelHelp, "hlpview");
			
			this._spezModel = new JSONModel(this._getDataModelSpezInit());
			this._spezModel.setSizeLimit(10000);
			this.getView().setModel(this._spezModel, "cuSpez");
			
			this._storeData = KeyStoreSrv.getInstance();
			
			this._clsHelper = new ClsHelper();
			this._flatStruc = this._getDataFlatStrucObj();
			
			this._newMatModel = this._getInitModel(modelObj, caseVal);
			
			this._loadHelpData( );		
			
			this._initRouterObject();
			this._routerObj.attachRouteMatched(route, this, this.onRouteMatched);
		},

		_showSuccMsg: function(ownerComp, propI18n) {
			BusyIndicator.hide();
			var msg = ownerComp.getModel("i18n").getProperty(propI18n);
			MessageToast.show(msg);
		},

		_loadAllData: function() {
			this._odataRead("/requestSet(Reqid=guid'" + this._reqId + "',Mdmobj='" + this.getMdmObj() + "')", this.onLoadAllData.bind(this), this.onError.bind(this), { $expand: "REQDAT,reqDescr"});
		},
		
		_odataRead: function(path, callbackSucc, callbackError, urlPara) {
			this._oDataModel.read(path, { urlParameters: urlPara ? urlPara: {}, success: callbackSucc, error: callbackError });
			BusyIndicator.show(0);
		},

		_odataHlpRead: function(path, callbackSucc, callbackError, urlPara) {
			this.oModelHelp.read(path, { urlParameters: urlPara ? urlPara: {}, success: callbackSucc, error: callbackError });
			BusyIndicator.show(0);
		},

		_getDataModelFltInit: function() {
			return {
				helpView: {
					paper: {
						plant: [],
						brand: [],
						glob: []
					},
					board: {
						plant: [],
						brand: [],
						glob: []
					}					
				},
				tmp: {
					werks: [],
					tmpMatnr: [],
					actTmpMat: {},
					dispo: [],
					storeloc: [],
					herkl: [],
					stawn: []						
				}
			}
		},

		_getDataModelSpezInit: function() {
			return { 
				Reqid: "",
				IsEditable: true,
				Matnr: "",
				Decisions: []				
			}
		},

		_getDataFlatStrucObj: function() {
			return { paper: {}, board: {}};
		}
	});
});
