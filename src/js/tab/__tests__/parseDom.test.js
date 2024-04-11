import {
    getCarsApi,
    getEc,
    getGnav,
    getMfa,
    getPort,
    getProductsApi,
    getSvc,
    getTemplate,
    parseUrl,
} from '../parseDom';

document.body.innerHTML = `
    <div>
        <link rel="stylesheet" href="//crcontentdev6cdn.crinfra.net/etc/designs/versioned-clientlibs/cr/clientlibs/page/franchisepage/css/9-1-12/franchisepage.css" type="text/css">
        <link rel="stylesheet" href="//crcontentdev6cdn.crinfra.net/etc/designs/cr/clientlibs/page/carsfranchisepage.css" type="text/css">
        <script type="text/javascript" src="//crcontentdev6cdn.crinfra.net/etc/designs/versioned-clientlibs/cr/clientlibs/page/franchisepage/js/9-0-34/franchisepage.js" defer="defer"></script>
        <script type="text/javascript" src="//crcontentdev6cdn.crinfra.net/etc/designs/cr/clientlibs/page/carsfranchisepage.js" defer="defer"></script>        

        <link rel="stylesheet" href="//globalnavigation.crinfra.net/gnav-public/v1.9.0/build/gnav.css" />
        <script>
            window.initStore = window.initStore || {};
            initStore.env = {
                "REPAIR_PAL_API_BASE":"https:\\/\\/repairpal.com\\/widget\\/8\\/",
                "DRS_CARS_API_BASE":"https:\\/\\/cars-api.stage.consumerreports.org\\/api\\/cars\\/",
                "DRS_CARS_API_VERSION":"v1",
                "DRS_CARS_API_V2_BASE":null,
                "DRS_CRT_API_API_KEY":null,
                "DRS_PRODUCTS_API_BASE":"https:\\/\\/products-api.consumerreports.org\\/api\\/products\\/v1\\/",
                "UNHAGGLE_API_HOST":"https:\\/\\/www.consumerreports.org",
                "UNHAGGLE_PREFIX":"\\/cars\\/unhaggle\\/msrp_ranges\\/",
                "UNHAGGLE_PRICING_INFO_URL":"http:\\/\\/consumerreports.unhaggle.com\\/cbp\\/v2\\/vehicle",
                "LEGACY_CDN_DOMAIN":"\\/\\/crcontentdev6.crinfra.net",
                "SITE_CATALYST":"cuglobaldev",
                "DRS_USER_INFO_URL":null,
                "BRIGHTCOVE_ID_PLAYER":"2ab51b8c-6ce0-4c90-beb2-9a8912cc085e",
                "BRIGHTCOVE_ID_ACCOUNT":"1078702682",
                "GEO_API_BASE":"\\/\\/www.consumerreports.org\\/bin\\/geocode",
                "EC_HANDSHAKE_DOMAIN":null,
                "TRUECAR_ENV":"https:\\/\\/consumerreports1.staging.truecardev.com",
                "TRUECAR_ACTIVE_CARS_ROUTE":"\\/cars\\/proxy\\/api\\/truecar-active-cars\\/",
                "EC_DOMAIN":"https:\\/\\/ecqdev3.crinfra.net",
                "CRO_PAYWALL_ANONYMOUS_TIER_URL":"\\/join",
                "CRO_MEMBERSHIP_CTA_BASE_DOMAIN":"https:\\/\\/www.consumerreports.org",
                "REVERSE_PROXY_DOMAIN":"https:\\/\\/crcontentdev6.crinfra.net",
                "CARS_INVENTORY_PROXY":"https:\\/\\/inventory-dev6.crinfra.net",
                "CRO_APP_API_DOMAIN":"https:\\/\\/api.consumerreports.org",
                "MEMBERSHIP_FEATURES_API_DOMAIN":"https:\\/\\/crmembershipweb1qa1.crinfra.net",
                "BLACKBOOK_API_HOST":"https:\\/\\/service.blackbookcloud.com",
                "FEEDINFO_HOST":"https:\\/\\/www.consumerreports.org",
                "EC_SUBSCRIBE_URL":"https:\\/\\/ecqdev3.crinfra.net\\/ec\\/cro\\/order.htm",
                "LINK_DOMAIN":"https:\\/\\/crcontentdev6.crinfra.net",
                "SHOPPING_API_DOMAIN":"https:\\/\\/products-api.qa.consumerreports.org",
                "SHOPPING_API_PATH":"\\/api\\/products\\/v1\\/cr\\/shopping-models",
                "INVENTORY_VEHICLE_DETAILS_URL_PREFIX":"\\/cars\\/inventory\\/vehicledetails\\/",
                "INVENTORY_SEARCH_RESULTS_URL_PREFIX":"\\/cars\\/inventory\\/search\\/",
                "INVENTORY_COMPARE_URL_PREFIX":"\\/cars\\/inventory\\/compare\\/",
                "CARS_GLOBAL_COMPARE_URL_PREFIX":"\\/cars\\/compare\\/",
                "CARS_INVENTORY_COMPARE_DATA_ROUTE":"\\/cars\\/inventory\\/compare-data\\/",
                "CARS_RATINGS_COMPARE_DATA_ROUTE":"\\/cars\\/ratings-data\\/",
                "CARS_TIRE_SIZES_DATA_ROUTE":"https:\\/\\/crcontentdev6.crinfra.net\\/products\\/tires\\/sizes",
                "CARS_INVENTORY_COMPARE_BASKET_KEY":"cars_inventory_compare_basket_store_v3.0",
                "CARS_GLOBAL_COMPARE_BASKET_KEY":"cars_global_compare_basket_store_v1.0"
            };
        </script>
        <form action="https://ecqdev3.crinfra.net/ec/login" method="post" name="login" class="gnav-sign-in__form__fieldset">
            <div class="gnav-sign-in__form__fieldset__input"><input type="text" placeholder="Username or Email" name="userName" /></div>
            <div class="gnav-sign-in__form__fieldset__input"><input type="password" placeholder="Password" name="password" /></div>
            <div class="gnav-sign-in__form__fieldset__remember"><input type="checkbox" id="gnav-sign-in-check-box" name="setAutoLogin" class="gnav-sign-in__form__fieldset__checkbox" checked="" /><label for="gnav-sign-in-check-box"><span></span>Remember Me</label></div>
            <div class="gnav-sign-in__form__fieldset__forgot">Forgot <a href="https://ecqdev3.crinfra.net/ec/account/forgot-username">username</a> or <a href="https://ecqdev3.crinfra.net/ec/account/forgot-password">password</a>?</div>
            <div class="gnav-clear"></div>
            <div class="gnav-sign-in__form__submit"><input type="submit" class="gnav-button gnav-filled" value="Sign In" /></div>
        </form>
    </div>
`;

test('parseUrl', () => {
    const result = parseUrl();

    expect(result).toMatchObject({
        host: 'localhost',
        path: '/',
        port: '',
        protocol: 'http',
        query: '',
        source: 'http://localhost/',
    });
});

test('getPort', () => {
    // not sure how to test this :-\
    expect(getPort()).toBe('');
});

test('getTemplate', () => {
    expect(getTemplate()).toBe('franchisepage, carsfranchisepage');
});

test('getCarsApi', () => {
    expect(getCarsApi()).toBe('cars-api.stage.consumerreports.org (STAGE)');
});

test('getProductsApi', () => {
    expect(getProductsApi())
        .toBe('products-api.consumerreports.org (PROD), products-api.qa.consumerreports.org (QA)');
});

test('getEc', () => {
    expect(getEc()).toBe('ecqdev3.crinfra.net (ECQDEV3)');
});

test('getGnav', () => {
    expect(getGnav()).toBe('v1.9.0 via //globalnavigation.crinfra.net');
});

test('getSvc', () => {
    expect(getSvc()).toBe('//www.consumerreports.org/bin/geocode');
});

test('getMfa', () => {
    expect(getMfa()).toBe('crmembershipweb1qa1.crinfra.net');
});
