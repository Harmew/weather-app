module.exports = function (api) {
  api.cache(true);
  let plugins = [];

  plugins.push('react-native-worklets/plugin');

  return {
    presets: [
      ['babel-preset-expo', { tsxImportSource: 'nativewind', jsxImportSource: 'nativewind' }],
      'nativewind/babel',
    ],
    plugins,
  };
};
