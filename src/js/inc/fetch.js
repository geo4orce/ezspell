import * as axios from 'axios';

const ax = (url) => {
    const t = performance.now();

    return axios.get(url).then((res) => ({
        request_time: Math.ceil(performance.now() - t) + 'ms',
        res,
        url,
    })).catch((e) => {
        console.log('Axios caught', e);
    });
};

/**
 * Ajax request util
 * @param url {string}
 * @return {Promise<any>}
 */
export const fetch = (url) => ax(url)
    .then((response) => {
        console.log('fetch got response', response)
        const {
            res = {
                data: 0,
            },
            ...rest
        } = response;

        return {
            response: res.data,
            ...rest,
        };
    });

/**
 * Ajax request headers util
 * @param url {string}
 * @return {Promise<any>}
 */
export const fetchHeaders = (url) => ax(url).then(({res, ...rest}) => ({
    response: res.headers,
    ...rest,
}));
