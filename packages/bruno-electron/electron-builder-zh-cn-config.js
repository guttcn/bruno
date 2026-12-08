// Unofficial Windows installer for the Simplified Chinese community fork.
const base = require('./electron-builder-config');

module.exports = {
  ...base,
  win: {
    ...base.win,
    artifactName: 'Bruno-zh-CN-${version}-win-x64.${ext}',
    target: [{ target: 'nsis', arch: ['x64'] }],
    signtoolOptions: undefined
  },
  nsis: {
    ...base.nsis,
    installerLanguages: ['zh_CN', 'en_US']
  }
};
