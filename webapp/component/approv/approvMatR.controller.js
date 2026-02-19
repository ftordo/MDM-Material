sap.ui.define([
	"wema/mdmmat/component/approv/approvMat.controller"
], function (Controller) {
	"use strict";

	return Controller.extend("wema.mdmmat.component.approv.approvMatR", {

		onInit: function () {
			this._init("reqMatOver");
		},
		
		onRouteMatched: function(oEvent) {
			this._loadInitData( );
		},
		
		onPressItem: function(oEvent) {
			var data = this._getDataFromPressEvent(oEvent);
			this._storeData.storeData("reqMatData", data);
			switch (this._selTabKey) {
				case "matpap":
					this._routerObj.navToPaperApprovalRead({ id : data.Reqid });
					break;
				case "matpur":
					if (data.Casetype === "CR") {
						this._routerObj.navToPurchaseApprovalRead({ id : data.Reqid });
					} 
					if (data.Casetype === "UP") {
						this._routerObj.navToPurchaseApprovalUpdRead({ id : data.Reqid });
					}					
					break;
				case "matboa":
					this._routerObj.navToBoardApprovalRead({ id : data.Reqid });
					break;		
			}					
		}
		
	});

});