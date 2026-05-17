import { useState } from "react";
import { Plus, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

type Props = {
  label: string;
  values: string[];
  selected: string;
  onSelect: (v: string) => void;
  onAdd: (v: string) => void;
  onRemove: (v: string) => void;
  placeholder?: string;
};

export function DynamicField({ label, values, selected, onSelect, onAdd, onRemove, placeholder }: Props) {
  const [draft, setDraft] = useState("");

  const submit = () => {
    const v = draft.trim().toUpperCase();
    if (!v || values.includes(v)) return;
    onAdd(v);
    onSelect(v);
    setDraft("");
  };

  return (
    <div className="space-y-2">
      <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</Label>
      <Select value={selected} onValueChange={onSelect}>
        <SelectTrigger className="h-10 bg-background">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {values.map((v) => (
            <SelectItem key={v} value={v}>{v}</SelectItem>
          ))}
        </SelectContent>
      </Select>
      <div className="flex gap-1.5">
        <Input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), submit())}
          placeholder={placeholder ?? `Tambah ${label.toLowerCase()}...`}
          className="h-9 text-sm"
        />
        <Button type="button" size="icon" variant="outline" onClick={submit} className="h-9 w-9 shrink-0">
          <Plus className="h-4 w-4" />
        </Button>
      </div>
      <div className="flex flex-wrap gap-1.5 pt-1 min-h-[1.75rem]">
        {values.map((v) => (
          <span
            key={v}
            className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary"
          >
            {v}
            {values.length > 1 && (
              <button
                type="button"
                onClick={() => onRemove(v)}
                className="rounded-full opacity-60 hover:opacity-100 hover:text-destructive transition"
                aria-label={`Hapus ${v}`}
              >
                <X className="h-3 w-3" />
              </button>
            )}
          </span>
        ))}
      </div>
    </div>
  );
}
