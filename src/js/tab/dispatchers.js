import {
    dispatch,
    PAGE_ACTION,
    USER_ACTION,
} from 'js/app/dispatch';

// these will be caught in reducers.js

export const sendPage = (payload) => {
    dispatch({
        action: PAGE_ACTION,
        payload,
    });
};

export const sendUser = (payload) => {
    dispatch({
        action: USER_ACTION,
        payload,
    });
};
