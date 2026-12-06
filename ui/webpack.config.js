const path = require('path');
const HtmlWebpackPlugin = require("html-webpack-plugin");
const CopyPlugin = require("copy-webpack-plugin");

module.exports = {
    mode: 'production',

    entry: path.resolve(__dirname, 'src/index.js'),

    output: {
        filename: 'app.js',
        path: path.resolve(__dirname, 'dist')
    },

    plugins: [
        new HtmlWebpackPlugin({
            template: path.resolve(__dirname, 'src/index.html')
        }),
        new CopyPlugin({
            patterns: [{ from: path.resolve(__dirname, 'src/style.css'), to: path.resolve(__dirname, 'dist/css') }],
        })
    ]
};