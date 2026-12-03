const lintStagedConfig = {
  "*.{js,jsx,mjs,cjs}": ["prettier --check", "eslint"],
  "*.{json,jsonc,css,md}": ["prettier --check"],
};

export default lintStagedConfig;
