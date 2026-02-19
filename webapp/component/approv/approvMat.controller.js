sap.ui.define([
	"wema/mdmmat/src/js/base/baseOverviewControler",
	"sap/ui/model/json/JSONModel",
	"wema/bc/component/js/service/keyStoreSrv",
	"wema/masterdata/bc/js/util/clsHelper"
], function (Controller, JSONModel, KeyStoreSrv, ClsHelper) {
	"use strict";

	return Controller.extend("wema.mdmmat.component.approv.approvMat", {

		onInit: function () {
			this._init("apprMatOver");
		},
		
		onRouteMatched: function(oEvent) {
			this._loadInitData( );
		},
				
		onErrorReq: function(oEvent) {
			this.handleMessageFromService(oEvent);
		},
		
		onErrorModel: function(oEvent) {
			var error = oEvent.getParameter("error");
			this.handleMessageFromService(error);
		},

		onExit: function () {
			
		},
		
		onPressItem: function(oEvent) {
			var data = this._getDataFromPressEvent(oEvent);
			this._storeData.storeData("reqMatData", data);
			switch ("" + data.Casetype + this._selTabKey) {
				case "CRmatpap":
					this._routerObj.navToPaperApproval({ id : data.Reqid });
					break;
				case "UPmatpap":
					this._routerObj.navToPaperApprovalUpd({ id : data.Reqid });
					break;
				case "CRmatpur":
					this._routerObj.navToPurchaseApproval({ id : data.Reqid });
					break;
				case "UPmatpur":
					this._routerObj.navToPurchaseApprovalUpd({ id : data.Reqid });
					break;
				case "CRmatboa":
					this._routerObj.navToBoardApproval({ id : data.Reqid });
					break;
				case "CRmatboa":
					this._routerObj.navToBoardApprovalUpd({ id : data.Reqid });
					break;		
				default:
					break;
			}					
		},

		onPressTab: function(oEvent) {
			this._selTabKey = oEvent.getParameter("key");
			this._loadInitData();
		},
		
		_init: function(route) {
			this.oModel = this.getOwnerComponent().getModel();
			this.getView().setModel(this.oModel);
												
			this._storeData = KeyStoreSrv.getInstance();
			
			this._flatStruc = { paper: {}, board: {}, purch: {}};
			this._clsHelper = new ClsHelper();
			this._modelFlt = new JSONModel({
				maxCntPur: 100,
				cntResPur: 0,
				maxCntPap: 100,
				cntResPap: 0,
				maxCntBoa: 100,
				cntResBoa: 0,
				cntResAct: 0,
				maxCntAct: 100
			});
			this._modelFlt.setSizeLimit(1000);
			this.getView().setModel(this._modelFlt, "flt");
			
			this._selTabKey = "matpur";
			
			this._spezModel = new JSONModel({ });
			this._spezModel.setSizeLimit(10000);
			
			this._initRouterObject();
			this._routerObj.attachRouteMatched(route, this, this.onRouteMatched);
		},
		
		_loadInitData: function() {
			let page = this._getSearchPage();
			if (page) {
				page.forceSearch();
			}
		}			
		
	});

});