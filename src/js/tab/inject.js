import {dispatch} from 'js/app/dispatch';

const eventName = 'injectScriptEvent';

export const injectListener = () => {
    if (!document.listened) {
        document.listened = true; // singleton
        document.addEventListener(eventName, function (e) {
            // changes here require page refresh, because this listener is only attached once!
            const payload = e.detail;
            // console.log(payload);
            dispatch({
                action: 'anal',
                payload,
            });
        });
    }
};

export const injectScript = () => {
    // here we are inside the tab, but only have access to document
    var actualCode = `
        // here we are inside the tab, and have access to the global window!

        // using var instead of const because this can be injected more than once, and has no scope
        console.log('inside the tab, and have access to the global window!');
        var getData = () => {
            if (!window.s) {
                return {
                    error: 'failed to read window.s',
                };
            }

            const out = {
                account: window.s.account, // global window.s
                browserWidth: window.s.browserWidth, // 1680
                browserHeight: window.s.browserHeight, // 411
                cookieDomain: window.s.cookieDomain, // ".consumerreports.org"
                pageName: window.s.pageName, // "CRO:Cars:CarMaintenance&RepairGuide"
                // pageURL: window.s.pageURL, // "https://www.consumerreports.org/car-maintenance/car-maintenance-and-repair-guide/"
                resolution: window.s.resolution, // "2560x1440"
                server: window.s.server, // "www.consumerreports.org"
                visitorNamespace: window.s.visitorNamespace, // "consumersunion"
            };
            let eVar, prop, i = 0;
            for (; i < 1000; i++) {
                eVar = 'eVar' + i;
                prop = 'prop' + i;
                if (typeof window.s[eVar] !== 'undefined') {
                    out[eVar] = window.s[eVar];
                }
                if (typeof window.s[prop] !== 'undefined') {
                    out[prop] = window.s[prop];
                }
            }

            return out;
        };
        setTimeout(() => {
            const evt = document.createEvent('CustomEvent');
            evt.initCustomEvent('${eventName}', true, true, getData());
            document.dispatchEvent(evt);
        }, 500);
    `;
    // @TODO: no good - causes:
    // Refused to execute inline script because it violates the following Content Security Policy directive: "script-src 'self' 'wasm-unsafe-eval' 'inline-speculation-rules' http://localhost:* http://127.0.0.1:*". Either the 'unsafe-inline' keyword, a hash ('sha256-BKfYkx4OuCIdXhgGUQ5eZ+jDNsLmFMvhySw85kKOSwk='), or a nonce ('nonce-...') is required to enable inline execution.
    // thus suppressing for now
    console.log('suppressing analytics injection');
    return;

    const scr = document.createElement('script');
    scr.textContent = actualCode;
    (document.head || document.documentElement).appendChild(scr);
    scr.remove();
};
