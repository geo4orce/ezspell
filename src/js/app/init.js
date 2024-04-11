console.log('1.1 - init.js is here');

import * as dom from 'js/app/dom';
import {footer} from 'js/app/footer';
import {getDebug} from 'js/inc/opt';

export const init = async () => {
    const DEBUG_MODE = await getDebug();
    console.debug('init :: init', DEBUG_MODE);
    dom.get('header-debug').textContent = DEBUG_MODE ? '(debug mode)' : ''; // mark debug mode

    // footer buttons
    footer();

    // tabs switching functionality
    // @TODO: would be nice to have a simple app here - consider something like svelte
    const page_button = dom.get('page_button');
    const user_button = dom.get('user_button');
    const cache_button = dom.get('cache_button');
    const anal_button = dom.get('anal_button');
    const page_tab = dom.get('page_tab');
    const user_tab = dom.get('user_tab');
    const cache_tab = dom.get('cache_tab');
    const anal_tab = dom.get('anal_tab');
    page_button.addEventListener('click', () => {
        dom.show(page_tab);
        dom.hide(user_tab);
        dom.hide(cache_tab);
        dom.hide(anal_tab);
        dom.select(page_button);
        dom.unselect(user_button);
        dom.unselect(cache_button);
        dom.unselect(anal_button);
    });
    user_button.addEventListener('click', () => {
        dom.hide(page_tab);
        dom.show(user_tab);
        dom.hide(cache_tab);
        dom.hide(anal_tab);
        dom.unselect(page_button);
        dom.select(user_button);
        dom.unselect(cache_button);
        dom.unselect(anal_button);
    });
    cache_button.addEventListener('click', () => {
        dom.hide(page_tab);
        dom.hide(user_tab);
        dom.show(cache_tab);
        dom.hide(anal_tab);
        dom.unselect(page_button);
        dom.unselect(user_button);
        dom.select(cache_button);
        dom.unselect(anal_button);
    });
    anal_button?.addEventListener?.('click', () => {
        dom.hide(page_tab);
        dom.hide(user_tab);
        dom.hide(cache_tab);
        dom.show(anal_tab);
        dom.unselect(page_button);
        dom.unselect(user_button);
        dom.unselect(cache_button);
        dom.select(anal_button);
    });

    // cache info tab refresh
    const cache_refresh_button = dom.get('cache_refresh');
    cache_refresh_button.addEventListener('click', () => {
        dom.hide(dom.first('#cache_button'));
        dom.hide(dom.first('#cache_note'));

        //inject('./js/tabCacheRefresh.js');
    });

    // main app (injected into the target page)
    inject('./js/tab.js');
};

// helpers below

const getActiveTab = async () => {
    const tab = await chrome.tabs.query({
        active: true,
        lastFocusedWindow: true,
    });

    return tab?.[0]; // a `tabs.Tab` instance
};

/**
 * Inject a js file into the active tab
 * @param file {string}
 */
const inject = async (file) => {
    const tab = await getActiveTab();

    // skip urls like "chrome://" to avoid extension error
    if (!tab?.id || tab.url?.startsWith('chrome://')) {
        console.warn('target tab is no good', tab);
        // @TODO: would be nice to show user something here - like "go to cr.org"
        return;
    }

    console.debug(`injecting file '${file}' into tab '${tab?.url}'`);

    try {
        const exe = await chrome.scripting.executeScript({
            target: {tabId: tab.id},
            files: [file],
        });
        console.log('injecting success', exe);
    } catch (e) {
        console.log('injecting failed');
    }

    // really nothing to return to be honest
};
