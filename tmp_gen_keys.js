const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const { privateKey, publicKey } = crypto.generateKeyPairSync('rsa', {
  modulusLength: 2048,
  publicKeyEncoding: {
    type: 'spki',
    format: 'pem'
  },
  privateKeyEncoding: {
    type: 'pkcs8',
    format: 'pem'
  }
});

const utilsDir = 'c:/Users/Admin/NNPTUD-C3/utils';
if (!fs.existsSync(utilsDir)) {
    fs.mkdirSync(utilsDir, { recursive: true });
}

fs.writeFileSync(path.join(utilsDir, 'private.pem'), privateKey);
fs.writeFileSync(path.join(utilsDir, 'public.pem'), publicKey);
console.log('Keys generated successfully in ' + utilsDir);
