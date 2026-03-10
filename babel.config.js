module.exports = function (api) {
  api.cache(true);
  return {
    presets: ["babel-preset-expo"],
    plugins: [
      // Ce plugin doit impérativement être en dernière position
      "react-native-reanimated/plugin",
    ],
  };
};
