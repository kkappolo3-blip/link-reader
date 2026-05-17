import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { Activity } from "@/data/presets";

type Props = {
  activities: Activity[];
  onAdd: (a: Activity) => void;
  onRemove: (id: string) => void;
};

export function ActivitiesTable({ activities, onAdd, onRemove }: Props) {
  const [form, setForm] = useState({ nama: "", sasaran: "", hasil: "", personel: "1 Orang" });

  const submit = () => {
    if (!form.nama.trim()) return;
    onAdd({ id: crypto.randomUUID(), ...form });
    setForm({ nama: "", sasaran: "", hasil: "", personel: "1 Orang" });
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr_1fr_140px_auto] gap-2 items-end p-3 rounded-lg bg-muted/40 border">
        {(["nama", "sasaran", "hasil", "personel"] as const).map((k) => (
          <div key={k} className="space-y-1.5">
            <Label className="text-xs font-medium capitalize">{k === "nama" ? "Nama Kegiatan" : k}</Label>
            <Input
              value={form[k]}
              onChange={(e) => setForm({ ...form, [k]: e.target.value })}
              onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), submit())}
              placeholder={k === "nama" ? "Nama kegiatan..." : k === "sasaran" ? "Sasaran..." : k === "hasil" ? "Hasil yang dicapai..." : "1 Orang"}
              className="h-9 bg-background"
            />
          </div>
        ))}
        <Button onClick={submit} className="h-9 gap-1.5 bg-gradient-to-r from-primary to-[oklch(0.42_0.18_270)]">
          <Plus className="h-4 w-4" /> Tambah
        </Button>
      </div>

      <div className="rounded-lg border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/60 hover:bg-muted/60">
              <TableHead className="w-12 text-center">No</TableHead>
              <TableHead>Kegiatan</TableHead>
              <TableHead>Sasaran</TableHead>
              <TableHead>Hasil</TableHead>
              <TableHead className="w-24">Personel</TableHead>
              <TableHead className="w-12" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {activities.map((a, i) => (
              <TableRow key={a.id} className="even:bg-muted/20">
                <TableCell className="text-center text-muted-foreground">{i + 1}</TableCell>
                <TableCell className="font-medium">{a.nama}</TableCell>
                <TableCell className="text-muted-foreground">{a.sasaran}</TableCell>
                <TableCell className="text-muted-foreground">{a.hasil}</TableCell>
                <TableCell>{a.personel}</TableCell>
                <TableCell>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => onRemove(a.id)}
                    className="h-8 w-8 text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
