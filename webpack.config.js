export default {
  output: {
    filename: 'bundle.js',
  },
  mode: 'development',
  module: {
    rules: [{ test: /\.scss$/, use: 'sass-loader', type: 'css/auto' }],
  },
};
