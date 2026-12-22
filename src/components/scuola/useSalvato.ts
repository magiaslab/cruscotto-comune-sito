"use client";
import { useCallback, useSyncExternalStore } from "react";

type Dati = Record<string, string>;
const VUOTO: Dati = {};
const memoria = new Map<string, Dati>();
const ascolto = new Set<() => void>();

function leggi(chiave: string): Dati {
  if (!memoria.has(chiave)) {
    try {
      memoria.set(chiave, JSON.parse(localStorage.getItem(chiave) ?? "{}") as Dati);
    } catch {
      memoria.set(chiave, {});
    }
  }
  return memoria.get(chiave)!;
}

function scrivi(chiave: string, dati: Dati) {
  memoria.set(chiave, dati);
  try {
    if (Object.keys(dati).length) localStorage.setItem(chiave, JSON.stringify(dati));
    else localStorage.removeItem(chiave);
  } catch {
    /* navigazione privata: resta in memoria finché la pagina è aperta */
  }
  ascolto.forEach((f) => f());
}

/** Campi di una scheda salvati solo in questo browser. */
export function useSalvato(id: string) {
  const chiave = `cc-scuola:${id}`;
  const dati = useSyncExternalStore(
    (f) => {
      ascolto.add(f);
      return () => ascolto.delete(f);
    },
    () => leggi(chiave),
    () => VUOTO,
  );
  const imposta = useCallback((campo: string, v: string) => scrivi(chiave, { ...leggi(chiave), [campo]: v }), [chiave]);
  const cancella = useCallback(() => scrivi(chiave, {}), [chiave]);
  return { dati, imposta, cancella };
}

export function scaricaFile(nome: string, testo: string, tipo: string) {
  const url = URL.createObjectURL(new Blob([testo], { type: tipo }));
  const a = document.createElement("a");
  a.href = url;
  a.download = nome;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
