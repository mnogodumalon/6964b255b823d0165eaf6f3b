import { useEffect, useState } from 'react';
import { format } from 'date-fns';
import { de } from 'date-fns/locale';
import {
  AlertCircle,
  CheckCircle,
  Clock,
  TrendingUp,
  Users,
  FileText,
  XCircle,
  PlusCircle,
  Euro
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { LivingAppsService, extractRecordId, createRecordUrl } from '@/services/livingAppsService';
import { APP_IDS } from '@/types/app';
import type { Reklamationen, Kunden, Mitarbeiter, Pruefungen, Freigaben } from '@/types/app';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';

// Status-Labels für bessere Lesbarkeit
const STATUS_LABELS: Record<string, string> = {
  neu_eingereicht: 'Neu eingereicht',
  in_pruefung: 'In Prüfung',
  wartet_auf_kunde: 'Wartet auf Kunde',
  genehmigt: 'Genehmigt',
  abgelehnt: 'Abgelehnt',
  automatisch_geschlossen: 'Automatisch geschlossen',
  abgeschlossen: 'Abgeschlossen'
};

// Status-Farben für Badges
const STATUS_COLORS: Record<string, string> = {
  neu_eingereicht: 'bg-blue-500',
  in_pruefung: 'bg-yellow-500',
  wartet_auf_kunde: 'bg-orange-500',
  genehmigt: 'bg-green-500',
  abgelehnt: 'bg-red-500',
  automatisch_geschlossen: 'bg-gray-500',
  abgeschlossen: 'bg-gray-700'
};

// Pie Chart Farben
const CHART_COLORS = ['#3b82f6', '#eab308', '#f97316', '#22c55e', '#ef4444', '#6b7280', '#374151'];

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Data states
  const [reklamationen, setReklamationen] = useState<Reklamationen[]>([]);
  const [kunden, setKunden] = useState<Kunden[]>([]);
  const [mitarbeiter, setMitarbeiter] = useState<Mitarbeiter[]>([]);
  const [pruefungen, setPruefungen] = useState<Pruefungen[]>([]);
  const [freigaben, setFreigaben] = useState<Freigaben[]>([]);

  // Dialog state für neue Reklamation
  const [dialogOpen, setDialogOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    kunde: '',
    beschreibung: '',
    reklamationsbetrag: '',
    einreichungsdatum: new Date().toISOString().split('T')[0]
  });

  // Daten laden
  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      setLoading(true);
      setError(null);

      const [
        reklamationenData,
        kundenData,
        mitarbeiterData,
        pruefungenData,
        freigabenData
      ] = await Promise.all([
        LivingAppsService.getReklamationen(),
        LivingAppsService.getKunden(),
        LivingAppsService.getMitarbeiter(),
        LivingAppsService.getPruefungen(),
        LivingAppsService.getFreigaben()
      ]);

      setReklamationen(reklamationenData);
      setKunden(kundenData);
      setMitarbeiter(mitarbeiterData);
      setPruefungen(pruefungenData);
      setFreigaben(freigabenData);
    } catch (err) {
      console.error('Fehler beim Laden der Daten:', err);
      setError('Fehler beim Laden der Dashboard-Daten. Bitte versuchen Sie es erneut.');
    } finally {
      setLoading(false);
    }
  }

  // Neue Reklamation erstellen
  async function handleCreateReklamation() {
    if (!formData.kunde || !formData.beschreibung) {
      alert('Bitte füllen Sie alle Pflichtfelder aus.');
      return;
    }

    try {
      setSubmitting(true);

      // Datum im korrekten Format für Living Apps API
      const dateForAPI = formData.einreichungsdatum + 'T12:00';

      await LivingAppsService.createReklamationenEntry({
        kunde: createRecordUrl(APP_IDS.KUNDEN, formData.kunde),
        beschreibung: formData.beschreibung,
        reklamationsbetrag: formData.reklamationsbetrag ? parseFloat(formData.reklamationsbetrag) : undefined,
        status: 'neu_eingereicht',
        einreichungsdatum: dateForAPI,
        reklamationsnummer: `REK-${Date.now()}`
      });

      // Dialog schließen und Daten neu laden
      setDialogOpen(false);
      setFormData({
        kunde: '',
        beschreibung: '',
        reklamationsbetrag: '',
        einreichungsdatum: new Date().toISOString().split('T')[0]
      });
      await loadData();
    } catch (err) {
      console.error('Fehler beim Erstellen der Reklamation:', err);
      alert('Fehler beim Erstellen der Reklamation. Bitte versuchen Sie es erneut.');
    } finally {
      setSubmitting(false);
    }
  }

  // KPIs berechnen
  const totalReklamationen = reklamationen.length;
  const neueReklamationen = reklamationen.filter(r => r.fields.status === 'neu_eingereicht').length;
  const inPruefung = reklamationen.filter(r => r.fields.status === 'in_pruefung').length;
  const genehmigt = reklamationen.filter(r => r.fields.status === 'genehmigt').length;
  const abgelehnt = reklamationen.filter(r => r.fields.status === 'abgelehnt').length;
  const abgeschlossen = reklamationen.filter(r => r.fields.status === 'abgeschlossen').length;

  // Berechne Gesamtbetrag aller Reklamationen
  const totalBetrag = reklamationen.reduce((sum, r) => {
    return sum + (r.fields.reklamationsbetrag || 0);
  }, 0);

  // Berechne durchschnittlichen Betrag
  const avgBetrag = totalReklamationen > 0 ? totalBetrag / totalReklamationen : 0;

  // Daten für Status-Verteilung (Pie Chart)
  const statusDistribution = Object.keys(STATUS_LABELS).map(statusKey => ({
    name: STATUS_LABELS[statusKey],
    value: reklamationen.filter(r => r.fields.status === statusKey).length
  })).filter(item => item.value > 0);

  // Daten für Top 5 Kunden mit meisten Reklamationen
  const kundenReklamationen = reklamationen.reduce((acc, rek) => {
    const kundeId = extractRecordId(rek.fields.kunde);
    if (kundeId) {
      acc[kundeId] = (acc[kundeId] || 0) + 1;
    }
    return acc;
  }, {} as Record<string, number>);

  const topKunden = Object.entries(kundenReklamationen)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5)
    .map(([kundeId, count]) => {
      const kunde = kunden.find(k => k.record_id === kundeId);
      return {
        name: kunde ? `${kunde.fields.vorname || ''} ${kunde.fields.nachname || ''}`.trim() || 'Unbekannt' : 'Unbekannt',
        count
      };
    });

  // Aktuelle Reklamationen (letzte 10)
  const recentReklamationen = [...reklamationen]
    .sort((a, b) => {
      const dateA = a.fields.einreichungsdatum || a.createdat;
      const dateB = b.fields.einreichungsdatum || b.createdat;
      return new Date(dateB).getTime() - new Date(dateA).getTime();
    })
    .slice(0, 10);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Lade Dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <p className="text-red-600 mb-4">{error}</p>
          <Button onClick={loadData}>Erneut versuchen</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Header mit Titel und Aktion */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Reklamationsmanagement</h1>
          <p className="text-gray-500 mt-1">Übersicht über alle Reklamationen und deren Status</p>
        </div>

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button size="lg" className="gap-2">
              <PlusCircle className="h-5 w-5" />
              Neue Reklamation
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Neue Reklamation erstellen</DialogTitle>
              <DialogDescription>
                Erfassen Sie eine neue Kundenreklamation im System.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="kunde">Kunde *</Label>
                <Select
                  value={formData.kunde}
                  onValueChange={(value) => setFormData({ ...formData, kunde: value })}
                >
                  <SelectTrigger id="kunde">
                    <SelectValue placeholder="Kunde auswählen" />
                  </SelectTrigger>
                  <SelectContent>
                    {kunden.map((kunde) => (
                      <SelectItem key={kunde.record_id} value={kunde.record_id}>
                        {kunde.fields.vorname} {kunde.fields.nachname} ({kunde.fields.kundennummer})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="beschreibung">Beschreibung *</Label>
                <Textarea
                  id="beschreibung"
                  placeholder="Detaillierte Beschreibung der Reklamation..."
                  value={formData.beschreibung}
                  onChange={(e) => setFormData({ ...formData, beschreibung: e.target.value })}
                  rows={4}
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="betrag">Reklamationsbetrag (EUR)</Label>
                <Input
                  id="betrag"
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                  value={formData.reklamationsbetrag}
                  onChange={(e) => setFormData({ ...formData, reklamationsbetrag: e.target.value })}
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="datum">Einreichungsdatum</Label>
                <Input
                  id="datum"
                  type="date"
                  value={formData.einreichungsdatum}
                  onChange={(e) => setFormData({ ...formData, einreichungsdatum: e.target.value })}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setDialogOpen(false)} disabled={submitting}>
                Abbrechen
              </Button>
              <Button onClick={handleCreateReklamation} disabled={submitting}>
                {submitting ? 'Erstelle...' : 'Reklamation erstellen'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Gesamt Reklamationen
            </CardTitle>
            <FileText className="h-4 w-4 text-gray-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalReklamationen}</div>
            <p className="text-xs text-gray-500 mt-1">
              {kunden.length} Kunden
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Neue Reklamationen
            </CardTitle>
            <AlertCircle className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{neueReklamationen}</div>
            <p className="text-xs text-gray-500 mt-1">
              Warten auf Bearbeitung
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              In Prüfung
            </CardTitle>
            <Clock className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{inPruefung}</div>
            <p className="text-xs text-gray-500 mt-1">
              Werden aktuell bearbeitet
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Gesamtbetrag
            </CardTitle>
            <Euro className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalBetrag.toFixed(2)} €</div>
            <p className="text-xs text-gray-500 mt-1">
              Ø {avgBetrag.toFixed(2)} € pro Reklamation
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Status-Übersicht */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-l-4 border-l-green-500">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Genehmigt</p>
                <p className="text-2xl font-bold text-green-600">{genehmigt}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-red-500">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Abgelehnt</p>
                <p className="text-2xl font-bold text-red-600">{abgelehnt}</p>
              </div>
              <XCircle className="h-8 w-8 text-red-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-gray-500">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Abgeschlossen</p>
                <p className="text-2xl font-bold text-gray-700">{abgeschlossen}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-gray-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-blue-500">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Prüfungen</p>
                <p className="text-2xl font-bold text-blue-600">{pruefungen.length}</p>
              </div>
              <Users className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Status-Verteilung */}
        <Card>
          <CardHeader>
            <CardTitle>Status-Verteilung</CardTitle>
          </CardHeader>
          <CardContent>
            {statusDistribution.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={statusDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {statusDistribution.map((_entry, index) => (
                      <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-[300px] text-gray-500">
                Keine Daten verfügbar
              </div>
            )}
          </CardContent>
        </Card>

        {/* Top Kunden */}
        <Card>
          <CardHeader>
            <CardTitle>Top 5 Kunden nach Reklamationen</CardTitle>
          </CardHeader>
          <CardContent>
            {topKunden.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={topKunden}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="count" fill="#3b82f6" name="Anzahl Reklamationen" />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-[300px] text-gray-500">
                Keine Daten verfügbar
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Aktuelle Reklamationen */}
      <Card>
        <CardHeader>
          <CardTitle>Aktuelle Reklamationen</CardTitle>
        </CardHeader>
        <CardContent>
          {recentReklamationen.length > 0 ? (
            <div className="space-y-4">
              {recentReklamationen.map((rek) => {
                const kundeId = extractRecordId(rek.fields.kunde);
                const kunde = kundeId ? kunden.find(k => k.record_id === kundeId) : null;
                const kundenName = kunde
                  ? `${kunde.fields.vorname || ''} ${kunde.fields.nachname || ''}`.trim() || 'Unbekannt'
                  : 'Unbekannt';

                return (
                  <div
                    key={rek.record_id}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <p className="font-semibold text-gray-900">
                          {rek.fields.reklamationsnummer || 'N/A'}
                        </p>
                        <Badge className={`${STATUS_COLORS[rek.fields.status || '']} text-white`}>
                          {STATUS_LABELS[rek.fields.status || ''] || 'Unbekannt'}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600">Kunde: {kundenName}</p>
                      {rek.fields.beschreibung && (
                        <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                          {rek.fields.beschreibung}
                        </p>
                      )}
                    </div>
                    <div className="text-right ml-4">
                      {rek.fields.reklamationsbetrag && (
                        <p className="font-bold text-lg text-gray-900">
                          {rek.fields.reklamationsbetrag.toFixed(2)} €
                        </p>
                      )}
                      <p className="text-xs text-gray-500">
                        {rek.fields.einreichungsdatum
                          ? format(new Date(rek.fields.einreichungsdatum), 'dd.MM.yyyy', { locale: de })
                          : format(new Date(rek.createdat), 'dd.MM.yyyy', { locale: de })}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12 text-gray-500">
              <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>Noch keine Reklamationen vorhanden</p>
              <Button className="mt-4" onClick={() => setDialogOpen(true)}>
                Erste Reklamation erstellen
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Team-Übersicht */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Team-Übersicht</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <span className="text-sm font-medium text-gray-700">Sachbearbeiter</span>
                <span className="text-lg font-bold text-blue-600">
                  {mitarbeiter.filter(m => m.fields.rolle === 'sachbearbeiter').length}
                </span>
              </div>
              <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                <span className="text-sm font-medium text-gray-700">Teamleiter</span>
                <span className="text-lg font-bold text-purple-600">
                  {mitarbeiter.filter(m => m.fields.rolle === 'teamleiter').length}
                </span>
              </div>
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <span className="text-sm font-medium text-gray-700">Gesamt Mitarbeiter</span>
                <span className="text-lg font-bold text-green-600">
                  {mitarbeiter.length}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Freigaben-Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <span className="text-sm font-medium text-gray-700">Freigegeben</span>
                <span className="text-lg font-bold text-green-600">
                  {freigaben.filter(f => f.fields.freigabestatus === 'freigegeben').length}
                </span>
              </div>
              <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                <span className="text-sm font-medium text-gray-700">Abgelehnt</span>
                <span className="text-lg font-bold text-red-600">
                  {freigaben.filter(f => f.fields.freigabestatus === 'abgelehnt').length}
                </span>
              </div>
              <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                <span className="text-sm font-medium text-gray-700">Zurückgestellt</span>
                <span className="text-lg font-bold text-yellow-600">
                  {freigaben.filter(f => f.fields.freigabestatus === 'zurueckgestellt').length}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
