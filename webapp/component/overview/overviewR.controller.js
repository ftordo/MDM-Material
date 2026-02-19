sap.ui.define([
	"wema/mdmmat/component/overview/overview.controller"
], function (Controller) {
	"use strict";

	return Controller.extend("wema.mdmmat.component.overview.overviewR", {

		/**
		 * Called when a controller is instantiated and its View controls (if available) are already created.
		 * Can be used to modify the View before it is displayed, to bind event handlers and do other one-time initialization.
		 * @memberOf wema.masterdata.component.create.view.overview
		 */
		onInit: function () {
			this._init("overviewread");
		},
		
		onRouteMatched: function(oEvent) {
			this._storeData.storeData("overviewPage", "overviewread");
		},
		
		onPressNew: function(oEvent) {
								
		},
		
		onPressItem: function(oEvent) {
			var data = this._getDataFromPressEvent(oEvent);
			this._routerObj.navToPurchaseDetailRead({ id : data.Id });
		},
		
		onPressItemToDetail: function(oEvent) {
			var tab = oEvent.getSource();
			var dataCtx = oEvent.getParameter("listItem").getBindingContext()
			var data = dataCtx.getModel().getProperty(dataCtx.getPath());

			switch (tab.data("key")) {
				case "board":
					this._routerObj.navToBoardDetailRead({ id : data.Id });
					break;			
				case "paper":
					this._routerObj.navToPaperDetailRead({ id : data.Id });
					break;
			}	
		}
	});

});