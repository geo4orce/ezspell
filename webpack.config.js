// bootstrap
const ENV = process.env;
ENV.ROOT = __dirname;
if (ENV.NODE_ENV !== 'production') {
    require('dotenv').config();
}
const mode = (!ENV.NODE_ENV || ENV.NODE_ENV === 'production') ? 'production' : 'development';
const deployEnv = ENV.DEPLOY_ENV || 'prod';
if (!['dev', 'prod'].includes(deployEnv)) {
    throw new Error(`Unsupported DEPLOY_ENV "${deployEnv}"`);
}
console.log(`webpack env is: "${ENV.NODE_ENV}", deploy env is: "${deployEnv}", mode is: "${mode}"`);
const PKG = require(ENV.ROOT + '/package.json');

// deps
const HtmlWebpackPlugin = require('html-webpack-plugin');
const webpack = require('webpack');
const path = require('path');

// export
module.exports = {
    mode,
    devtool: mode === 'development' ? 'inline-source-map' : false,
    plugins: [
        new webpack.DefinePlugin({
            ENV: JSON.stringify(ENV),
            PKG: JSON.stringify(PKG),
        }),
        new HtmlWebpackPlugin({
            template: './src/index.html',
            templateParameters: {
                deployEnv,
            },
        }),
    ],
    output: {
        // filename: '[name].[chunkhash].js',
        publicPath: '/',
    },
    resolve: {
        conditionNames: ['svelte', 'browser', 'import'],
        extensions: ['.mjs', '.js', '.svelte', '.sve'],
        mainFields: ['svelte', 'browser', 'module', 'main'],
        modules: [path.resolve(__dirname, 'src'), 'node_modules'],
    },
    module: {
        rules: [{
            test: /\.css$/,
            use: [{
                loader: "style-loader",
            }, {
                loader: "css-loader",
            }],
        }, {
            test: /\.scss$/,
            use: [{
                loader: "style-loader",
            }, {
                loader: "css-loader",
            }, {
                loader: "sass-loader",
            }],
        }, {
            test: /\.(png|woff|woff2|eot|ttf|svg)$/,
            type: 'asset/resource',
        }, {
            // svelte
            test: /\.sve$/,
            loader: 'svelte-loader',
        }, {
            // required to prevent errors from Svelte on Webpack 5+
            test: /node_modules\/svelte\/.*\.mjs$/,
        }],
    },
};
