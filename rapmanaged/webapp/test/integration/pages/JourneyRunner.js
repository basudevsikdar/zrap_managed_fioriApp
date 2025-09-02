sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"rapmanaged/test/integration/pages/ZC_BDS_TRAVELList",
	"rapmanaged/test/integration/pages/ZC_BDS_TRAVELObjectPage"
], function (JourneyRunner, ZC_BDS_TRAVELList, ZC_BDS_TRAVELObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('rapmanaged') + '/index.html',
        pages: {
			onTheZC_BDS_TRAVELList: ZC_BDS_TRAVELList,
			onTheZC_BDS_TRAVELObjectPage: ZC_BDS_TRAVELObjectPage
        },
        async: true
    });

    return runner;
});

