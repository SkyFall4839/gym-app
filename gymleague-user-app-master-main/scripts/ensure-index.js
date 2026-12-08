// Capacitor needs dist/<app>/browser/index.html. Builds with server rendering only
// create index.csr.html, so copy it when index.html is missing.
const fs = require('fs');
const dir = 'dist/gymleague-user-app/browser';
if (!fs.existsSync(dir + '/index.html')) {
  fs.copyFileSync(dir + '/index.csr.html', dir + '/index.html');
}
