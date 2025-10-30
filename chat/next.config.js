// next.config.js
const { NextFederationPlugin } = require('@module-federation/nextjs-mf');

module.exports = {
  webpack(config, options) {
    config.plugins.push(
      new NextFederationPlugin({
        name: 'chat',
        filename: 'static/chunks/remoteEntry.js',
        exposes: {
          './ChatComponent': './src/pages/index.tsx', // expose your chat component/page
        },
        remotes: {},
        shared: {},
      })
    );
    return config;
  },
};
