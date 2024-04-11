// This JS is injected by popup.js into the browser
console.log('10 - tab.js is injected');

import {
    sendPage,
    sendUser,
} from 'js/tab/dispatchers';
import {fetchCache} from 'js/tab/fetchCache';
// import {injectListener, injectScript} from 'js/tab/inject';
import {
    parseDocument,
    parseUserInfo,
} from 'js/tab/parseDom';

// page info
const dom = parseDocument();
sendPage(dom);

// user info
const user = parseUserInfo();
sendUser(user);

// only do xhr calls if host is recognized
if (false && dom.ok) {
    fetchCache().then((payload) => {
        dispatch({
            action: 'cache',
            payload,
        });

        // this is only for backend which comes from headers now, not from the DOM
        dispatch({
            action: 'pageHeaders',
            payload: payload.pageHeaders,
        });
    });

    // injectListener();
    // injectScript();
}
