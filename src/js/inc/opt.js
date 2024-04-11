/**
 * @TODO: this file is probably not going to be needed any more
 * This is a util to work with local storage
 * @link: https://chrome.google.com/webstore/detail/storage-area-explorer/ocfjjjjhkpapocigimmppepjgfdecjkb
 */
console.debug('4 - opt.js is here, from webpack provide');

const manifest = chrome.runtime.getManifest();
const STORE_KEY = `${manifest.name}-${manifest.version}`;

const DEBUG_MODE = 'DEBUG_MODE';
export const getDebug = async () => await get(DEBUG_MODE);
export const setDebug = (value) => set(DEBUG_MODE, value); // can be made async, if ever needed

//const URL = 'URL';
//export const getUrl = async () => await get(URL);
//export const setUrl = (value) => set(URL, value);

//const TAB_ID = 'TAB_ID';
//export const getTabId = async () => await get(TAB_ID);
//export const setTabId = (value) => set(TAB_ID, value);

// is the page ready
const LOADED = 'LOADED';
export const getLoaded = async () => await get(LOADED);
export const setLoaded = (value) => set(LOADED, value);

// is the page valid for slicing
const VALID = 'VALID';
export const getValid = async () => await get(VALID);
export const setValid = (value) => set(VALID, value);

// DOM size
const SIZE = 'SIZE';
export const getSize = async () => await get(SIZE);
export const setSize = (value) => set(SIZE, value);

// user info
const USER = 'USER';
export const getUser = async () => await get(USER, {tier: 'ANONYMOUS'});
export const setUser = (value) => set(USER, value);

/**
 * Read from storage
 * @param {string} key
 * @param {*} defaultValue
 * @return {Promise<*>}
 */
const get = async (key, defaultValue) => {
    return;
    console.debug('opt::get start');
    //const state = await chrome.storage.sync.get(STORE_KEY);
    console.debug('opt::get main state', JSON.stringify(state));
    if (!key) { // if key is not specified, then return the entire store - used in the `set()` function below
        console.debug('opt::get store', JSON.stringify(state));
        return state;
    }
    const value = state?.[key] || defaultValue;
    console.debug('opt::get key', JSON.stringify(key), JSON.stringify(value));

    return value;
};

/**
 * Save into storage
 * @param {string} key
 * @param {*} value
 * @return void
 */
const set = async (key, value) => {
    return;
    console.debug('opt::set', key, value);
    const state = await get();
    console.debug('opt save state', state);
    const payload = {
        [STORE_KEY]: {
            ...state,
            [key]: value,
        },
    };
    console.debug('opt save payload', payload);

    //chrome.storage.sync.set(payload);
};
