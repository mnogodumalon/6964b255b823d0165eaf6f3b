// AUTOMATICALLY GENERATED SERVICE
import { APP_IDS } from '@/types/app';
import type { Kunden, Mitarbeiter, Reklamationen, Pruefungen, Freigaben, Statusaenderungen, ReklamationEinreichen } from '@/types/app';

// Base Configuration
const API_BASE_URL = 'https://my.living-apps.de/rest';

// --- HELPER FUNCTIONS ---
export function extractRecordId(url: string | null | undefined): string | null {
  if (!url) return null;
  // Extrahiere die letzten 24 Hex-Zeichen mit Regex
  const match = url.match(/([a-f0-9]{24})$/i);
  return match ? match[1] : null;
}

export function createRecordUrl(appId: string, recordId: string): string {
  return `https://my.living-apps.de/rest/apps/${appId}/records/${recordId}`;
}

async function callApi(method: string, endpoint: string, data?: any) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method,
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',  // Nutze Session Cookies für Auth
    body: data ? JSON.stringify(data) : undefined
  });
  if (!response.ok) throw new Error(await response.text());
  // DELETE returns often empty body or simple status
  if (method === 'DELETE') return true;
  return response.json();
}

export class LivingAppsService {
  // --- KUNDEN ---
  static async getKunden(): Promise<Kunden[]> {
    const data = await callApi('GET', `/apps/${APP_IDS.KUNDEN}/records`);
    return Object.entries(data).map(([id, rec]: [string, any]) => ({
      record_id: id, ...rec
    }));
  }
  static async getKundenEntry(id: string): Promise<Kunden | undefined> {
    const data = await callApi('GET', `/apps/${APP_IDS.KUNDEN}/records/${id}`);
    return { record_id: data.id, ...data };
  }
  static async createKundenEntry(fields: Kunden['fields']) {
    return callApi('POST', `/apps/${APP_IDS.KUNDEN}/records`, { fields });
  }
  static async updateKundenEntry(id: string, fields: Partial<Kunden['fields']>) {
    return callApi('PATCH', `/apps/${APP_IDS.KUNDEN}/records/${id}`, { fields });
  }
  static async deleteKundenEntry(id: string) {
    return callApi('DELETE', `/apps/${APP_IDS.KUNDEN}/records/${id}`);
  }

  // --- MITARBEITER ---
  static async getMitarbeiter(): Promise<Mitarbeiter[]> {
    const data = await callApi('GET', `/apps/${APP_IDS.MITARBEITER}/records`);
    return Object.entries(data).map(([id, rec]: [string, any]) => ({
      record_id: id, ...rec
    }));
  }
  static async getMitarbeiterEntry(id: string): Promise<Mitarbeiter | undefined> {
    const data = await callApi('GET', `/apps/${APP_IDS.MITARBEITER}/records/${id}`);
    return { record_id: data.id, ...data };
  }
  static async createMitarbeiterEntry(fields: Mitarbeiter['fields']) {
    return callApi('POST', `/apps/${APP_IDS.MITARBEITER}/records`, { fields });
  }
  static async updateMitarbeiterEntry(id: string, fields: Partial<Mitarbeiter['fields']>) {
    return callApi('PATCH', `/apps/${APP_IDS.MITARBEITER}/records/${id}`, { fields });
  }
  static async deleteMitarbeiterEntry(id: string) {
    return callApi('DELETE', `/apps/${APP_IDS.MITARBEITER}/records/${id}`);
  }

  // --- REKLAMATIONEN ---
  static async getReklamationen(): Promise<Reklamationen[]> {
    const data = await callApi('GET', `/apps/${APP_IDS.REKLAMATIONEN}/records`);
    return Object.entries(data).map(([id, rec]: [string, any]) => ({
      record_id: id, ...rec
    }));
  }
  static async getReklamationenEntry(id: string): Promise<Reklamationen | undefined> {
    const data = await callApi('GET', `/apps/${APP_IDS.REKLAMATIONEN}/records/${id}`);
    return { record_id: data.id, ...data };
  }
  static async createReklamationenEntry(fields: Reklamationen['fields']) {
    return callApi('POST', `/apps/${APP_IDS.REKLAMATIONEN}/records`, { fields });
  }
  static async updateReklamationenEntry(id: string, fields: Partial<Reklamationen['fields']>) {
    return callApi('PATCH', `/apps/${APP_IDS.REKLAMATIONEN}/records/${id}`, { fields });
  }
  static async deleteReklamationenEntry(id: string) {
    return callApi('DELETE', `/apps/${APP_IDS.REKLAMATIONEN}/records/${id}`);
  }

