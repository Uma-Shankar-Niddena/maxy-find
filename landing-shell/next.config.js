const { NextFederationPlugin } = require('@module-federation/nextjs-mf');

module.exports = {
  webpack(config, options) {
    config.plugins.push(
      new NextFederationPlugin({
        name: 'landing',
        filename: 'static/chunks/remoteEntry.js',  // This line is required
        remotes: {
          chat: 'chat@http://localhost:3001/_next/static/chunks/remoteEntry.js',
          ecom: 'ecom@http://localhost:3002/_next/static/chunks/remoteEntry.js',
          linkdin: 'linkdin@http://localhost:3003/_next/static/chunks/remoteEntry.js',
          matrimony: 'matrimony@http://localhost:3004/_next/static/chunks/remoteEntry.js',

        },
        shared: {},
      })
    );
    return config;
  },
};
