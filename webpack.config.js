export default {
  entry: {
    main: './src/index.js',
  },
  output: {
    filename: 'bundle.js',
  },
  module: {
    rules: [
      {
        test: /\.scss$/i,
        use: ['sass-loader'],
        type: 'css/auto',
        parser: { exportType: 'style' },
      },
      {
        test: /\.(?:js|mjs|cjs)$/,
        exclude: /node_modules/,
        use: ['babel-loader'],
      },
    ],
  },
};
