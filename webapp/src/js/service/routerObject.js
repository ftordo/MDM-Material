sap.ui.define([
	"sap/ui/base/Object"
], function(BaseObject) {
	/**
	 * This class is a singelton
	 *
	 * @class
	 * @public
	 * @author KBK0171
	 * @since 1.0
	 * @extends sap.ui.base.Object Documents the inheritance relationship.
	 * @name wema.mdmmat.src.js.service.routerObject
	 */

	var instanceOfService;
	var Service = BaseObject.extend("wema.mdmmat.src.js.service.routerObject", {
		constructor: function() {
			this._actTarget = this._getTargetObj();
		},
		
		setRouter: function(router) {
			this._router = router;
            if (this._router) {
                this._router.attachRouteMatched(this.routeMatched.bind(this));
            }         
		},

        routeMatched: function(oEvent) {
            this._actTarget.target = oEvent.getParameter("name");
            this._actTarget.routeObj = oEvent.getParameter("arguments");
        },

        attachRouteMatched: function(route, context, callback) {
            if (this._router) {
                this._router.getRoute(route).attachMatched(callback, context);
            }
        },

        navBack: function(objData) {
            this._navTo(this._getStepBackRouteFromAct(), objData);
        },

        /**
         * Overview
         */

        navToOverviewDetail: function() {
            this._navTo("overview", {});
        },

        navToOverviewDetailRead: function() {
            this._navTo("overviewread", {});
        },

        navToOverviewApproval: function() {
            this._navTo("apprMatOver", {});
        },

        navToOverviewRequest: function() {
            this._navTo("reqMatOver", {});
        },

        /**
         * Detail
         */
        navToPurchaseDetail: function(objDet) {
            this._navTo("detailPurUpd", objDet);
        },

        navToPurchaseDetailRead: function(objDet) {
            this._navTo("detailPur", objDet);
        },

        navToBoardDetail: function(objDet) {
            this._navTo("detailBoaUpd", objDet);
        },

        navToBoardDetailRead: function(objDet) {
            this._navTo("detailBoa", objDet);
        },

        navToPaperDetail: function(objDet) {
            this._navTo("detailPapUpd", objDet);
        },

        navToPaperDetailRead: function(objDet) {
            this._navTo("detailPap", objDet);
        },


        /**
         * Create & Update
         */
        navToPurchaseCreate: function(objDet) {
            this._navTo("createPur", objDet);
        },

        navToPurchaseUpdate: function(objDet) {
            this._navTo("updatePur", objDet);
        },

        navToBoardCreate: function() {
            this._navTo("createBoa", {});
        },

        navToPaperCreate: function() {
            this._navTo("createPap", {});
        },

        /**
         * Approval (approver/requester)
         */
        navToPurchaseApproval: function(objDet) {
            this._navTo("reqMatPurch", objDet);
        },

        navToPurchaseApprovalRead: function(objDet) {
            this._navTo("reqMatPurchR", objDet);
        },

        navToPurchaseApprovalUpd: function(objDet) {
            this._navTo("reqMatPurchUpd", objDet);
        },

        navToPurchaseApprovalUpdRead: function(objDet) {
            this._navTo("reqMatPurchRUpd", objDet);
        },

        navToBoardApprovalUpd: function(objDet) {
            this._navTo("reqMatBoardUpd", objDet);
        },

        navToBoardApprovalUpdRead: function(objDet) {
            this._navTo("reqMatBoardRUpd", objDet);
        },

        navToBoardApproval: function(objDet) {
            this._navTo("reqMatBoard", objDet);
        },

        navToBoardApprovalRead: function(objDet) {
            this._navTo("reqMatBoardR", objDet);
        },

        navToPaperApproval: function(objDet) {
            this._navTo("reqMatPaper", objDet);
        },

        navToPaperApprovalRead: function(objDet) {
            this._navTo("reqMatPaperR", objDet);
        },

        navToPaperApprovalUpd: function(objDet) {
            this._navTo("reqMatPaperUpd", objDet);
        },

        navToPaperApprovalUpdRead: function(objDet) {
            this._navTo("reqMatPaperRUpd", objDet);
        },

        /**
         * Request (show difference)
         */
        navToPurchaseRequest: function(objDet) {
            this._navTo("requestPur", objDet);
        },

        navToPurchaseRequestRead: function(objDet) {
            this._navTo("requestPurRead", objDet);
        }, 
        
        navToPurchaseRequestApr: function(objDet) {
            this._navTo("requestPurAprCrt", objDet);
        },

        navToPurchaseRequestAprRead: function(objDet) {
            this._navTo("requestPurAprRCrt", objDet);
        },

        navToPurchaseRequestAprUpd: function(objDet) {
            this._navTo("requestPurAprUpd", objDet);
        },

        navToPurchaseRequestAprUpdRead: function(objDet) {
            this._navTo("requestPurAprRUpd", objDet);
        },

        navToPaperRequest: function(objDet) {
            this._navTo("requestPap", objDet);
        },

        navToPaperRequestRead: function(objDet) {
            this._navTo("requestPapRead", objDet);
        },

        navToPaperRequestApr: function(objDet) {
            this._navTo("requestPapAprCrt", objDet);
        },

        navToPaperRequestAprRead: function(objDet) {
            this._navTo("requestPapAprRCrt", objDet);
        },

        navToPaperRequestAprUpd: function(objDet) {
            this._navTo("requestPapAprUpd", objDet);
        },

        navToPaperRequestAprUpdRead: function(objDet) {
            this._navTo("requestPapAprRUpd", objDet);
        },        

        navToBoardRequest: function(objDet) {
            this._navTo("requestBoa", objDet);
        },

        navToBoardRequestRead: function(objDet) {
            this._navTo("requestBoaRead", objDet);
        },                          
        
        navToBoardRequestApr: function(objDet) {
            this._navTo("requestBoaAprCrt", objDet);
        },

        navToBoardRequestAprRead: function(objDet) {
            this._navTo("requestBoaAprRCrt", objDet);
        },

        navToBoardRequestAprUpd: function(objDet) {
            this._navTo("requestBoaAprUpd", objDet);
        },

        navToBoardRequestAprUpdRead: function(objDet) {
            this._navTo("requestBoaAprRUpd", objDet);
        },

        _getStepBackRouteFromAct: function() {
            let backRoute = "";

            switch (this._actTarget.target) {
                case "detailPurUpd":
                case "detailBoaUpd":
                case "detailPapUpd":
                case "createPap":
                case "createBoa":
                    backRoute = "overview";
                    break;
                case "detailPap":
                case "detailBoa":
                case "detailPur":
                    backRoute = "overviewread";
                    break;             
                case "reqMatBoardR":
                case "reqMatPaperR":
                case "reqMatBoardRUpd":
                case "reqMatPaperRUpd": 
                case "reqMatPurchR":
                case "reqMatPurchRUpd":
                    backRoute = "reqMatOver";
                    break;
                case "reqMatPurchUpd":
                case "reqMatPurch":
                case "reqMatPaperUpd":
                case "reqMatPaper":
                case "reqMatBoardUpd":
                case "reqMatBoard":
                    backRoute = "apprMatOver";
                    break;
                case "updateBoa":
                case "requestBoa":
                    backRoute = "detailBoaUpd";
                    break;
                case "requestBoaRead":
                    backRoute = "detailBoa";
                    break;
                case "requestBoaAprUpd":
                    backRoute = "reqMatBoardUpd";
                    break;
                case "requestBoaAprRUpd":
                    backRoute = "reqMatBoardRUpd";
                    break;
                case "requestBoaAprRCrt":
                    backRoute = "reqMatBoardR";
                    break;
                case "requestBoaAprCrt":
                    backRoute = "reqMatBoard";
                    break;
                case "updatePap":
                case "requestPap":
                    backRoute = "detailPapUpd";
                    break;
                case "requestPapRead":
                    backRoute = "detailPap";
                    break;
                case "requestPapAprUpd":
                    backRoute = "reqMatPaperUpd";
                    break;
                case "requestPapAprRUpd":
                    backRoute = "reqMatPaperRUpd";
                     break;
                case "requestPapAprRCrt":
                    backRoute = "reqMatPaperR";
                    break;
                case "requestPapAprCrt":
                    backRoute = "reqMatPaper";
                    break;
                case "requestPur":
                case "updatePur":
                case "createPur":
                    backRoute = "detailPurUpd";
                    break;
                case "requestPurRead":
                    backRoute = "detailPur";
                    break;
                case "requestPurAprCrt":
                    backRoute = "reqMatPurch";
                    break;
                case "requestPurAprUpd":
                    backRoute = "reqMatPurchUpd";
                    break;
                case "requestPurAprRUpd":
                    backRoute = "reqMatPurchRUpd";
                    break;
                case "requestPurAprRCrt":
                    backRoute = "reqMatPurchR";
                    break;
                default:
                    break;
            }

            return backRoute;
        },

        _getTargetObj: function(){
            return { routeObj: {}, target: "" };
        },
		
		_navTo: function(route, obj) {
            if (this._router && route != "") {
                this._router.navTo(route, obj);
            }
		}
	});

	return {
		getInstance: function() {
			if (!instanceOfService) {
				instanceOfService = new Service();
			}
			return instanceOfService;
		}
	};

});