sap.ui.define([
    "sap/ui/core/UIComponent",
    "mrt/shellplugin/model/models",
    "sap/m/Dialog",
    "sap/m/Button",
    "sap/m/Text"
], (UIComponent, models, Dialog, Button, Text) => {
    "use strict";

    return UIComponent.extend("mrt.shellplugin.Component", {
        metadata: {
            manifest: "json",
            interfaces: [
                "sap.ui.core.IAsyncContentCreation"
            ]
        },


        init() {
            UIComponent.prototype.init.apply(this, arguments);
            this.setModel(models.createDeviceModel(), "device");
            this.getRouter().initialize();

            this._getRenderer().then((oRenderer) => {
                oRenderer.addHeaderEndItem({
                    icon: "sap-icon://add",
                    tooltip: "Add bookmark",
                    press: () => {
                        const oDialog = new Dialog({
                            title: "What's new",
                            content: new Text({ text: "Hello from shell plugin!" }),
                            beginButton: new Button({
                                text: "OK",
                                press: () => oDialog.close()
                            }),
                            afterClose: () => oDialog.destroy()
                        });
                        oDialog.open();
                    }
                }, true, false);
                this._updateNavIcons();
            });
        },

        _getRenderer() {
            var oRenderer = sap.ushell.Container.getRenderer("fiori2");
            return (oRenderer && typeof oRenderer.then === "function") ? oRenderer : Promise.resolve(oRenderer);
        },

        _getNavList() {
            try {
                const oNavList = sap.ui.getCore().byId("__list0"); // your NavigationList ID
                if (!oNavList) {
                    console.warn("NavigationList control not found");
                    return null;
                }
                return oNavList.getItems ? oNavList.getItems() : [];
            } catch (err) {
                console.error("Error retrieving NavigationList items", err);
                return null;
            }
        },

        _updateNavIcons() {
            const aItems = this._getNavList();
            if (!aItems) return;

            const _updateItem = (oItem) => {

                const sText = oItem.getText();
                switch (sText) {
                    case "Cool Space":
                        oItem.setIcon("sap-icon://customer-and-contacts"); break;
                    case "Cool Space 2":
                        oItem.setIcon("sap-icon://product"); break;
                    case "Cool Space 4":
                        oItem.setIcon("sap-icon://supplier"); break;
                    default:
                        oItem.setIcon("sap-icon://document"); break;
                }

                console.log(`Updated icon for "${sText}" to "${oItem.getIcon()}"`);

                if (oItem.getItems && oItem.getItems().length > 0) {
                    oItem.getItems().forEach(_updateItem);
                }
            };

            aItems.forEach(_updateItem);
        }
    });
});