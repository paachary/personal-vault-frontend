import { formatDateNoDelimiters } from "@/util/util";
import { capitalize, transformStr } from "@/util/validate-text";

import {
    Document,
    Table,
    Packer,
    TableRow,
    TableCell,
    Paragraph,
    WidthType,
    BorderStyle,
    TextRun,
    AlignmentType,
    PageOrientation,
} from "docx";

import { saveAs } from "file-saver";

/* -----------------------------
   GLOBAL STYLE CONSTANTS
------------------------------ */
const DOCUMENT_FONT = "SourceSerif4-Regular";

const HEADER_FONT = "SourceSerif4-Bold";
const HEADER_SIZE = "16.5pt";
const HEADER_BG = "D9D9D9";

const ROW_FONT = "SourceSerif4-Regular";
const ROW_SIZE = "15pt";

const TABLE_WIDTH = 100;
const ROW_STRIPE_BG = "F2F2F2";

/* -----------------------------
   STYLE HELPERS
------------------------------ */
function allBorders() {
    return {
        top: { style: BorderStyle.SINGLE, size: 1, color: "000000" },
        bottom: { style: BorderStyle.SINGLE, size: 1, color: "000000" },
        left: { style: BorderStyle.SINGLE, size: 1, color: "000000" },
        right: { style: BorderStyle.SINGLE, size: 1, color: "000000" },
    };
}

function headerCell(text) {
    return new TableCell({
        shading: { fill: HEADER_BG },
        borders: allBorders(),
        children: [
            new Paragraph({
                spacing: { before: 120, after: 120 },
                alignment: AlignmentType.CENTER,
                children: [
                    new TextRun({
                        text,
                        bold: true,
                        font: HEADER_FONT,
                        size: HEADER_SIZE,
                    }),
                ],
            }),
        ],
    });
}

function valueCell(text, index) {
    return new TableCell({
        shading: index % 2 === 1 ? { fill: ROW_STRIPE_BG } : undefined,
        borders: allBorders(),
        children: [
            new Paragraph({
                spacing: { before: 120, after: 120 },
                alignment: AlignmentType.LEFT,
                children: [
                    new TextRun({
                        text: String(text ?? ""),
                        font: ROW_FONT,
                        size: ROW_SIZE,
                    }),
                ],
            }),
        ],
    });
}

/* -----------------------------
   BUILD TABLE (SAFE)
------------------------------ */
function buildTableFromArray(title, arr) {
    // If empty → return only title + "No data yet"
    if (!Array.isArray(arr) || arr.length === 0) {
        return [
            new Paragraph({
                spacing: { before: 300, after: 200 },
                children: [
                    new TextRun({
                        text: title,
                        bold: true,
                        size: "18pt",
                        font: "Montserrat-Medium",
                    }),
                ],
            }),
            new Paragraph({
                spacing: { before: 100, after: 200 },
                children: [new TextRun({ text: "No data yet", italics: true })],
            }),
        ];
    }

    const firstValid = arr.find(
        (item) =>
            item && typeof item === "object" && Object.keys(item).length > 0
    );

    if (!firstValid) {
        return [
            new Paragraph({
                spacing: { before: 300, after: 200 },
                children: [
                    new TextRun({
                        text: title,
                        bold: true,
                        size: "18pt",
                        font: "Montserrat-Medium",
                    }),
                ],
            }),
            new Paragraph({
                spacing: { before: 100, after: 200 },
                children: [new TextRun({ text: "No data yet", italics: true })],
            }),
        ];
    }

    const keys = Object.keys(firstValid);

    const headerRow = new TableRow({
        children: keys.map((key) =>
            headerCell(transformStr(key, "_", " ", capitalize))
        ),
    });

    const rows = arr.map((item, rowIndex) => {
        return new TableRow({
            children: keys.map((key) => valueCell(item[key] ?? "", rowIndex)),
        });
    });

    return [
        new Paragraph({
            spacing: { before: 300, after: 200 },
            children: [
                new TextRun({
                    text: title,
                    bold: true,
                    size: "18pt",
                    font: "Montserrat-Medium",
                }),
            ],
        }),
        new Table({
            width: { size: TABLE_WIDTH, type: WidthType.PERCENTAGE },
            rows: [headerRow, ...rows],
        }),
    ];
}

/* -----------------------------
   FINAL EXPORT FUNCTION
------------------------------ */
export async function exportToWord(newItems, user) {
    // Load fonts INSIDE the function (critical for Next.js)
    const regularFont = await fetch("/fonts/SourceSerif4-Regular.otf").then(
        (r) => r.arrayBuffer()
    );
    const boldFont = await fetch("/fonts/SourceSerif4-Bold.otf").then((r) =>
        r.arrayBuffer()
    );
    const subheadBold = await fetch("/fonts/SourceSerif4Subhead-Bold.otf").then(
        (r) => r.arrayBuffer()
    );

    const titleHeaderFont = await fetch("/fonts/Montserrat-Medium.ttf").then(
        (r) => r.arrayBuffer()
    );

    const headerFont = await fetch("/fonts/Montserrat-Bold.ttf").then((r) =>
        r.arrayBuffer()
    );

    const blocks = [];

    const combinedName = `${user.first_name} ${user.last_name}`;

    blocks.push(
        new Paragraph({
            text: transformStr(combinedName, " ", " ", capitalize),
            style: "CustomHeading3",
        })
    );

    for (const key in newItems) {
        const component = newItems[key]["component"];
        const data = user[component] || [];
        const title = `${key} Details`;

        blocks.push(...buildTableFromArray(title, data));
    }

    const doc = new Document({
        styles: {
            paragraphStyles: [
                {
                    id: "CustomHeading3",
                    name: "Custom Heading 3",
                    run: {
                        font: "Montserrat-Bold",
                        bold: true,
                        size: "21pt",
                    },
                },
            ],
            default: {
                document: { run: { font: DOCUMENT_FONT } },
            },
        },

        fonts: [
            { name: "SourceSerif4-Regular", data: new Uint8Array(regularFont) },
            { name: "SourceSerif4-Bold", data: new Uint8Array(boldFont) },
            {
                name: "SourceSerif4Subhead-Bold",
                data: new Uint8Array(subheadBold),
            },
            {
                name: "Montserrat-Medium",
                data: new Uint8Array(titleHeaderFont),
            },
            { name: "Montserrat-Bold", data: new Uint8Array(headerFont) },
        ],

        sections: [
            {
                properties: {
                    page: {
                        orientation: PageOrientation.LANDSCAPE,
                        size: {
                            width: 15840, // 11 inches in twips (11 * 1440)
                            height: 12240, // 8.5 inches in twips (8.5 * 1440)
                        },
                        margin: {
                            top: 720,
                            right: 720,
                            bottom: 720,
                            left: 720,
                        },
                    },
                },
                children: blocks,
            },
        ],
    });

    const fileName = transformStr(combinedName, " ", "_", capitalize);
    const blob = await Packer.toBlob(doc);

    saveAs(
        blob,
        `${fileName}_details_${formatDateNoDelimiters(new Date())}.docx`
    );
}
