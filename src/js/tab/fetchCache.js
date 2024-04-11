import get from 'lodash/get';
import {fetchHeaders} from 'js/inc/fetch';
import {secondsToHms} from 'js/inc/secondsToHms';

const parse = (data) => {
    const headers = get(data, 'response', {});
    const hms = secondsToHms(headers.age);
    const out = {
        time: data.request_time,
        url: data.url,
    };

    // all page headers
    out.pageHeaders = headers;

    // status
    out.status = hms ? 'HIT' : 'MISS';

    // age
    out.age = hms ? `${hms} (${headers.age})` : '0';

    // key
    if (headers['x-depends-on']) {
        out.key = headers['x-depends-on'];
    }

    // node
    if (headers['x-node']) {
        out.node = headers['x-node'];
    }

    // hits
    if (headers['x-cache-hits']) {
        out.hits = headers['x-cache-hits'];
    }

    return out;
};

export const fetchCache = () => fetchHeaders(document.location.href).then(parse);
