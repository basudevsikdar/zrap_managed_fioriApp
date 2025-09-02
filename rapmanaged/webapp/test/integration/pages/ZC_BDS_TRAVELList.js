sap.ui.define(['sap/fe/test/ListReport'], function(ListReport) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ListReport(
        {
            appId: 'rapmanaged',
            componentId: 'ZC_BDS_TRAVELList',
            contextPath: '/ZC_BDS_TRAVEL'
        },
        CustomPageDefinitions
    );
});