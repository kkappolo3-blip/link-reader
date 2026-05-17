import {
  AlignmentType,
  BorderStyle,
  Document,
  HeadingLevel,
  Packer,
  Paragraph,
  ShadingType,
  Table,
  TableCell,
  TableRow,
  TextRun,
  WidthType,
} from "docx";
import { saveAs } from "file-saver";
import type { Activity } from "@/data/presets";
import { BULAN } from "@/data/presets";

type Args = {
  polda: string;
  resor: string;
  sektor: string;
  unit: string;
  jabatan: string;
  pangkat: string;
  nama: string;
  nrp: string;
  month: number; // 0..11
  year: number;
  activities: Activity[];
};

const border = { style: BorderStyle.SINGLE, size: 6, color: "000000" };
const cellBorders = { top: border, bottom: border, left: border, right: border };

function p(text: string, opts: { bold?: boolean; align?: (typeof AlignmentType)[keyof typeof AlignmentType]; size?: number } = {}) {
  return new Paragraph({
    alignment: opts.align,
    children: [new TextRun({ text, bold: opts.bold, size: opts.size ?? 22, font: "Arial" })],
  });
}

function workingDays(year: number, month: number) {
  const days: Date[] = [];
  const last = new Date(year, month + 1, 0).getDate();
  for (let d = 1; d <= last; d++) {
    const date = new Date(year, month, d);
    const dow = date.getDay();
    if (dow !== 0 && dow !== 6) days.push(date);
  }
  return days;
}

export async function generateReport(a: Args) {
  const dates = workingDays(a.year, a.month);
  const rows: TableRow[] = [];

  // header row
  rows.push(
    new TableRow({
      tableHeader: true,
      children: ["NO", "HARI/TANGGAL", "KEGIATAN", "SASARAN", "HASIL", "PERSONEL"].map(
        (h, i) =>
          new TableCell({
            borders: cellBorders,
            width: { size: [600, 1800, 2400, 1800, 2400, 1100].slice(i, i + 1)[0], type: WidthType.DXA },
            shading: { fill: "1E3A8A", type: ShadingType.CLEAR, color: "auto" },
            margins: { top: 80, bottom: 80, left: 100, right: 100 },
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                children: [new TextRun({ text: h, bold: true, color: "FFFFFF", size: 20, font: "Arial" })],
              }),
            ],
          }),
      ),
    }),
  );

  dates.forEach((date, idx) => {
    const act = a.activities[idx % a.activities.length];
    const hari = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"][date.getDay()];
    const tgl = `${hari}, ${date.getDate()} ${BULAN[a.month]} ${a.year}`;
    const widths = [600, 1800, 2400, 1800, 2400, 1100];
    const cells = [String(idx + 1), tgl, act.nama, act.sasaran, act.hasil, act.personel];
    rows.push(
      new TableRow({
        children: cells.map(
          (c, i) =>
            new TableCell({
              borders: cellBorders,
              width: { size: widths[i], type: WidthType.DXA },
              margins: { top: 60, bottom: 60, left: 100, right: 100 },
              children: [
                new Paragraph({
                  alignment: i === 0 ? AlignmentType.CENTER : AlignmentType.LEFT,
                  children: [new TextRun({ text: c, size: 20, font: "Arial" })],
                }),
              ],
            }),
        ),
      }),
    );
  });

  const doc = new Document({
    styles: { default: { document: { run: { font: "Arial", size: 22 } } } },
    sections: [
      {
        properties: {
          page: {
            size: { width: 12240, height: 15840 },
            margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 },
          },
        },
        children: [
          p("KEPOLISIAN DAERAH " + a.polda.toUpperCase(), { bold: true, align: AlignmentType.CENTER, size: 24 }),
          p("RESOR " + a.resor.toUpperCase(), { bold: true, align: AlignmentType.CENTER, size: 24 }),
          p("SEKTOR " + a.sektor.toUpperCase(), { bold: true, align: AlignmentType.CENTER, size: 24 }),
          p(a.unit.toUpperCase(), { bold: true, align: AlignmentType.CENTER, size: 24 }),
          new Paragraph({
            border: { bottom: { style: BorderStyle.SINGLE, size: 12, color: "000000", space: 1 } },
            children: [new TextRun("")],
          }),
          p(""),
          p(`LAPORAN KEGIATAN HARIAN BULAN ${BULAN[a.month].toUpperCase()} ${a.year}`, {
            bold: true,
            align: AlignmentType.CENTER,
            size: 26,
          }),
          p(""),
          new Table({
            width: { size: 10100, type: WidthType.DXA },
            columnWidths: [600, 1800, 2400, 1800, 2400, 1100],
            rows,
          }),
          p(""),
          p(""),
          new Paragraph({
            alignment: AlignmentType.RIGHT,
            children: [new TextRun({ text: `${a.unit}, ${new Date().getDate()} ${BULAN[a.month]} ${a.year}`, size: 22, font: "Arial" })],
          }),
          new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: a.jabatan, size: 22, font: "Arial" })] }),
          p(""),
          p(""),
          p(""),
          new Paragraph({
            alignment: AlignmentType.RIGHT,
            children: [new TextRun({ text: a.nama, bold: true, underline: {}, size: 22, font: "Arial" })],
          }),
          new Paragraph({
            alignment: AlignmentType.RIGHT,
            children: [new TextRun({ text: `${a.pangkat} NRP ${a.nrp}`, size: 22, font: "Arial" })],
          }),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  saveAs(blob, `Laporan-Kegiatan-${BULAN[a.month]}-${a.year}.docx`);
}

// silence unused import warning in some TS configs
export { HeadingLevel };
