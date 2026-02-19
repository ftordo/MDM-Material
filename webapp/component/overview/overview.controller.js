sap.ui.define([
	"wema/mdmmat/src/js/base/baseOverviewControler",
	"sap/ui/model/Filter",
	"sap/ui/model/FilterOperator",
	"wema/bc/component/js/service/keyStoreSrv",
	"sap/ui/model/json/JSONModel",
	"wema/masterdata/bc/component/helpView/helpViewController",
	"wema/masterdata/bc/js/util/clsHelper",
	"wema/masterdata/bc/component/helpView/suggestionHelper",
	"sap/ui/core/BusyIndicator"
], function (Controller, Filter, FilterOperator, KeyStoreSrv, JSONModel, HelpViewController, ClsHelper, SuggestionHelper, BusyIndicator) {
	"use strict";

	return Controller.extend("wema.mdmmat.component.overview.overview", {

		/**
		 * Called when a controller is instantiated and its View controls (if available) are already created.
		 * Can be used to modify the View before it is displayed, to bind event handlers and do other one-time initialization.
		 * @memberOf wema.masterdata.component.create.view.overview
		 */
		onInit: function () {
			this._init("overview");
		},
		
		onRouteMatched: function(oEvent) {
			this._storeData.storeData("overviewPage", "overview");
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
		
		onPressNew: function(oEvent) {
			if (this._selTabKey === "matpur") {
				this._routerObj.navToPurchaseCreate({});
			}
			
			if (this._selTabKey === "matpap") {
				this._routerObj.navToPaperCreate();
			}		
			
			if (this._selTabKey === "matboa") {
				this._routerObj.navToBoardCreate();
			}							
		},
		
		onPressItem: function(oEvent) {
			var data = this._getDataFromPressEvent(oEvent);
			this._routerObj.navToPurchaseDetail({ id : data.Id });
		},
				
		onPressItemToDetail: function(oEvent) {
			var tab = oEvent.getSource();
			var dataCtx = oEvent.getParameter("listItem").getBindingContext()
			var data = dataCtx.getModel().getProperty(dataCtx.getPath());

			switch (tab.data("key")) {
				case "board":
					this._routerObj.navToBoardDetail({ id : data.Id });
					break;			
				case "paper":
					this._routerObj.navToPaperDetail({ id : data.Id });
					break;
			}	
		},
				
		onPressAllExpOrCloseDetail: function(oEvent) {
			var btn = oEvent.getSource();
			var page = this._getPage();
			var vis = true;
			
			if ( btn.getIcon() === "sap-icon://expand" ) {
				btn.setIcon("sap-icon://collapse");
			} else {
				btn.setIcon("sap-icon://expand");
				vis = false;
			}
			if (page) {
				page.SetDetailColumnVis(vis);
			}
		},
						
		onHelpReq: function(oEvent) {
			var input = oEvent.getSource();
			var caseVal = input.data("helpCase");
			if (input instanceof sap.m.Button) {
				var parentHBox = input.getParent();
				var items = parentHBox.getParent().getContent()
				if (items.length > 1) {
					this._selInputForReq = items[1];
				}
			} else {
				this._selInputForReq = input;
			}			
			var attr = input.data("modelKey");
			if (caseVal === "paper") {
				var data = this._hlpDataObj.getModel().getProperty("/dflt/classPaper");
			}
			if (caseVal === "board") {
				data = this._hlpDataObj.getModel().getProperty("/dflt/classBoard");
			}
			if (caseVal === "purch") {
				data = this._hlpDataObj.getModel().getProperty("/dflt/classPurch");
			}
			if (data) {
				if (input.data("helpType") === "tree") {
					this._helpView = new HelpViewController(
							this._clsHelper.getDataForModelTree(this._clsHelper.getModelCls(data.items, attr, true)),
							this.onCallbackHlp.bind(this),
							"val",
							"key",
							true,
							this.getView().getModel("i18n")
					);
					this._helpView.openHelpViewTreeDialog();
				} else {
					this._helpView = new HelpViewController(
							this._clsHelper.getModelCls(data.items, attr, false),
							this.onCallbackHlp.bind(this),
							"val",
							"key",
							false,
							this.getView().getModel("i18n")
					);
					this._helpView.openHelpViewDialog()
				}
			}
		},
		
		onCallbackHlp: function(oData) {
			if (this._selInputForReq) {
				var value = oData.key;
				var valOrKey = this._selInputForReq.data("helpVal");
				value = valOrKey ? oData[valOrKey] : value;
				if (this._selInputForReq instanceof sap.m.Select) {
					this._selInputForReq.setSelectedKey(value);
				} else {
					this._selInputForReq.setValue(value);
				}				
			}
		},
		
		onSugSel: function(oEvent, caseVal) {
			var suggestion = oEvent.getParameter("selectedItem");
			var source = oEvent.getSource();
			source.setValue(suggestion.getText());			
		},
		
		onStartSug: function(oEvent, caseVal) {
			var source = oEvent.getSource(); 
			var caseVal = source.data("helpCase");
			source.setFilterFunction(this.onSuggestionFilter);
			if (caseVal === "paper") {
				var model = this._getFlatStruc(source.data("modelKey"), this._hlpDataObj.getModel().getProperty("/dflt/classPaper"), "paper" );
			} 
			if (caseVal === "board") {
				model = this._getFlatStruc(source.data("modelKey"), this._hlpDataObj.getModel().getProperty("/dflt/classBoard"), "board" );
			}
			if (model) {
				var suggestionObj = new SuggestionHelper(model, ["key", "val"], oEvent.getSource(), "key", "val", "parentKey", "parentVal");
				suggestionObj.showSuggestion(oEvent.getParameter("suggestValue"));
			}						
		},
		
		onDetailResultLoad: function(oData) {
			this._setMatnrResultToArray(oData.results);
		},
		
		onDetailResultLoadBrd: function(oData) {
			this._setMatnrResultToArray(oData.results);
		},

		onProcessAfterHlpDft: function(oData) {
			if (oData.results && oData.results.length > 0) {
				this._hlpDataObj.addNewItemJsonFromRequest("/dflt", oData.results[0].Hlpjson);
				var classData = this._hlpDataObj.getModel().getProperty("/dflt/classPaper");
				if (classData) {
					try {
						var parseClassData = JSON.parse(classData);
						this._hlpDataObj.getModel().setProperty("/dflt/classPaper", parseClassData);
						this._storeJsonClas(parseClassData, "classPaper");
						this._setHelpVisPaper();
						this._setHelpViewItemFromClasPaper();
					} catch (e) { }						
				}
				var classDataBoard = this._hlpDataObj.getModel().getProperty("/dflt/classBoard");
				if (classDataBoard) {
					try {
						var parseClassDataBoard = JSON.parse(classDataBoard);
						this._hlpDataObj.getModel().setProperty("/dflt/classBoard", parseClassDataBoard);
						this._storeJsonClas(parseClassDataBoard, "classBoard");
						this._setHelpVisBoard();
						this._setHelpViewItemFromClasBoard();
					} catch (e) { }						
				}	
				try {
					this._hlpDataObj.getModel().setProperty("/dflt/classPurch", this._setPurchDataToClassModel());
					this._setHelpViewItemFromPurch();
				} catch (error) {
					
				}
			}
		},

		onPressItemBoard: function(oEvent) {
			var listItem = oEvent.getParameter("pressEvent").getParameter("listItem");
			this._setItemMatnrLine(listItem.getBindingContext(), this._getBtnMatnrFromLine(listItem));
		},

		onPressItemPaper: function(oEvent) {
			var listItem = oEvent.getParameter("pressEvent").getParameter("listItem");
			this._setItemMatnrLine(listItem.getBindingContext(), this._getBtnMatnrFromLine(listItem));
		},

		onPressItemMatnr: function(oEvent) {	
			this._setItemMatnrLine(oEvent.getSource().getBindingContext(), oEvent.getSource());			
		},

		_init: function(route) {
			this.oModel = this.getOwnerComponent().getModel();
			this.oModelHelp = this.getOwnerComponent().getModel("hlpview");
			this.getView().setModel(this.oModel);
			
			this.oDetailModel = new JSONModel({items: [], detail: {}});
			this.getView().setModel(this.oDetailModel, "detailResult")
			this.oDetailModelBrd = new JSONModel({items: [], detail: {}});
			this.getView().setModel(this.oDetailModelBrd, "detailResultBrd")
									
			this._storeData = KeyStoreSrv.getInstance();
			
			this._cacheDetailResult = [];
			this._cacheDetailResultBrd = [];
			this._flatStruc = { paper: {}, board: {}, purch:{}};
			this._clsHelper = new ClsHelper();
			this._modelFlt = new JSONModel({
				helpGC: false,
				helpPC: false,
				helpMN: false,
				helpBN: false,
				helpPP: false,
				helpPH: false,
				maxCntPur: 100,
				cntResPur: 0,
				maxCntPap: 100,
				cntResPap: 0,
				maxCntBoa: 100,
				cntResBoa: 0,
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
					},
					purch: {
					}					
				},
				matpaphreftemp: this._getMatpapUrl()
			});			
			this._modelFlt.setSizeLimit(2000);
			this.getView().setModel(this._modelFlt, "flt");
			
			this._selTabKey = "matpur";
			
			this._spezModel = new JSONModel({ });
			this._spezModel.setSizeLimit(10000);
						
			this._loadHelpData(this._storeData.getData("hlpdatamat"));
			
			this._initRouterObject();
			this._routerObj.attachRouteMatched(route, this, this.onRouteMatched);
		},

		_getBtnMatnrFromLine: function(oListItem) {
			var cells = oListItem.getCells();
			for (var i = 0; i < cells.length; i++) {
				if (cells[i].data("btn")) {
					var items = cells[i].getItems();
					for (var y = 0; y < items.length; y++) {
						if (items[y].data("btn")) {
							return items[y];
						}
					}
				}
			}
		},

		_setItemMatnrLine: function(oCtx, btn) {
			var data = oCtx.getModel().getProperty(oCtx.getPath());
			var visList = false;
			if (btn.getIcon() === "sap-icon://collapse") {
				btn.setIcon("sap-icon://expand");				
			} else {
				btn.setIcon("sap-icon://collapse");
				visList = true;
			}
			data.visList = visList;
			oCtx.getModel().setProperty(oCtx.getPath(), data);		
			if (data.matnr && data.matnr.length === 0 && data.obj) {
				this._selCtxMatnr = oCtx;
				var page = this._getPage();
				if (page) {
					var key = btn.data("key")
					if ( key === "paper") {
						this._readDetailResultAndSetData(data.obj, page);
					}
					if ( key === "board" ) {
						this._readDetailResultAndSetDataBrd(data.obj, page);
					}					
				}
			}	
		},

		_setMatnrResultToArray: function(resultArray) {
			if (this._selCtxMatnr) {
				var data = this._selCtxMatnr.getModel().getProperty(this._selCtxMatnr.getPath());
				data.matnr = resultArray;
				this._selCtxMatnr.getModel().setProperty(this._selCtxMatnr.getPath(), data);
			}
		},
		
		_getMatpapUrl: function() {
			return "" + window.location.origin + "/sap/public/bc/mdm/temppaper.xlsx";
		},		
				
		_readDetailResultAndSetData: function(dataItem, pageObj) {
			this._readDetailResultData(dataItem, pageObj, "/papsteptwo", "matpapsteponeSet");
		},
		
		_readDetailResultAndSetDataBrd: function(dataItem, pageObj) {
			this._readDetailResultData(dataItem, pageObj, "/brdsteptwo", "matbrdsteponeSet");
		},

		_readDetailResultData: function(dataItem, pageObj, navPath, entityName) {
			this._selDataItemBrd = dataItem;
			this.oModel.read("/" + entityName +"(Object='"+ dataItem.Object + "',Id='" + dataItem.Id + "')" + navPath, {
				success: this.onDetailResultLoadBrd.bind(this),
				error: this.onErrorReq.bind(this),
				filters: [
					new Filter("Fltall", FilterOperator.EQ, pageObj.getFltAll()),
					new Filter("SearchId", FilterOperator.EQ, pageObj.getSrcId())
				]
			});
		},

		_getHelpDfltPath: function() {
			return "/ZBCOBJSet('ZMDMMATDFLHLP')/hlpview";
		}	
	});

});