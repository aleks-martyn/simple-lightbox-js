export default {
  entry: {
    main: './src/index.js',
  },
  output: {
    filename: 'bundle.js',
  },
  mode: 'development',
  module: {
    rules: [{ test: /\.scss$/, use: 'sass-loader', type: 'css/auto' }],
  },
};
