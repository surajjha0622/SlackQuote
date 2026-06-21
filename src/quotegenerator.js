const { createCanvas } = require('canvas');
const fs = require('fs');   

function createQuote(text) {
    const canvas = createCanvas(1080, 1080);
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#111827';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = 'white';
    ctx.font = 'bold 60px Arial';

    ctx.fillText(text, 100, 500);

    const buffer = canvas.toBuffer('image/png');
    fs.writeFileSync('quote1.png', buffer);
    console.log('Quote image created: quote.png');
}

function wrapText(ctx, text, maxWidth) {
    const words = text.split(' ');
    let line = '';
    const lines = [];

    for (let n = 0; n < words.length; n++) {
        const testLine = line + words[n] + ' ';
        const metrics = ctx.measureText(testLine);
        const testWidth = metrics.width;
        if (testWidth > maxWidth && line !== '') {
            lines.push(line);
            line = words[n] + ' ';
        } else {
            line = testLine;
        }
    }
    lines.push(line);
    return lines;
}

createQuote("This is a sample quote for testing purposes.");