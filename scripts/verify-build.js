const fs = require('fs');
const path = require('path');

const DEV_ROBOTS_META = 'noindex,nofollow,noarchive';
const PRODUCTION_ROBOTS_META = 'index,follow';
const PRODUCTION_CANONICAL_URL = 'https://ezspell.com';

const tagsNamed = (html, tagName) => html.match(new RegExp(`<${tagName}\\b[^>]*>`, 'gi')) || [];

const attributeValue = (tag, attributeName) => {
    const match = tag.match(new RegExp(`\\s${attributeName}\\s*=\\s*(["'])(.*?)\\1`, 'i'));
    return match && match[2];
};

const inspectHtmlMetadata = (html) => ({
    canonicalHrefs: tagsNamed(html, 'link')
        .filter((tag) => (attributeValue(tag, 'rel') || '').toLowerCase().split(/\s+/).includes('canonical'))
        .map((tag) => attributeValue(tag, 'href')),
    robotsContents: tagsNamed(html, 'meta')
        .filter((tag) => (attributeValue(tag, 'name') || '').toLowerCase() === 'robots')
        .map((tag) => attributeValue(tag, 'content')),
});

const verifyBuild = ({
    deployEnv = process.env.DEPLOY_ENV || 'prod',
    outputDir = path.resolve(__dirname, '../dist'),
} = {}) => {
    if (!['dev', 'prod'].includes(deployEnv)) {
        throw new Error(`Unsupported DEPLOY_ENV "${deployEnv}"`);
    }

    const html = fs.readFileSync(path.join(outputDir, 'index.html'), 'utf8');
    const robots = fs.readFileSync(path.join(outputDir, 'robots.txt'), 'utf8').replaceAll('\r\n', '\n');
    const metadata = inspectHtmlMetadata(html);
    const expectedRobots = deployEnv === 'dev'
        ? 'User-agent: *\nDisallow: /\n'
        : 'User-agent: *\nDisallow: /version.txt\n';
    const expectedRobotsMeta = deployEnv === 'dev' ? DEV_ROBOTS_META : PRODUCTION_ROBOTS_META;
    const expectedCanonicalHrefs = deployEnv === 'dev' ? [] : [PRODUCTION_CANONICAL_URL];

    if (robots !== expectedRobots) {
        throw new Error(`Unexpected ${deployEnv} robots.txt`);
    }
    if (metadata.robotsContents.length !== 1 || metadata.robotsContents[0] !== expectedRobotsMeta) {
        throw new Error(`Unexpected ${deployEnv} robots metadata`);
    }
    if (
        metadata.canonicalHrefs.length !== expectedCanonicalHrefs.length ||
        metadata.canonicalHrefs.some((href, index) => href !== expectedCanonicalHrefs[index])
    ) {
        throw new Error(`Unexpected ${deployEnv} canonical metadata`);
    }

    console.log(`Verified ${deployEnv} deployment output`);
};

if (require.main === module) {
    verifyBuild();
}

module.exports = {
    DEV_ROBOTS_META,
    PRODUCTION_CANONICAL_URL,
    PRODUCTION_ROBOTS_META,
    inspectHtmlMetadata,
    verifyBuild,
};
