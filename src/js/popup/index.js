// preload styles and images
import 'css/popup.scss';
import 'img/blob-excellent.svg';
import 'img/blob-fair.svg';
import 'img/blob-good.svg';
import 'img/blob-poor.svg';
import 'img/blob-very-good.svg';
import 'img/ic_slicer016.png';
import 'img/ic_slicer032.png';
import 'img/ic_slicer048.png';
import 'img/ic_slicer128.png';
import 'img/ic_slicer_logo.png';
import 'img/ic_slicer_logo@2x.png';
import 'img/ic_slicer_logo@3x.png';

// import js
import App from 'js/popup/App';
import mount from 'svelte-mounter';
//import {init} from 'js/app/init';
//import {reducers} from 'js/app/reducers';

console.debug('1 - popup/index.js is here');

// init app (svelte)
mount(App, 'app');

// reducers (message listeners)
//chrome.runtime.onMessage.addListener(reducers); // @TODO: would it be easier to send each reducer here separately, instead of a huge switch+case there?

// init app (old)
window.onload = () => {
    //init();
};
