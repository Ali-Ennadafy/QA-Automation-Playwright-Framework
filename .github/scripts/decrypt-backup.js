const fs = require('node:fs');
const crypto = require('node:crypto');

const [, , inputPath, outputPath] = process.argv;

if (!inputPath || !outputPath) {
    throw new Error('Usage: node decrypt-backup.js <input> <output>');
}

const keyText = process.env.BACKUP_ENCRYPTION_KEY;
if (!keyText) {
    throw new Error('BACKUP_ENCRYPTION_KEY is missing.');
}

const key = Buffer.from(keyText, 'base64');
if (key.length !== 64) {
    throw new Error('Encryption key must contain exactly 64 bytes.');
}

if (!fs.existsSync(inputPath)) {
    throw new Error('Encrypted backup file not found.');
}

if (fs.existsSync(outputPath)) {
    throw new Error('Output file already exists. Refusing to overwrite.');
}

const data = fs.readFileSync(inputPath);

if (data.length < 72 || data.subarray(0, 8).toString('ascii') !== 'NPBAK001') {
    throw new Error('Invalid encrypted backup format.');
}

const signedData = data.subarray(0, data.length - 32);
const storedSignature = data.subarray(data.length - 32);
const expectedSignature = crypto
    .createHmac('sha256', key.subarray(32, 64))
    .update(signedData)
    .digest();

if (!crypto.timingSafeEqual(storedSignature, expectedSignature)) {
    throw new Error('Backup integrity verification failed.');
}

const iv = data.subarray(8, 24);
const ciphertext = data.subarray(24, data.length - 32);

if (ciphertext.length === 0 || ciphertext.length % 16 !== 0) {
    throw new Error('Invalid ciphertext length.');
}

const decipher = crypto.createDecipheriv(
    'aes-256-cbc',
    key.subarray(0, 32),
    iv
);

const plaintext = Buffer.concat([
    decipher.update(ciphertext),
    decipher.final()
]);

fs.writeFileSync(outputPath, plaintext, { flag: 'wx', mode: 0o600 });

console.log('Backup integrity verified and decryption completed.');
console.log(`Output size: ${(plaintext.length / 1024 / 1024).toFixed(2)} MB`);
