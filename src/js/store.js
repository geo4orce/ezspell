import {writable} from 'svelte/store';

const STORE_KEY = 'PA';
const state = JSON.parse(localStorage.getItem(STORE_KEY));
const defaultState = {
    title: 'NATO',
};

// fancy contraption to make JS store understand async (probably useless?)
export const store = (() => {
    return writable(state || defaultState)
})();

store.subscribe((value) => localStorage.setItem(STORE_KEY, JSON.stringify(value)));
