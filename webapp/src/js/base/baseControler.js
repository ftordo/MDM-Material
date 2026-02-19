sap.ui.define([
	"wema/bc/component/js/controller/bcControler",
	"wema/mdmmat/src/js/model/purchModel",
	"wema/mdmmat/src/js/model/paperModel",
	"wema/mdmmat/src/js/model/boardModel",
	"wema/mdmmat/src/js/base/baseView",
	"sap/ui/core/BusyIndicator",
	"wema/bc/component/js/help/helpDataModel",
	"wema/mdmmat/src/js/service/routerObject"
], function (Controller, PurchModel, PaperModel, BoardModel, BaseView, BusyIndicator, HelpDataModel, RouterObject) {
	"use strict";

	return Controller.extend("wema.mdmmat.src.js.base.baseControler", {
		
		onHlpError: function(oError) {
			if (this.handleMessageFromService) {
				this.handleMessageFromService(oError);
			}
		},

		onHlpLoadDflt: function(oData) {
			const hlpKey = this._getHlpDfltKey();
			this._hlpDataObj.setKeyAsLoaded(hlpKey.dfltKey);
			if (oData.results && oData.results.length > 0) {
				this._hlpDataObj.addNewItemJsonFromRequest(hlpKey.dfltPath, oData.results[0].Hlpjson);
			}			
			this.onProcessAfterHlpDft(oData);
			BusyIndicator.hide();				
		},

		onProcessAfterHlpDft: function(data) {

		},
		
		onError: function(oError) {
			BusyIndicator.hide();
			if (this.handleMessageFromService) {
				this.handleMessageFromService(oError);
			}
		},

		onPressBack: function(oEvent) {
			if (this._routerObj) {
				this._routerObj.navBack(this._getRouteBackObj());
			}
		},

		_getRouteBackObj: function() {
			return {};
		},

		_initRouterObject: function() {
			this._routerObj = RouterObject.getInstance();
		},

		_getSearchPage: function() {
			try {
				let pageContent = this.getView().getContent();
				for (var i = 0; i < pageContent.length; i++) {
					if(pageContent[i].getMetadata) {
						let meta = pageContent[i].getMetadata();
						let elementName = meta.getElementName();
						if (elementName === "wema.bc.component.template.page.searchPage" || elementName === "wema.bc.component.template.page.searchPageMulti" ) {
							return pageContent[i]
						}
					}
				}
			} catch (error) {
				
			}
			return undefined;
		},
		
		_getInitModel: function(objName, viewCase) {
			var backObj;
			switch (objName) {
			case "ZMDMMATBOA":
				backObj = new BoardModel(new BaseView(this.getView()), viewCase, objName);
				break;
			case "ZMDMMATPUR":
				backObj = new PurchModel(new BaseView(this.getView()), viewCase, objName);			
				break;
			case "ZMDMMATPAP":
				backObj = new PaperModel(new BaseView(this.getView()), viewCase, objName);	
				break;
			}
			return backObj;
		},
		
		_processCustMsg: function(oReq) {
			try {
				var param = oReq.getParameters();
				if (param && param.response && param.response.headers && param.response.headers.zweidmann) {
					var message = JSON.parse(param.response.headers.zweidmann);
					if (message && message.messages && message.messages.length > 0) {
						this.handleMessageFromService(message, true);
					}					
				}				
			} catch (e) { }			
		},

		_loadHelpData: function() {
			var modelHelpData = this._storeData.getData("hlpdatamat");
			if (!modelHelpData) {
				this._hlpDataObj = new HelpDataModel();
				this._storeData.storeData("hlpdatamat", this._hlpDataObj);
			} else {
				this._hlpDataObj = modelHelpData;
			}
			this._loadHelpDataSrv();
			this.getView().setModel(this._hlpDataObj.getModel(), "helpdata");
		},

		_loadHelpDataSrv: function() {
			this._processHelpDflt();
			this._processHelpCrt();				
		},

		_processHelpCrt: function() {

		},

		_processHelpDflt: function() {
			const hlpKey = this._getHlpDfltKey();
			if (this._hlpDataObj.isKeyLoaded(hlpKey.dfltKey) === false) {
				this.oModelHelp.read(this._getHelpDfltPath(), {	success: this.onHlpLoadDflt.bind(this),	error: this.onHlpError.bind(this) });
				BusyIndicator.show(0);
			}
		},

		_getHelpCrtPath: function() {
			return "";
		},

		_getHelpDfltPath: function() {
			return "";
		},

		_getHlpCrtKey: function() {
			return { keyHlp: "", path: "", pathCls: "", keyStore: ""};
		},

		_getHlpDfltKey: function() {
			return { dfltKey: "dflt", dfltPath: "/dflt", pathCls: "", keyCls: "" };
		},
		
		_setSpezModel: function(spezData) {
			this._spezModel.setProperty("/", spezData);
		},
		
		_storeJsonClas: function(items, storeName) {
			var storeItem = { items: [] };
			try {
				if (items.length > 0) {
					storeItem = items;
					this._storeData.storeData(storeName, storeItem);
				}
			} catch (e) { }	
			return storeItem;
		},
		
		_getFlatStruc: function(attrName, itemObj, caseName, initialItem) {
			var back = [];
			if (!this._flatStruc[caseName][attrName] && itemObj && itemObj.items) {
				this._flatStruc[caseName][attrName] = this._clsHelper.getFlatStrucFromAttr(attrName, itemObj.items);
			}
			let itemsFlat = this._flatStruc[caseName][attrName];
			if (initialItem) {
				back.push({act: "Inactive", key: "", parentKey: "",	parentVal: "", val: ""});
				if (itemsFlat) {
					for (let i = 0; i < itemsFlat.length; i++) {
						back.push(itemsFlat[i]);
					}
				}				
			} else {
				back = itemsFlat;
			}
			
			return back;
		},
		
		_setHelpVisPaper: function() {
			if (this._modelFlt) {
				var dataPaper = this._hlpDataObj.getModel().getProperty("/dflt/classPaper");
				var flat = this._getFlatStruc("E3PS1_U_GR_PS1", dataPaper, "paper", false);
				this._modelFlt.setProperty("/helpGCPaper", flat.length > 0 ? true : false);
				flat = this._getFlatStruc("E0_U_PRODUCT_CAT", dataPaper, "paper", false);
				this._modelFlt.setProperty("/helpPCPaper", flat.length > 0 ? true : false);
				flat = this._getFlatStruc("EO_GLOBAL_NAME", dataPaper, "paper", false);
				this._modelFlt.setProperty("/helpMNPaper", flat.length > 0 ? true : false);
				flat = this._getFlatStruc("E0_BRAND", dataPaper, "paper", false);
				this._modelFlt.setProperty("/helpBNPaper", flat.length > 0 ? true : false);
				flat = this._getFlatStruc("E0_U_PLANT_PRODUCTION_TXT", dataPaper, "paper", false);
				this._modelFlt.setProperty("/helpPPPaper", flat.length > 0 ? true : false);	
				flat = this._getFlatStruc("E3_U_LPF", dataPaper, "paper", false);
				this._modelFlt.setProperty("/helpPDPaper", flat.length > 0 ? true : false);
				flat = this._getFlatStruc("PRODUCT_HIERARCHY", dataPaper, "paper", false);
				this._modelFlt.setProperty("/helpPHPaper", flat.length > 0 ? true : false);	
			}
		},
		
		_setHelpVisBoard: function() {
			if (this._modelFlt) {
				var dataBoard = this._hlpDataObj.getModel().getProperty("/dflt/classBoard");
				var flat = this._getFlatStruc("E3PS1_U_GR_PS1", dataBoard, "board", false);
				this._modelFlt.setProperty("/helpGCBoard", flat.length > 0 ? true : false);
				flat = this._getFlatStruc("E0_U_PRODUCT_CAT", dataBoard, "board", false);
				this._modelFlt.setProperty("/helpPCBoard", flat.length > 0 ? true : false);
				flat = this._getFlatStruc("EO_GLOBAL_NAME", dataBoard, "board", false);
				this._modelFlt.setProperty("/helpMNBoard", flat.length > 0 ? true : false);
				flat = this._getFlatStruc("E0_BRAND", dataBoard, "board", false);
				this._modelFlt.setProperty("/helpBNBoard", flat.length > 0 ? true : false);
				flat = this._getFlatStruc("E0_U_PLANT_PRODUCTION_TXT", dataBoard, "board", false);
				this._modelFlt.setProperty("/helpPPBoard", flat.length > 0 ? true : false);	
				flat = this._getFlatStruc("PRODUCT_HIERARCHY", dataBoard, "board", false);
				this._modelFlt.setProperty("/helpPHBoard", flat.length > 0 ? true : false);	
			}
		},
		
		_setHelpViewItemFromClasPaper: function(){
			if (this._modelFlt) {
				var dataPaper = this._hlpDataObj.getModel().getProperty("/dflt/classPaper");
				var data = this._getFlatStruc("HLP_E0_U_PLANT_PRODUCTION_TXT", dataPaper, "paper", true);
				this._modelFlt.setProperty("/helpView/paper/plant", data);
				data = this._getFlatStruc("HLP_E0_BRAND", dataPaper, "paper", true);
				this._modelFlt.setProperty("/helpView/paper/brand", data);
				data = this._getFlatStruc("HLP_EO_GLOBAL_NAME", dataPaper, "paper", true);
				this._modelFlt.setProperty("/helpView/paper/glob", data);
				data = this._getFlatStruc("HLP_E0_U_INFO_STATUS", dataPaper, "paper", true);
				this._modelFlt.setProperty("/helpView/paper/status", data);				
				data = this._getFlatStruc("E0_U_PRODUCT_CAT", dataPaper, "paper", true);
				this._modelFlt.setProperty("/helpView/paper/prodcat", data);					
				data = this._getFlatStruc("HLP_E0_RESPONSIB", dataPaper, "paper", true);
				this._modelFlt.setProperty("/helpView/paper/responsib", data);					
				data = this._getFlatStruc("HLP_E3_U_NITROGEN", dataPaper, "paper", true);
				this._modelFlt.setProperty("/helpView/paper/nitrogen", data);				
				data = this._getFlatStruc("HLP_E3_U_TU_SYSTEM", dataPaper, "paper", true);
				this._modelFlt.setProperty("/helpView/paper/tusys", data);	
				data = this._getFlatStruc("HLP_E3_U_PRINT_VAR", dataPaper, "paper", true);
				this._modelFlt.setProperty("/helpView/paper/printvar", data);					
				data = this._getFlatStruc("HLP_E3_U_NUM_PLY", dataPaper, "paper", true);
				this._modelFlt.setProperty("/helpView/paper/numply", data);					
				data = this._getFlatStruc("HLP_E3_U_TEXTURE", dataPaper, "paper", true);
				this._modelFlt.setProperty("/helpView/paper/texture", data);					
				data = this._getFlatStruc("HLP_E3_U_FOLD_COUNT_TXT", dataPaper, "paper", true);
				this._modelFlt.setProperty("/helpView/paper/countxt", data);					
				data = this._getFlatStruc("HLP_E3_AIR_PERM", dataPaper, "paper", true);
				this._modelFlt.setProperty("/helpView/paper/airperm", data);					
				data = this._getFlatStruc("HLP_E3_LAM_STRUCTURE", dataPaper, "paper", true);
				this._modelFlt.setProperty("/helpView/paper/lamstruc", data);
				data = this._getFlatStruc("HLP_E0_STANDARD", dataPaper, "paper", true);
				this._modelFlt.setProperty("/helpView/paper/iecstd", data);
				data = this._getFlatStruc("HLP_E3_U_COLOUR", dataPaper, "paper", true);
				this._modelFlt.setProperty("/helpView/paper/colour", data);				
				data = this._getFlatStruc("E0_U_INFO_STATUS", dataPaper, "paper", true);
				this._modelFlt.setProperty("/helpView/paper/state", data);
				data = this._getFlatStruc("HLP_E3PS1_U_GR_PS1", dataPaper, "paper", true);
				this._modelFlt.setProperty("/helpView/paper/gre", data);
				data = this._getFlatStruc("HLP_E3PS1_U_TH_PS1_MM", dataPaper, "paper", true);
				this._modelFlt.setProperty("/helpView/paper/thick", data);
				data = this._getFlatStruc("HLP_E3_U_LPF", dataPaper, "paper", true);
				this._modelFlt.setProperty("/helpView/paper/powdis", data);
			}
		},
		
		_setHelpViewItemFromClasBoard: function(){
			if (this._modelFlt) {
				var dataBoard = this._hlpDataObj.getModel().getProperty("/dflt/classBoard");
				var data = this._getFlatStruc("HLP_E0_U_PLANT_PRODUCTION_TXT", dataBoard, "board", true);
				this._modelFlt.setProperty("/helpView/board/plant", data);
				data = this._getFlatStruc("HLP_E0_BRAND", dataBoard, "board", true);
				this._modelFlt.setProperty("/helpView/board/brand", data);
				data = this._getFlatStruc("HLP_EO_GLOBAL_NAME", dataBoard, "board", true);
				this._modelFlt.setProperty("/helpView/board/glob", data);
				data = this._getFlatStruc("HLP_E0_STANDARD", dataBoard, "board", true);
				this._modelFlt.setProperty("/helpView/board/iecstd", data);
				data = this._getFlatStruc("E0_U_PRODUCT_CAT", dataBoard, "board", true);
				this._modelFlt.setProperty("/helpView/board/prodcat", data);
				data = this._getFlatStruc("HLP_E1B_U_GRE", dataBoard, "board", true);
				this._modelFlt.setProperty("/helpView/board/gre", data);
				data = this._getFlatStruc("HLP_E1B_U_TH_MM", dataBoard, "board", true);
				this._modelFlt.setProperty("/helpView/board/thick", data);	
			}
		},

		_setHelpViewItemFromPurch: function(){
			if (this._modelFlt) {
				var dataPurch = this._hlpDataObj.getModel().getProperty("/dflt/classPurch");
				var data = this._getFlatStruc("HLP_MAT_EXT_MANU", dataPurch, "purch", true);
				this._modelFlt.setProperty("/helpView/purch/manu", data);
			}
		},

		_setPurchDataToClassModel: function() {
			let dataDflt = this._hlpDataObj.getModel().getProperty("/dflt");
			let arrItems = { items: [] };
			let objItems = { key: "HLP_MAT_EXT_MANU", items: [] };
			arrItems.items.push(objItems);
			for (let i = 0; i < dataDflt.matManu.length; i++) {
				objItems.items.push({attr: { keyname: dataDflt.matManu[i].Hlpval1, value: dataDflt.matManu[i].Hlpval1}});
			}
			return arrItems;
		}

	});

});