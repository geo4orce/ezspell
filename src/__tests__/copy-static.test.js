const fs = require('fs');
const os = require('os');
const path = require('path');
const {copyStatic, resolveDeployEnv} = require('../../scripts/copy-static');

describe('deployment static files', () => {
    let outputDir;

    beforeEach(() => {
        outputDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ezspell-static-'));
    });

    afterEach(() => {
        fs.rmSync(outputDir, {force: true, recursive: true});
    });

    test.each([
        ['dev', 'User-agent: *\nDisallow: /\n'],
        ['prod', 'User-agent: *\nDisallow: /version.txt\n'],
    ])('generates %s robots.txt', (deployEnv, expected) => {
        copyStatic({deployEnv, outputDir});

        const robots = fs.readFileSync(path.join(outputDir, 'robots.txt'), 'utf8').replaceAll('\r\n', '\n');

        expect(robots).toBe(expected);
        expect(fs.existsSync(path.join(outputDir, 'robots.dev.txt'))).toBe(false);
        expect(fs.existsSync(path.join(outputDir, 'robots.prod.txt'))).toBe(false);
    });

    test('defaults an empty environment to production', () => {
        expect(resolveDeployEnv('')).toBe('prod');
    });

    test('rejects unknown environments', () => {
        expect(() => resolveDeployEnv('staging')).toThrow('Unsupported DEPLOY_ENV');
    });
});
