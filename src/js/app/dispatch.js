export const PAGE_ACTION = 'PAGE_ACTION';
export const USER_ACTION = 'USER_ACTION';

/**
 * Dispatch an action object, which must have two attributes: action and payload
 * @param actionObj {object}
 */
export const dispatch = async (actionObj) => {
    console.log('dispatching message', actionObj);
    //const response = await chrome.runtime.sendMessage(actionObj);
    //console.log('dispatching finished', response);
};
