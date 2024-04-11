// This JS is parsed by browser window when extension's options modal is opened
console.log('options.js here');

import 'css/options.scss';
import {getDebug, setDebug} from 'js/inc/opt';

const debugChkBox = document.getElementById('debug');
// const statusMsg = document.getElementById('status');

const close_options = () => {
    console.debug('calling close_options');
    window.close();
};
document.getElementById('close').addEventListener('click', close_options);

const restore_options = async () => {
    console.debug('calling restore_options');
    const DEBUG_MODE = await getDebug();
    // statusMsg.textContent = 'DEBUG MODE IS CURRENTLY: ' + JSON.stringify(DEBUG_MODE);
    debugChkBox.checked = !!DEBUG_MODE;
};
document.addEventListener('DOMContentLoaded', restore_options);

// Saves options to chrome.storage
const save_options = async () => {
    console.log('calling save_options', debugChkBox.checked);
    setDebug(debugChkBox.checked);
    close_options();
};
document.getElementById('save').addEventListener('click', save_options);
