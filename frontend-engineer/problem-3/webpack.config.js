const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");

/** @type {import('webpack').Configuration} */
module.exports = {
  entry: "./src/index.tsx",
  output: {
    filename: "[name].[contenthash].js",
    path: path.resolve(__dirname, "dist"),
    clean: true,
    assetModuleFilename: "assets/[name].[contenthash][ext]"
  },
  resolve: { extensions: [".tsx", ".ts", ".js"] },
  module: {
    rules: [
      { test: /\.(ts|tsx)$/, use: "ts-loader", exclude: /node_modules/ },
      { test: /\.(png|jpe?g|gif|svg)$/i, type: "asset", parser: { dataUrlCondition: { maxSize: 8 * 1024 } } }
    ]
  },
  optimization: {
    splitChunks: { chunks: "all" },
    runtimeChunk: "single"
  },
  plugins: [
    new HtmlWebpackPlugin({ template: "src/index.html" })
  ],
  devServer: {
    static: "./dist",
    historyApiFallback: true,
    compress: true,
    client: { overlay: true },
    port: 5174
  },
  performance: { hints: false }
};
