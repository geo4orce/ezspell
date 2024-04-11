// NOTE: do not want to use memoize here as documents may be different (app VS tab)

/**
 * Default get by ID
 * @param id {string}
 * @return {Element | {}}
 */
export const get = (id) => document.querySelector('#' + id) || {};

/**
 * Get el or empty object (always truthy)
 * @param q {string} search query
 * @return {Element | {}}
 */
export const query = (q) => document.querySelector(q) || {};

/**
 * Get all matching (always array)
 * @param q {string} search query
 * @return {NodeListOf<Element> | {}}
 */
export const all = (q) => document.querySelectorAll(q);

/**
 * Get first matching el or falsy
 * @param q {string} search query
 * @return {Element | void}
 */
export const first = (q) => document.querySelectorAll(q)[0];

export const hide = (el) => {
    if (el && el.style) {
        el.style.display = 'none';
    }
};

export const show = (el) => {
    if (el && el.style) {
        el.style.display = 'block';
    }
};

export const select = (el) => {
    if (el && el.classList) {
        el.classList.add('selected');
    }
};

export const unselect = (el) => {
    if (el && el.classList) {
        el.classList.remove('selected');
    }
};

export const set = (el, value, debug_mode = false) => {
    if (!el) {
        return;
    }
    if (value || debug_mode) {
        show(el);
    }

    // write value into the valueBox (or into the el itself)
    const valueBox = el.querySelectorAll('span.js-value')[0] || el;
    if (value) {
        valueBox.innerHTML = value;
    } else {
        el.classList.add('empty');
    }
};
