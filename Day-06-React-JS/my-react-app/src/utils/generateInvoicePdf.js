import { jsPDF } from 'jspdf';
import { FREE_SHIPPING_THRESHOLD, formatINR, getColorName } from '../data/products';

const PAGE_W = 1240;
const PAGE_H = 1754;

export function buildInvoiceNumber() {
  const now = new Date();
  const stamp = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(
    now.getDate(),
  ).padStart(2, '0')}`;
  const seq = String(now.getHours()).padStart(2, '0') + String(now.getMinutes()).padStart(2, '0');
  return `CLSH-${stamp}-${seq}`;
}

export async function generateInvoicePdf({
  items = [],
  invoiceNumber = buildInvoiceNumber(),
  customerName = 'Studio Guest',
  customerCity = 'Mumbai, IN',
  isPaid = false,
}) {
  if (!items.length) return null;

  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shippingFee = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 199;
  const total = subtotal + shippingFee;
  const issuedDate = new Date().toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  const canvas = document.createElement('canvas');
  canvas.width = PAGE_W;
  canvas.height = PAGE_H;
  const ctx = canvas.getContext('2d');

  // 1. Jet Black Canvas + Crimson Top Bar + Outer Border
  ctx.fillStyle = '#0A0A0A';
  ctx.fillRect(0, 0, PAGE_W, PAGE_H);

  ctx.fillStyle = '#FF3B30';
  ctx.fillRect(0, 0, PAGE_W, 10);

  ctx.strokeStyle = '#2B2B2B';
  ctx.lineWidth = 2;
  ctx.strokeRect(48, 48, PAGE_W - 96, PAGE_H - 96);

  // 2. Top Header Band
  const headerX = 72;
  const headerY = 74;
  const contentW = PAGE_W - 144;

  ctx.fillStyle = '#141414';
  ctx.fillRect(headerX, headerY, contentW, 200);
  ctx.strokeStyle = '#2B2B2B';
  ctx.strokeRect(headerX, headerY, contentW, 200);

  // Red square indicator + Eyebrow
  ctx.fillStyle = '#FF3B30';
  ctx.fillRect(headerX + 28, headerY + 34, 10, 10);

  ctx.fillStyle = '#8C8C8C';
  ctx.font = '500 18px "IBM Plex Mono", monospace';
  ctx.fillText('INDEPENDENT APPAREL // DROP 010 — AFTERHOURS', headerX + 50, headerY + 45);

  // Brand Title: CLOSH®
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 84px "Barlow Condensed", Impact, sans-serif';
  ctx.fillText('CLOSH', headerX + 28, headerY + 136);
  const brandWidth = ctx.measureText('CLOSH').width;
  ctx.fillStyle = '#FF3B30';
  ctx.font = '700 28px "Barlow Condensed", sans-serif';
  ctx.fillText('®', headerX + 32 + brandWidth, headerY + 86);

  ctx.fillStyle = '#8C8C8C';
  ctx.font = '400 16px "IBM Plex Mono", monospace';
  ctx.fillText('TAX & STUDIO ORDER RECEIPT (INR)', headerX + 28, headerY + 172);

  // Right Side Header: INVOICE. + Metadata
  ctx.textAlign = 'right';
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 66px "Barlow Condensed", Impact, sans-serif';
  const dotWidth = ctx.measureText('.').width;
  ctx.fillText('INVOICE', headerX + contentW - 28 - dotWidth, headerY + 94);
  ctx.fillStyle = '#FF3B30';
  ctx.fillText('.', headerX + contentW - 28, headerY + 94);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '600 19px "IBM Plex Mono", monospace';
  ctx.fillText(`# ${invoiceNumber}`, headerX + contentW - 28, headerY + 136);

  ctx.fillStyle = '#8C8C8C';
  ctx.font = '400 16px "IBM Plex Mono", monospace';
  ctx.fillText(issuedDate.toUpperCase(), headerX + contentW - 28, headerY + 168);
  ctx.textAlign = 'left';

  // Tilted Stamp Badge (positioned cleanly left of the invoice number)
  ctx.save();
  ctx.translate(headerX + contentW - 445, headerY + 118);
  ctx.rotate((-6 * Math.PI) / 180);
  ctx.strokeStyle = '#FF3B30';
  ctx.lineWidth = 2.5;
  ctx.fillStyle = 'rgba(10, 10, 10, 0.9)';
  ctx.fillRect(0, 0, 148, 52);
  ctx.strokeRect(0, 0, 148, 52);
  ctx.fillStyle = '#FF3B30';
  ctx.font = '800 18px "Barlow Condensed", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(isPaid ? 'PAID — DROP 010' : 'ESTIMATE / 010', 74, 32);
  ctx.restore();
  ctx.textAlign = 'left';

  // 3. Two Info Cards: BILLED TO / ISSUED BY
  const infoY = headerY + 224;
  const colW = (contentW - 20) / 2;

  // Left card
  ctx.fillStyle = '#121212';
  ctx.fillRect(headerX, infoY, colW, 148);
  ctx.strokeStyle = '#2B2B2B';
  ctx.strokeRect(headerX, infoY, colW, 148);

  ctx.fillStyle = '#FF3B30';
  ctx.font = '600 16px "IBM Plex Mono", monospace';
  ctx.fillText('01 / BILLED TO', headerX + 24, infoY + 34);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 28px "Barlow Condensed", sans-serif';
  ctx.fillText((customerName.trim() || 'Studio Guest').toUpperCase(), headerX + 24, infoY + 74);

  ctx.fillStyle = '#8C8C8C';
  ctx.font = '400 17px "IBM Plex Mono", monospace';
  ctx.fillText((customerCity.trim() || 'Mumbai, IN').toUpperCase(), headerX + 24, infoY + 104);
  ctx.fillText('EXPRESS STUDIO DISPATCH (24–48 HRS)', headerX + 24, infoY + 130);

  // Right card
  const rightCardX = headerX + colW + 20;
  ctx.fillStyle = '#121212';
  ctx.fillRect(rightCardX, infoY, colW, 148);
  ctx.strokeStyle = '#2B2B2B';
  ctx.strokeRect(rightCardX, infoY, colW, 148);

  ctx.fillStyle = '#FF3B30';
  ctx.font = '600 16px "IBM Plex Mono", monospace';
  ctx.fillText('02 / ISSUED BY', rightCardX + 24, infoY + 34);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 28px "Barlow Condensed", sans-serif';
  ctx.fillText('CLOSH® STUDIO INDIA', rightCardX + 24, infoY + 74);

  ctx.fillStyle = '#8C8C8C';
  ctx.font = '400 17px "IBM Plex Mono", monospace';
  ctx.fillText('[ 19°04′ N · 72°52′ E ] — MUMBAI', rightCardX + 24, infoY + 104);
  ctx.fillText('ALL PRICES IN INDIAN RUPEES (₹)', rightCardX + 24, infoY + 130);

  // 4. Itemized Table
  const tableY = infoY + 178;
  ctx.fillStyle = '#141414';
  ctx.fillRect(headerX, tableY, contentW, 48);
  ctx.strokeStyle = '#2B2B2B';
  ctx.strokeRect(headerX, tableY, contentW, 48);

  ctx.fillStyle = '#8C8C8C';
  ctx.font = '600 16px "IBM Plex Mono", monospace';
  ctx.fillText('#', headerX + 20, tableY + 30);
  ctx.fillText('SILHOUETTE / VARIANT', headerX + 80, tableY + 30);
  ctx.fillText('QTY', headerX + 680, tableY + 30);
  ctx.textAlign = 'right';
  ctx.fillText('UNIT RATE', headerX + 890, tableY + 30);
  ctx.fillText('LINE TOTAL', headerX + contentW - 22, tableY + 30);
  ctx.textAlign = 'left';

  let rowY = tableY + 48;
  const maxVisibleRows = Math.min(items.length, 8);
  const rowH = 88;

  for (let i = 0; i < maxVisibleRows; i += 1) {
    const item = items[i];
    ctx.fillStyle = i % 2 === 0 ? '#0A0A0A' : '#101010';
    ctx.fillRect(headerX, rowY, contentW, rowH);
    ctx.strokeStyle = '#2B2B2B';
    ctx.beginPath();
    ctx.moveTo(headerX, rowY + rowH);
    ctx.lineTo(headerX + contentW, rowY + rowH);
    ctx.stroke();

    // Index
    ctx.fillStyle = '#FF3B30';
    ctx.font = '600 18px "IBM Plex Mono", monospace';
    ctx.fillText(String(i + 1).padStart(2, '0'), headerX + 20, rowY + 38);

    // Product title
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 26px "Barlow Condensed", sans-serif';
    ctx.fillText(item.title.toUpperCase(), headerX + 80, rowY + 38);

    // Color square + variant info
    ctx.fillStyle = item.color || '#1f1f1f';
    ctx.fillRect(headerX + 80, rowY + 52, 14, 14);
    ctx.strokeStyle = '#444444';
    ctx.strokeRect(headerX + 80, rowY + 52, 14, 14);

    ctx.fillStyle = '#8C8C8C';
    ctx.font = '400 15px "IBM Plex Mono", monospace';
    const colorLabel = getColorName(item.color).toUpperCase();
    ctx.fillText(`SIZE ${item.size}  •  TONE: ${colorLabel}`, headerX + 104, rowY + 65);

    // Qty
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '600 18px "IBM Plex Mono", monospace';
    ctx.fillText(String(item.qty).padStart(2, '0'), headerX + 686, rowY + 48);

    // Unit Rate & Line Total in Manrope for crisp ₹ rendering
    ctx.textAlign = 'right';
    ctx.fillStyle = '#CCCCCC';
    ctx.font = '600 20px "Manrope", Arial, sans-serif';
    ctx.fillText(formatINR(item.price), headerX + 890, rowY + 48);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 22px "Manrope", Arial, sans-serif';
    ctx.fillText(formatINR(item.price * item.qty), headerX + contentW - 22, rowY + 48);
    ctx.textAlign = 'left';

    rowY += rowH;
  }

  if (items.length > maxVisibleRows) {
    ctx.fillStyle = '#8C8C8C';
    ctx.font = '500 16px "IBM Plex Mono", monospace';
    ctx.fillText(
      `+ ${items.length - maxVisibleRows} ADDITIONAL PIECE(S) INCLUDED IN ORDER TOTAL`,
      headerX + 20,
      rowY + 28,
    );
  }

  // 5. Summary ("THE DAMAGE") + Terms Box
  const summaryY = Math.max(rowY + 44, 1180);
  const termsW = 540;
  const damageW = contentW - termsW - 24;
  const damageX = headerX + termsW + 24;

  // Left Terms Card
  ctx.fillStyle = '#121212';
  ctx.fillRect(headerX, summaryY, termsW, 250);
  ctx.strokeStyle = '#2B2B2B';
  ctx.strokeRect(headerX, summaryY, termsW, 250);

  ctx.fillStyle = '#FF3B30';
  ctx.font = '600 16px "IBM Plex Mono", monospace';
  ctx.fillText('03 / STUDIO DISPATCH TERMS', headerX + 24, summaryY + 38);

  ctx.fillStyle = '#CCCCCC';
  ctx.font = '400 18px "Manrope", Arial, sans-serif';
  ctx.fillText(
    `• Free express courier unlocked over ${formatINR(FREE_SHIPPING_THRESHOLD)}.`,
    headerX + 24,
    summaryY + 84,
  );
  ctx.fillText('• Unworn Drop 010 pieces eligible for 30-day returns.', headerX + 24, summaryY + 118);
  ctx.fillText('• Small-batch apparel — limited quantities per size.', headerX + 24, summaryY + 152);

  ctx.fillStyle = '#8C8C8C';
  ctx.font = '400 15px "IBM Plex Mono", monospace';
  ctx.fillText('VERIFIED BY CLOSH STUDIO WEB CHECKOUT', headerX + 24, summaryY + 218);

  // Right "THE DAMAGE" Card
  ctx.fillStyle = '#141414';
  ctx.fillRect(damageX, summaryY, damageW, 250);
  ctx.strokeStyle = '#FF3B30';
  ctx.lineWidth = 2;
  ctx.strokeRect(damageX, summaryY, damageW, 250);
  ctx.lineWidth = 2;

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 32px "Barlow Condensed", sans-serif';
  ctx.fillText('THE DAMAGE.', damageX + 24, summaryY + 46);

  const labelX = damageX + 24;
  const valX = damageX + damageW - 24;

  ctx.fillStyle = '#8C8C8C';
  ctx.font = '500 17px "IBM Plex Mono", monospace';
  ctx.fillText('SUBTOTAL', labelX, summaryY + 96);
  ctx.fillText('EXPRESS SHIPPING', labelX, summaryY + 132);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '600 20px "Manrope", Arial, sans-serif';
  ctx.fillText(formatINR(subtotal), valX, summaryY + 96);
  ctx.fillText(shippingFee === 0 ? 'FREE' : formatINR(shippingFee), valX, summaryY + 132);
  ctx.textAlign = 'left';

  ctx.strokeStyle = '#2B2B2B';
  ctx.beginPath();
  ctx.moveTo(labelX, summaryY + 158);
  ctx.lineTo(valX, summaryY + 158);
  ctx.stroke();

  ctx.fillStyle = '#FF3B30';
  ctx.font = '600 18px "IBM Plex Mono", monospace';
  ctx.fillText('TOTAL (INR)', labelX, summaryY + 210);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 38px "Manrope", Arial, sans-serif';
  ctx.fillText(formatINR(total), valX, summaryY + 214);
  ctx.textAlign = 'left';

  // 6. Giant CLOSH Watermark + Footer Strip
  ctx.fillStyle = '#1B1B1B';
  ctx.font = '800 220px "Barlow Condensed", Impact, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('CLOSH', PAGE_W / 2, PAGE_H - 122);

  ctx.strokeStyle = '#2B2B2B';
  ctx.beginPath();
  ctx.moveTo(headerX, PAGE_H - 96);
  ctx.lineTo(headerX + contentW, PAGE_H - 96);
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.fillStyle = '#8C8C8C';
  ctx.font = '400 15px "IBM Plex Mono", monospace';
  ctx.fillText('© 2026 CLOSH®. ALL RIGHTS RESERVED.', headerX, PAGE_H - 64);

  ctx.textAlign = 'right';
  ctx.fillText('DAYLIGHT IS OPTIONAL.', headerX + contentW, PAGE_H - 64);
  ctx.textAlign = 'left';

  const imgData = canvas.toDataURL('image/png');
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  pdf.addImage(imgData, 'PNG', 0, 0, 210, 297, undefined, 'FAST');
  const filename = `${invoiceNumber}.pdf`;
  pdf.save(filename);

  return {
    invoiceNumber,
    filename,
    subtotal,
    shippingFee,
    total,
  };
}
