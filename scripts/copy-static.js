const fs = require('fs');
const path = require('path');

const DEPLOY_ENVS = new Set(['dev', 'prod']);
const ROBOTS_FILE = /^robots\.(dev|prod)\.txt$/;

const resolveDeployEnv = (value = process.env.DEPLOY_ENV) => {
    const deployEnv = value || 'prod';
    if (!DEPLOY_ENVS.has(deployEnv)) {
        throw new Error(`Unsupported DEPLOY_ENV "${deployEnv}"`);
    }
    return deployEnv;
};

const copyStatic = ({
    deployEnv = resolveDeployEnv(),
    outputDir = path.resolve(__dirname, '../dist'),
    sourceDir = path.resolve(__dirname, '../static'),
} = {}) => {
    const resolvedDeployEnv = resolveDeployEnv(deployEnv);
    fs.mkdirSync(outputDir, {recursive: true});

    for (const entry of fs.readdirSync(sourceDir, {withFileTypes: true})) {
        if (ROBOTS_FILE.test(entry.name)) {
            continue;
        }
        fs.cpSync(
            path.join(sourceDir, entry.name),
            path.join(outputDir, entry.name),
            {recursive: true},
        );
    }

    fs.copyFileSync(
        path.join(sourceDir, `robots.${resolvedDeployEnv}.txt`),
        path.join(outputDir, 'robots.txt'),
    );
};

if (require.main === module) {
    copyStatic();
}

module.exports = {
    copyStatic,
    resolveDeployEnv,
};
