import * as dom from './dom';
import {getDebug} from 'js/inc/opt';

export const footer = async () => {

    // OPTIONS
    const options_button = dom.get('options');
    options_button.addEventListener('click', () => {
        console.log(`options_button click`);
        if (chrome.runtime.openOptionsPage) {
            console.log(`options_button click openOptionsPage`);
            chrome.runtime.openOptionsPage();
        } else {
            console.log(`options_button click else`);
            // @TODO: probably never needed?
            window.open(chrome.runtime.getURL('options.html'));
        }
    });

    // ABOUT
    const about_button = dom.get('about');
    const ff = await getDebug();
    about_button.addEventListener('click', () => {

        const manifest = chrome.runtime.getManifest();
        // console.log('manifest is', manifest);
        // let's rely on manifest instead of package.json - because the app is already compiled

        const out = [
            'Version: ' + manifest.version,
            '',
            'Author: ' + manifest.author,
            'Designer: Roman Foxman',
            'Producer: Tom Baker',
            'Support: geo.artemenko@consumer.org',
        ].join("\n");
        alert(out); // @TODO: really? flashback to 1995
    });

};
