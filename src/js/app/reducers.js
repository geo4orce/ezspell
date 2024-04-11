console.log('1.2 - reducers.js (app tabs) is here');

import * as dom from 'js/app/dom';
import filter from 'lodash/filter';
import {getDebug} from 'js/inc/opt';
import {
    PAGE_ACTION,
    USER_ACTION,
} from 'js/app/dispatch';

let DEBUG_MODE = false;

const setValue = (el, value) => {
    dom.set(el, value, DEBUG_MODE);
};

const hideValue = (el) => {
    dom.hide(el);
};

const pageReducer = (payload) => {
    dom.show(dom.first('#page_button'));
    setValue(dom.first('#carsApi'), payload.carsApi);
    setValue(dom.first('#productsApi'), payload.productsApi);
};

const userReducer = (payload) => {
    console.debug('userReducer', payload);
    dom.show(dom.first('#user_button'));
    if (!payload) {
        setValue(dom.first('#userinfo_tier'), 'ANONYMOUS');
        return;
    }
    setValue(dom.first('#userinfo_name'), `${payload.firstName} ${payload.lastName}`);
    setValue(dom.first('#userinfo_email'), decodeURIComponent(payload.email));
    setValue(dom.first('#userinfo_tier'), payload.tier);
};

/**
 * Reducers that act upon actions
 * @param action {string}
 * @param payload {any}
 * @param sender {object} sending tab
 */
export const reducers = ({action, payload}, sender) => {
    console.log('reducers triggered', action);
    // @TODO: it is recommended to check the value of `sender?.url` here to avoid injections

    // upon any action (even if no action) - remove the loading screen, and show page tab
    dom.hide(dom.first('#loading'));
    dom.show(dom.first('#page_tab'));

    switch (action) {
        case PAGE_ACTION:
            pageReducer(payload);
            break;
        case USER_ACTION:
            userReducer(payload);
            break;

            // deal with the "miss" screen
            if (!payload.ok) {
                setValue(dom.first('#miss'), `Seems like there's nothing to slice on <b>${url}</b>`);
                return;
            }

            // payload
            setValue(dom.first('#backendEnv'), payload.backendEnv);
            setValue(dom.first('#template'), payload.template);
            setValue(dom.first('#ec'), payload.ec);
            setValue(dom.first('#gnav'), payload.gnav);
            setValue(dom.first('#svc'), payload.svc);
            setValue(dom.first('#mfa'), payload.mfa);

            // note
            if (!DEBUG_MODE) {
                hideValue(dom.first('#page_note'));
                break;
            }
            const page_note = [];
            const incognito = sender.tab.incognito ? '(Incognito)' : '';
            page_note.push(`"${sender.tab.title}" ${incognito}`);
            page_note.push(`<a href="${sender.url}" target="_blank" title="Click to open in a new tab">${url}</a>`);
            setValue(dom.first('#page_note'), page_note.join('<br>'));
            break;

        case 'pageHeaders':
            if (!payload) {
                break;
            }
            setValue(dom.first('#backend'), payload['x-backend'] || 'Probably CQ');
            break;

        case 'anal':
            if (payload.error && !DEBUG_MODE) {
                return;
            }
            dom.show(dom.first('#anal_button'));

            const cfa = filter([payload.prop1, payload.prop2, payload.prop3, payload.prop4]).join(' / ');

            // payload
            setValue(dom.first('#anal_error'), payload.error);
            setValue(dom.first('#anal_account'), payload.account);
            setValue(dom.first('#anal_browserHeight'), payload.browserHeight);
            setValue(dom.first('#anal_browserWidth'), payload.browserWidth);
            setValue(dom.first('#anal_cfa'), cfa);
            setValue(dom.first('#anal_prop9'), payload.prop9);
            setValue(dom.first('#anal_cookieDomain'), payload.cookieDomain);
            setValue(dom.first('#anal_eVar58'), payload.eVar58);
            setValue(dom.first('#anal_eVar72'), payload.eVar72);
            setValue(dom.first('#anal_eVar75'), payload.eVar75);
            setValue(dom.first('#anal_eVar9'), payload.eVar9);
            setValue(dom.first('#anal_pageName'), payload.pageName);
            setValue(dom.first('#anal_resolution'), payload.resolution);
            setValue(dom.first('#anal_server'), payload.server);
            setValue(dom.first('#anal_visitorNamespace'), payload.visitorNamespace);
            break;

        case 'cache':
            dom.show(dom.first('#cache_button'));

            // payload
            setValue(dom.first('#cache_status'), payload.status);
            setValue(dom.first('#cache_age'), payload.age);
            setValue(dom.first('#cache_key'), payload.key);
            setValue(dom.first('#cache_node'), payload.node);
            setValue(dom.first('#cache_hits'), payload.hits);

            // note
            if (!DEBUG_MODE) {
                hideValue(dom.first('#cache_note'));
                break;
            }
            setValue(dom.first('#cache_note'), `Resolved via a separate call in ${payload.time}.`);
            break;

        default:
            console.log(`Unrecognized action "${action}"`);
    }

};
