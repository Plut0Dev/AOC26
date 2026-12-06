import { connection } from "next/server";

export const YEAR = 2026;

// Türchen n ist offen ab 1. Dezember + (n-1) Tage, Serverzeit.
export async function isOpen(day: number) {
  await connection(); // pro Request rendern, nicht beim Build
  return new Date() >= new Date(YEAR, 11, day);
}
