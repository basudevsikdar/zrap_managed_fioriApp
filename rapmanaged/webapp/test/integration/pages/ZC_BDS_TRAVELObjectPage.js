sap.ui.define(['sap/fe/test/ObjectPage'], function(ObjectPage) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ObjectPage(
        {
            appId: 'rapmanaged',
            componentId: 'ZC_BDS_TRAVELObjectPage',
            contextPath: '/ZC_BDS_TRAVEL'
        },
        CustomPageDefinitions
    );
});