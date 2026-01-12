// AUTOMATICALLY GENERATED TYPES - DO NOT EDIT

export interface Kunden {
  record_id: string;
  createdat: string;
  updatedat: string | null;
  fields: {
    kundennummer?: string;
    anrede?: 'herr' | 'frau' | 'divers' | 'keine_angabe';
    vorname?: string;
    nachname?: string;
    email?: string;
    telefon?: string;
    strasse?: string;
    hausnummer?: string;
    postleitzahl?: string;
    stadt?: string;
    land?: string;
  };
}

export interface Mitarbeiter {
  record_id: string;
  createdat: string;
  updatedat: string | null;
  fields: {
    vorname?: string;
    nachname?: string;
    email?: string;
    zweigstelle?: string;
    abteilung?: string;
    rolle?: 'sachbearbeiter' | 'teamleiter';
  };
}

export interface Reklamationen {
  record_id: string;
  createdat: string;
  updatedat: string | null;
  fields: {
    reklamationsnummer?: string;
    kunde?: string; // applookup -> URL zu 'Kunden' Record
    beschreibung?: string;
    bild_1?: string;
    bild_2?: string;
    bild_3?: string;
    reklamationsbetrag?: number;
    status?: 'neu_eingereicht' | 'in_pruefung' | 'wartet_auf_kunde' | 'genehmigt' | 'abgelehnt' | 'automatisch_geschlossen' | 'abgeschlossen';
    einreichungsdatum?: string; // Format: YYYY-MM-DD oder ISO String
  };
}

export interface Pruefungen {
  record_id: string;
  createdat: string;
  updatedat: string | null;
  fields: {
    sachbearbeiter?: string; // applookup -> URL zu 'Mitarbeiter' Record
    pruefungsdatum?: string; // Format: YYYY-MM-DD oder ISO String
    pruefungsergebnis?: string;
    kommentar?: string;
    reklamation?: string; // applookup -> URL zu 'Reklamationen' Record
  };
}

export interface Freigaben {
  record_id: string;
  createdat: string;
  updatedat: string | null;
  fields: {
    reklamation?: string; // applookup -> URL zu 'Reklamationen' Record
    teamleiter?: string; // applookup -> URL zu 'Mitarbeiter' Record
    freigabedatum?: string; // Format: YYYY-MM-DD oder ISO String
    freigabestatus?: string;
    begruendung?: string;
  };
}

export interface Statusaenderungen {
  record_id: string;
  createdat: string;
  updatedat: string | null;
  fields: {
    reklamation?: string; // applookup -> URL zu 'Reklamationen' Record
    alter_status?: 'neu_eingereicht' | 'in_pruefung' | 'wartet_auf_kunde' | 'genehmigt' | 'abgelehnt' | 'automatisch_geschlossen' | 'abgeschlossen';
    neuer_status?: 'neu_eingereicht' | 'in_pruefung' | 'wartet_auf_kunde' | 'genehmigt' | 'abgelehnt' | 'automatisch_geschlossen' | 'abgeschlossen';
    aenderungsdatum?: string; // Format: YYYY-MM-DD oder ISO String
    aenderungsgrund?: string;
    bearbeiter?: string;
  };
}

export interface ReklamationEinreichen {
  record_id: string;
  createdat: string;
  updatedat: string | null;
  fields: {
    kundennummer?: string;
    anrede?: 'herr' | 'frau' | 'divers' | 'keine_angabe';
    kunde_vorname?: string;
    kunde_nachname?: string;
    kunde_email?: string;
    kunde_telefon?: string;
    rechnungsnummer?: string;
    reklamation_beschreibung?: string;
    bild_1?: string;
    bild_2?: string;
    bild_3?: string;
  };
}

export const APP_IDS = {
  KUNDEN: '6964b218c7b6da013bbdb6c4',
  MITARBEITER: '6964b221f4f5d0c48a1cfb6a',
  REKLAMATIONEN: '6964b2228c1556a74df53a89',
  PRUEFUNGEN: '6964b223023003597d03389c',
  FREIGABEN: '6964b2247340bfe137797f2c',
  STATUSAENDERUNGEN: '6964b2258393ef404b179ba7',
  REKLAMATION_EINREICHEN: '6964b2260b26d98994b4ec29',
} as const;

// Helper Types for creating new records
export type CreateKunden = Kunden['fields'];
export type CreateMitarbeiter = Mitarbeiter['fields'];
export type CreateReklamationen = Reklamationen['fields'];
export type CreatePruefungen = Pruefungen['fields'];
export type CreateFreigaben = Freigaben['fields'];
export type CreateStatusaenderungen = Statusaenderungen['fields'];
export type CreateReklamationEinreichen = ReklamationEinreichen['fields'];