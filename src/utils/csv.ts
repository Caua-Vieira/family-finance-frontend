// CSV pensado para o Excel em português: separador ";", vírgula decimal e BOM
// UTF-8 para os acentos abrirem corretamente.
const SEPARATOR = ";";

// Células de texto que começam com =, +, - ou @ viram fórmula no Excel.
// O apóstrofo força o Excel a tratar como texto.
function escapeCell(value: string): string {
    const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
    return /[";\n\r]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe;
}

export function formatCsvNumber(value: number): string {
    return value.toFixed(2).replace(".", ",");
}

export function buildCsv(header: string[], rows: string[][]): string {
    return [header, ...rows].map((row) => row.map(escapeCell).join(SEPARATOR)).join("\r\n");
}

export function downloadCsv(filename: string, content: string) {
    const blob = new Blob(["﻿", content], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
}
