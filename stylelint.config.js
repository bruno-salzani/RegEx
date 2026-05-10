export default {
  extends: ['stylelint-config-standard'],
  ignoreFiles: ['dist/**/*.css', 'node_modules/**/*.css'],
  rules: {
    'color-function-notation': null,
    'color-function-alias-notation': null,
    'alpha-value-notation': null,
    'color-hex-length': null,
    'font-family-name-quotes': null,
    'selector-id-pattern': null,
    'no-descending-specificity': null,
    'declaration-property-value-keyword-no-deprecated': null,
    'media-feature-range-notation': null,
    'declaration-block-single-line-max-declarations': null,
    'at-rule-empty-line-before': null
  }
};
