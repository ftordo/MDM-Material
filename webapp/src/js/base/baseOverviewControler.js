sap.ui.define([
	"wema/mdmmat/src/js/base/baseControler"
], function (Controller) {
	"use strict";

	return Controller.extend("wema.mdmmat.src.js.base.baseOverviewControler", {
		
		onPressTab: function(oEvent) {
			this._selTabKey = oEvent.getParameter("key");
		},

		onTabDataRecPur: function(oEvent) {
			this._modelFlt.setProperty("/cntResPur", oEvent.getParameter("count"));
		},
		
		onTabDataRecPap: function(oEvent) {
			this._modelFlt.setProperty("/cntResPap", oEvent.getParameter("count"));
		},
		
		onTabDataRecBoa: function(oEvent) {
			this._modelFlt.setProperty("/cntResBoa", oEvent.getParameter("count"));
		},
		
		onChangeMaxCountPur: function(oEvent) {
			let cnt = this._setAndGetMaxCount("/maxCntPur", oEvent.getParameter("newMax"));
			this._setHeaderTop(cnt, cnt, this._modelFlt.getProperty("/maxCntPap"), this._modelFlt.getProperty("/maxCntBoa"));
		},
		
		onChangeMaxCountPap: function(oEvent) {
			let cnt = this._setAndGetMaxCount("/maxCntPap", oEvent.getParameter("newMax"));
			this._setHeaderTop(this._modelFlt.getProperty("/maxCntPur"), cnt, this._modelFlt.getProperty("/maxCntBoa"));
		},
		
		onChangeMaxCountBoa: function(oEvent) {
			let cnt = this._setAndGetMaxCount("/maxCntBoa", oEvent.getParameter("newMax"));
			this._setHeaderTop(this._modelFlt.getProperty("/maxCntPur"), this._modelFlt.getProperty("/maxCntPap"), cnt);
		},

		_setAndGetMaxCount: function(actCntKey, cnt) {
			if (!cnt) {
				cnt = 100;
			}
			this._modelFlt.setProperty(actCntKey, cnt);
			this.oModel.setSizeLimit(cnt);
			return cnt;			
		},

		_setHeaderTop: function(cntPur, cntPap, cntBoa) {
			let header = { "zmatpurtop": "" + cntPur, "zmatpaptop": "" + cntPap, "zmatboatop": "" + cntBoa };
			this.oModel.setHeaders(header);
		},

		_getPage: function() {
			var content = this.getView().getContent();
			var back;
			if (content && content.length > 0) {
				back = content[0];
			}
			return back;
		},

		_getDataFromPressEvent: function(event) {
			var source = this._getSourceFromPressEvent(event);
			var item = source.getSelectedItem();
			var data = this._getDataFromElementCtx(item);
			this._setDataToSelItem(data);
			return data;
		},

		_getSourceFromPressEvent: function(evt) {
			var pressEvent = evt.getParameter("pressEvent");
			return pressEvent.getSource();
		},

		_getDataFromElementCtx: function(element) {
			var back;
			try {
				var ctx = element.getBindingContext();
				back = ctx.getModel().getObject(ctx.getPath());
			} catch (e) { }
			return back;			
		},

		_setDataToSelItem: function(dataSel) {
			var model = this.getView().getModel();
			model.setProperty("/selectedItem", dataSel);
		},

		_getDataFromElementCtx: function(element) {
			var back;
			try {
				var ctx = element.getBindingContext();
				back = ctx.getModel().getObject(ctx.getPath());
			} catch (e) { }
			return back;			
		}

	});

});