const fs = require('fs');
const os = require('os');
const path = require('path');

const {
    DEV_ROBOTS_META,
    PRODUCTION_CANONICAL_URL,
    PRODUCTION_ROBOTS_META,
    inspectHtmlMetadata,
    verifyBuild,
} = require('../../scripts/verify-build');

describe('deployment build verification', () => {
    let outputDir;

    beforeEach(() => {
        outputDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ezspell-build-'));
    });

    afterEach(() => {
        fs.rmSync(outputDir, {force: true, recursive: true});
    });

    test.each([
        [
            'prod',
            `<meta content="${PRODUCTION_ROBOTS_META}" name="robots"><link href="${PRODUCTION_CANONICAL_URL}" rel="canonical">`,
            'User-agent: *\nDisallow: /version.txt\n',
        ],
        [
            'dev',
            `<meta content="${DEV_ROBOTS_META}" name="robots">`,
            'User-agent: *\nDisallow: /\n',
        ],
    ])('accepts exact %s metadata', (deployEnv, head, robots) => {
        fs.writeFileSync(path.join(outputDir, 'index.html'), `<html><head>${head}</head></html>`);
        fs.writeFileSync(path.join(outputDir, 'robots.txt'), robots);

        expect(() => verifyBuild({deployEnv, outputDir})).not.toThrow();
    });

    test('rejects duplicate production metadata', () => {
        const html = `<meta name="robots" content="${PRODUCTION_ROBOTS_META}"><meta name="robots" content="${PRODUCTION_ROBOTS_META}"><link rel="canonical" href="${PRODUCTION_CANONICAL_URL}"><link rel="canonical" href="${PRODUCTION_CANONICAL_URL}">`;
        const metadata = inspectHtmlMetadata(html);

        expect(metadata.robotsContents).toHaveLength(2);
        expect(metadata.canonicalHrefs).toHaveLength(2);
    });
});
