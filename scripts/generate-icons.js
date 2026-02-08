const sharp = require('sharp');
const path = require('path');

const sizes = [16, 48, 128];
const outputDir = path.join(__dirname, '..', 'extension', 'icons');

// Create SVG icon
const createSvg = (size) => `
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 128 128">
  <rect width="128" height="128" rx="16" fill="#1a73e8"/>
  <rect x="24" y="24" width="80" height="80" rx="8" fill="white"/>
  <rect x="32" y="40" width="16" height="16" rx="2" fill="#ea4335"/>
  <rect x="56" y="40" width="16" height="16" rx="2" fill="#34a853"/>
  <rect x="80" y="40" width="16" height="16" rx="2" fill="#fbbc04"/>
  <rect x="32" y="64" width="16" height="16" rx="2" fill="#4285f4"/>
  <rect x="56" y="64" width="16" height="16" rx="2" fill="#8e24aa"/>
  <rect x="80" y="64" width="16" height="16" rx="2" fill="#f4511e"/>
</svg>`;

async function generateIcons() {
  for (const size of sizes) {
    const svg = Buffer.from(createSvg(128));
    const outputPath = path.join(outputDir, `icon${size}.png`);

    await sharp(svg)
      .resize(size, size)
      .png()
      .toFile(outputPath);

    console.log(`Created: icon${size}.png`);
  }
  console.log('All icons generated!');
}

generateIcons().catch(console.error);
