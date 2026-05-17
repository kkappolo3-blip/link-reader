import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Database, FileDown, Settings2, Sparkles, Users } from "lucide-react";
import logoBinmas from "@/assets/logo-binmas.png";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";
import { DynamicField } from "@/components/report/DynamicField";
import { ActivitiesTable } from "@/components/report/ActivitiesTable";
import { useReportStore } from "@/lib/report-store";
import { generateReport } from "@/lib/generate-docx";
import { BULAN } from "@/data/presets";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Generator Laporan Kegiatan Harian — Polda Gorontalo" },
      { name: "description", content: "Tool otomatis membuat laporan kegiatan harian Bhabinkamtibmas Kepolisian Daerah Gorontalo." },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const { state, setState } = useReportStore();
  const [month, setMonth] = useState(new Date().getMonth());
  const [year, setYear] = useState(new Date().getFullYear());
  const [busy, setBusy] = useState(false);

  const years = useMemo(() => {
    const y = new Date().getFullYear();
    return [y - 1, y, y + 1, y + 2];
  }, []);

  const updateList = (key: keyof typeof state.selected) => ({
    select: (v: string) => setState({ ...state, selected: { ...state.selected, [key]: v } }),
    add: (v: string) => setState({ ...state, [key]: [...state[key], v] }),
    remove: (v: string) => {
      const next = state[key].filter((x) => x !== v);
      setState({
        ...state,
        [key]: next,
        selected: { ...state.selected, [key]: state.selected[key] === v ? next[0] : state.selected[key] },
      });
    },
  });

  const handleGenerate = async () => {
    setBusy(true);
    try {
      await generateReport({ ...state.selected, month, year, activities: state.activities });
      toast.success("Laporan berhasil dibuat", { description: `${BULAN[month]} ${year}` });
    } catch (e) {
      toast.error("Gagal membuat laporan", { description: String(e) });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30">
      <Toaster richColors position="top-right" />

      {/* HERO */}
      <header className="relative overflow-hidden border-b">
        <div className="absolute inset-0 bg-[var(--gradient-hero)]" />
        <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:24px_24px]" />
        <div className="relative mx-auto max-w-7xl px-6 py-10 md:py-14">
          <div className="flex items-center gap-4 text-korps-foreground">
            <div className="flex h-20 w-20 md:h-24 md:w-24 items-center justify-center rounded-2xl bg-white/95 backdrop-blur ring-1 ring-white/30 shadow-lg p-1.5 shrink-0">
              <img src={logoBinmas} alt="Logo Binmas Presisi" className="h-full w-full object-contain" />
            </div>
            <div>
              <div className="text-xs font-semibold tracking-[0.2em] text-white/70 uppercase">
                Kepolisian Daerah {state.selected.polda}
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-white">Generator Laporan Kegiatan Harian</h1>
              <p className="text-sm text-white/70 mt-0.5">Bhabinkamtibmas · Otomatis & Cepat</p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { icon: Database, label: "Kegiatan", value: state.activities.length },
              { icon: Users, label: "Unit Kerja", value: state.unit.length },
              { icon: Settings2, label: "Resor", value: state.resor.length },
              { icon: Sparkles, label: "Polda", value: state.polda.length },
            ].map((s) => (
              <div key={s.label} className="rounded-xl bg-white/10 backdrop-blur p-3 ring-1 ring-white/15">
                <s.icon className="h-4 w-4 text-white/70" />
                <div className="mt-1.5 text-2xl font-bold text-white">{s.value}</div>
                <div className="text-xs text-white/60">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-8 space-y-6">
        {/* Pengaturan */}
        <Card className="shadow-[var(--shadow-card)]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings2 className="h-5 w-5 text-primary" />
              Pengaturan Data
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="kop">
              <TabsList className="grid w-full max-w-md grid-cols-2">
                <TabsTrigger value="kop">Kop Surat</TabsTrigger>
                <TabsTrigger value="pejabat">Pejabat Tanda Tangan</TabsTrigger>
              </TabsList>

              <TabsContent value="kop" className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                <DynamicField
                  label="Polda"
                  values={state.polda}
                  selected={state.selected.polda}
                  {...{ onSelect: updateList("polda").select, onAdd: updateList("polda").add, onRemove: updateList("polda").remove }}
                />
                <DynamicField
                  label="Resor"
                  values={state.resor}
                  selected={state.selected.resor}
                  {...{ onSelect: updateList("resor").select, onAdd: updateList("resor").add, onRemove: updateList("resor").remove }}
                />
                <DynamicField
                  label="Sektor"
                  values={state.sektor}
                  selected={state.selected.sektor}
                  {...{ onSelect: updateList("sektor").select, onAdd: updateList("sektor").add, onRemove: updateList("sektor").remove }}
                />
                <DynamicField
                  label="Unit Kerja"
                  values={state.unit}
                  selected={state.selected.unit}
                  {...{ onSelect: updateList("unit").select, onAdd: updateList("unit").add, onRemove: updateList("unit").remove }}
                />
              </TabsContent>

              <TabsContent value="pejabat" className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                <DynamicField label="Jabatan" values={state.jabatan} selected={state.selected.jabatan}
                  {...{ onSelect: updateList("jabatan").select, onAdd: updateList("jabatan").add, onRemove: updateList("jabatan").remove }} />
                <DynamicField label="Pangkat" values={state.pangkat} selected={state.selected.pangkat}
                  {...{ onSelect: updateList("pangkat").select, onAdd: updateList("pangkat").add, onRemove: updateList("pangkat").remove }} />
                <DynamicField label="Nama" values={state.nama} selected={state.selected.nama}
                  {...{ onSelect: updateList("nama").select, onAdd: updateList("nama").add, onRemove: updateList("nama").remove }} />
                <DynamicField label="NRP" values={state.nrp} selected={state.selected.nrp}
                  {...{ onSelect: updateList("nrp").select, onAdd: updateList("nrp").add, onRemove: updateList("nrp").remove }} />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Kegiatan */}
        <Card className="shadow-[var(--shadow-card)]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="h-5 w-5 text-primary" />
              Database Kegiatan
              <span className="ml-2 rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                {state.activities.length} kegiatan
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ActivitiesTable
              activities={state.activities}
              onAdd={(a) => setState({ ...state, activities: [...state.activities, a] })}
              onRemove={(id) => setState({ ...state, activities: state.activities.filter((x) => x.id !== id) })}
            />
          </CardContent>
        </Card>

        {/* Generate */}
        <Card className="shadow-[var(--shadow-card)] border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileDown className="h-5 w-5 text-primary" />
              Generate Laporan
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row gap-4 items-end">
              <div className="space-y-1.5 flex-1 max-w-xs">
                <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Bulan</Label>
                <Select value={String(month)} onValueChange={(v) => setMonth(Number(v))}>
                  <SelectTrigger className="h-10"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {BULAN.map((b, i) => <SelectItem key={b} value={String(i)}>{b}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5 flex-1 max-w-[10rem]">
                <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Tahun</Label>
                <Select value={String(year)} onValueChange={(v) => setYear(Number(v))}>
                  <SelectTrigger className="h-10"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {years.map((y) => <SelectItem key={y} value={String(y)}>{y}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <Button
                onClick={handleGenerate}
                disabled={busy}
                size="lg"
                className="h-11 gap-2 bg-gradient-to-r from-primary to-[oklch(0.42_0.18_270)] hover:opacity-90"
              >
                <FileDown className="h-5 w-5" />
                {busy ? "Membuat..." : "Generate Laporan (.docx)"}
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-4">
              Laporan akan dibuat untuk seluruh hari kerja (Senin–Jumat) bulan {BULAN[month]} {year} menggunakan kop & pejabat yang dipilih.
            </p>
          </CardContent>
        </Card>

        <footer className="text-center text-xs text-muted-foreground py-6">
          Kepolisian Daerah {state.selected.polda} · {state.selected.unit}
        </footer>
      </main>
    </div>
  );
}
