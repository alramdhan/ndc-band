/**
 * Pure TypeScript PDF 1.4 builder producing a valid downloadable
 * Electronic Press Kit (EPK) & Profile PDF for NDC BAND.
 */

interface PdfLine {
  text: string;
  size: number;
  bold?: boolean;
  spacingAfter?: number;
}

function escapePdfText(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')
    .replace(/[^\x20-\x7E]/g, ' ');
}

export function buildBandProfilePdfBytes(): Uint8Array {
  const page1Lines: PdfLine[] = [
    { text: 'NDC BAND - ELECTRONIC PRESS KIT & PROFIL RESMI (2026)', size: 16, bold: true, spacingAfter: 10 },
    { text: 'Indie Pop / Acoustic-Electronic Collective · Jakarta & Bandung', size: 10, spacingAfter: 18 },
    { text: '01. TENTANG NDC BAND', size: 12, bold: true, spacingAfter: 8 },
    {
      text: 'NDC Band adalah kolektif musik beranggotakan 6 musisi yang memadukan kehangatan',
      size: 10,
      spacingAfter: 4,
    },
    {
      text: 'instrumen akustik dengan atmosfer synthesizer modern. Aktif sejak 2024, NDC Band',
      size: 10,
      spacingAfter: 4,
    },
    {
      text: 'telah tampil di lebih dari 48 panggung festival, konser tunggal, dan live session cafe.',
      size: 10,
      spacingAfter: 16,
    },
    { text: '02. FORMASI PERSONEL (6 MUSISI)', size: 12, bold: true, spacingAfter: 8 },
    { text: '- Nadia Putri          : Vokal Utama & Synthesizer Pad', size: 10, spacingAfter: 4 },
    { text: '- Raka Pratama         : Vokal & Gitar Akustik Steel', size: 10, spacingAfter: 4 },
    { text: '- Dimas Wijaya         : Gitaris Utama & Ambient FX', size: 10, spacingAfter: 4 },
    { text: '- Salsa Maharani       : Bass Elektrik (4-String Jazz Bass)', size: 10, spacingAfter: 4 },
    { text: '- Tania Larasati       : Perkusi Tambourine & Vokal Latar', size: 10, spacingAfter: 4 },
    { text: '- Bagas Santoso        : Drum Akustik-Hybrid & Music Director', size: 10, spacingAfter: 16 },
    { text: '03. DISKOGRAFI & REPERTOAR UNGGULAN', size: 12, bold: true, spacingAfter: 8 },
    { text: '- Album: Cahaya Pinus (2026) - 8 Trek Original', size: 10, spacingAfter: 4 },
    { text: '- EP: Orbit Ruang (2026) - 4 Trek Elektro-Akustik', size: 10, spacingAfter: 4 },
    { text: '- Single Populer: Senja di Hutan Pinus, Frekuensi Tengah Malam, Langkah Menuju Panggung', size: 10, spacingAfter: 16 },
    { text: '04. PAKET PERTUNJUKAN & KEBUTUHAN TEKNIS (RIDER RINGKAS)', size: 12, bold: true, spacingAfter: 8 },
    { text: '- Paket Cafe & Lounge (Format Akustik Kuartet / 4-5 Orang, Durasi 2 x 45 menit)', size: 10, spacingAfter: 4 },
    { text: '- Paket Festival & Konser (Format Full Band 6 Orang, Durasi 60 menit + Encore)', size: 10, spacingAfter: 4 },
    { text: '- Kebutuhan Audio Cafe: Mixer min. 8 Channel, 2 Monitor Lantai, 2 DI Box', size: 10, spacingAfter: 4 },
    { text: '- Kebutuhan Audio Festival: Digital Mixer 16+ Channel, 4 Wedge Monitor / IEM', size: 10, spacingAfter: 16 },
    { text: '05. KONTAK KERJASAMA & BOOKING RESMI', size: 12, bold: true, spacingAfter: 8 },
    { text: 'Manajemen NDC Band : booking@ndcband.id | WhatsApp: +62 812-9000-2026', size: 10, spacingAfter: 4 },
    { text: 'Instagram / Kanal Resmi : @ndcband.official · Dokumen Terbitan Desember 2026', size: 10, spacingAfter: 8 },
  ];

  const streamParts: string[] = ['BT'];
  let y = 765;
  for (const line of page1Lines) {
    const fontKey = line.bold ? '/F2' : '/F1';
    streamParts.push(`${fontKey} ${line.size} Tf`);
    streamParts.push(`1 0 0 1 52 ${y} Tm`);
    streamParts.push(`(${escapePdfText(line.text)}) Tj`);
    y -= line.size + (line.spacingAfter ?? 6);
  }
  streamParts.push('ET');

  const contentStream = streamParts.join('\n');

  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj\n',
    `4 0 obj\n<< /Length ${contentStream.length} >>\nstream\n${contentStream}\nendstream\nendobj\n`,
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

  const encoder = new TextEncoder();
  return encoder.encode(pdf);
}

export function triggerBandProfilePdfDownload(): void {
  const bytes = buildBandProfilePdfBytes();
  const safeBuffer = new ArrayBuffer(bytes.byteLength);
  new Uint8Array(safeBuffer).set(bytes);
  const blob = new Blob([safeBuffer], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'NDC-Band-Profile-2026.pdf';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
