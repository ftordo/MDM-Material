sap.ui.define([
	"wema/bc/component/js/view/wdBcView"
], function (BaseObject) {
	"use strict";

	return BaseObject.extend("wema.mdmmat.src.js.base.baseView", {
		
		constructor: function(viewObject) {
			if (BaseObject.prototype.constructor) {
				BaseObject.prototype.constructor.call(this, viewObject);
			}
		}

	});

});