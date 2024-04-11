/**
 * Convert seconds to human readable format
 * @param n {int|string}
 * @return {string} 1d, 2h, 11m, 14s
 */
export const secondsToHms = (n) => {
    n = Number(n);

    if (!n) {
        return '';
    }

    const d = Math.floor(n / 86400);
    const h = Math.floor(n % 86400 / 3600);
    const m = Math.floor(n % 86400 % 3600 / 60);
    const s = Math.floor(n % 86400 % 3600 % 60);

    const out = [];
    if (d) {
        out.push(d + 'd');
    }
    if (h) {
        out.push(h + 'h');
    }
    if (m) {
        out.push(m + 'm');
    }
    if (s) {
        out.push(s + 's');
    }

    return out.join(', ');
};
