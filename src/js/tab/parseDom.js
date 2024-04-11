import endsWith from 'lodash/endsWith';
import includes from 'lodash/includes';
import map from 'lodash/map';
import uniq from 'lodash/uniq';

export const parseDocument = () => {
    const carsApi = getCarsApi();
    const productsApi = getProductsApi();
    const ec = getEc();
    const env = getEnv();
    const gnav = getGnav();
    const mfa = getMfa();
    const port = getPort();
    const svc = getSvc();
    const template = getTemplate();
    const url = document.location.href;

    return {
        backendEnv: (env && ` (${env})`) + (port && ` - ${port}`),
        carsApi,
        productsApi,
        ec,
        gnav,
        mfa,
        ok: !!env, // indicate whether this is a good page even, if false - error screen will be shown instead
        svc,
        template,
        url,
    };
};

/**
 * Instead of calling the /bin/userinfo - simply parse the cookie :-)
 */
export const parseUserInfo = () => {
    const cookie = document?.cookie?.split('; userInfo=')?.[1];
    if (!cookie) {
        return null; // not logged in
    }
    const products = cookie.split(';')?.[0]?.split('&');

    // @TODO: maybe this can be done more gracefully with lodash?
    const user = {}
    products.map(i => {
        const [key, value] = i.split('=');
        user[key] = value;
    });

    return user;
};

/**
 * Simple helper to parse local URLs
 */
export const parseUrl = () => {
    const a = document.createElement('a');
    a.href = document.location.href;

    return {
        host: a.hostname, // "www.consumerreports.org"
        path: a.pathname && a.pathname.replace(/^([^/])/, '/$1'), // "/cro/index.htm"
        port: a.port,
        protocol: a.protocol && a.protocol.replace(':', ''), // "https"
        query: a.search,
        source: a.href, // "https://www.consumerreports.org/cro/index.htm"
    };
};

/**
 * Guess env.
 * WARNING: If this does not resolve, then page is considered **non-CR**!
 * @return {string}
 */
export const getEnv = () => {
    const url = parseUrl();

    // UNKNOWN
    if (!url.host) {
        return '';
    }

    // stage 2
    if (endsWith(url.host, 'stage2\.consumerreports\.org')) {
        return 'STAGE2';
    }

    // stage 1
    if (endsWith(url.host, 'stage\.consumerreports\.org')) {
        return 'STAGE'; // bug or other service, e.g. svc.stage.consumerreports.org
    }

    // web (marketing?)
    if (endsWith(url.host, 'web\.consumerreports\.org')) {
        return 'WEB-PROD';
    }

    // cr.org
    if (endsWith(url.host, 'cr\.org')) {
        return 'SHORT'; // bug?
    }

    // local
    const rLocal = new RegExp('^((drs|mac|local)[^\.]*)\.crinfra\.net$');
    if (rLocal.test(url.host)) {
        return 'LOCAL';
    }

    // QA
    const rQa = new RegExp('^(hat-content-[^\.]*)\.crinfra\.net$');
    if (rQa.test(url.host)) {
        return 'QA-Varnish';
    }

    // QA
    const rQaDirect = new RegExp('^(hat-[^\.]*)\.crinfra\.net$');
    if (rQaDirect.test(url.host)) {
        return 'QA-Direct';
    }

    // crinfra catchall
    // https://inventory-dev6.crinfra.net/cars/inventory/search/
    const rCrinfra = new RegExp('^(.+)\.crinfra\.net$');
    const rCrinfraMatch = url.host.match(rCrinfra);
    if (rCrinfraMatch && rCrinfraMatch[1]) {
        return rCrinfraMatch[1].toUpperCase();
    }

    // prod
    if (endsWith(url.host, 'consumerreports\.org')) {
        return 'PROD';
    }

    // jira, stash, etc.
    if (endsWith(url.host, 'consumer\.org')) {
        return 'CRNET';
    }

    console.log('Could not resolve env! So considering this page non-CR.');

    return '';
};

/**
 * Guess port (publish / author)
 * @return {string}
 */
export const getPort = () => {
    const url = parseUrl();

    if (includes(['4502', '45120'], url.port)) {
        return 'Author';
    }

    if (url.port === '4503') {
        return 'Publish';
    }

    if (url.port === '8010') {
        return 'DRS-Direct';
    }

    return '';
};

/**
 * @todo: this may be not the best way to retrieve a template?
 */
export const getTemplate = () => {
    const dom = document.documentElement.outerHTML;
    const rTemplate = new RegExp('clientlibs/page/[a-z-]+', 'g');
    let templates = dom.match(rTemplate) || [];
    templates = templates.map((t) => {
        return t.substr(16); // remove leading "clientlibs/page" from above
    });
    templates = uniq(templates);

    return templates.join(', ');
};

// cars-api
export const getCarsApi = () => {
    const dom = document.documentElement.outerHTML;
    let matches = dom.match(/cars-api\.[\w.]+/g);
    matches = uniq(matches);
    if (!matches) {
        return '';
    }
    matches = map(matches, (m) => {
        if (m === 'cars-api.consumerreports.org') {
            m += ' (PROD)';
        } else {
            m += ' (' + m.split('.')[1].toUpperCase() + ')';
        }

        return m;
    });

    return matches.join(', ');
};

// products-api
export const getProductsApi = () => {
    const dom = document.documentElement.outerHTML;
    let matches = dom.match(/products-api\.[\w.]+/g);
    matches = uniq(matches);
    if (!matches) {
        return '';
    }
    matches = map(matches, (m) => {
        if (m === 'products-api.consumerreports.org') {
            m += ' (PROD)';
        } else {
            m += ' (' + m.split('.')[1].toUpperCase() + ')';
        }

        return m;
    });

    return matches.join(', ');
};

// e-commerce host
export const getEc = () => {
    const dom = document.documentElement.outerHTML;
    const matches = dom.match(/<form action="([^"]+)"[^>]*class="gnav-sign-in__form[^"]*">/);
    if (!matches || !matches[1]) {
        return '';
    }
    const ec = matches[1].match(/\/([^\/]+\.(org|net))\//)[1];

    if (ec === 'secure.consumerreports.org') {
        return ec + ' (PROD)';
    } else if (ec === 'secure.stage.consumerreports.org') {
        return ec + ' (STAGE)';
    }

    return ec + ' (' + ec.split('.')[0].toUpperCase() + ')';
};

// global navigation
export const getGnav = () => {
    const dom = document.documentElement.outerHTML;
    const gnav = dom.match(/href="(.+)\/gnav-public\/(v[^\/]+)\/build\/gnav\.css"/);
    if (!gnav) {
        return '';
    }

    return `${gnav[2]} via ${gnav[1]}`;
};

// svc (geocode API)
export const getSvc = () => {
    const dom = document.documentElement.outerHTML;
    const match = dom.match(/GEO_API_BASE":"([^"]+)"/);
    if (!match || !match[1]) {
        return '';
    }

    return match[1].replace(/\\/g, '');
};

// MFA
export const getMfa = () => {
    const dom = document.documentElement.outerHTML;
    const match = dom.match(/MEMBERSHIP_FEATURES_API_DOMAIN":"([^"]+)"/);
    if (!match || !match[1]) {
        return '';
    }
    const mfa = match[1].split('/').pop();
    if (mfa === 'mfa.consumerreports.org') {
        return mfa + ' (PROD)';
    }

    return mfa;
};
