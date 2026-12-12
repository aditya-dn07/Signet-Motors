const fs = require('node:fs/promises');
const decode = require('heic-decode');
const sharp = require('sharp');
(async () => {
  for (const [index, name] of ['toyota-c-hr', 'toyota-estima'].entries()) {
    const buffer = await fs.readFile(`source/vehicle-${index}.heic`);
    const { width, height, data } = await decode({ buffer });
    await sharp(Buffer.from(data), { raw: { width, height, channels: 4 } }).resize({ width: 2200, withoutEnlargement: true }).webp({ quality: 86 }).toFile(`public/images/${name}.webp`);
    console.log(name, width, height);
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
