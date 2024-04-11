// bootstrap
const ENV = process.env;
ENV.ROOT = __dirname;
if (ENV.NODE_ENV !== 'production') {
    const dotenv_config = ENV.NODE_ENV === 'stage' ? {path: '.env.stage'} : {};
    require('dotenv').config(dotenv_config);
}
// const PKG = require(ENV.ROOT + '/package.json');
const PORT = ENV.PORT;
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

// import deps
const express = require('express');
const util = require(ENV.ROOT + '/server/util.js');

// start the app
util.log("\nvvvvvvvvvvvvvvvvvvvvv\n"); // must use double quotes!
util.log('NODE_ENV: ' + ENV.NODE_ENV);
util.log('ROOT: ' + ENV.ROOT);

const app = express();
const sendFileOptions = {
    root: ENV.ROOT + '/dist/',
    dotfiles: 'deny',
};
app.listen(PORT, function () {
    util.log('Listening on port ' + PORT);
});

/////////////////////// ROUTES ///////////////////////

app.get('/', function (req, res) {
    util.log('GET /index');
    res.sendFile('index.html', sendFileOptions);
});

// js assets (must be the last get!)
app.get('/:name', function (req, res) {
    const file = req.params.name;
    util.log('GET /' + file);
    res.sendFile(file, sendFileOptions);
});
