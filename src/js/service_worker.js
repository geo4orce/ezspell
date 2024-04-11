// This JS is injected to the background
console.log('100 - service_worker.bundle.js is here');

import {setLoaded, setValid} from 'js/store';

/**
 * Check whether Tab is valid
 * @TODO: the URL check is weak. Need to parse URL and check the hostname directly, not the entire string.
 *        E.g "bad.com/?crinfra.net" currently qualifies.
 * @param {chrome.tabs.Tab} tab
 * @returns {boolean}
 */
const checkTab = (tab) => {
    const tabId = tab?.id;
    if (!tabId) {
        return false;
    }

    const url = tab?.url;
    if (!url) {
        return false;
    }

    if (url.indexOf('consumerreports.org') > 0) {
        return true;
    }

    if (url.indexOf('crinfra.net') > 0) {
        return true;
    }

    return false;
}

const inject = async () => {
    console.debug('service_worker :: injecting start');
    const tabs = await chrome.tabs.query({active: true, lastFocusedWindow: true});
    const tab = tabs?.[0];
    const isValid = checkTab(tab);
    if (!isValid) {
        console.warn('service_worker :: tab no good', tab?.url);
        return;
    }
    //console.debug('service_worker :: injecting set valid true');
    setValid(true);
    await chrome.scripting.executeScript({
        target: {tabId: tab.id},
        files: ['js/tab.bundle.js'],
    });
    //console.debug('service_worker :: injecting set loaded true');
    setLoaded(true);
}

// page selected
chrome.tabs.onHighlighted.addListener(({tabIds}) => {
    //console.debug('service_worker :: page selected');
    setLoaded(false);
    setValid(false);
    inject();
});

// page refreshed
chrome.tabs.onUpdated.addListener((tabId, {status}) => {
    console.debug('service_worker :: page refreshing');
    setLoaded(false);
    setValid(false);
    if (status === 'complete') {
        console.debug('service_worker :: page refresh complete');
        inject();
    }
});
