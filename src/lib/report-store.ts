import { useEffect, useState } from "react";
import {
  DEFAULT_ACTIVITIES,
  DEFAULT_JABATAN,
  DEFAULT_NAMA,
  DEFAULT_NRP,
  DEFAULT_PANGKAT,
  DEFAULT_POLDA,
  DEFAULT_RESOR,
  DEFAULT_SEKTOR,
  DEFAULT_UNIT,
  type Activity,
} from "@/data/presets";

export type ReportState = {
  polda: string[];
  resor: string[];
  sektor: string[];
  unit: string[];
  jabatan: string[];
  pangkat: string[];
  nama: string[];
  nrp: string[];
  selected: {
    polda: string;
    resor: string;
    sektor: string;
    unit: string;
    jabatan: string;
    pangkat: string;
    nama: string;
    nrp: string;
  };
  activities: Activity[];
};

const KEY = "polda-report-v1";

const initial: ReportState = {
  polda: DEFAULT_POLDA,
  resor: DEFAULT_RESOR,
  sektor: DEFAULT_SEKTOR,
  unit: DEFAULT_UNIT,
  jabatan: DEFAULT_JABATAN,
  pangkat: DEFAULT_PANGKAT,
  nama: DEFAULT_NAMA,
  nrp: DEFAULT_NRP,
  selected: {
    polda: DEFAULT_POLDA[0],
    resor: DEFAULT_RESOR[0],
    sektor: DEFAULT_SEKTOR[0],
    unit: DEFAULT_UNIT[0],
    jabatan: DEFAULT_JABATAN[0],
    pangkat: DEFAULT_PANGKAT[0],
    nama: DEFAULT_NAMA[0],
    nrp: DEFAULT_NRP[0],
  },
  activities: DEFAULT_ACTIVITIES,
};

export function useReportStore() {
  const [state, setState] = useState<ReportState>(initial);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setState({ ...initial, ...JSON.parse(raw) });
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) localStorage.setItem(KEY, JSON.stringify(state));
  }, [state, hydrated]);

  return { state, setState };
}
