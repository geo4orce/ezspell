console.log('tab-cache-refresh.js is injected');

import {dispatch} from 'js/app/dispatch';
import {fetchCache} from 'js/tab/fetchCache';

fetchCache().then((payload) => {
    dispatch({
        action: 'cache',
        payload,
    });
});
