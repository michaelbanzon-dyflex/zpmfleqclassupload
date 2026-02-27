sap.ui.define([
    "./BaseController",
    "sap/ui/model/json/JSONModel",
    "../model/formatter",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/m/MessageToast"
], function (BaseController, JSONModel, formatter, Filter, FilterOperator, MessageToast) {
    "use strict";

    return BaseController.extend("zpmfleqclassupload.controller.View1", {

        formatter: formatter,

        /* =========================================================== */
        /* lifecycle methods                                           */
        /* =========================================================== */

        /**
         * Called when the worklist controller is instantiated.
         * @public
         */
        onInit: function () {
            // var oViewModel,
            // 	iOriginalBusyDelay,
            // 	oTable = this.byId("table");

            // // Put down worklist table's original value for busy indicator delay,
            // // so it can be restored later on. Busy handling on the table is
            // // taken care of by the table itself.
            // iOriginalBusyDelay = oTable.getBusyIndicatorDelay();
            // // keeps the search state
            // this._aTableSearchState = [];

            // // Model used to manipulate control states
            // oViewModel = new JSONModel({
            // 	worklistTableTitle : this.getResourceBundle().getText("worklistTableTitle"),
            // 	shareOnJamTitle: this.getResourceBundle().getText("worklistTitle"),
            // 	shareSendEmailSubject: this.getResourceBundle().getText("shareSendEmailWorklistSubject"),
            // 	shareSendEmailMessage: this.getResourceBundle().getText("shareSendEmailWorklistMessage", [location.href]),
            // 	tableNoDataText : this.getResourceBundle().getText("tableNoDataText"),
            // 	tableBusyDelay : 0
            // });
            // this.setModel(oViewModel, "worklistView");

            // // Make sure, busy indication is showing immediately so there is no
            // // break after the busy indication for loading the view's meta data is
            // // ended (see promise 'oWhenMetadataIsLoaded' in AppController)
            // oTable.attachEventOnce("updateFinished", function(){
            // 	// Restore original busy indicator delay for worklist's table
            // 	oViewModel.setProperty("/tableBusyDelay", iOriginalBusyDelay);
            // });

            var oViewModel = new JSONModel({
                backButtonVisible: false,
                nextButtonVisible: true,
                uploadButtonVisible: false,
                saveButtonVisible: false,
                errorMessage: ''
            });
            this.setModel(oViewModel, "worklistView");
            var oExcelModel = new JSONModel();
            this.setModel(oExcelModel, "excelModel");

        },

        /* =========================================================== */
        /* event handlers                                              */
        /* =========================================================== */

        /**
         * Triggered by the table's 'updateFinished' event: after new table
         * data is available, this handler method updates the table counter.
         * This should only happen if the update was successful, which is
         * why this handler is attached to 'updateFinished' and not to the
         * table's list binding's 'dataReceived' method.
         * @param {sap.ui.base.Event} oEvent the update finished event
         * @public
         */
        // onUpdateFinished : function (oEvent) {
        // 	// update the worklist's object counter after the table update
        // 	var sTitle,
        // 		oTable = oEvent.getSource(),
        // 		iTotalItems = oEvent.getParameter("total");
        // 	// only update the counter if the length is final and
        // 	// the table is not empty
        // 	if (iTotalItems && oTable.getBinding("items").isLengthFinal()) {
        // 		sTitle = this.getResourceBundle().getText("worklistTableTitleCount", [iTotalItems]);
        // 	} else {
        // 		sTitle = this.getResourceBundle().getText("worklistTableTitle");
        // 	}
        // 	this.getModel("worklistView").setProperty("/worklistTableTitle", sTitle);
        // },

        // /**
        //  * Event handler when a table item gets pressed
        //  * @param {sap.ui.base.Event} oEvent the table selectionChange event
        //  * @public
        //  */
        // onPress : function (oEvent) {
        // 	// The source is the list item that got pressed
        // 	this._showObject(oEvent.getSource());
        // },

        // /**
        //  * Event handler for navigating back.
        //  * We navigate back in the browser history
        //  * @public
        //  */
        // onNavBack : function() {
        // 	// eslint-disable-next-line sap-no-history-manipulation
        // 	history.go(-1);
        // },

        // onSearch : function (oEvent) {
        // 	if (oEvent.getParameters().refreshButtonPressed) {
        // 		// Search field's 'refresh' button has been pressed.
        // 		// This is visible if you select any master list item.
        // 		// In this case no new search is triggered, we only
        // 		// refresh the list binding.
        // 		this.onRefresh();
        // 	} else {
        // 		var aTableSearchState = [];
        // 		var sQuery = oEvent.getParameter("query");

        // 		if (sQuery && sQuery.length > 0) {
        // 			aTableSearchState = [new Filter("FunctionalLocation", FilterOperator.Contains, sQuery)];
        // 		}
        // 		this._applySearch(aTableSearchState);
        // 	}

        // },

        // /**
        //  * Event handler for refresh event. Keeps filter, sort
        //  * and group settings and refreshes the list binding.
        //  * @public
        //  */
        // onRefresh : function () {
        // 	var oTable = this.byId("table");
        // 	oTable.getBinding("items").refresh();
        // },

        // /* =========================================================== */
        // /* internal methods                                            */
        // /* =========================================================== */

        // /**
        //  * Shows the selected item on the object page
        //  * On phones a additional history entry is created
        //  * @param {sap.m.ObjectListItem} oItem selected Item
        //  * @private
        //  */
        // _showObject : function (oItem) {
        // 	this.getRouter().navTo("object", {
        // 		objectId: oItem.getBindingContext().getProperty("FunctionalLocation")
        // 	});
        // },

        // /**
        //  * Internal helper method to apply both filter and search state together on the list binding
        //  * @param {sap.ui.model.Filter[]} aTableSearchState An array of filters for the search
        //  * @private
        //  */
        // _applySearch: function(aTableSearchState) {
        // 	var oTable = this.byId("table"),
        // 		oViewModel = this.getModel("worklistView");
        // 	oTable.getBinding("items").filter(aTableSearchState, "Application");
        // 	// changes the noDataText of the list in case there are no filter results
        // 	if (aTableSearchState.length !== 0) {
        // 		oViewModel.setProperty("/tableNoDataText", this.getResourceBundle().getText("worklistNoDataWithSearchText"));
        // 	}
        // }
        handleUploadComplete: function (oEvent) {
            // Please note that the event response should be taken from the event parameters but for our test example, it is hardcoded.
            var sResponse = "File upload complete. Status: 200",
                iHttpStatusCode = parseInt(/\d{3}/.exec(sResponse)[0]),
                sMessage;

            if (sResponse) {
                sMessage = iHttpStatusCode === 200 ? sResponse + " (Upload Success)" : sResponse + " (Upload Error)";
                MessageToast.show(sMessage);
                this.onNextButtonPress();
            }
        },

        handleUploadPress: function () {
            var oFileUploader = this.byId("fileUploader");
            var oFile = oFileUploader.oFileUpload.files[0];
            var that = this;
            if (!oFileUploader.getValue()) {
                MessageToast.show("Choose a file first");
                return;
            }
            oFileUploader.checkFileReadable().then(function () {
                // oFileUploader.upload();
                that._import(oFile);
                that.onNextButtonPress();
            }, function (error) {
                MessageToast.show("The file cannot be read. It may have changed.");
            }).then(function () {
                oFileUploader.clear();
            });
        },

        handleTypeMissmatch: function (oEvent) {
            var aFileTypes = oEvent.getSource().getFileType();
            aFileTypes.map(function (sType) {
                return "*." + sType;
            });
            MessageToast.show("The file type *." + oEvent.getParameter("fileType") +
                " is not supported. Choose one of the following types: " +
                aFileTypes.join(", "));
        },

        handleValueChange: function (oEvent) {
            MessageToast.show("Press 'Upload File' to upload file '" +
                oEvent.getParameter("newValue") + "'");
        },

        onTabSelect: function (oEvent) {
            var selectedKey = oEvent.getParameters().selectedKey;
            this._setTabButtons(selectedKey);
        },

        onNextButtonPress: function (oEvent) {
            var uploadTabBar = this.getView().byId("uploadTabBar");
            var selectedKey = uploadTabBar.getSelectedKey();
            var nextKey;
            var that = this;

            if (selectedKey === "object") {
                nextKey = "upload";
            } else if (selectedKey === "upload") {
                nextKey = "details";
            } else if (selectedKey === "upload") {
                nextKey = "results";
            }

            this._setTabButtons(nextKey);
            uploadTabBar.setSelectedKey(nextKey);
        },

        onPreviousButtonPress: function (oEvent) {
            var uploadTabBar = this.getView().byId("uploadTabBar");
            var selectedKey = uploadTabBar.getSelectedKey();
            var prevKey;
            var that = this;

            if (selectedKey === "upload") {
                prevKey = "object";
            } else if (selectedKey === "details") {
                prevKey = "upload";
            } else if (selectedKey === "results") {
                prevKey = "details";
            }

            this._setTabButtons(prevKey);
            uploadTabBar.setSelectedKey(prevKey);
        },

        onSaveButtonPress: function (oEvent) {
            var i = 0;
            var itemsLength = this.getModel("excelModel").getData().items.length - 1;
            sap.ui.core.BusyIndicator.show(0); // Show busy indicator immediately
            var intervalId = setInterval(function () {
                if (i === itemsLength) {
                    clearInterval(intervalId);
                    sap.ui.core.BusyIndicator.hide(); // Hide busy indicator on success
                }
                this.processData(this.getModel("excelModel").getData().items[i], i);
                console.log("Index " + i + " done");
                i++;
            }.bind(this), 2000);

            var uploadTabBar = this.getView().byId("uploadTabBar");
            uploadTabBar.setSelectedKey("results");
            this._setTabButtons("results");
        },

        processData: function (value, index) {
            console.log("processData", value, index);
            var that = this;

            if (this.getModel("worklistView").getProperty("/labelFLEQ") === "Functional Location") {
                Promise.all([
                    this.setValuesFL(value, index),
                    this.readCharacteristicsFL(value),
                    this.readClassificationFL(value)
                ]).then(that.callFuncLoc.bind(that));
            }

            if (this.getModel("worklistView").getProperty("/labelFLEQ") === "Equipment") {
                Promise.all([
                    this.setValuesEQ(value, index),
                    this.readCharacteristicsEQ(value),
                    this.readClassificationEQ(value)
                ]).then(that.callEquipment.bind(that));
            }
        },

        setValuesFL: function (value, index) {
            console.log("setValuesFL");

            return new Promise(
                function (resolve, reject) {
                    resolve({
                        "Index": index,
                        "TransactionType": value['Transaction Type'],
                        "FunctionalLocation": value['Functional Location'],
                        "ClassType": value['Class Type'],
                        "Characteristic": value['Characteristic Name'],
                        "CharcValue": value['Characteristic Value'],
                        "CharcFromNumericValue": value['Characteristic Value']
                    });
                    reject();
                })
        },

        setValuesEQ: function (value, index) {
            console.log("setValuesEQ");

            return new Promise(
                function (resolve, reject) {
                    resolve({
                        "Index": index,
                        "TransactionType": value['Transaction Type'],
                        "Equipment": value['Equipment'],
                        "ClassType": value['Class Type'],
                        "Characteristic": value['Characteristic Name'],
                        "CharcValue": value['Characteristic Value'],
                        "CharcFromNumericValue": value['Characteristic Value']
                    });
                    reject();
                })
        },

        readCharacteristicsFL: function (value) {
            console.log("readCharacteristicsFL");
            var oCharacteristic = value['Characteristic Name'];
            return new Promise(
                function (resolve, reject) {
                    var oModelCharacteristics = new sap.ui.model.odata.v2.ODataModel("/sap/opu/odata/sap/API_CLFN_CHARACTERISTIC_SRV/");
                    oModelCharacteristics.read("/A_ClfnCharacteristicForKeyDate", {
                        success: function (oData, oResponse) {
                            // Handle successful data retrieval
                            resolve(oData);
                        },
                        error: function (oError) {
                            reject(oError);
                        },
                        filters: [new sap.ui.model.Filter("Characteristic", sap.ui.model.FilterOperator.EQ, oCharacteristic)],
                    });
                })
        },

        readCharacteristicsEQ: function (value) {
            console.log("readCharacteristicsEQ");
            var oCharacteristic = value['Characteristic Name'];
            return new Promise(
                function (resolve, reject) {
                    var oModelCharacteristics = new sap.ui.model.odata.v2.ODataModel("/sap/opu/odata/sap/API_CLFN_CHARACTERISTIC_SRV/");
                    oModelCharacteristics.read("/A_ClfnCharacteristicForKeyDate", {
                        success: function (oData, oResponse) {
                            // Handle successful data retrieval
                            resolve(oData);
                        },
                        error: function (oError) {
                            reject(oError);
                        },
                        filters: [new sap.ui.model.Filter("Characteristic", sap.ui.model.FilterOperator.EQ, oCharacteristic)],
                    });
                })
        },

        readClassificationFL: function (value) {
            console.log("readClassificationFL");
            var oCharacteristic = value['Characteristic Name'];
            var oClassName = value['Class Name'];
            return new Promise(
                function (resolve, reject) {
                    var oModelClassification = new sap.ui.model.odata.v2.ODataModel("/sap/opu/odata/sap/API_CLFN_CLASS_SRV/");
                    oModelClassification.read("/A_ClfnClassForKeyDate", {
                        success: function (oData, oResponse) {
                            if (oData.results.length > 0) {
                                oModelClassification.read("/A_ClfnClassCharcForKeyDate", {
                                    success: function (oData, oResponse) {
                                        // Handle successful data retrieval
                                        resolve(oData);
                                    },
                                    error: function (oError) {
                                        reject(oError);
                                    },
                                    filters: [new sap.ui.model.Filter("Characteristic", sap.ui.model.FilterOperator.EQ, oCharacteristic),
                                    new sap.ui.model.Filter("ClassInternalID", sap.ui.model.FilterOperator.EQ, oData.results[0].ClassInternalID),
                                    ],
                                });
                            } else {
                                resolve(oData);
                            }
                        },
                        error: function (oError) {
                            reject(oError);
                        },
                        filters: [new sap.ui.model.Filter("Class", sap.ui.model.FilterOperator.EQ, oClassName)],
                    });
                })
        },

        readClassificationEQ: function (value) {
            console.log("readClassificationEQ");
            var oCharacteristic = value['Characteristic Name'];
            var oClassName = value['Class Name'];
            return new Promise(
                function (resolve, reject) {
                    var oModelClassification = new sap.ui.model.odata.v2.ODataModel("/sap/opu/odata/sap/API_CLFN_CLASS_SRV/");
                    oModelClassification.read("/A_ClfnClassForKeyDate", {
                        success: function (oData, oResponse) {
                            if (oData.results.length > 0) {
                                oModelClassification.read("/A_ClfnClassCharcForKeyDate", {
                                    success: function (oData, oResponse) {
                                        // Handle successful data retrieval
                                        resolve(oData);
                                    },
                                    error: function (oError) {
                                        reject(oError);
                                    },
                                    filters: [new sap.ui.model.Filter("Characteristic", sap.ui.model.FilterOperator.EQ, oCharacteristic),
                                    new sap.ui.model.Filter("ClassInternalID", sap.ui.model.FilterOperator.EQ, oData.results[0].ClassInternalID),
                                    ],
                                });
                            } else {
                                resolve(oData);
                            }
                        },
                        error: function (oError) {
                            reject(oError);
                        },
                        filters: [new sap.ui.model.Filter("Class", sap.ui.model.FilterOperator.EQ, oClassName)],
                    });
                })
        },

        callFuncLoc: function (values) {
            console.log("callFuncLoc", values);
            var oFuncLocCreate = new Promise(
                function (resolve, reject) {
                    var oErrorMsg = {};
                    oErrorMsg.message = "";
                    if (values[1].results.length == 0) {
                        oErrorMsg.index = values[0].Index;
                        oErrorMsg.message = "Invalid Characteristic Name";
                        reject(oErrorMsg);
                    }
                    if (values[2].results.length == 0 && oErrorMsg.message == "") {
                        oErrorMsg.index = values[0].Index;
                        oErrorMsg.message = "Invalid Class Name";
                        reject(oErrorMsg);
                    }
                    if (values[1].results[0].CharcDataType === "NUM") {
                        values[0].CharcValue = '';
                    } else {
                        values[0].CharcFromNumericValue = 0;
                        if (values[0].CharcValue) {
                            values[0].CharcValue = values[0].CharcValue.toString();
                        }
                    }

                    var oModelFuncLoc = new sap.ui.model.odata.v2.ODataModel("/sap/opu/odata/sap/API_FUNCTIONALLOCATION/");
                    var oNewFuncLocChar = {
                        FunctionalLocation: values[0].FunctionalLocation.toString(),
                        ClassType: values[0].ClassType.toString(),
                        ClassInternalID: values[2].results[0].ClassInternalID.toString(),
                        CharcInternalID: values[2].results[0].CharcInternalID.toString(),
                        CharcValuePositionNumber: "001",
                        Characteristic: values[0].Characteristic.toString(),
                        CharcDataType: values[1].results[0].CharcDataType.toString(),
                        CharcFromNumericValue: values[0].CharcFromNumericValue,
                        CharcValue: values[0].CharcValue
                    };

                    console.log("oNewFuncLocChar", oNewFuncLocChar);
                    let csrfToken = oModelFuncLoc.getSecurityToken();
                    if (values[0].TransactionType === 'C') {
                        oModelFuncLoc.create("/Value", oNewFuncLocChar, {
                            headers: {
                                "X-CSRF-Token": csrfToken // Use the token obtained in the previous step
                            },
                            success: function (oData, oResponse) {
                                oResponse.index = values[0].Index;
                                resolve(oResponse);

                            }.bind(this),
                            error: function (oError) {
                                oError.index = values[0].Index;
                                reject(oError);
                            },
                        });
                    }
                    if (values[0].TransactionType === 'U') {
                        oModelFuncLoc.update("/Value(FunctionalLocation='" + oNewFuncLocChar.FunctionalLocation + "',ClassType='" + oNewFuncLocChar.ClassType +
                            "',CharcValuePositionNumber='001',CharcInternalID='" + oNewFuncLocChar.CharcInternalID + "')",
                            oNewFuncLocChar, {
                            headers: {
                                "X-CSRF-Token": csrfToken // Use the token obtained in the previous step
                            },
                            success: function (oData, oResponse) {
                                oResponse.index = values[0].Index;
                                resolve(oResponse);
                            }.bind(this),
                            error: function (oError) {
                                oError.index = values[0].Index;
                                reject(oError);
                            },
                        });
                    }
                    if (values[0].TransactionType === 'D') {
                        oModelFuncLoc.remove("/FunctionalLocationClass(FunctionalLocation='" + oNewFuncLocChar.FunctionalLocation +
                            "',ClassInternalID='" + oNewFuncLocChar.ClassInternalID + "',ClassType='" + oNewFuncLocChar.ClassType + "')", {
                            headers: {
                                "X-CSRF-Token": csrfToken // Use the token obtained in the previous step
                            },
                            success: function (oData, oResponse) {
                                oResponse.index = values[0].Index;
                                resolve(oResponse);
                            }.bind(this),
                            error: function (oError) {
                                oError.index = values[0].Index;
                                reject(oError);
                            },
                        });
                    }
                    if (values[0].TransactionType !== 'C' && values[0].TransactionType !== 'U' && values[0].TransactionType !== 'D') {
                        var oErrorMsg = {};
                        oErrorMsg.index = values[0].Index;
                        oErrorMsg.message = "Invalid Transaction Type";
                        reject(oErrorMsg);
                    }
                });
            oFuncLocCreate.then(function (result) {
                // Resolve callback.
                this.getModel("excelModel").setProperty("/items/" + result.index + "/Status", result.statusText);
                this.getModel("excelModel").setProperty("/items/" + result.index + "/Message", JSON.parse(result.headers[
                    'sap-message']).message);
                this.getView().byId("tableResults").setModel("excelModel");
                this.getView().byId("tableResults").getBinding("items").refresh();
                console.log("Success:", this.getModel("excelModel").getProperty("/items/" + result.index + "/"));
            }.bind(this), function (result) {
                // Reject callback.
                var oMessage = "";
                if (result.responseText !== undefined) {
                    oMessage = JSON.parse(result.responseText).error.message.value;
                }
                else {
                    oMessage = result.message;
                }
                this.getModel("excelModel").setProperty("/items/" + result.index + "/Status", result.statusText);
                this.getModel("excelModel").setProperty("/items/" + result.index + "/Message", oMessage);
                this.getView().byId("tableResults").setModel("excelModel");
                this.getView().byId("tableResults").getBinding("items").refresh();
                console.log("Fail:", this.getModel("excelModel").getProperty("/items/" + result.index + "/"));
            }.bind(this));
        },

        callEquipment: function (values) {
            console.log("callEquipment", values);
            var oEquipmentCreate = new Promise(
                function (resolve, reject) {
                    var oErrorMsg = {};
                    oErrorMsg.message = "";
                    if (values[1].results.length == 0) {
                        oErrorMsg.index = values[0].Index;
                        oErrorMsg.message = "Invalid Characteristic Name";
                        reject(oErrorMsg);
                    }
                    if (values[2].results.length == 0 && oErrorMsg.message == "") {
                        oErrorMsg.index = values[0].Index;
                        oErrorMsg.message = "Invalid Class Name";
                        reject(oErrorMsg);
                    }
                    if (values[1].results[0].CharcDataType === "NUM") {
                        values[0].CharcValue = '';
                    } else {
                        values[0].CharcFromNumericValue = 0;
                        if (values[0].CharcValue) {
                            values[0].CharcValue = values[0].CharcValue.toString();
                        }
                    }
                    var oModelEquipment = new sap.ui.model.odata.v2.ODataModel("/sap/opu/odata/sap/API_EQUIPMENT/");
                    var oNewEquipmentChar = {
                        Equipment: values[0].Equipment.toString(),
                        ClassType: values[0].ClassType.toString(),
                        ClassInternalID: values[2].results[0].ClassInternalID.toString(),
                        CharacteristicInternalID: values[2].results[0].CharcInternalID.toString(),
                        CharcValuePositionNumber: "001",
                        Characteristic: values[0].Characteristic.toString(),
                        CharcDataType: values[1].results[0].CharcDataType.toString(),
                        CharcFromNumericValue: values[0].CharcFromNumericValue,
                        CharcValue: values[0].CharcValue
                    };

                    console.log("oNewEquipmentChar", oNewEquipmentChar);
                    if (oNewEquipmentChar.ClassInternalID == '') {
                        var oErrorMsg = {};
                        oErrorMsg.index = values[0].Index;
                        oErrorMsg.message = "Invalid Class";
                        reject(oErrorMsg);
                    }
                    let csrfToken = oModelEquipment.getSecurityToken();
                    if (values[0].TransactionType === 'C') {
                        oModelEquipment.create("/EquipClassCharacteristicValue", oNewEquipmentChar, {
                            headers: {
                                "X-CSRF-Token": csrfToken // Use the token obtained in the previous step
                            },
                            success: function (oData, oResponse) {
                                oResponse.index = values[0].Index;
                                resolve(oResponse);

                            }.bind(this),
                            error: function (oError) {
                                oError.index = values[0].Index;
                                reject(oError);
                            },
                        });
                    }
                    if (values[0].TransactionType === 'U') {
                        oModelEquipment.update("/EquipClassCharacteristicValue(Equipment='" + oNewEquipmentChar.Equipment + "',ClassType='" + oNewEquipmentChar.ClassType +
                            "',CharcValuePositionNumber='001',CharacteristicInternalID='" + oNewEquipmentChar.CharacteristicInternalID + "')",
                            oNewEquipmentChar, {
                            headers: {
                                "X-CSRF-Token": csrfToken // Use the token obtained in the previous step
                            },
                            success: function (oData, oResponse) {
                                oResponse.index = values[0].Index;
                                resolve(oResponse);
                            }.bind(this),
                            error: function (oError) {
                                oError.index = values[0].Index;
                                reject(oError);
                            },
                        });
                    }
                    if (values[0].TransactionType === 'D') {
                        oModelEquipment.remove("/EquipmentClass(Equipment='" + oNewEquipmentChar.Equipment +
                            "',ClassInternalID='" + oNewEquipmentChar.ClassInternalID + "',ClassType='" + oNewEquipmentChar.ClassType + "')", {
                            headers: {
                                "X-CSRF-Token": csrfToken // Use the token obtained in the previous step
                            },
                            success: function (oData, oResponse) {
                                oResponse.index = values[0].Index;
                                resolve(oResponse);
                            }.bind(this),
                            error: function (oError) {
                                oError.index = values[0].Index;
                                reject(oError);
                            },
                        });
                    }
                    if (values[0].TransactionType !== 'C' && values[0].TransactionType !== 'U' && values[0].TransactionType !== 'D') {
                        var oErrorMsg = {};
                        oErrorMsg.index = values[0].Index;
                        oErrorMsg.message = "Invalid Transaction Type";
                        reject(oErrorMsg);
                    }
                });
            oEquipmentCreate.then(function (result) {
                // Resolve callback.
                this.getModel("excelModel").setProperty("/items/" + result.index + "/Status", result.statusText);
                this.getModel("excelModel").setProperty("/items/" + result.index + "/Message", JSON.parse(result.headers[
                    'sap-message']).message);
                this.getView().byId("tableResults").setModel("excelModel");
                this.getView().byId("tableResults").getBinding("items").refresh();
                console.log("Success:", this.getModel("excelModel").getProperty("/items/" + result.index + "/"));
            }.bind(this), function (result) {
                // Reject callback.
                var oMessage = "";
                if (result.responseText !== undefined) {
                    oMessage = JSON.parse(result.responseText).error.message.value;
                }
                else {
                    oMessage = result.message;
                }
                this.getModel("excelModel").setProperty("/items/" + result.index + "/Status", result.statusText);
                this.getModel("excelModel").setProperty("/items/" + result.index + "/Message", oMessage);   //JSON.parse(result.responseText).error.message.value);
                this.getView().byId("tableResults").setModel("excelModel");
                this.getView().byId("tableResults").getBinding("items").refresh();
                console.log("Fail:", this.getModel("excelModel").getProperty("/items/" + result.index + "/"));
            }.bind(this));
        },

        _sleep: function (ms) {
            return new Promise(resolve => setTimeout(resolve, ms));
        },

        _import: function (file) {
            var that = this;
            var excelData = {};
            if (file && window.FileReader) {
                var reader = new FileReader();
                reader.onload = function (e) {
                    var data = e.target.result;
                    var workbook = XLSX.read(data, {
                        type: 'binary'
                    });
                    workbook.SheetNames.forEach(function (sheetName) {
                        // Here is your object for every sheet in workbook
                        excelData = XLSX.utils.sheet_to_row_object_array(workbook.Sheets[sheetName]);

                    });
                    // Setting the data to the local model 
                    that.getModel("excelModel").setData({
                        items: excelData
                    });
                    that.getModel("excelModel").refresh(true);
                };
                reader.onerror = function (ex) {
                    console.log(ex);
                };
                reader.readAsBinaryString(file);
            }
        },

        _setTabButtons: function (selectedKey) {
            if (selectedKey === "object") {
                this.getModel("worklistView").setProperty("/nextButtonVisible", true);
                this.getModel("worklistView").setProperty("/backButtonVisible", false);
                this.getModel("worklistView").setProperty("/uploadButtonVisible", false);
                this.getModel("worklistView").setProperty("/saveButtonVisible", false);
            } else if (selectedKey === "upload") {
                this.getModel("worklistView").setProperty("/nextButtonVisible", false);
                this.getModel("worklistView").setProperty("/backButtonVisible", true);
                this.getModel("worklistView").setProperty("/uploadButtonVisible", true);
                this.getModel("worklistView").setProperty("/saveButtonVisible", false);
                var oRBGroup = this.getView().byId("GroupA");
                var oButtonSelectedIndex = oRBGroup.getSelectedIndex();
                if (oButtonSelectedIndex === 0) {
                    this.getModel("worklistView").setProperty("/labelFLEQ", "Functional Location");
                } else {
                    this.getModel("worklistView").setProperty("/labelFLEQ", "Equipment");
                }
            } else if (selectedKey === "details") {
                this.getModel("worklistView").setProperty("/nextButtonVisible", false);
                this.getModel("worklistView").setProperty("/backButtonVisible", true);
                this.getModel("worklistView").setProperty("/uploadButtonVisible", false);
                this.getModel("worklistView").setProperty("/saveButtonVisible", true);
            } else if (selectedKey === "results") {
                this.getModel("worklistView").setProperty("/nextButtonVisible", false);
                this.getModel("worklistView").setProperty("/backButtonVisible", false);
                this.getModel("worklistView").setProperty("/uploadButtonVisible", false);
                this.getModel("worklistView").setProperty("/saveButtonVisible", false);
            }
        }
    });
});