  // --- PRUEFUNGEN ---
  static async getPruefungen(): Promise<Pruefungen[]> {
    const data = await callApi('GET', `/apps/${APP_IDS.PRUEFUNGEN}/records`);
    return Object.entries(data).map(([id, rec]: [string, any]) => ({
      record_id: id, ...rec
    }));
  }
  static async getPruefungenEntry(id: string): Promise<Pruefungen | undefined> {
    const data = await callApi('GET', `/apps/${APP_IDS.PRUEFUNGEN}/records/${id}`);
    return { record_id: data.id, ...data };
  }
  static async createPruefungenEntry(fields: Pruefungen['fields']) {
    return callApi('POST', `/apps/${APP_IDS.PRUEFUNGEN}/records`, { fields });
  }
  static async updatePruefungenEntry(id: string, fields: Partial<Pruefungen['fields']>) {
    return callApi('PATCH', `/apps/${APP_IDS.PRUEFUNGEN}/records/${id}`, { fields });
  }
  static async deletePruefungenEntry(id: string) {
    return callApi('DELETE', `/apps/${APP_IDS.PRUEFUNGEN}/records/${id}`);
  }

  // --- FREIGABEN ---
  static async getFreigaben(): Promise<Freigaben[]> {
    const data = await callApi('GET', `/apps/${APP_IDS.FREIGABEN}/records`);
    return Object.entries(data).map(([id, rec]: [string, any]) => ({
      record_id: id, ...rec
    }));
  }
  static async getFreigabenEntry(id: string): Promise<Freigaben | undefined> {
    const data = await callApi('GET', `/apps/${APP_IDS.FREIGABEN}/records/${id}`);
    return { record_id: data.id, ...data };
  }
  static async createFreigabenEntry(fields: Freigaben['fields']) {
    return callApi('POST', `/apps/${APP_IDS.FREIGABEN}/records`, { fields });
  }
  static async updateFreigabenEntry(id: string, fields: Partial<Freigaben['fields']>) {
    return callApi('PATCH', `/apps/${APP_IDS.FREIGABEN}/records/${id}`, { fields });
  }
  static async deleteFreigabenEntry(id: string) {
    return callApi('DELETE', `/apps/${APP_IDS.FREIGABEN}/records/${id}`);
  }

  // --- STATUSAENDERUNGEN ---
  static async getStatusaenderungen(): Promise<Statusaenderungen[]> {
    const data = await callApi('GET', `/apps/${APP_IDS.STATUSAENDERUNGEN}/records`);
    return Object.entries(data).map(([id, rec]: [string, any]) => ({
      record_id: id, ...rec
    }));
  }
  static async getStatusaenderungenEntry(id: string): Promise<Statusaenderungen | undefined> {
    const data = await callApi('GET', `/apps/${APP_IDS.STATUSAENDERUNGEN}/records/${id}`);
    return { record_id: data.id, ...data };
  }
  static async createStatusaenderungenEntry(fields: Statusaenderungen['fields']) {
    return callApi('POST', `/apps/${APP_IDS.STATUSAENDERUNGEN}/records`, { fields });
  }
  static async updateStatusaenderungenEntry(id: string, fields: Partial<Statusaenderungen['fields']>) {
    return callApi('PATCH', `/apps/${APP_IDS.STATUSAENDERUNGEN}/records/${id}`, { fields });
  }
  static async deleteStatusaenderungenEntry(id: string) {
    return callApi('DELETE', `/apps/${APP_IDS.STATUSAENDERUNGEN}/records/${id}`);
  }

  // --- REKLAMATION_EINREICHEN ---
  static async getReklamationEinreichen(): Promise<ReklamationEinreichen[]> {
    const data = await callApi('GET', `/apps/${APP_IDS.REKLAMATION_EINREICHEN}/records`);
    return Object.entries(data).map(([id, rec]: [string, any]) => ({
      record_id: id, ...rec
    }));
  }
  static async getReklamationEinreichenEntry(id: string): Promise<ReklamationEinreichen | undefined> {
    const data = await callApi('GET', `/apps/${APP_IDS.REKLAMATION_EINREICHEN}/records/${id}`);
    return { record_id: data.id, ...data };
  }
  static async createReklamationEinreichenEntry(fields: ReklamationEinreichen['fields']) {
    return callApi('POST', `/apps/${APP_IDS.REKLAMATION_EINREICHEN}/records`, { fields });
  }
  static async updateReklamationEinreichenEntry(id: string, fields: Partial<ReklamationEinreichen['fields']>) {
    return callApi('PATCH', `/apps/${APP_IDS.REKLAMATION_EINREICHEN}/records/${id}`, { fields });
  }
  static async deleteReklamationEinreichenEntry(id: string) {
    return callApi('DELETE', `/apps/${APP_IDS.REKLAMATION_EINREICHEN}/records/${id}`);
  }

}