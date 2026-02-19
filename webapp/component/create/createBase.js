sap.ui.define([
	"wema/mdmmat/src/js/base/baseControler",
	"wema/masterdata/bc/component/dialogWorkflow/dialogWorkflowSrv",
	"wema/masterdata/bc/component/helpView/helpViewController",
	"wema/masterdata/bc/component/helpView/suggestionHelper",
	"sap/ui/core/BusyIndicator",
	"sap/ui/core/Fragment",
	"wema/masterdata/bc/js/formatter/formatterBc",
	"wema/masterdata/bc/js/util/clsHelper",
	"wema/bc/component/js/service/keyStoreSrv",
	"sap/ui/model/json/JSONModel"
], function (Controller, DialogWorkflowSrv, HelpViewController, SuggestionHelper, BusyIndicator, Fragment, FormatterBc, ClsHelper, KeyStoreSrv, JSONModel ) {
	"use strict";

	return Controller.extend("wema.mdmmat.component.create.createBase", {
		
		onChangeInput: function(oEvent) {
			var inputField = oEvent.getSource();
			if (inputField.getValue() === "") {
				inputField.setValueState("Error");
			} else {
				inputField.setValueState("None");
			}
		},
		
		onChangeSeleReq: function(oEvent) {
			var sel = oEvent.getSource();
			sel.setValueState( sel.getSelectedKey() === "" ? "Error" : "None" );

			var name = sel.data("namesel");
			if (name) {
				var selItem = oEvent.getParameter("selectedItem");
				var mat = this._newMatModel.getDataItem();
				if (name === "StorlocProd") {
					mat.StorlocProdTxt = selItem.getAdditionalText();
				}
				if (name === "StorlocEp") {
					mat.StorlocEpTxt = selItem.getAdditionalText();
				}
				this._newMatModel.setDataItem(mat);
			}
		},
		
		onHelpReq: function(oEvent) {
			var input = oEvent.getSource();
			var caseVal = input.data("helpCase");
			if (input instanceof sap.m.Button) {
				var parentBox = input.getParent();
				var items = parentBox.getItems();
				if (items.length > 1) {
					this._selInputForReq = items[0];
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
				if (oData.attri === "HLP_E0_U_PLANT_PRODUCTION_TXT" || oData.attri === "HLP_E0_BRAND" || oData.attri === "HLP_EO_GLOBAL_NAME" ) {
					value = oData.val;
				}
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
			var dataAtr = source.data("modelKey");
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

		onPressMoreDesc: function(oEvent) {
			var mat = this._newMatModel.getDataItem();
			if (mat.OtherDescri) {
				let moreDescri = JSON.parse(mat.OtherDescri);
				this._newMatModel.setDescriptions(moreDescri ? moreDescri : this._getInitOtherDesc());
			} else {
				this._newMatModel.setDescriptions(this._getInitOtherDesc());
			}
			if (this._oDescDial) {
				this._oDescDial.open();
			} else {
				Fragment.load({ type: "XML", name: "wema.mdmmat.component.share.matDescCr", controller: this }).then(function(oDialog) {
					this._oDescDial = oDialog;
					this.getView().addDependent(oDialog);
					oDialog.open();
				}.bind(this));
			}	
		},

		onCloseMoreDescDial: function(oEvent) {
			this._oDescDial.close();
			var mat = this._newMatModel.getDataItem();
			let otherDesc = this._newMatModel.getDescriptions();
			mat.OtherDescri = JSON.stringify(otherDesc);
			this._newMatModel.setDataItem(mat);
		},

		onPressDelVal: function(oEvent) {
			let pathVal = oEvent.getSource().data("pathValue");
			if (pathVal) {
				let data = this._newMatModel.getDataItem();
				if (data[pathVal]) {
					data[pathVal] = "";
					this._newMatModel.setDataItem(data);
				}
			}
		},

		onHlpLoadCreate: function(oData) {
			const hlpKey = this._getHlpCrtKey();
			this._hlpDataObj.setKeyAsLoaded(hlpKey.keyHlp);
			if (oData.results && oData.results.length > 0) {
				this._hlpDataObj.addNewItemJsonFromRequest(hlpKey.path, oData.results[0].Hlpjson);
				var classData = this._hlpDataObj.getModel().getProperty(hlpKey.pathCls);
				if (classData) {
					try {
						var parseClassData = JSON.parse(classData);
						this._hlpDataObj.getModel().setProperty(hlpKey.pathCls, parseClassData);
						this._storeJsonClas(parseClassData, hlpKey.keyStore);
					} catch (e) { }						
				}				
			}
			this.onProcessAfterHlpCrt();
			BusyIndicator.hide();
		},

		onProcessAfterHlpCrt: function(data) {

		},

		_init: function(keyCase, keyProc, route) {
			this._oDataModel = this.oModel = this.getOwnerComponent().getModel();
			this.getView().setModel(this.oModel);

			this.oModelHelp = this.getOwnerComponent().getModel("hlpview");
			this.getView().setModel(this.oModelHelp, "hlpview");

			this._spezModel = new JSONModel({ });
			this._spezModel.setSizeLimit(10000);
			this.getView().setModel(this._spezModel, "cuSpez");

			this._modelFlt = new JSONModel({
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
			});
			this._modelFlt.setSizeLimit(1000);
			this.getView().setModel(this._modelFlt, "flt");
						
			this._formatterBc = new FormatterBc();
			
			this._storeData = KeyStoreSrv.getInstance();

			this._clsHelper = new ClsHelper();
			this._flatStruc = { };
				
			this._loadHelpData( );
				
			this._dialogWorkflow;
			
			this._newMatModel = this._getInitModel(keyCase, keyProc);
			
			this._initRouterObject();
			this._routerObj.attachRouteMatched(route, this, this.onRouteMatched);
		},

		_processHelpCrt: function() {
			const hlpKey = this._getHlpCrtKey();
			if (this._hlpDataObj.isKeyLoaded(hlpKey.keyHlp) === false) {
				this.oModelHelp.read(this._getHelpCrtPath(), {
					success: this.onHlpLoadCreate.bind(this),
					error: this.onError.bind(this)
				});
				BusyIndicator.show(0);
			}
		},

		_getInitOtherDesc: function() {
			return {
				DE: { Langu: "DE", MatDescri: "" },
				FR: { Langu: "FR", MatDescri: "" },
				ES: { Langu: "ES", MatDescri: "" },
				UK: { Langu: "UK", MatDescri: "" }, 
				RU: { Langu: "RU", MatDescri: "" },
			}
		},
				
		_dialogCallbackSend: function() {
			
		},	
		
		_dialogCallbackClose: function() {
			
		},
		
		_setDialogWorkflow: function() {
			var newData = this._newMatModel.bcGetDataItem();
			DialogWorkflowSrv.getInstance().initWorkflowObj(
					null, 
					this._oDataModel, 
					this._dialogCallbackSend.bind(this), 
					this._dialogCallbackClose.bind(this),
					newData.material.Refdocid,
					newData.material,
					"MA"
			);
		},
		
		_checkFieldsHasError: function(caseName) {
			return this._newMatModel.bcCheckData();
		}
		
	});
});
