sap.ui.define([
	"wema/bc/component/model/wdBcModel",
	"sap/ui/model/json/JSONModel"
], function (BaseObject, JSONModel) {
	"use strict";

	return BaseObject.extend("wema.mdmmat.src.js.model.baseModel", {
		
		constructor: function(viewObject, caseName) {
			if (BaseObject.prototype.constructor) {
				BaseObject.prototype.constructor.call(this, viewObject, caseName);
			} else {
				this._initbaseObj(viewObject, caseName);				
			}
		},
		
		bcInitModel: function() {
			if (BaseObject.prototype.bcInitModel) {
				BaseObject.prototype.bcInitModel.call(this);
			}
		},
		
		setDataItem: function(item) {
			var data  = this.bcGetDataItem();
			data.material = item;
			data.state = this._getInitialState();
			this.bcSetDataItem(data);
		},
		
		getDataItem: function() {
			var data  = this.bcGetDataItem();
			return data.material;			
		},
		
		setDataOver: function(itemArray) {
			this.bcSetDataOverview(itemArray);
		},
		
		initBaseObj: function(viewBcObj, caseName) {
			this._viewBcObj = viewBcObj;
			this._viewCase = caseName;
			this._model = new JSONModel({});
			this._viewBcObj.setModelToView(this._model, this._bcGetNameOfModelForView());
		},
		
		mapFromRequest: function(itemReq) {
			
		},
		
		checkSpecial: function(hlpMod) {
			var back = false;
			if (hlpMod) {
				back = this._checkSpecial(hlpMod);
			} else {
				back = true;
			}
			return back;
		},

		setDescriptions: function(arrayDesciptions) {
			let bcItem = this.bcGetDataItem();
			bcItem.descriptions = arrayDesciptions;
			this.bcSetDataItem(bcItem);
		},

		getDescriptions: function() {
			let bcItem = this.bcGetDataItem();
			return bcItem.descriptions;
		},

		_getModel: function() {
			return  { 
				material: this._getInitialData(),
				state: this._getInitialState(),
				reqfield: this._getInitialReqFld(),
				editfield: this._getInitialEditFld(),
				visifield: this._getInitialVisFld(),
				descriptions: []
			}
		},

		_bcInitCreateModel: function() {
			this.bcSetDataItem(this._getModel());
		},
		
		_bcInitDetailModel: function() {
			this.bcSetDataItem(this._getModel());
		},
		
		_bcInitOverviewModel: function() {
			
		},

		_bcInitUpdateModel: function() {
			this.bcSetDataItem(this._getModel());
		},
		
		_bcInitApprovelModel: function() {
			this.bcSetDataItem(this._getModel());
		},

		_bcInitApprovelModel: function() {
			this.bcSetDataItem(this._getModel());
		},

		_bcInitApprovelUpdModel: function() {
			this.bcSetDataItem(this._getModel());
		},

		_bcCheckData: function() {
			var back = false;			
			back = this._checkReqFieldVal();
			return back;
		},
		
		_checkSpecial: function() {
			return false;
		},
		
		_bcGetNameOfModelForView: function() {
			return "matModel";
		},
		
		_checkReqFieldVal: function() {
			var back = false;
			var data = this.bcGetDataItem();
			if (!data.reqfield || !data.material) {
				return back;
			}
			var attrNames = Object.getOwnPropertyNames(data.material);
			for (var i = 0; i < attrNames.length; i++) {
				try {
					if ( data.reqfield[attrNames[i]] === true && data.material[attrNames[i]] === "") {
						if (data.state && data.state[attrNames[i]]) {
							data.state[attrNames[i]] = "Error";
							back = true;
						}
					} else {
						if (data.state && data.state[attrNames[i]]) {
							data.state[attrNames[i]] = "None";
						}
					}
				} catch (e) {
					back = true;
				}				
			}
			this.bcSetDataItem(data);
			return back;
		},

		_convDate: function(jsDate) {
			return jsDate ? ( "" + jsDate.getFullYear() + "-" + ( jsDate.getMonth() + 1 ) + "-" + jsDate.getDate() ) : "";
		}

	});

});