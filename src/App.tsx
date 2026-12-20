// @ts-nocheck
import * as React from "react";
import { useState, useMemo, useEffect, useRef, Fragment } from "react";
import {
  Save,
  Users,
  Trophy,
  History,
  Search,
  UserPlus,
  X,
  Trash2,
  Edit3,
  CheckCircle,
  Pencil,
  PlusCircle,
  ArrowLeft,
  Settings,
  Crown,
  Ticket,
  Phone,
  Image as ImageIcon,
  AlertTriangle,
  ShieldAlert,
  Download,
  Calculator,
  Coins,
  RotateCcw,
  UploadCloud,
  Mail,
  Home,
  Briefcase,
  Flag,
  Layers,
  Grid,
  Printer,
  Table,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

// ==============================================
// 1. CONFIGURATION, CONSTANTES & THÈME (VERSION 2027)
// ==============================================
const STORAGE_KEY = "mdc_app_v2027_prod";
const LEGACY_STORAGE_KEY = "mdc_app_v26_simul_finale";

const THEME = {
  bg: "bg-[#0a1930]",
  gold: "text-[#d4af37]",
  goldBorder: "border-[#d4af37]",
  goldBg: "bg-[#d4af37]",
};

// Poules de qualification (jusqu'à 12 poules : A à L)
// Note : "POULE_F" est utilisée en interne pour la poule F afin d'éviter tout conflit avec la Finale "F"
const QUALIF_POULES = [
  { key: "A", label: "A" },
  { key: "B", label: "B" },
  { key: "C", label: "C" },
  { key: "D", label: "D" },
  { key: "E", label: "E" },
  { key: "POULE_F", label: "F" },
  { key: "G", label: "G" },
  { key: "H", label: "H" },
  { key: "I", label: "I" },
  { key: "J", label: "J" },
  { key: "K", label: "K" },
  { key: "L", label: "L" },
];
const QUALIF_POULE_KEYS = QUALIF_POULES.map((p) => p.key);

// Sous-poules des Quarts de Finale (4 poules de 4)
const QUART_POULES = [
  { key: "QUART_A", label: "A", fullLabel: "QUART — POULE A" },
  { key: "QUART_B", label: "B", fullLabel: "QUART — POULE B" },
  { key: "QUART_C", label: "C", fullLabel: "QUART — POULE C" },
  { key: "QUART_D", label: "D", fullLabel: "QUART — POULE D" },
];
const QUART_POULE_KEYS = QUART_POULES.map((p) => p.key);

// Sous-poules des Demi-Finales (2 poules de 4)
const DEMI_POULES = [
  { key: "DEMI_1", label: "1", fullLabel: "DEMI-FINALE 1" },
  { key: "DEMI_2", label: "2", fullLabel: "DEMI-FINALE 2" },
];
const DEMI_POULE_KEYS = DEMI_POULES.map((p) => p.key);

// Phases finales configurables
const FINAL_PHASES = [
  {
    key: "F",
    shortLabel: "F1",
    label: "FINALE F1",
    bgClass: "bg-[#0a1930] text-[#d4af37] border-[#d4af37]",
    matrixHeader: "bg-[#d4af37] text-[#0a1930]",
  },
  {
    key: "F2",
    shortLabel: "F2",
    label: "FINALE F2",
    bgClass: "bg-[#0a1930] text-[#d4af37] border-[#d4af37]",
    matrixHeader: "bg-amber-300 text-[#0a1930]",
  },
  {
    key: "DEMI",
    shortLabel: "1/2",
    label: "DEMI-FINALES",
    bgClass: "bg-indigo-950 text-indigo-200 border-indigo-400",
    matrixHeader: "bg-indigo-700 text-white",
  },
  {
    key: "QUART",
    shortLabel: "1/4",
    label: "QUARTS DE FINALE",
    bgClass: "bg-sky-950 text-sky-200 border-sky-400",
    matrixHeader: "bg-sky-700 text-white",
  },
  {
    key: "8E",
    shortLabel: "8e",
    label: "8e DE FINALE",
    bgClass: "bg-teal-950 text-teal-200 border-teal-400",
    matrixHeader: "bg-teal-700 text-white",
  },
];

const DEFAULT_PHASE_CONFIG = {
  "8E": { minTour: 1, maxTour: 5 },
  QUART: { minTour: 6, maxTour: 10 },
  DEMI: { minTour: 11, maxTour: 15 },
  F: { minTour: 16, maxTour: 20 },
  F2: { minTour: 16, maxTour: "" },
};

// Équipes officielles de la Coupe de Martinique (mémoire par défaut + simulation)
const COUPE_MARTINIQUE_24_TEAMS = [
  { name: "L'Alliance", paid: false },
  { name: "Les 3.0.0", paid: true },
  { name: "Les 5 Éléments", paid: false },
  { name: "FC SCORPION", paid: false },
  { name: "PANTHÉON", paid: false },
  { name: "VORTEX", paid: false },
  { name: "OLYMPE", paid: false },
  { name: "FC MAÎTRE DU JEU", paid: false },
  { name: "Gladiators", paid: false },
  { name: "ALL BLACKS", paid: false },
  { name: "Bushido", paid: false },
  { name: "LA COCHONNERIE", paid: false },
  { name: "FC IMPREVISIBLE", paid: false },
  { name: "OU ZA SAV", paid: true },
  { name: "Les Protecteurs", paid: true },
  { name: "Les Bons Samaritains", paid: false },
  { name: "LES BÂTARDS", paid: false },
  { name: "THE TIGERS", paid: true },
  { name: "The Expendable", paid: true },
  { name: "Ou Pri An Sa", paid: false },
  { name: "LES TITANS", paid: false },
  { name: "LES FOUETTARDS", paid: false },
  { name: "AVÉ MANIXXX", paid: false },
  { name: "Lanterne Rouge", paid: false },
];

// Prénoms/pseudos réalistes pour la simulation 24 équipes (96 joueurs)
const SIMUL_PLAYER_NAMES = [
  "TOKI", "DANILO", "YAKARI", "MATHEW",
  "SYLVESTRE", "KAL", "PHILOU 300", "SINA",
  "CHATWOMAN", "ZIZOU", "L'ARROGANTE", "JESSKILLA",
  "KARMA", "LE FUGITIF", "TAUR", "DRACO",
  "KARNAGE", "CHRONOS", "TREFLE", "LE FILS",
  "DOUGLAS", "LE BOSS", "DRAGON ROUGE", "LANMOU",
  "LU10", "KINTEZ", "TANOU", "LE PERE",
  "LA MONTAGNE", "LA MENACE", "LA SENTENCE", "TWIX",
  "LUDJY", "TISHAB", "LUDY", "SE",
  "LE BARON", "RORO DMV", "GRIN CHIEN", "ABYSMAL",
  "SHANKS", "LE SURNATUREL", "SHAWW", "KIMIKO",
  "BOODOOMSON", "TI DYDY", "TI LAUW", "JOJOMINO",
  "TI BILOU", "RENÉ", "WILLKO", "STORM",
  "TOTOR", "LE G", "THEO", "THE 972",
  "LA CHABINE", "LE PROTECTEUR", "KAIZEN", "JC",
  "SUPERMAN", "YOGI", "AMIGO", "LA GUEPE",
  "XENA", "BOBY", "L'ANTAGONISTE", "LABOUGY",
  "THE TIGER", "EL MAESTRO", "PSYCKO", "DELL",
  "CABRI", "DIDINE", "SULLY", "SAD",
  "MAXO", "MICKAEL", "CEDRIC", "JR",
  "SWESWE", "PAPII", "ENZO", "GOGO",
  "LE H", "LYLY PAKER", "BIBINE", "IKA H",
  "OJ", "MOMO", "JOHN WICK", "YOYO",
  "KENS", "GIO", "JEANNO", "LE PHOENIX",
];

// ==============================================
// 2. UTILITAIRES MÉTIER (POULES, TOURS, SCORES, GARDE-FOU)
// ==============================================

const getPouleDisplayLabel = (key) => {
  const found = QUALIF_POULES.find((p) => p.key === key);
  return found ? found.label : key;
};

const getActivePouleCount = (tournament) => {
  let maxIdx = (tournament?.pouleCount || 4) - 1;
  QUALIF_POULES.forEach((p, idx) => {
    if (tournament?.poules?.[p.key]?.length > 0 && idx > maxIdx) {
      maxIdx = idx;
    }
  });
  return Math.max(4, Math.min(QUALIF_POULES.length, maxIdx + 1));
};

const extractTourNumber = (tableVal) => {
  if (!tableVal) return null;
  const match = tableVal.toString().match(/TOUR\s*(\d+)/i);
  if (match) return parseInt(match[1], 10);
  return null;
};

const getPhaseRange = (phaseKey, phaseConfig) => {
  const baseKey = QUART_POULE_KEYS.includes(phaseKey)
    ? "QUART"
    : DEMI_POULE_KEYS.includes(phaseKey)
    ? "DEMI"
    : phaseKey;
  const cfg = phaseConfig?.[baseKey];
  if (!cfg) {
    if (baseKey === "F" || baseKey === "F2") return { min: 6, max: null };
    return { min: null, max: null };
  }
  const min =
    cfg.minTour !== "" && cfg.minTour !== null && cfg.minTour !== undefined
      ? parseInt(cfg.minTour, 10)
      : null;
  const max =
    cfg.maxTour !== "" && cfg.maxTour !== null && cfg.maxTour !== undefined
      ? parseInt(cfg.maxTour, 10)
      : null;
  return {
    min: Number.isNaN(min) ? null : min,
    max: Number.isNaN(max) ? null : max,
  };
};

const getPhaseRangeLabel = (phaseKey, phaseConfig) => {
  const { min, max } = getPhaseRange(phaseKey, phaseConfig);
  if (min !== null && max !== null) return `T${min}–T${max}`;
  if (min !== null) return `T${min}+`;
  if (max !== null) return `T1–T${max}`;
  return "Tous tours";
};

const computePhaseScore = (playerHistory, phaseKey, phaseConfig) => {
  const { min, max } = getPhaseRange(phaseKey, phaseConfig);
  let sum = 0;
  (playerHistory || []).forEach((h) => {
    const tNum = extractTourNumber(h.tour);
    if (min === null && max === null) {
      sum += h.score;
      return;
    }
    if (tNum !== null) {
      const okMin = min === null || tNum >= min;
      const okMax = max === null || tNum <= max;
      if (okMin && okMax) sum += h.score;
    }
  });
  return sum;
};

// Récupère toutes les entités (équipes ou playerId string) qualifiées pour une phase
const getPhaseEntities = (tournament, phaseKey) => {
  const poules = tournament?.poules || {};
  if (phaseKey === "QUART") {
    const set = new Set(poules.QUART || []);
    QUART_POULE_KEYS.forEach((k) => (poules[k] || []).forEach((e) => set.add(e)));
    return Array.from(set);
  }
  if (phaseKey === "DEMI") {
    const set = new Set(poules.DEMI || []);
    DEMI_POULE_KEYS.forEach((k) => (poules[k] || []).forEach((e) => set.add(e)));
    return Array.from(set);
  }
  return poules[phaseKey] || [];
};

// Garde-fou tour par tour : détecte qui a déjà un score et qui manque sur le tour actif
const analyzeTourStatus = (tournament, tourNumRaw, phaseOverride = "AUTO") => {
  const tourNum = parseInt(tourNumRaw, 10);
  if (!tourNum || Number.isNaN(tourNum)) return null;

  const scoredIds = new Set();
  (tournament.games || []).forEach((g) => {
    const gTour = extractTourNumber(g.table);
    if (gTour === tourNum) {
      (g.results || []).forEach((r) => scoredIds.add(r.playerId));
    }
  });

  // Détection automatique de la phase correspondant au numéro de tour
  let detectedPhaseKey = null;
  let detectedPhaseLabel = "Tous les inscrits";
  const phaseOrder = ["F", "F2", "DEMI", "QUART", "8E"];

  if (phaseOverride === "ALL") {
    detectedPhaseKey = null;
    detectedPhaseLabel = "Tous les inscrits";
  } else if (phaseOverride !== "AUTO") {
    detectedPhaseKey = phaseOverride;
    const pObj = FINAL_PHASES.find((p) => p.key === phaseOverride);
    detectedPhaseLabel = pObj ? pObj.label : phaseOverride;
  } else {
    for (const pk of phaseOrder) {
      const entities = getPhaseEntities(tournament, pk);
      if (entities.length === 0) continue;
      const { min, max } = getPhaseRange(pk, tournament.phaseConfig);
      if (min === null && max === null) continue;
      const okMin = min === null || tourNum >= min;
      const okMax = max === null || tourNum <= max;
      if (okMin && okMax) {
        detectedPhaseKey = pk;
        const pObj = FINAL_PHASES.find((p) => p.key === pk);
        detectedPhaseLabel = pObj ? pObj.label : pk;
        break;
      }
    }
  }

  // Filtrage des joueurs attendus
  let expectedPlayers = tournament.registrations || [];
  if (detectedPhaseKey) {
    const entities = getPhaseEntities(tournament, detectedPhaseKey);
    if (entities.length > 0) {
      if (tournament.isTeamMode) {
        expectedPlayers = expectedPlayers.filter((r) =>
          entities.includes(r.team)
        );
      } else {
        expectedPlayers = expectedPlayers.filter((r) =>
          entities.includes(r.playerId.toString())
        );
      }
    }
  }

  const missingPlayers = expectedPlayers
    .filter((p) => !scoredIds.has(p.playerId))
    .sort((a, b) => (a.tourneyNumber || 0) - (b.tourneyNumber || 0));

  const expectedScoredCount = expectedPlayers.filter((p) =>
    scoredIds.has(p.playerId)
  ).length;

  return {
    tourNum,
    scoredIds,
    expectedPlayers,
    missingPlayers,
    expectedScoredCount,
    totalExpected: expectedPlayers.length,
    detectedPhaseKey,
    detectedPhaseLabel,
    isComplete: expectedPlayers.length > 0 && missingPlayers.length === 0,
  };
};

// ==============================================
// 3. GÉNÉRATEUR DE SIMULATION (COUPE DE MARTINIQUE 24 ÉQUIPES)
// ==============================================

const buildCoupeMartiniqueSimulation = () => {
  const scoreScenarios = [
    [5, -1, -1],
    [4, -1, 1],
    [2, 1, 1],
    [4, -1, 2],
  ];

  const registrations = [];
  const teamPlayersMap = {};
  let pId = 1001;

  COUPE_MARTINIQUE_24_TEAMS.forEach((teamObj, tIdx) => {
    teamPlayersMap[teamObj.name] = [];
    for (let j = 0; j < 4; j++) {
      const idx = tIdx * 4 + j;
      const playerName =
        SIMUL_PLAYER_NAMES[idx] || `Joueur ${idx + 1}`;
      const reg = {
        playerId: pId,
        memberNumber: pId,
        name: playerName,
        tourneyNumber: idx + 1,
        paid: teamObj.paid,
        team: teamObj.name,
      };
      registrations.push(reg);
      teamPlayersMap[teamObj.name].push(pId);
      pId++;
    }
  });

  // Répartition en 6 poules de 4 (serpentin par tête de série)
  const pouleKeys6 = ["A", "B", "C", "D", "E", "POULE_F"];
  const poules = {
    A: [],
    B: [],
    C: [],
    D: [],
    E: [],
    POULE_F: [],
    "8E": COUPE_MARTINIQUE_24_TEAMS.map((t) => t.name),
    QUART: [],
    QUART_A: [],
    QUART_B: [],
    QUART_C: [],
    QUART_D: [],
    DEMI: [],
    DEMI_1: [],
    DEMI_2: [],
    F: [],
    F2: [],
  };

  COUPE_MARTINIQUE_24_TEAMS.forEach((teamObj, idx) => {
    const row = Math.floor(idx / 6);
    const col = row % 2 === 0 ? idx % 6 : 5 - (idx % 6);
    poules[pouleKeys6[col]].push(teamObj.name);
  });

  const games = [];
  let gameId = 50000;

  // Simule une phase complète (4 joueurs issus de 4 équipes différentes par table, 8 parties par tour)
  const simulatePhase = (groupsOf4Teams, tourStart, tourEnd, dateStr, timeStr) => {
    const phaseTeamScores = {};
    groupsOf4Teams.flat().forEach((t) => {
      phaseTeamScores[t] = 0;
    });

    for (let tour = tourStart; tour <= tourEnd; tour++) {
      groupsOf4Teams.forEach((groupTeams) => {
        for (let seat = 0; seat < 4; seat++) {
          const tableEntries = groupTeams.map((tName, teamOffset) => {
            const playerIdx = (seat + tour + teamOffset) % 4;
            return {
              playerId: teamPlayersMap[tName][playerIdx],
              team: tName,
            };
          });

          // 8 parties par tour : chaque joueur se repose 2 parties
          for (let h = 0; h < 8; h++) {
            const restingIdx = Math.floor(h / 2);
            const activeThree = tableEntries.filter((_, idx) => idx !== restingIdx);
            const shuffled = [...activeThree].sort(() => 0.5 - Math.random());
            const scenario =
              scoreScenarios[Math.floor(Math.random() * scoreScenarios.length)];

            const results = shuffled.map((entry, idx) => {
              const sc = scenario[idx];
              phaseTeamScores[entry.team] =
                (phaseTeamScores[entry.team] || 0) + sc;
              return { playerId: entry.playerId, score: sc };
            });

            games.push({
              id: gameId++,
              table: `TOUR ${tour}`,
              date: dateStr,
              time: timeStr,
              results,
            });
          }
        }
      });
    }

    return phaseTeamScores;
  };

  const chunkBy4 = (arr) => {
    const res = [];
    for (let i = 0; i < arr.length; i += 4) {
      res.push(arr.slice(i, i + 4));
    }
    return res;
  };

  // PHASE 1 : 8e de Finale (24 équipes en 6 poules de 4 — Tours 1 à 5)
  const groups8e = pouleKeys6.map((k) => poules[k]);
  const scores8e = simulatePhase(groups8e, 1, 5, "05/12/2026", "14:00");

  // Qualification Quarts : Top 16 réparti en 4 poules de 4 (QUART_A, QUART_B, QUART_C, QUART_D)
  const top16 = [...poules["8E"]]
    .sort((a, b) => (scores8e[b] || 0) - (scores8e[a] || 0))
    .slice(0, 16);
  poules.QUART = top16;
  const quartGroups = chunkBy4(top16);
  poules.QUART_A = quartGroups[0] || [];
  poules.QUART_B = quartGroups[1] || [];
  poules.QUART_C = quartGroups[2] || [];
  poules.QUART_D = quartGroups[3] || [];

  // PHASE 2 : Quarts de Finale (16 équipes en 4 poules de 4 — Tours 6 à 10)
  const scoresQuart = simulatePhase(quartGroups, 6, 10, "05/12/2026", "17:30");

  // Qualification Demi-Finales : Top 8 réparti en 2 poules de 4 (DEMI_1, DEMI_2)
  const top8 = [...top16]
    .sort((a, b) => (scoresQuart[b] || 0) - (scoresQuart[a] || 0))
    .slice(0, 8);
  poules.DEMI = top8;
  const demiGroups = chunkBy4(top8);
  poules.DEMI_1 = demiGroups[0] || [];
  poules.DEMI_2 = demiGroups[1] || [];

  // PHASE 3 : Demi-Finales (8 équipes en 2 poules de 4 — Tours 11 à 15)
  const scoresDemi = simulatePhase(demiGroups, 11, 15, "06/12/2026", "11:00");

  // Qualification Finale unique : Top 4 (Tours 16 à 20)
  const top4 = [...top8]
    .sort((a, b) => (scoresDemi[b] || 0) - (scoresDemi[a] || 0))
    .slice(0, 4);
  poules.F = top4;

  // PHASE 4 : Finale unique (4 équipes — Tours 16 à 20)
  simulatePhase([top4], 16, 20, "06/12/2026", "16:00");

  return {
    id: 20261205,
    name: "COUPE DE MARTINIQUE (SIMUL 24 ÉQUIPES)",
    date: "05/12/2026",
    entryFee: 20,
    isTeamMode: true,
    pouleCount: 6,
    phaseConfig: {
      "8E": { minTour: 1, maxTour: 5 },
      QUART: { minTour: 6, maxTour: 10 },
      DEMI: { minTour: 11, maxTour: 15 },
      F: { minTour: 16, maxTour: 20 },
      F2: { minTour: 16, maxTour: "" },
    },
    registrations,
    teams: COUPE_MARTINIQUE_24_TEAMS.map((t) => t.name),
    poules,
    games: games.reverse(),
    lastTourNum: "20",
  };
};

// Données initiales (Base membres + Simulation 24 équipes)
const initialMembers = SIMUL_PLAYER_NAMES.map((name, i) => ({
  id: 1001 + i,
  memberNumber: 1001 + i,
  name,
  pseudo2: "",
  lastName: "",
  firstName: "",
  address: "",
  email: "",
  phone: "",
  licensed2027: false,
}));

const initialData = {
  members: initialMembers,
  tournaments: [buildCoupeMartiniqueSimulation()],
  logo: null,
  savedTeams: COUPE_MARTINIQUE_24_TEAMS.map((t) => t.name),
};

// ==============================================
// 4. COMPOSANTS UI (TOAST, MODALES, LOGO, SIMULATEUR, RECHERCHE)
// ==============================================

const ToastBanner = ({ toast, onClose }) => {
  if (!toast) return null;
  const styles = {
    success: "bg-emerald-600 text-white border-emerald-400",
    error: "bg-red-600 text-white border-red-400",
    warning: "bg-amber-500 text-[#0a1930] border-amber-300",
    info: "bg-[#0a1930] text-[#d4af37] border-[#d4af37]",
  };
  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[220] w-[92%] max-w-md print:hidden animate-in fade-in">
      <div
        className={`flex items-center justify-between gap-3 px-4 py-3 rounded-xl shadow-2xl border-2 font-bold text-sm ${
          styles[toast.type] || styles.info
        }`}
      >
        <span className="flex-1">{toast.message}</span>
        <button
          onClick={onClose}
          className="p-1 rounded-full hover:bg-black/20 shrink-0"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
};

const ConfirmModal = ({ modal, onClose }) => {
  if (!modal) return null;
  return (
    <div className="fixed inset-0 bg-black/75 z-[210] flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in print:hidden">
      <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full overflow-hidden border-2 border-[#d4af37]">
        <div className="bg-[#0a1930] text-[#d4af37] p-4 flex items-center gap-2 font-black">
          <AlertTriangle size={20} />
          <span>{modal.title || "Confirmation"}</span>
        </div>
        <div className="p-5 text-slate-700 text-sm font-medium whitespace-pre-line">
          {modal.message}
        </div>
        <div className="p-4 bg-slate-50 flex flex-col sm:flex-row justify-end gap-2 border-t border-slate-200">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg font-bold text-slate-600 bg-slate-200 hover:bg-slate-300 text-sm"
          >
            {modal.cancelLabel || "Annuler"}
          </button>
          {modal.secondaryAction && (
            <button
              onClick={() => {
                modal.secondaryAction.onClick();
                onClose();
              }}
              className="px-4 py-2 rounded-lg font-bold text-white bg-amber-600 hover:bg-amber-700 text-sm"
            >
              {modal.secondaryAction.label}
            </button>
          )}
          <button
            onClick={() => {
              modal.onConfirm();
              onClose();
            }}
            className={`px-4 py-2 rounded-lg font-bold text-white text-sm ${
              modal.danger
                ? "bg-red-600 hover:bg-red-700"
                : "bg-[#0a1930] hover:bg-black"
            }`}
          >
            {modal.confirmLabel || "Confirmer"}
          </button>
        </div>
      </div>
    </div>
  );
};

// Modale de fusion de 2 tournois (ex : 8e de Finale + Quarts de Finale)
const MergeTournamentsModal = ({ isOpen, tournaments, onMerge, onClose }) => {
  const [firstId, setFirstId] = useState("");
  const [secondId, setSecondId] = useState("");
  const [mergedName, setMergedName] = useState(
    "COUPE DE MARTINIQUE 2026 (COMPLET)"
  );

  useEffect(() => {
    if (!isOpen || !tournaments || tournaments.length < 2) return;
    const guess8e =
      tournaments.find(
        (t) =>
          t.isTeamMode &&
          !t.name.toUpperCase().includes("SIMUL") &&
          !t.name.toUpperCase().includes("QUART")
      ) || tournaments[0];
    const guessQuart =
      tournaments.find(
        (t) => t.id !== guess8e.id && t.name.toUpperCase().includes("QUART")
      ) || tournaments.find((t) => t.id !== guess8e.id);

    if (guess8e) setFirstId(String(guess8e.id));
    if (guessQuart) setSecondId(String(guessQuart.id));
    setMergedName(
      guess8e
        ? `${guess8e.name} (COMPLET)`
        : "COUPE DE MARTINIQUE 2026 (COMPLET)"
    );
  }, [isOpen, tournaments]);

  if (!isOpen) return null;

  const t1 = tournaments.find((t) => String(t.id) === String(firstId));
  const t2 = tournaments.find((t) => String(t.id) === String(secondId));

  return (
    <div className="fixed inset-0 bg-black/80 z-[210] flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in print:hidden">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden border-2 border-[#d4af37]">
        <div className="bg-[#0a1930] text-[#d4af37] p-4 flex justify-between items-center font-black">
          <span className="flex items-center gap-2">
            <Layers size={20} /> Fusionner 2 Tournois (8e + Quarts)
          </span>
          <button
            onClick={onClose}
            className="p-1 rounded-full hover:bg-white/10"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-5 space-y-4 text-slate-700 text-sm">
          <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-3 text-xs text-indigo-900 font-medium">
            Les <strong>2 tournois d&apos;origine restent intacts</strong> dans
            votre historique. Un 3e tournoi fusionné sera créé avec les 8e
            (T1–T5) et les Quarts décalés en T6–T10 (Poules 1/4 A, B, C, D).
          </div>

          <div>
            <label className="block text-[11px] font-black uppercase text-slate-500 mb-1">
              Nom du nouveau tournoi fusionné
            </label>
            <input
              type="text"
              value={mergedName}
              onChange={(e) => setMergedName(e.target.value)}
              placeholder="Ex: COUPE DE MARTINIQUE 2026 (COMPLET)"
              className="w-full p-2.5 border-2 border-slate-300 rounded-lg font-bold text-slate-800 focus:border-[#d4af37] outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] font-black uppercase text-slate-500 mb-1">
              1. Tournoi Phase 1 (8e / Poules T1–T5)
            </label>
            <select
              value={firstId}
              onChange={(e) => setFirstId(e.target.value)}
              className="w-full p-2.5 border-2 border-slate-300 rounded-lg font-bold text-slate-800 focus:border-[#d4af37] outline-none bg-white"
            >
              {tournaments.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name} ({t.registrations.length} j. • {t.games.length} m.)
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-black uppercase text-slate-500 mb-1">
              2. Tournoi Phase 2 (Quarts → décalé en T6–T10)
            </label>
            <select
              value={secondId}
              onChange={(e) => setSecondId(e.target.value)}
              className="w-full p-2.5 border-2 border-slate-300 rounded-lg font-bold text-slate-800 focus:border-[#d4af37] outline-none bg-white"
            >
              {tournaments.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name} ({t.registrations.length} j. • {t.games.length} m.)
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="p-4 bg-slate-50 flex justify-end gap-2 border-t border-slate-200">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg font-bold text-slate-600 bg-slate-200 hover:bg-slate-300 text-sm"
          >
            Annuler
          </button>
          <button
            disabled={!t1 || !t2 || t1.id === t2.id}
            onClick={() => {
              if (!t1 || !t2 || t1.id === t2.id) return;
              onMerge(t1.id, t2.id, mergedName);
              onClose();
            }}
            className="px-4 py-2 rounded-lg font-black text-[#0a1930] bg-[#d4af37] hover:bg-amber-400 disabled:opacity-40 text-sm shadow"
          >
            Créer le Tournoi Fusionné
          </button>
        </div>
      </div>
    </div>
  );
};

const MDCLogo = ({ size = "w-24 h-24" }) => (
  <div
    className={`${size} relative rounded-full border-2 border-[#d4af37] flex items-center justify-center bg-[#0a1930] shadow-2xl shrink-0`}
  >
    <div className="absolute inset-1 border border-[#d4af37] rounded-full opacity-50"></div>
    <div className="flex flex-col items-center">
      <Crown size={22} className="text-[#d4af37] mb-0.5 fill-[#d4af37]" />
      <div className="text-[#d4af37] font-serif text-xs font-black tracking-widest mt-0.5 uppercase">
        MDC
      </div>
    </div>
  </div>
);

const PayoutSimulator = ({ playerCount, entryFee = 20 }) => {
  const [edits, setEdits] = useState({});
  const baseData = useMemo(() => {
    const totalPot = playerCount * entryFee;
    const paidPlaces = Math.max(1, Math.ceil(playerCount * 0.2));
    let distribution = [];
    if (playerCount > 0) {
      let weights = [];
      for (let i = 0; i < paidPlaces; i++) {
        if (i === 0) weights.push(30);
        else if (i === 1) weights.push(20);
        else if (i === 2) weights.push(15);
        else weights.push(10);
      }
      const totalW = weights.reduce((a, b) => a + b, 0);
      distribution = weights.map(
        (w) => Math.floor(((w / totalW) * totalPot) / 10) * 10
      );
      const currentSum = distribution.reduce((a, b) => a + b, 0);
      if (distribution.length > 0) distribution[0] += totalPot - currentSum;
    }
    return { totalPot, distribution };
  }, [playerCount, entryFee]);

  const finalDistribution = useMemo(() => {
    const dist = [...baseData.distribution];
    Object.keys(edits).forEach((idx) => {
      const i = parseInt(idx, 10);
      if (i < dist.length) dist[i] = parseInt(edits[idx], 10) || 0;
    });
    return dist;
  }, [baseData, edits]);

  const currentSum = finalDistribution.reduce((a, b) => a + b, 0);
  const diff = baseData.totalPot - currentSum;

  return (
    <div className="mt-4 bg-[#0a1930] text-[#d4af37] p-4 rounded-xl shadow-lg border border-[#d4af37]">
      <div className="flex justify-between items-center mb-3 border-b border-[#d4af37]/30 pb-2">
        <h3 className="font-bold flex items-center gap-2">
          <Calculator size={16} /> GAINS (100%)
        </h3>
        <button
          onClick={() => setEdits({})}
          className="text-xs underline opacity-50 hover:opacity-100 flex items-center gap-1"
        >
          <RotateCcw size={10} /> Reset
        </button>
      </div>
      <div className="text-center mb-4">
        <div className="text-xs uppercase font-bold opacity-70">
          Cagnotte Totale
        </div>
        <div className="text-3xl font-black">{baseData.totalPot}€</div>
      </div>
      <div className="space-y-2 mb-4">
        {finalDistribution.map((amount, idx) => (
          <div key={idx} className="flex justify-between items-center text-sm">
            <span className="text-white/80 w-16 font-bold">
              {idx + 1}
              {idx === 0 ? "er" : "e"}
            </span>
            <div className="flex items-center gap-1">
              <input
                type="number"
                value={amount}
                onChange={(e) =>
                  setEdits((prev) => ({ ...prev, [idx]: e.target.value }))
                }
                className="bg-black/30 border border-[#d4af37]/30 rounded px-2 py-1 text-right text-[#d4af37] font-black w-24 focus:border-[#d4af37] outline-none"
              />
              <span className="text-xs">€</span>
            </div>
          </div>
        ))}
      </div>
      <div
        className={`p-2 rounded-lg text-center text-xs font-black uppercase ${
          diff === 0
            ? "bg-emerald-900 text-emerald-400"
            : "bg-red-900 text-red-400"
        }`}
      >
        {diff === 0
          ? "Compte bon"
          : diff > 0
          ? `Reste : ${diff}€`
          : `Dépassement : ${Math.abs(diff)}€`}
      </div>
    </div>
  );
};

const PlayerSearch = ({
  members = [],
  registeredPlayers = [],
  onSelect,
  selectedId,
  mode = "GLOBAL",
  autoFocusTrigger = false,
  alreadyScoredIds = null,
}) => {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (autoFocusTrigger && inputRef.current) {
      inputRef.current.focus();
    }
  }, [autoFocusTrigger]);

  useEffect(() => {
    if (selectedId === null) {
      setQuery("");
    }
  }, [selectedId]);

  let selectedDisplay = null;
  if (selectedId) {
    if (mode === "GLOBAL") {
      const m = members.find((p) => p.id === selectedId);
      if (m)
        selectedDisplay = {
          num: m.memberNumber,
          name: m.name,
          sub: `${m.firstName} ${m.lastName}`,
          color: "bg-slate-600",
        };
    } else {
      const r = registeredPlayers.find((p) => p.playerId === selectedId);
      if (r)
        selectedDisplay = {
          num: r.tourneyNumber,
          name: r.name,
          sub: `Membre #${r.memberNumber}`,
          color: "bg-[#d4af37] text-[#0a1930]",
          team: r.team,
        };
    }
  }

  if (selectedDisplay) {
    return (
      <div
        className={`flex items-center justify-between p-2 rounded-lg shadow-md animate-in zoom-in-95 border ${
          mode === "TOURNAMENT"
            ? "bg-[#0a1930] border-[#d4af37] text-[#d4af37]"
            : "bg-white border-slate-200 text-slate-800"
        }`}
      >
        <div className="flex items-center gap-3 overflow-hidden">
          <div
            className={`${selectedDisplay.color} font-black text-sm w-8 h-8 flex items-center justify-center rounded shrink-0`}
          >
            {selectedDisplay.num}
          </div>
          <div className="flex flex-col leading-tight min-w-0">
            <span className="font-bold text-sm truncate">
              {selectedDisplay.name}
            </span>
            <div className="flex items-center gap-1">
              <span className="text-[10px] opacity-70 italic">
                {selectedDisplay.sub}
              </span>
              {selectedDisplay.team && (
                <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#d4af37] text-[#0a1930] font-black truncate">
                  {selectedDisplay.team}
                </span>
              )}
            </div>
          </div>
        </div>
        <button
          onClick={() => {
            onSelect(null);
            setQuery("");
          }}
          className="opacity-50 hover:opacity-100 p-2 shrink-0"
        >
          <X size={18} />
        </button>
      </div>
    );
  }

  const filtered = (mode === "GLOBAL" ? members : registeredPlayers).filter(
    (p) => {
      if (!query) return false;
      const q = query.toLowerCase();
      const num = mode === "GLOBAL" ? p.memberNumber : p.tourneyNumber;
      return (
        (num !== undefined && num !== null && num.toString().startsWith(q)) ||
        (p.name && p.name.toLowerCase().includes(q)) ||
        (p.pseudo2 && p.pseudo2.toLowerCase().includes(q)) ||
        (p.team && p.team.toLowerCase().includes(q))
      );
    }
  );

  return (
    <div className="relative w-full">
      <div className="relative">
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          placeholder={
            mode === "GLOBAL" ? "Rechercher Membre..." : "Rechercher Inscrit..."
          }
          className="w-full p-3 pl-10 bg-white border-2 border-slate-300 rounded-lg text-sm font-bold focus:border-[#d4af37] outline-none text-slate-800"
        />
        <Search className="absolute left-3 top-3.5 text-slate-400" size={18} />
      </div>
      {isOpen && query && (
        <ul className="absolute z-50 w-full bg-white border border-slate-200 mt-1 rounded-lg shadow-xl max-h-60 overflow-y-auto">
          {filtered.length > 0 ? (
            filtered.map((p) => {
              const displayNum =
                mode === "GLOBAL" ? p.memberNumber : p.tourneyNumber;
              const pId = mode === "GLOBAL" ? p.id : p.playerId;
              const isAlreadyScored =
                mode === "TOURNAMENT" &&
                alreadyScoredIds &&
                alreadyScoredIds.has(pId);

              if (mode === "GLOBAL" && p.pseudo2) {
                return (
                  <Fragment key={p.id}>
                    <li
                      onClick={() => {
                        onSelect(p.id, p.name);
                        setIsOpen(false);
                        setQuery("");
                      }}
                      className="p-3 hover:bg-indigo-50 cursor-pointer border-b border-slate-50 flex justify-between items-center group"
                    >
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="font-bold text-slate-700">
                          {p.name}
                        </span>
                        <span className="text-[10px] text-slate-400 italic">
                          (Principal)
                        </span>
                        {p.licensed2027 ? (
                          <span className="text-[9px] font-black bg-emerald-100 text-emerald-800 border border-emerald-300 px-1.5 py-0.5 rounded-full uppercase">
                            ✓ Licencié 2027
                          </span>
                        ) : (
                          <span className="text-[9px] font-bold bg-slate-100 text-slate-400 px-1.5 py-0.5 rounded-full uppercase">
                            Non-lic.
                          </span>
                        )}
                      </div>
                      <span className="text-sm font-mono px-2 py-1 rounded font-black bg-slate-100 text-slate-600 shrink-0">
                        #{displayNum}
                      </span>
                    </li>
                    <li
                      onClick={() => {
                        onSelect(p.id, p.pseudo2);
                        setIsOpen(false);
                        setQuery("");
                      }}
                      className="p-3 hover:bg-indigo-50 cursor-pointer border-b border-slate-50 flex justify-between items-center group bg-slate-50/50"
                    >
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="font-bold text-slate-700">
                          {p.pseudo2}
                        </span>
                        <span className="text-[10px] text-slate-400 italic">
                          (Secondaire)
                        </span>
                        {p.licensed2027 ? (
                          <span className="text-[9px] font-black bg-emerald-100 text-emerald-800 border border-emerald-300 px-1.5 py-0.5 rounded-full uppercase">
                            ✓ Licencié 2027
                          </span>
                        ) : (
                          <span className="text-[9px] font-bold bg-slate-100 text-slate-400 px-1.5 py-0.5 rounded-full uppercase">
                            Non-lic.
                          </span>
                        )}
                      </div>
                      <span className="text-sm font-mono px-2 py-1 rounded font-black bg-slate-100 text-slate-600 shrink-0">
                        #{displayNum}
                      </span>
                    </li>
                  </Fragment>
                );
              }

              return (
                <li
                  key={pId}
                  onClick={() => {
                    onSelect(pId, mode === "GLOBAL" ? p.name : null);
                    setIsOpen(false);
                    setQuery("");
                  }}
                  className={`p-3 cursor-pointer border-b border-slate-50 flex justify-between items-center gap-2 ${
                    isAlreadyScored
                      ? "bg-red-50 hover:bg-red-100"
                      : "hover:bg-indigo-50"
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="font-bold text-slate-700">{p.name}</span>
                      {p.pseudo2 && (
                        <span className="text-xs text-slate-400 italic">
                          ({p.pseudo2})
                        </span>
                      )}
                      {mode === "GLOBAL" &&
                        (p.licensed2027 ? (
                          <span className="text-[9px] font-black bg-emerald-100 text-emerald-800 border border-emerald-300 px-1.5 py-0.5 rounded-full uppercase">
                            ✓ Licencié 2027
                          </span>
                        ) : (
                          <span className="text-[9px] font-bold bg-slate-100 text-slate-400 px-1.5 py-0.5 rounded-full uppercase">
                            Non-lic.
                          </span>
                        ))}
                      {isAlreadyScored && (
                        <span className="text-[9px] font-black bg-red-600 text-white px-1.5 py-0.5 rounded uppercase">
                          ⚠️ Déjà saisi
                        </span>
                      )}
                    </div>
                    {p.team && (
                      <div className="text-[10px] text-indigo-600 font-bold truncate">
                        {p.team}
                      </div>
                    )}
                  </div>
                  <span
                    className={`text-sm font-mono px-2 py-1 rounded font-black shrink-0 ${
                      mode === "GLOBAL"
                        ? "bg-slate-100 text-slate-600"
                        : "bg-[#d4af37] text-[#0a1930]"
                    }`}
                  >
                    #{displayNum}
                  </span>
                </li>
              );
            })
          ) : (
            <li className="p-3 text-xs text-red-500 text-center">
              Aucun résultat
            </li>
          )}
        </ul>
      )}
    </div>
  );
};

const PlayerAudit = ({ player, games, registeredPlayers, onClose }) => {
  const playerGames = games.filter((g) =>
    g.results.some((r) => r.playerId === player.playerId)
  );
  return (
    <div className="fixed inset-0 bg-black/80 z-[100] flex items-end sm:items-center justify-center p-4 backdrop-blur-sm animate-in fade-in">
      <div className="bg-slate-100 w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden max-h-[85vh] flex flex-col">
        <div className="bg-[#0a1930] text-[#d4af37] p-4 flex justify-between items-center shrink-0 border-b border-[#d4af37]">
          <div>
            <h3 className="font-bold text-lg flex items-center gap-2">
              <span className="bg-[#d4af37] text-[#0a1930] px-2 rounded text-sm">
                #{player.tourneyNumber}
              </span>
              {player.name}
            </h3>
            <p className="opacity-70 text-xs flex items-center gap-1">
              <History size={12} /> {playerGames.length} parties
            </p>
          </div>
          <button
            onClick={onClose}
            className="bg-white/10 p-2 rounded-full hover:bg-white/20"
          >
            <X size={20} />
          </button>
        </div>
        <div className="overflow-y-auto p-4 space-y-3 flex-1">
          {playerGames.length === 0 ? (
            <div className="text-center text-slate-400 py-10">
              Aucune partie.
            </div>
          ) : (
            playerGames.map((game) => {
              const myResult = game.results.find(
                (r) => r.playerId === player.playerId
              );
              const opponents = game.results
                .filter((r) => r.playerId !== player.playerId)
                .map((r) => {
                  const reg = registeredPlayers.find(
                    (p) => p.playerId === r.playerId
                  );
                  return reg ? reg.name : `#${r.playerId}`;
                });
              return (
                <div
                  key={game.id}
                  className="bg-white p-3 rounded-xl border-l-4 border-[#0a1930] shadow-sm"
                >
                  <div className="flex justify-between items-start mb-2 border-b border-slate-50 pb-2">
                    <span className="font-black text-slate-600 bg-slate-100 px-2 py-0.5 rounded text-xs">
                      {game.table && game.table.toString().startsWith("TOUR")
                        ? game.table
                        : `TABLE ${game.table}`}
                    </span>
                    <span className="text-xs font-bold text-slate-400">
                      {game.date} • {game.time}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="text-xs text-slate-500">
                      <span className="font-bold uppercase text-[9px] text-slate-400 block mb-0.5">
                        Contre
                      </span>
                      <span className="font-semibold text-slate-700">
                        {opponents.join(" & ")}
                      </span>
                    </div>
                    <div
                      className={`text-2xl font-black ${
                        myResult.score > 0 ? "text-green-600" : "text-red-500"
                      }`}
                    >
                      {myResult.score > 0 ? "+" : ""}
                      {myResult.score}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

// ==============================================
// 5. COMPOSANT PRINCIPAL APP
// ==============================================

const collectSavedTeams = (parsed) => {
  const set = new Set(Array.isArray(parsed?.savedTeams) ? parsed.savedTeams : []);
  (parsed?.tournaments || []).forEach((t) => {
    (t.teams || []).forEach((tm) => tm && set.add(tm));
    (t.registrations || []).forEach((r) => r.team && set.add(r.team));
  });
  return Array.from(set);
};

export default function App() {
  const [data, setData] = useState(() => {
    try {
      const saved =
        localStorage.getItem(STORAGE_KEY) ||
        localStorage.getItem(LEGACY_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          members: Array.isArray(parsed.members) ? parsed.members : [],
          tournaments: Array.isArray(parsed.tournaments)
            ? parsed.tournaments
            : [],
          logo: parsed.logo || null,
          savedTeams: collectSavedTeams(parsed),
        };
      }
    } catch (e) {
      // Fallback sur initialData en cas de localStorage corrompu
    }
    return initialData;
  });

  const [currentTournamentId, setCurrentTournamentId] = useState(null);
  const [view, setView] = useState("HOME");
  const [toast, setToast] = useState(null);
  const [confirmModal, setConfirmModal] = useState(null);
  const [showMergeModal, setShowMergeModal] = useState(false);
  const toastTimerRef = useRef(null);

  const notify = (message, type = "success") => {
    setToast({ message, type });
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(null), 4000);
  };

  const askConfirm = (options) => {
    setConfirmModal(options);
  };

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      // Ignore quota exceeded errors silently
    }
  }, [data]);

  const createTournament = (name, fee, isTeam) => {
    const newT = {
      id: Date.now(),
      name: name || `Tournoi ${new Date().toLocaleDateString("fr-FR")}`,
      date: new Date().toLocaleDateString("fr-FR"),
      entryFee: parseInt(fee, 10) || 20,
      isTeamMode: isTeam,
      pouleCount: 4,
      phaseConfig: { ...DEFAULT_PHASE_CONFIG },
      registrations: [],
      teams: [],
      poules: {},
      games: [],
    };
    setData((prev) => ({ ...prev, tournaments: [newT, ...prev.tournaments] }));
    setCurrentTournamentId(newT.id);
    setView("TOURNAMENT_HOME");
    notify(`Tournoi "${newT.name}" créé !`);
  };

  const launchCoupeMartiniqueSimulation = () => {
    const sim = buildCoupeMartiniqueSimulation();
    setData((prev) => {
      const filtered = prev.tournaments.filter((t) => t.id !== sim.id);
      const teamSet = new Set([...(prev.savedTeams || []), ...sim.teams]);
      return {
        ...prev,
        tournaments: [sim, ...filtered],
        savedTeams: Array.from(teamSet),
      };
    });
    setCurrentTournamentId(sim.id);
    setView("TOURNAMENT_RANKING");
    notify("Simulation 24 équipes (20 tours) générée !");
  };

  const deleteTournament = (id) => {
    askConfirm({
      title: "Supprimer le tournoi",
      message:
        "Voulez-vous vraiment supprimer ce tournoi et tous ses résultats ?",
      confirmLabel: "Supprimer",
      danger: true,
      onConfirm: () => {
        setData((prev) => ({
          ...prev,
          tournaments: prev.tournaments.filter((t) => t.id !== id),
        }));
        notify("Tournoi supprimé.", "warning");
      },
    });
  };

  const renameTournament = (id, newName) => {
    const clean = (newName || "").trim();
    if (!clean) {
      notify("Le nom du tournoi ne peut pas être vide.", "error");
      return;
    }
    setData((prev) => ({
      ...prev,
      tournaments: prev.tournaments.map((t) =>
        t.id === id ? { ...t, name: clean } : t
      ),
    }));
    notify(`Tournoi renommé en "${clean}".`);
  };

  // Fusionne 2 tournois (ex : 8e + Quarts) en conservant les 2 originaux intacts
  const mergeTournaments = (firstId, secondId, customName) => {
    const t1 = data.tournaments.find((t) => t.id === firstId);
    const t2 = data.tournaments.find((t) => t.id === secondId);
    if (!t1 || !t2 || t1.id === t2.id) {
      notify("Sélectionnez deux tournois différents.", "error");
      return;
    }

    // 1. Fusion des inscriptions
    const mergedRegs = [...(t1.registrations || [])];
    const existingIds = new Set(mergedRegs.map((r) => r.playerId));
    let maxTourneyNum = mergedRegs.reduce(
      (max, r) => Math.max(max, r.tourneyNumber || 0),
      0
    );
    let addedPlayersCount = 0;

    (t2.registrations || []).forEach((r) => {
      if (!existingIds.has(r.playerId)) {
        maxTourneyNum += 1;
        mergedRegs.unshift({
          ...r,
          tourneyNumber: maxTourneyNum,
        });
        existingIds.add(r.playerId);
        addedPlayersCount += 1;
      }
    });

    // 2. Fusion des équipes
    const teamSet = new Set([...(t1.teams || []), ...(t2.teams || [])]);
    mergedRegs.forEach((r) => r.team && teamSet.add(r.team));
    const mergedTeams = Array.from(teamSet);

    // 3. Calcul des tours de la Phase 1 et décalage automatique des tours de la Phase 2
    let maxTourT1 = 0;
    (t1.games || []).forEach((g) => {
      const n = extractTourNumber(g.table);
      if (n && n > maxTourT1) maxTourT1 = n;
    });
    const tourOffset = maxTourT1 > 0 ? maxTourT1 : 5;

    const usedGameIds = new Set((t1.games || []).map((g) => g.id));
    let maxTourShifted = tourOffset;
    const shiftedT2Games = (t2.games || []).map((g, idx) => {
      const origTour = extractTourNumber(g.table);
      const newTour = origTour ? origTour + tourOffset : null;
      if (newTour && newTour > maxTourShifted) maxTourShifted = newTour;

      let nextId = g.id;
      while (usedGameIds.has(nextId)) {
        nextId = nextId + 1000000 + idx;
      }
      usedGameIds.add(nextId);

      return {
        ...g,
        id: nextId,
        table: newTour ? `TOUR ${newTour}` : g.table,
      };
    });

    const mergedGames = [...shiftedT2Games, ...(t1.games || [])];

    // 4. Fusion des poules : Poules A..L de t1 + 8E + Poules A..D de t2 placées en QUART_A..QUART_D
    const mergedPoules = {};
    QUALIF_POULE_KEYS.forEach((pk) => {
      if (t1.poules?.[pk]?.length > 0) {
        mergedPoules[pk] = [...t1.poules[pk]];
      }
    });

    if (t1.poules?.["8E"]?.length > 0) {
      mergedPoules["8E"] = [...t1.poules["8E"]];
    } else {
      mergedPoules["8E"] = t1.isTeamMode
        ? [...(t1.teams || [])]
        : (t1.registrations || []).map((r) => r.playerId.toString());
    }

    const quartSet = new Set();
    const quartMap = [
      ["A", "QUART_A"],
      ["B", "QUART_B"],
      ["C", "QUART_C"],
      ["D", "QUART_D"],
    ];
    quartMap.forEach(([srcKey, dstKey]) => {
      const entries = t2.poules?.[dstKey]?.length
        ? t2.poules[dstKey]
        : t2.poules?.[srcKey] || [];
      if (entries.length > 0) {
        mergedPoules[dstKey] = [...entries];
        entries.forEach((e) => quartSet.add(e));
      }
    });
    if (quartSet.size === 0) {
      const fallbackQ = t2.poules?.QUART?.length
        ? t2.poules.QUART
        : t2.isTeamMode
        ? t2.teams || []
        : (t2.registrations || []).map((r) => r.playerId.toString());
      fallbackQ.forEach((e) => quartSet.add(e));
    }
    mergedPoules.QUART = Array.from(quartSet);

    ["DEMI", "DEMI_1", "DEMI_2", "F", "F2"].forEach((k) => {
      if (t2.poules?.[k]?.length > 0) {
        mergedPoules[k] = [...t2.poules[k]];
      }
    });

    const quartEnd = Math.max(tourOffset + 5, maxTourShifted);
    const mergedTournament = {
      id: Date.now(),
      name: (customName || "").trim() || `${t1.name} (COMPLET)`,
      date: t1.date || new Date().toLocaleDateString("fr-FR"),
      entryFee: t1.entryFee || 20,
      isTeamMode: !!(t1.isTeamMode || t2.isTeamMode),
      pouleCount: Math.max(getActivePouleCount(t1), getActivePouleCount(t2)),
      phaseConfig: {
        "8E": { minTour: 1, maxTour: tourOffset },
        QUART: { minTour: tourOffset + 1, maxTour: quartEnd },
        DEMI: { minTour: quartEnd + 1, maxTour: quartEnd + 5 },
        F: { minTour: quartEnd + 6, maxTour: quartEnd + 10 },
        F2: { minTour: quartEnd + 6, maxTour: "" },
      },
      registrations: mergedRegs,
      teams: mergedTeams,
      poules: mergedPoules,
      games: mergedGames,
      lastTourNum: String(maxTourShifted),
    };

    setData((prev) => ({
      ...prev,
      tournaments: [mergedTournament, ...prev.tournaments],
    }));
    setCurrentTournamentId(mergedTournament.id);
    setView("TOURNAMENT_RANKING");
    notify(
      `Fusion réussie ! ${mergedGames.length} parties réunies (${addedPlayersCount} joueur(s) ajouté(s) depuis les Quarts).`
    );
  };

  const saveMember = (mData) => {
    if (mData.id) {
      setData((prev) => ({
        ...prev,
        members: prev.members.map((m) => (m.id === mData.id ? mData : m)),
      }));
      notify("Fiche adhérent mise à jour.");
    } else {
      if (
        data.members.some(
          (p) => p.memberNumber === parseInt(mData.memberNumber, 10)
        )
      ) {
        notify("Ce numéro d'adhérent est déjà pris !", "error");
        return;
      }
      const newM = {
        ...mData,
        id: Date.now(),
        memberNumber: parseInt(mData.memberNumber, 10),
      };
      setData((prev) => ({ ...prev, members: [...prev.members, newM] }));
      notify(`Adhérent #${newM.memberNumber} (${newM.name}) enregistré.`);
    }
  };

  const deleteMember = (id) => {
    askConfirm({
      title: "Supprimer adhérent",
      message: "Voulez-vous vraiment supprimer ce membre de la base ?",
      confirmLabel: "Supprimer",
      danger: true,
      onConfirm: () => {
        setData((prev) => ({
          ...prev,
          members: prev.members.filter((p) => p.id !== id),
        }));
        notify("Membre supprimé.", "warning");
      },
    });
  };

  const toggleMemberLicense = (id) => {
    setData((prev) => ({
      ...prev,
      members: prev.members.map((m) =>
        m.id === id ? { ...m, licensed2027: !m.licensed2027 } : m
      ),
    }));
  };

  const updateLogo = (file) => {
    const r = new FileReader();
    r.onloadend = () => {
      setData((prev) => ({ ...prev, logo: r.result }));
      notify("Logo mis à jour.");
    };
    r.readAsDataURL(file);
  };

  const saveGlobalTeam = (teamName) => {
    const clean = (teamName || "").trim();
    if (!clean) return;
    setData((prev) => {
      const current = prev.savedTeams || [];
      if (current.some((t) => t.toLowerCase() === clean.toLowerCase())) {
        return prev;
      }
      return { ...prev, savedTeams: [...current, clean] };
    });
  };

  const deleteGlobalTeam = (teamName) => {
    askConfirm({
      title: "Oublier cette équipe ?",
      message: `Retirer "${teamName}" de la mémoire globale des équipes ?`,
      confirmLabel: "Retirer",
      danger: true,
      onConfirm: () => {
        setData((prev) => ({
          ...prev,
          savedTeams: (prev.savedTeams || []).filter((t) => t !== teamName),
        }));
        notify(`Équipe "${teamName}" retirée de la mémoire.`, "warning");
      },
    });
  };

  const exportBackup = () => {
    const json = JSON.stringify(data);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `MDC_BACKUP_V2027_${new Date().toISOString().split("T")[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    notify("Sauvegarde JSON téléchargée.");
  };

  const importBackup = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const parsed = JSON.parse(evt.target.result);
        const memberCount = Array.isArray(parsed.members)
          ? parsed.members.length
          : 0;
        const tourneyCount = Array.isArray(parsed.tournaments)
          ? parsed.tournaments.length
          : 0;

        askConfirm({
          title: "Restauration de sauvegarde",
          message: `Fichier détecté : ${memberCount} adhérent(s) et ${tourneyCount} tournoi(s).\n\nChoisissez le mode de restauration :`,
          confirmLabel: "Restauration complète",
          secondaryAction: {
            label: "Membres uniquement",
            onClick: () => {
              setData((prev) => ({
                members: Array.isArray(parsed.members) ? parsed.members : [],
                tournaments: prev.tournaments,
                logo: parsed.logo || prev.logo,
                savedTeams: Array.from(
                  new Set([
                    ...(prev.savedTeams || []),
                    ...collectSavedTeams(parsed),
                  ])
                ),
              }));
              notify(`Base de ${memberCount} membres restaurée !`);
            },
          },
          onConfirm: () => {
            const safeData = {
              members: Array.isArray(parsed.members) ? parsed.members : [],
              logo: parsed.logo || null,
              savedTeams: collectSavedTeams(parsed),
              tournaments: Array.isArray(parsed.tournaments)
                ? parsed.tournaments.map((t) => ({
                    ...t,
                    id: t.id || Date.now(),
                    name: t.name || "Tournoi",
                    entryFee: t.entryFee || 0,
                    isTeamMode: !!t.isTeamMode,
                    pouleCount: t.pouleCount || 4,
                    phaseConfig: t.phaseConfig || { ...DEFAULT_PHASE_CONFIG },
                    registrations: Array.isArray(t.registrations)
                      ? t.registrations
                      : [],
                    teams: Array.isArray(t.teams) ? t.teams : [],
                    poules:
                      typeof t.poules === "object" &&
                      t.poules !== null &&
                      !Array.isArray(t.poules)
                        ? t.poules
                        : {},
                    games: Array.isArray(t.games)
                      ? t.games.map((g) => ({
                          ...g,
                          id: g.id || Date.now(),
                          results: Array.isArray(g.results) ? g.results : [],
                        }))
                      : [],
                  }))
                : [],
            };
            setData(safeData);
            notify(
              `Restauration complète réussie (${memberCount} membres, ${tourneyCount} tournois) !`
            );
          },
        });
      } catch (err) {
        notify("Erreur fichier : impossible de lire la sauvegarde JSON.", "error");
      }
      e.target.value = "";
    };
    reader.readAsText(file);
  };

  let content = null;

  if (view === "HOME") {
    content = (
      <Dashboard
        tournaments={data.tournaments}
        onCreate={createTournament}
        onSelect={(id) => {
          setCurrentTournamentId(id);
          setView("TOURNAMENT_HOME");
        }}
        onDelete={deleteTournament}
        onRename={renameTournament}
        onManageMembers={() => setView("MEMBERS")}
        memberCount={data.members.length}
        licensedCount={data.members.filter((m) => m.licensed2027).length}
        logo={data.logo}
        onLogoUpload={updateLogo}
        onExportBackup={exportBackup}
        onImportBackup={importBackup}
        onLaunchSimul24={launchCoupeMartiniqueSimulation}
        onOpenMerge={() => setShowMergeModal(true)}
      />
    );
  } else if (view === "MEMBERS") {
    content = (
      <MembersManager
        members={data.members}
        onSave={saveMember}
        onDelete={deleteMember}
        onToggleLicense={toggleMemberLicense}
        onBack={() => setView("HOME")}
        notify={notify}
      />
    );
  } else if (view.startsWith("TOURNAMENT") && currentTournamentId) {
    const t = data.tournaments.find((x) => x.id === currentTournamentId);
    if (!t) {
      setView("HOME");
    } else {
      const updateTournament = (updatedT) =>
        setData((prev) => ({
          ...prev,
          tournaments: prev.tournaments.map((x) =>
            x.id === updatedT.id ? updatedT : x
          ),
        }));
      content = (
        <TournamentInterface
          tournament={t}
          allMembers={data.members}
          savedTeams={data.savedTeams || []}
          onSaveGlobalTeam={saveGlobalTeam}
          onDeleteGlobalTeam={deleteGlobalTeam}
          onUpdate={updateTournament}
          onBack={() => setView("HOME")}
          notify={notify}
          askConfirm={askConfirm}
          initialSubView={
            view === "TOURNAMENT_RANKING" ? "RANKING" : "REGISTRATION"
          }
        />
      );
    }
  }

  return (
    <>
      <ToastBanner toast={toast} onClose={() => setToast(null)} />
      <ConfirmModal
        modal={confirmModal}
        onClose={() => setConfirmModal(null)}
      />
      <MergeTournamentsModal
        isOpen={showMergeModal}
        tournaments={data.tournaments}
        onMerge={mergeTournaments}
        onClose={() => setShowMergeModal(false)}
      />
      {content}
    </>
  );
}

// ==============================================
// 6. VUES : DASHBOARD & GESTION MEMBRES
// ==============================================

const Dashboard = ({
  tournaments,
  onCreate,
  onSelect,
  onDelete,
  onRename,
  onManageMembers,
  memberCount,
  licensedCount = 0,
  logo,
  onLogoUpload,
  onExportBackup,
  onImportBackup,
  onLaunchSimul24,
  onOpenMerge,
}) => {
  const [newName, setNewName] = useState("");
  const [newFee, setNewFee] = useState("20");
  const [isTeam, setIsTeam] = useState(false);
  const [renamingId, setRenamingId] = useState(null);
  const [renameDraft, setRenameDraft] = useState("");

  return (
    <div
      className={`min-h-screen ${THEME.bg} font-sans p-6 pb-20 relative overflow-hidden`}
    >
      <div className="absolute top-0 left-0 w-64 h-64 bg-[#d4af37] opacity-5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>

      <div className="flex justify-between items-start mb-4 relative z-20 max-w-md mx-auto bg-white/5 p-2 rounded-xl border border-white/10">
        <label
          className="bg-black/40 text-white/80 p-2 rounded-lg cursor-pointer hover:bg-[#d4af37] hover:text-[#0a1930] transition-colors flex flex-col items-center w-1/2 mr-2 border border-white/10"
          title="Ouvrir un fichier .json"
        >
          <UploadCloud size={20} />
          <span className="text-[10px] uppercase font-black mt-1">
            RESTAURER
          </span>
          <input
            type="file"
            className="hidden"
            accept=".json"
            onChange={onImportBackup}
          />
        </label>
        <button
          onClick={onExportBackup}
          className="bg-[#d4af37] text-[#0a1930] p-2 rounded-lg hover:bg-white transition-colors flex flex-col items-center w-1/2 font-bold text-xs border border-[#d4af37]"
        >
          <Save size={20} />
          <span className="text-[10px] uppercase font-black mt-1">
            SAUVEGARDE
          </span>
        </button>
      </div>

      <div className="max-w-md mx-auto relative z-10">
        <header className="flex flex-col items-center mb-8">
          <div className="relative group">
            {logo ? (
              <img
                src={logo}
                alt="Logo MDC"
                className="w-28 h-28 rounded-full border-4 border-[#d4af37] shadow-2xl object-cover bg-black"
              />
            ) : (
              <MDCLogo size="w-28 h-28" />
            )}
            <label className="absolute bottom-0 right-0 bg-[#d4af37] text-[#0a1930] p-2 rounded-full cursor-pointer shadow-lg hover:scale-110 transition-transform">
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) =>
                  e.target.files?.[0] && onLogoUpload(e.target.files[0])
                }
              />
              <ImageIcon size={16} />
            </label>
          </div>
          <h1 className="text-3xl font-serif font-black text-[#d4af37] mt-4 tracking-wide text-center uppercase drop-shadow-md">
            Martinique
            <br />
            Domino Club
          </h1>
          <span className="mt-1 px-2.5 py-0.5 rounded-full bg-[#d4af37]/20 border border-[#d4af37]/50 text-[#d4af37] text-[10px] font-black tracking-widest uppercase">
            Version 2027
          </span>
        </header>

        <div className="grid gap-5">
          <div className="bg-white/10 backdrop-blur-md border border-[#d4af37]/30 rounded-2xl p-6 text-white shadow-xl">
            <h2 className="font-bold text-[#d4af37] text-lg mb-4 flex items-center gap-2 uppercase tracking-wide">
              <PlusCircle size={20} /> Créer Tournoi
            </h2>
            <div className="flex flex-col gap-3">
              <input
                type="text"
                placeholder="Nom (ex: Coupe de Martinique)"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="w-full bg-black/20 border border-[#d4af37]/30 rounded-lg px-4 py-3 text-white font-bold outline-none focus:border-[#d4af37] transition-colors"
              />
              <div className="flex justify-between items-center gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-[#d4af37]">
                    Prix € :
                  </span>
                  <input
                    type="number"
                    value={newFee}
                    onChange={(e) => setNewFee(e.target.value)}
                    className="w-20 bg-black/20 border border-[#d4af37]/30 rounded-lg px-3 py-2 text-white font-bold text-center outline-none focus:border-[#d4af37]"
                  />
                </div>
                <label className="flex items-center gap-2 cursor-pointer bg-black/20 p-2 rounded border border-[#d4af37]/30">
                  <input
                    type="checkbox"
                    checked={isTeam}
                    onChange={(e) => setIsTeam(e.target.checked)}
                    className="accent-[#d4af37] w-5 h-5"
                  />
                  <span
                    className={`text-xs font-bold ${
                      isTeam ? "text-[#d4af37]" : "text-slate-400"
                    }`}
                  >
                    Par Équipe
                  </span>
                </label>
              </div>
              <button
                onClick={() => onCreate(newName, newFee, isTeam)}
                className="w-full bg-[#d4af37] text-[#0a1930] py-3 rounded-lg font-black uppercase tracking-wider hover:bg-white transition-colors shadow-lg mt-2"
              >
                Lancer Guichet
              </button>
            </div>
          </div>

          <button
            onClick={onManageMembers}
            className="group bg-gradient-to-r from-black/20 to-black/40 border border-[#d4af37]/20 p-5 rounded-xl flex items-center justify-between hover:border-[#d4af37] transition-all active:scale-95"
          >
            <div className="flex items-center gap-4">
              <div className="bg-[#0a1930] border border-[#d4af37] text-[#d4af37] p-3 rounded-full shadow-lg group-hover:scale-110 transition-transform">
                <Users size={22} />
              </div>
              <div className="text-left">
                <span className="block font-bold text-[#d4af37] text-lg">
                  Base Membres
                </span>
                <span className="text-xs text-white/50 uppercase tracking-wider">
                  {memberCount} Fiches •{" "}
                  <span className="text-emerald-400 font-bold">
                    {licensedCount} Licencié{licensedCount > 1 ? "s" : ""} 2027
                  </span>
                </span>
              </div>
            </div>
            <Settings
              size={22}
              className="text-[#d4af37]/50 group-hover:text-[#d4af37]"
            />
          </button>

          <button
            onClick={onLaunchSimul24}
            className="group bg-gradient-to-r from-[#d4af37]/20 to-amber-500/20 border-2 border-[#d4af37] p-4 rounded-xl flex items-center justify-between hover:bg-[#d4af37]/30 transition-all active:scale-95 shadow-lg"
          >
            <div className="flex items-center gap-3">
              <div className="bg-[#d4af37] text-[#0a1930] p-2.5 rounded-full shadow-lg group-hover:scale-110 transition-transform">
                <Trophy size={20} />
              </div>
              <div className="text-left">
                <span className="block font-black text-[#d4af37] text-sm uppercase tracking-wide">
                  Simuler Coupe de Martinique (24 Équipes)
                </span>
                <span className="text-[11px] text-white/80 font-medium">
                  5 tours/phase : 8e (24) → 1/4 A-D (16) → 1/2 (8) → Finale (4)
                </span>
              </div>
            </div>
            <Flag size={20} className="text-[#d4af37] shrink-0" />
          </button>

          {tournaments.length >= 2 && (
            <button
              onClick={onOpenMerge}
              className="group bg-gradient-to-r from-indigo-900/80 to-purple-900/80 border-2 border-indigo-400/70 p-4 rounded-xl flex items-center justify-between hover:border-[#d4af37] transition-all active:scale-95 shadow-lg"
            >
              <div className="flex items-center gap-3">
                <div className="bg-indigo-500 text-white p-2.5 rounded-full shadow-lg group-hover:scale-110 transition-transform">
                  <Layers size={20} />
                </div>
                <div className="text-left">
                  <span className="block font-black text-white text-sm uppercase tracking-wide">
                    Fusionner 2 Tournois (8e + Quarts)
                  </span>
                  <span className="text-[11px] text-indigo-200 font-medium">
                    Réunit les scores T1–T5 + T6–T10 sans effacer les originaux
                  </span>
                </div>
              </div>
              <PlusCircle size={20} className="text-indigo-300 shrink-0" />
            </button>
          )}

          <div>
            <h3 className="font-bold text-[#d4af37]/50 text-xs uppercase mb-3 ml-2 tracking-widest">
              Historique
            </h3>
            <div className="space-y-3">
              {tournaments.map((t) => (
                <div
                  key={t.id}
                  onClick={() => {
                    if (renamingId !== t.id) onSelect(t.id);
                  }}
                  className="group bg-white rounded-xl p-4 flex justify-between items-center cursor-pointer shadow-lg border-l-4 border-transparent hover:border-[#d4af37] gap-2"
                >
                  <div className="flex-1 min-w-0">
                    {renamingId === t.id ? (
                      <div
                        className="flex items-center gap-1.5"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <input
                          type="text"
                          value={renameDraft}
                          autoFocus
                          onChange={(e) => setRenameDraft(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              onRename(t.id, renameDraft);
                              setRenamingId(null);
                            } else if (e.key === "Escape") {
                              setRenamingId(null);
                            }
                          }}
                          className="flex-1 min-w-0 border-2 border-[#d4af37] rounded-lg px-2 py-1 text-sm font-black text-[#0a1930] outline-none"
                        />
                        <button
                          onClick={() => {
                            onRename(t.id, renameDraft);
                            setRenamingId(null);
                          }}
                          className="p-1.5 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
                          title="Valider le nouveau nom"
                        >
                          <CheckCircle size={16} />
                        </button>
                        <button
                          onClick={() => setRenamingId(null)}
                          className="p-1.5 bg-slate-200 text-slate-600 rounded-lg hover:bg-slate-300"
                          title="Annuler"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    ) : (
                      <h4 className="font-black text-[#0a1930] text-lg truncate">
                        {t.name}
                      </h4>
                    )}
                    <p className="text-xs text-slate-400 flex items-center gap-1 font-medium mt-0.5">
                      <Users size={12} /> {t.registrations.length} inscrits •{" "}
                      <Coins size={12} /> {t.entryFee}€{" "}
                      {t.isTeamMode && (
                        <span className="bg-[#d4af37] text-[#0a1930] px-1 rounded ml-1 text-[9px] font-black">
                          ÉQUIPE
                        </span>
                      )}
                    </p>
                  </div>
                  {renamingId !== t.id && (
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setRenamingId(t.id);
                          setRenameDraft(t.name);
                        }}
                        className="p-2 text-slate-300 hover:text-indigo-600 rounded-full"
                        title="Renommer ce tournoi"
                      >
                        <Pencil size={17} />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onDelete(t.id);
                        }}
                        className="p-2 text-slate-300 hover:text-red-500 rounded-full"
                        title="Supprimer ce tournoi"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const MembersManager = ({
  members,
  onSave,
  onDelete,
  onToggleLicense,
  onBack,
  notify,
}) => {
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [licenseFilter, setLicenseFilter] = useState("ALL"); // "ALL" | "LICENSED" | "UNLICENSED"
  const nextMemberNumber = useMemo(() => {
    if (members.length === 0) return 1;
    return Math.max(...members.map((m) => m.memberNumber || 0)) + 1;
  }, [members]);

  const [num, setNum] = useState(nextMemberNumber);
  const [pseudo, setPseudo] = useState("");
  const [pseudo2, setPseudo2] = useState("");
  const [lastName, setLastName] = useState("");
  const [firstName, setFirstName] = useState("");
  const [address, setAddress] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [licensed2027, setLicensed2027] = useState(false);

  useEffect(() => {
    if (editingId === null) setNum(nextMemberNumber);
  }, [nextMemberNumber, editingId]);

  const startEdit = (m) => {
    setEditingId(m.id);
    setNum(m.memberNumber);
    setPseudo(m.name);
    setPseudo2(m.pseudo2 || "");
    setLastName(m.lastName || "");
    setFirstName(m.firstName || "");
    setAddress(m.address || "");
    setEmail(m.email || "");
    setPhone(m.phone || "");
    setLicensed2027(!!m.licensed2027);
  };

  const resetForm = () => {
    setEditingId(null);
    setNum(nextMemberNumber);
    setPseudo("");
    setPseudo2("");
    setLastName("");
    setFirstName("");
    setAddress("");
    setEmail("");
    setPhone("");
    setLicensed2027(false);
  };

  const handleSave = () => {
    if (!num || !pseudo) {
      notify("Le Numéro et le Pseudo Principal sont obligatoires.", "error");
      return;
    }
    onSave({
      id: editingId,
      memberNumber: parseInt(num, 10),
      name: pseudo,
      pseudo2,
      lastName,
      firstName,
      address,
      email,
      phone,
      licensed2027,
    });
    resetForm();
  };

  const exportMembers = () => {
    let csv =
      "\uFEFFNUM;PSEUDO;PSEUDO 2;LICENCIE_2027;NOM;PRENOM;TELEPHONE;EMAIL;ADRESSE\n";
    members.forEach((m) => {
      csv += `${m.memberNumber};${m.name};${m.pseudo2 || ""};${
        m.licensed2027 ? "OUI" : "NON"
      };${m.lastName};${m.firstName};${m.phone};${m.email};${m.address}\n`;
    });
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Membres_MDC.csv";
    link.click();
  };

  const licensedCount = useMemo(
    () => members.filter((m) => m.licensed2027).length,
    [members]
  );
  const unlicensedCount = members.length - licensedCount;

  const filteredMembers = members.filter((m) => {
    if (licenseFilter === "LICENSED" && !m.licensed2027) return false;
    if (licenseFilter === "UNLICENSED" && m.licensed2027) return false;
    if (!searchTerm) return true;
    const q = searchTerm.toLowerCase();
    return (
      m.memberNumber.toString().includes(q) ||
      m.name.toLowerCase().includes(q) ||
      (m.pseudo2 && m.pseudo2.toLowerCase().includes(q)) ||
      (m.lastName && m.lastName.toLowerCase().includes(q)) ||
      (m.firstName && m.firstName.toLowerCase().includes(q))
    );
  });

  return (
    <div className="min-h-screen bg-slate-100 p-4 font-sans pb-10">
      <div className="max-w-md mx-auto">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-slate-500 font-bold mb-6 hover:text-[#0a1930]"
        >
          <ArrowLeft size={20} /> Retour Accueil
        </button>
        <h2 className="text-3xl font-black text-[#0a1930] mb-6 tracking-tight">
          Fichier Adhérents
        </h2>
        <div className="bg-white p-6 rounded-2xl shadow-xl border-t-4 border-[#0a1930] mb-8">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-lg flex items-center gap-2">
              {editingId ? (
                <Edit3 className="text-amber-500" />
              ) : (
                <UserPlus className="text-emerald-500" />
              )}
              {editingId ? "Modifier Fiche" : "Nouvelle Fiche"}
            </h3>
            {editingId && (
              <button
                onClick={resetForm}
                className="text-xs underline text-slate-400"
              >
                Annuler
              </button>
            )}
          </div>
          <div className="space-y-4">
            <div className="flex gap-2">
              <div className="w-1/3">
                <label className="text-[10px] font-bold text-slate-400 uppercase">
                  N° Adhérent
                </label>
                <input
                  type="number"
                  value={num}
                  onChange={(e) => setNum(e.target.value)}
                  className="w-full p-2 bg-slate-50 border-2 border-slate-200 rounded-lg font-black text-center focus:border-[#d4af37] outline-none"
                />
              </div>
              <div className="flex-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">
                  Pseudo Principal
                </label>
                <input
                  type="text"
                  value={pseudo}
                  onChange={(e) => setPseudo(e.target.value)}
                  className="w-full p-2 bg-slate-50 border-2 border-slate-200 rounded-lg font-bold focus:border-[#d4af37] outline-none"
                />
              </div>
            </div>
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase">
                Pseudo 2 (Secondaire)
              </label>
              <input
                type="text"
                value={pseudo2}
                onChange={(e) => setPseudo2(e.target.value)}
                placeholder="Surnom alternatif..."
                className="w-full p-2 bg-slate-50 border-2 border-slate-200 rounded-lg focus:border-[#d4af37] outline-none"
              />
            </div>
            <label
              className={`flex items-center justify-between p-3 rounded-xl border-2 cursor-pointer transition-all ${
                licensed2027
                  ? "bg-emerald-50 border-emerald-500 text-emerald-900"
                  : "bg-slate-50 border-slate-200 text-slate-600"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <input
                  type="checkbox"
                  checked={licensed2027}
                  onChange={(e) => setLicensed2027(e.target.checked)}
                  className="w-5 h-5 accent-emerald-600"
                />
                <div>
                  <div className="font-black text-sm">Licencié 2027</div>
                  <div className="text-[10px] opacity-75">
                    Affiche un badge vert au guichet et dans la base membres
                  </div>
                </div>
              </div>
              {licensed2027 && (
                <span className="text-[10px] font-black bg-emerald-600 text-white px-2 py-0.5 rounded-full uppercase">
                  ACTIF
                </span>
              )}
            </label>
            <div className="flex gap-2">
              <div className="flex-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">
                  Nom
                </label>
                <input
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="w-full p-2 bg-slate-50 border-2 border-slate-200 rounded-lg focus:border-[#d4af37] outline-none"
                />
              </div>
              <div className="flex-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">
                  Prénom
                </label>
                <input
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="w-full p-2 bg-slate-50 border-2 border-slate-200 rounded-lg focus:border-[#d4af37] outline-none"
                />
              </div>
            </div>
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase flex items-center gap-1">
                <Home size={10} /> Adresse
              </label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full p-2 bg-slate-50 border-2 border-slate-200 rounded-lg focus:border-[#d4af37] outline-none mb-2"
              />
              <div className="flex gap-2">
                <div className="flex-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase flex items-center gap-1">
                    <Mail size={10} /> Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-2 bg-slate-50 border-2 border-slate-200 rounded-lg focus:border-[#d4af37] outline-none"
                  />
                </div>
                <div className="flex-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase flex items-center gap-1">
                    <Phone size={10} /> Téléphone
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full p-2 bg-slate-50 border-2 border-slate-200 rounded-lg focus:border-[#d4af37] outline-none"
                  />
                </div>
              </div>
            </div>
          </div>
          <button
            onClick={handleSave}
            className="w-full bg-[#0a1930] text-white font-bold py-3 rounded-lg hover:bg-black transition-colors mt-4 flex justify-center items-center gap-2"
          >
            <Save size={18} />{" "}
            {editingId ? "Mettre à jour la fiche" : "Enregistrer Membre"}
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-slate-200">
          <div className="p-3 border-b border-slate-100 bg-slate-50 space-y-2">
            <div className="relative">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Chercher un membre (Nom, N°, Pseudo...)"
                className="w-full pl-9 p-2 rounded-lg border border-slate-300 focus:border-[#d4af37] outline-none text-sm font-bold bg-white"
              />
              <Search
                size={16}
                className="absolute left-3 top-2.5 text-slate-400"
              />
            </div>
            {/* Filtre Licencié / Non-licencié */}
            <div className="grid grid-cols-3 gap-1.5">
              <button
                onClick={() => setLicenseFilter("ALL")}
                className={`py-1.5 px-2 rounded-lg text-[11px] font-black transition-all border ${
                  licenseFilter === "ALL"
                    ? "bg-[#0a1930] text-[#d4af37] border-[#0a1930] shadow-xs"
                    : "bg-white text-slate-500 border-slate-200 hover:bg-slate-100"
                }`}
              >
                Tous ({members.length})
              </button>
              <button
                onClick={() => setLicenseFilter("LICENSED")}
                className={`py-1.5 px-2 rounded-lg text-[11px] font-black transition-all border ${
                  licenseFilter === "LICENSED"
                    ? "bg-emerald-600 text-white border-emerald-600 shadow-xs"
                    : "bg-white text-emerald-700 border-emerald-200 hover:bg-emerald-50"
                }`}
              >
                Licenciés ({licensedCount})
              </button>
              <button
                onClick={() => setLicenseFilter("UNLICENSED")}
                className={`py-1.5 px-2 rounded-lg text-[11px] font-black transition-all border ${
                  licenseFilter === "UNLICENSED"
                    ? "bg-slate-700 text-white border-slate-700 shadow-xs"
                    : "bg-white text-slate-500 border-slate-200 hover:bg-slate-100"
                }`}
              >
                Non-lic. ({unlicensedCount})
              </button>
            </div>
          </div>
          <div className="bg-slate-50 p-3 text-xs font-bold text-slate-500 uppercase flex justify-between">
            <span>Affichés ({filteredMembers.length})</span>
            <button
              onClick={exportMembers}
              className="bg-emerald-100 text-emerald-800 px-2 py-1 rounded text-[10px] font-black flex items-center gap-1"
            >
              <Download size={10} /> EXPORT CSV
            </button>
          </div>
          <div className="divide-y divide-slate-100 max-h-[60vh] overflow-y-auto">
            {[...filteredMembers]
              .sort((a, b) => a.memberNumber - b.memberNumber)
              .map((p) => (
                <div
                  key={p.id}
                  className="p-3.5 flex justify-between items-center hover:bg-slate-50 group gap-2"
                >
                  <div
                    className="flex items-center gap-3 cursor-pointer flex-1 min-w-0"
                    onClick={() => startEdit(p)}
                  >
                    <span
                      className={`w-10 h-10 flex items-center justify-center font-black rounded-lg text-sm shadow-sm border shrink-0 ${
                        p.licensed2027
                          ? "bg-emerald-700 text-white border-emerald-400"
                          : "bg-[#0a1930] text-[#d4af37] border-[#d4af37]"
                      }`}
                    >
                      #{p.memberNumber}
                    </span>
                    <div className="min-w-0">
                      <div className="font-bold text-slate-800 text-base flex items-center gap-1.5 flex-wrap">
                        <span className="truncate">{p.name}</span>
                        {p.licensed2027 && (
                          <span className="text-[9px] font-black bg-emerald-100 text-emerald-800 border border-emerald-300 px-1.5 py-0.5 rounded-full uppercase">
                            ✓ Lic. 2027
                          </span>
                        )}
                        {p.phone && (
                          <Phone size={12} className="text-slate-300" />
                        )}
                      </div>
                      <div className="text-[10px] text-slate-400 uppercase font-bold truncate">
                        {p.firstName} {p.lastName}{" "}
                        {p.pseudo2 && `• ${p.pseudo2}`}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleLicense(p.id);
                      }}
                      title={
                        p.licensed2027
                          ? "Retirer la licence 2027"
                          : "Valider comme Licencié 2027"
                      }
                      className={`px-2 py-1 rounded-lg text-[10px] font-black border transition-all ${
                        p.licensed2027
                          ? "bg-emerald-600 text-white border-emerald-600 hover:bg-emerald-700"
                          : "bg-slate-100 text-slate-400 border-slate-200 hover:border-emerald-400 hover:text-emerald-700"
                      }`}
                    >
                      {p.licensed2027 ? "LIC. ✓" : "+ LIC."}
                    </button>
                    <button
                      onClick={() => startEdit(p)}
                      className="text-slate-400 p-1.5 hover:text-indigo-600"
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      onClick={() => onDelete(p.id)}
                      className="text-slate-300 hover:text-red-500 p-1.5"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ==============================================
// 7. INTERFACE TOURNOI & ONGLETS
// ==============================================

const TournamentInterface = ({
  tournament,
  allMembers,
  savedTeams,
  onSaveGlobalTeam,
  onDeleteGlobalTeam,
  onUpdate,
  onBack,
  notify,
  askConfirm,
  initialSubView = "REGISTRATION",
}) => {
  const [view, setView] = useState(initialSubView);
  const [editingMatchId, setEditingMatchId] = useState(null);

  const registerPlayer = (memberId, teamName = null, nameOverride = null) => {
    if (tournament.registrations.some((r) => r.playerId === memberId)) {
      notify("Ce joueur est déjà inscrit dans ce tournoi.", "warning");
      return;
    }
    const m = allMembers.find((x) => x.id === memberId);
    if (!m) return;
    onUpdate({
      ...tournament,
      registrations: [
        {
          playerId: m.id,
          memberNumber: m.memberNumber,
          name: nameOverride || m.name,
          tourneyNumber: tournament.registrations.length + 1,
          paid: true,
          team: teamName,
        },
        ...tournament.registrations,
      ],
    });
    notify(`${nameOverride || m.name} inscrit !`);
  };

  const removeReg = (id) =>
    onUpdate({
      ...tournament,
      registrations: tournament.registrations.filter((r) => r.playerId !== id),
    });

  const handleEdit = (game) => {
    setEditingMatchId(game.id);
    setView("MATCH");
  };

  const addTeam = (name) => {
    const clean = (name || "").trim();
    if (!clean) return;
    onSaveGlobalTeam(clean);
    if (tournament.teams?.includes(clean)) return;
    onUpdate({ ...tournament, teams: [...(tournament.teams || []), clean] });
  };

  // Mise à jour d'une poule de qualification (mutuellement exclusive entre A..L)
  const updateQualifPoule = (entityId, pouleKey) => {
    const newPoules = { ...(tournament.poules || {}) };
    QUALIF_POULE_KEYS.forEach((pk) => {
      if (newPoules[pk]) {
        newPoules[pk] = newPoules[pk].filter((id) => id !== entityId);
      }
    });
    if (pouleKey) {
      if (!newPoules[pouleKey]) newPoules[pouleKey] = [];
      newPoules[pouleKey].push(entityId);
    }
    onUpdate({ ...tournament, poules: newPoules });
  };

  // Toggle phase finale (8E, F, F2)
  const toggleFinalPhase = (entityId, phaseKey) => {
    const newPoules = { ...(tournament.poules || {}) };
    const current = newPoules[phaseKey] || [];
    if (current.includes(entityId)) {
      newPoules[phaseKey] = current.filter((id) => id !== entityId);
    } else {
      newPoules[phaseKey] = [...current, entityId];
    }
    onUpdate({ ...tournament, poules: newPoules });
  };

  // Sélection d'une poule de Quart (QUART_A..QUART_D) avec synchro automatique de QUART
  const updateQuartPoule = (entityId, quartKey) => {
    const newPoules = { ...(tournament.poules || {}) };
    const wasInTarget = quartKey && (newPoules[quartKey] || []).includes(entityId);

    QUART_POULE_KEYS.forEach((qk) => {
      if (newPoules[qk]) {
        newPoules[qk] = newPoules[qk].filter((id) => id !== entityId);
      }
    });

    if (quartKey && !wasInTarget) {
      if (!newPoules[quartKey]) newPoules[quartKey] = [];
      newPoules[quartKey].push(entityId);
    }

    const qSet = new Set();
    QUART_POULE_KEYS.forEach((qk) =>
      (newPoules[qk] || []).forEach((id) => qSet.add(id))
    );
    newPoules.QUART = Array.from(qSet);

    onUpdate({ ...tournament, poules: newPoules });
  };

  // Sélection d'une poule de Demi-Finale (DEMI_1, DEMI_2) avec synchro automatique de DEMI
  const updateDemiPoule = (entityId, demiKey) => {
    const newPoules = { ...(tournament.poules || {}) };
    const wasInTarget = demiKey && (newPoules[demiKey] || []).includes(entityId);

    DEMI_POULE_KEYS.forEach((dk) => {
      if (newPoules[dk]) {
        newPoules[dk] = newPoules[dk].filter((id) => id !== entityId);
      }
    });

    if (demiKey && !wasInTarget) {
      if (!newPoules[demiKey]) newPoules[demiKey] = [];
      newPoules[demiKey].push(entityId);
    }

    const dSet = new Set();
    DEMI_POULE_KEYS.forEach((dk) =>
      (newPoules[dk] || []).forEach((id) => dSet.add(id))
    );
    newPoules.DEMI = Array.from(dSet);

    onUpdate({ ...tournament, poules: newPoules });
  };

  const changePouleCount = (delta) => {
    const current = getActivePouleCount(tournament);
    const next = Math.max(4, Math.min(QUALIF_POULES.length, current + delta));
    onUpdate({ ...tournament, pouleCount: next });
  };

  const updatePhaseConfig = (phaseKey, field, value) => {
    const currentCfg = tournament.phaseConfig || { ...DEFAULT_PHASE_CONFIG };
    const phaseObj = currentCfg[phaseKey] || { minTour: "", maxTour: "" };
    onUpdate({
      ...tournament,
      phaseConfig: {
        ...currentCfg,
        [phaseKey]: {
          ...phaseObj,
          [field]: value === "" ? "" : parseInt(value, 10),
        },
      },
    });
  };

  const renderView = () => {
    if (view === "REGISTRATION") {
      return (
        <RegistrationDesk
          registrations={tournament.registrations}
          allMembers={allMembers}
          entryFee={tournament.entryFee}
          onRegister={registerPlayer}
          onRemove={removeReg}
          isTeamMode={tournament.isTeamMode}
          existingTeams={tournament.teams || []}
          savedTeams={savedTeams}
          onAddTeam={addTeam}
          onDeleteGlobalTeam={onDeleteGlobalTeam}
        />
      );
    }
    if (view === "POULES") {
      return (
        <PouleManagement
          tournament={tournament}
          onUpdateQualifPoule={updateQualifPoule}
          onToggleFinalPhase={toggleFinalPhase}
          onUpdateQuartPoule={updateQuartPoule}
          onUpdateDemiPoule={updateDemiPoule}
          onChangePouleCount={changePouleCount}
          onUpdatePhaseConfig={updatePhaseConfig}
        />
      );
    }
    if (view === "MATCH") {
      if (editingMatchId) {
        return (
          <MatchEntry
            tournament={tournament}
            onUpdate={onUpdate}
            editingMatchId={editingMatchId}
            clearEditing={() => setEditingMatchId(null)}
            notify={notify}
          />
        );
      }
      return (
        <TeamMatchSheet
          tournament={tournament}
          onUpdate={onUpdate}
          notify={notify}
        />
      );
    }
    if (view === "RANKING") {
      return <TournamentRanking tournament={tournament} />;
    }
    if (view === "HISTORY") {
      return (
        <TournamentHistory
          tournament={tournament}
          onUpdate={onUpdate}
          onEdit={handleEdit}
          askConfirm={askConfirm}
          notify={notify}
        />
      );
    }
    return null;
  };

  const isWideView = view === "MATCH" || view === "RANKING";

  return (
    <div className="min-h-screen bg-slate-100 font-sans pb-24 print:bg-white print:p-0">
      <div className="bg-[#0a1930] text-white p-4 sticky top-0 z-50 shadow-xl border-b border-[#d4af37] print:hidden">
        <div
          className={`mx-auto flex justify-between items-center ${
            isWideView ? "max-w-4xl" : "max-w-md"
          }`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <button onClick={onBack} className="shrink-0">
              <ArrowLeft />
            </button>
            <div className="min-w-0">
              <div className="font-black flex items-center gap-2 truncate">
                <span className="truncate">{tournament.name}</span>
                {tournament.isTeamMode && (
                  <span className="bg-[#d4af37] text-[#0a1930] text-[8px] px-1 rounded uppercase shrink-0">
                    ÉQUIPE
                  </span>
                )}
              </div>
              <div className="text-[10px] opacity-70">Table 3 Joueurs</div>
            </div>
          </div>
          <span className="bg-[#d4af37] text-[#0a1930] px-2 py-0.5 rounded text-xs font-bold shrink-0">
            {tournament.registrations.length} Joueurs
          </span>
        </div>
      </div>

      <main
        className={`p-4 mx-auto print:max-w-none print:p-0 ${
          isWideView ? "max-w-4xl" : "max-w-md"
        }`}
      >
        {renderView()}
      </main>

      <nav
        className={`fixed bottom-0 w-full bg-white border-t p-2 flex justify-around left-1/2 -translate-x-1/2 shadow-[0_-5px_15px_rgba(0,0,0,0.1)] rounded-t-xl print:hidden ${
          isWideView ? "max-w-4xl" : "max-w-md"
        }`}
      >
        <NavBtn
          icon={Ticket}
          label="GUICHET"
          active={view === "REGISTRATION"}
          onClick={() => setView("REGISTRATION")}
        />
        <NavBtn
          icon={Grid}
          label="POULES"
          active={view === "POULES"}
          onClick={() => setView("POULES")}
        />
        <NavBtn
          icon={Edit3}
          label="SAISIE"
          active={view === "MATCH"}
          onClick={() => setView("MATCH")}
        />
        <NavBtn
          icon={Trophy}
          label="CLASS."
          active={view === "RANKING"}
          onClick={() => setView("RANKING")}
        />
        <NavBtn
          icon={History}
          label="JOURNAL"
          active={view === "HISTORY"}
          onClick={() => setView("HISTORY")}
        />
      </nav>
    </div>
  );
};

const NavBtn = ({ icon: Icon, label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`flex flex-col items-center w-16 transition-all ${
      active ? "text-[#0a1930] -translate-y-2" : "text-slate-300"
    }`}
  >
    <div
      className={`p-3 rounded-full mb-1 transition-all ${
        active
          ? "bg-[#0a1930] text-[#d4af37] shadow-lg shadow-[#d4af37]/30"
          : ""
      }`}
    >
      <Icon size={24} strokeWidth={active ? 2.5 : 2} />
    </div>
    <span className="text-[9px] font-black tracking-widest">{label}</span>
  </button>
);

// ==============================================
// 8. GUICHET (INSCRIPTIONS & MÉMOIRE D'ÉQUIPES)
// ==============================================

const RegistrationDesk = ({
  registrations,
  allMembers,
  entryFee,
  onRegister,
  onRemove,
  isTeamMode,
  existingTeams,
  savedTeams = [],
  onAddTeam,
  onDeleteGlobalTeam,
}) => {
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [newTeamName, setNewTeamName] = useState("");
  const [showMemory, setShowMemory] = useState(false);

  const memorySuggestions = useMemo(() => {
    const q = newTeamName.trim().toLowerCase();
    return (savedTeams || [])
      .filter((t) => !existingTeams.includes(t))
      .filter((t) => !q || t.toLowerCase().includes(q))
      .sort((a, b) => a.localeCompare(b));
  }, [savedTeams, existingTeams, newTeamName]);

  return (
    <div className="space-y-4">
      {isTeamMode && (
        <div className="bg-white p-4 rounded-xl shadow border-l-8 border-indigo-500">
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-bold text-indigo-900 flex items-center gap-2">
              <Briefcase size={18} /> Gestion des Équipes
            </h3>
            <button
              onClick={() => setShowMemory(!showMemory)}
              className="text-[10px] font-black uppercase bg-indigo-100 text-indigo-800 px-2.5 py-1 rounded-full hover:bg-indigo-200 flex items-center gap-1"
            >
              Mémoire ({savedTeams.length})
              {showMemory ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
            </button>
          </div>

          <div className="flex gap-2 mb-3">
            <input
              type="text"
              placeholder="Nom nouvelle équipe ou filtrer mémoire..."
              value={newTeamName}
              onChange={(e) => setNewTeamName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && newTeamName.trim()) {
                  onAddTeam(newTeamName);
                  setSelectedTeam(newTeamName.trim());
                  setNewTeamName("");
                }
              }}
              className="flex-1 border p-2 rounded text-sm font-bold outline-none focus:border-indigo-500"
            />
            <button
              onClick={() => {
                if (!newTeamName.trim()) return;
                onAddTeam(newTeamName);
                setSelectedTeam(newTeamName.trim());
                setNewTeamName("");
              }}
              className="bg-indigo-600 text-white px-3 py-2 rounded font-bold text-sm hover:bg-indigo-700"
            >
              +
            </button>
          </div>

          {(showMemory || newTeamName.trim().length > 0) &&
            memorySuggestions.length > 0 && (
              <div className="mb-3 p-2.5 bg-slate-50 rounded-lg border border-slate-200">
                <div className="text-[10px] font-black uppercase text-slate-400 mb-2">
                  Équipes en mémoire (cliquer pour ajouter au tournoi) :
                </div>
                <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto">
                  {memorySuggestions.map((t) => (
                    <div
                      key={t}
                      className="inline-flex items-center bg-white border border-indigo-200 rounded-full overflow-hidden shadow-xs"
                    >
                      <button
                        onClick={() => {
                          onAddTeam(t);
                          setSelectedTeam(t);
                          setNewTeamName("");
                        }}
                        className="px-2.5 py-1 text-xs font-bold text-indigo-800 hover:bg-indigo-50"
                      >
                        + {t}
                      </button>
                      <button
                        onClick={() => onDeleteGlobalTeam(t)}
                        className="pr-2 pl-1 py-1 text-slate-300 hover:text-red-500"
                        title="Retirer de la mémoire"
                      >
                        <X size={11} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

          <div className="flex flex-wrap gap-2">
            {existingTeams.map((t) => (
              <button
                key={t}
                onClick={() => setSelectedTeam(selectedTeam === t ? null : t)}
                className={`px-3 py-1 rounded-full text-xs font-bold border transition-all ${
                  selectedTeam === t
                    ? "bg-indigo-600 text-white border-indigo-600 shadow"
                    : "bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          {selectedTeam && (
            <div className="mt-2 text-xs text-indigo-600 font-bold">
              Équipe active : {selectedTeam} (Les prochains inscrits seront dans
              cette équipe)
            </div>
          )}
        </div>
      )}

      <div className="bg-white p-4 rounded-xl shadow border-l-8 border-emerald-500">
        <h2 className="font-bold text-lg mb-2">Guichet ({entryFee}€)</h2>
        <PlayerSearch
          members={allMembers}
          registeredPlayers={registrations}
          mode="GLOBAL"
          selectedId={null}
          onSelect={(id, name) => id && onRegister(id, selectedTeam, name)}
        />
      </div>

      <PayoutSimulator playerCount={registrations.length} entryFee={entryFee} />

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <div className="bg-slate-50 p-3 font-bold text-xs uppercase flex justify-between items-center">
          <span>Inscrits ({registrations.length})</span>
          <span className="text-[10px] text-emerald-700 font-black">
            {
              registrations.filter(
                (r) =>
                  allMembers.find((m) => m.id === r.playerId)?.licensed2027
              ).length
            }{" "}
            Licencié(s) 2027
          </span>
        </div>
        <div className="divide-y">
          {registrations.map((r) => {
            const isLic = !!allMembers.find((m) => m.id === r.playerId)
              ?.licensed2027;
            return (
              <div
                key={r.playerId}
                className="p-3 flex justify-between items-center gap-2"
              >
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="font-bold">
                    #{r.tourneyNumber} {r.name}
                  </span>
                  {isLic && (
                    <span className="text-[9px] font-black bg-emerald-100 text-emerald-800 border border-emerald-300 px-1.5 py-0.5 rounded-full uppercase">
                      ✓ Lic. 2027
                    </span>
                  )}
                  {r.team && (
                    <span className="text-[10px] bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded-full font-bold">
                      {r.team}
                    </span>
                  )}
                </div>
                <button onClick={() => onRemove(r.playerId)}>
                  <Trash2 size={16} className="text-red-400" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// ==============================================
// 9. GESTION DES POULES (A..L) & PHASES FINALES (8e, 1/4 A-D, 1/2 1-2, F1, F2)
// ==============================================

const PouleManagement = ({
  tournament,
  onUpdateQualifPoule,
  onToggleFinalPhase,
  onUpdateQuartPoule,
  onUpdateDemiPoule,
  onChangePouleCount,
  onUpdatePhaseConfig,
}) => {
  const [subTab, setSubTab] = useState("QUALIF"); // "QUALIF" | "FINAL"
  const [showConfig, setShowConfig] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const activePouleCount = getActivePouleCount(tournament);
  const visiblePoules = QUALIF_POULES.slice(0, activePouleCount);

  const entities = useMemo(() => {
    if (tournament.isTeamMode) {
      const uniqueTeams = new Set();
      (tournament.registrations || []).forEach((r) => {
        if (r.team) uniqueTeams.add(r.team);
      });
      (tournament.teams || []).forEach((t) => uniqueTeams.add(t));
      return Array.from(uniqueTeams).map((t) => ({ id: t, name: t }));
    } else {
      return (tournament.registrations || []).map((r) => ({
        id: r.playerId.toString(),
        name: `#${r.tourneyNumber} ${r.name}`,
      }));
    }
  }, [tournament]);

  const filteredEntities = useMemo(() => {
    if (!searchQuery.trim()) return entities;
    const q = searchQuery.toLowerCase();
    return entities.filter((e) => e.name.toLowerCase().includes(q));
  }, [entities, searchQuery]);

  const getQualifPoule = (id) => {
    for (const pk of QUALIF_POULE_KEYS) {
      if ((tournament.poules?.[pk] || []).includes(id)) return pk;
    }
    return "";
  };

  const getQuartPoule = (id) => {
    for (const qk of QUART_POULE_KEYS) {
      if ((tournament.poules?.[qk] || []).includes(id)) return qk;
    }
    return "";
  };

  const getDemiPoule = (id) => {
    for (const dk of DEMI_POULE_KEYS) {
      if ((tournament.poules?.[dk] || []).includes(id)) return dk;
    }
    return "";
  };

  const isInPhase = (id, phaseKey) => {
    return (tournament.poules?.[phaseKey] || []).includes(id);
  };

  const resolveEntityName = (eId) => {
    if (tournament.isTeamMode) return eId;
    const r = (tournament.registrations || []).find(
      (x) => x.playerId.toString() === eId
    );
    return r ? `#${r.tourneyNumber} ${r.name}` : eId;
  };

  return (
    <div className="space-y-4">
      {/* Barre de sous-onglets */}
      <div className="flex bg-white p-1.5 rounded-xl shadow gap-1.5">
        <button
          onClick={() => setSubTab("QUALIF")}
          className={`flex-1 py-2.5 rounded-lg font-black text-xs uppercase tracking-wider transition-all ${
            subTab === "QUALIF"
              ? "bg-purple-600 text-white shadow"
              : "text-slate-500 hover:bg-slate-100"
          }`}
        >
          Poules ({activePouleCount})
        </button>
        <button
          onClick={() => setSubTab("FINAL")}
          className={`flex-1 py-2.5 rounded-lg font-black text-xs uppercase tracking-wider transition-all ${
            subTab === "FINAL"
              ? "bg-[#0a1930] text-[#d4af37] shadow"
              : "text-slate-500 hover:bg-slate-100"
          }`}
        >
          Phases Finales
        </button>
      </div>

      {/* Champ recherche */}
      <div className="relative">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={`Filtrer ${
            tournament.isTeamMode ? "une équipe" : "un joueur"
          }...`}
          className="w-full pl-9 p-2.5 bg-white rounded-xl border border-slate-200 shadow-xs text-sm font-bold focus:border-[#d4af37] outline-none"
        />
        <Search size={16} className="absolute left-3 top-3 text-slate-400" />
      </div>

      {subTab === "QUALIF" ? (
        <>
          <div className="bg-white p-4 rounded-xl shadow border-l-8 border-purple-600">
            <div className="flex justify-between items-center mb-2 gap-2">
              <h3 className="font-bold text-lg text-purple-900 flex items-center gap-2">
                <Grid size={18} /> Poules (A à{" "}
                {QUALIF_POULES[activePouleCount - 1].label})
              </h3>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => onChangePouleCount(-1)}
                  disabled={activePouleCount <= 4}
                  className="px-2 py-1 rounded bg-slate-100 text-slate-600 font-black text-xs disabled:opacity-30 hover:bg-slate-200"
                >
                  −
                </button>
                <button
                  onClick={() => onChangePouleCount(1)}
                  disabled={activePouleCount >= QUALIF_POULES.length}
                  className="px-2.5 py-1 rounded bg-purple-100 text-purple-800 font-black text-xs disabled:opacity-30 hover:bg-purple-200"
                >
                  + Poule
                </button>
              </div>
            </div>
            <p className="text-xs text-slate-500 mb-4">
              Assignez chaque {tournament.isTeamMode ? "équipe" : "joueur"} à sa
              poule de qualification (jusqu&apos;à 12 poules).
            </p>
            <div className="space-y-2 max-h-[55vh] overflow-y-auto pr-1">
              {filteredEntities.map((entity) => {
                const currentP = getQualifPoule(entity.id);
                return (
                  <div
                    key={entity.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between bg-slate-50 p-3 rounded-lg gap-2"
                  >
                    <span className="font-bold text-slate-700 text-sm">
                      {entity.name}
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {visiblePoules.map((p) => {
                        const isActive = currentP === p.key;
                        return (
                          <button
                            key={p.key}
                            onClick={() =>
                              onUpdateQualifPoule(
                                entity.id,
                                isActive ? null : p.key
                              )
                            }
                            className={`w-7 h-7 rounded-full font-black text-xs border transition-all ${
                              isActive
                                ? "bg-purple-600 text-white border-purple-600 scale-105 shadow"
                                : "bg-white text-slate-400 border-slate-200 hover:border-purple-300"
                            }`}
                          >
                            {p.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {visiblePoules.map((p) => {
              const list = tournament.poules?.[p.key] || [];
              if (list.length === 0) return null;
              return (
                <div
                  key={p.key}
                  className="bg-white p-3 rounded-xl shadow-sm border border-slate-200"
                >
                  <div className="text-xs font-black uppercase mb-2 border-b pb-1 text-purple-600 flex justify-between">
                    <span>Poule {p.label}</span>
                    <span className="text-slate-400">{list.length}</span>
                  </div>
                  <ul className="text-xs space-y-1">
                    {list.map((eId) => (
                      <li key={eId} className="font-bold truncate">
                        - {resolveEntityName(eId)}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        <>
          <div className="bg-white p-4 rounded-xl shadow border-l-8 border-[#d4af37]">
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-black text-[#0a1930] flex items-center gap-2">
                <Crown size={18} className="text-[#d4af37]" /> Phases Finales
              </h3>
              <button
                onClick={() => setShowConfig(!showConfig)}
                className="text-[11px] font-black uppercase bg-[#0a1930] text-[#d4af37] px-2.5 py-1.5 rounded-lg flex items-center gap-1"
              >
                <Settings size={12} /> Configurer Tours
              </button>
            </div>

            {showConfig && (
              <div className="mb-4 p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                <div className="text-[10px] font-black uppercase text-slate-500">
                  Plage de tours comptabilisée (Reset automatique) :
                </div>
                {["8E", "QUART", "DEMI", "F", "F2"].map((pk) => {
                  const pObj = FINAL_PHASES.find((x) => x.key === pk);
                  const cfg = tournament.phaseConfig?.[pk] || {
                    minTour: "",
                    maxTour: "",
                  };
                  return (
                    <div
                      key={pk}
                      className="flex items-center justify-between gap-2 text-xs"
                    >
                      <span className="font-black text-slate-700 w-28">
                        {pObj?.label}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] text-slate-400">De T</span>
                        <input
                          type="number"
                          value={cfg.minTour ?? ""}
                          onChange={(e) =>
                            onUpdatePhaseConfig(pk, "minTour", e.target.value)
                          }
                          className="w-12 p-1 text-center border rounded font-bold bg-white"
                          placeholder="-"
                        />
                        <span className="text-[10px] text-slate-400">à T</span>
                        <input
                          type="number"
                          value={cfg.maxTour ?? ""}
                          onChange={(e) =>
                            onUpdatePhaseConfig(pk, "maxTour", e.target.value)
                          }
                          className="w-12 p-1 text-center border rounded font-bold bg-white"
                          placeholder="∞"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="space-y-2.5 max-h-[55vh] overflow-y-auto pr-1">
              {filteredEntities.map((entity) => {
                const qPoule = getQuartPoule(entity.id);
                const dPoule = getDemiPoule(entity.id);
                return (
                  <div
                    key={entity.id}
                    className="bg-slate-50 p-3 rounded-xl border border-slate-100 space-y-2"
                  >
                    <div className="font-bold text-slate-800 text-sm">
                      {entity.name}
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {/* 8e */}
                      <button
                        onClick={() => onToggleFinalPhase(entity.id, "8E")}
                        className={`px-2.5 py-1 rounded-lg font-black text-xs border transition-all ${
                          isInPhase(entity.id, "8E")
                            ? "bg-teal-600 text-white border-teal-600 shadow"
                            : "bg-white text-slate-400 border-slate-200"
                        }`}
                      >
                        8e
                      </button>

                      {/* 1/4 : Poules A, B, C, D */}
                      <div className="inline-flex items-center bg-white border border-sky-200 rounded-lg p-0.5 gap-0.5">
                        <span className="text-[10px] font-black text-sky-700 px-1.5">
                          1/4:
                        </span>
                        {QUART_POULES.map((qp) => {
                          const active = qPoule === qp.key;
                          return (
                            <button
                              key={qp.key}
                              onClick={() =>
                                onUpdateQuartPoule(entity.id, qp.key)
                              }
                              className={`w-6 h-6 rounded font-black text-[11px] transition-all ${
                                active
                                  ? "bg-sky-600 text-white shadow"
                                  : "text-slate-400 hover:bg-sky-50"
                              }`}
                            >
                              {qp.label}
                            </button>
                          );
                        })}
                      </div>

                      {/* 1/2 : Demi 1, Demi 2 */}
                      <div className="inline-flex items-center bg-white border border-indigo-200 rounded-lg p-0.5 gap-0.5">
                        <span className="text-[10px] font-black text-indigo-700 px-1.5">
                          1/2:
                        </span>
                        {DEMI_POULES.map((dp) => {
                          const active = dPoule === dp.key;
                          return (
                            <button
                              key={dp.key}
                              onClick={() =>
                                onUpdateDemiPoule(entity.id, dp.key)
                              }
                              className={`w-6 h-6 rounded font-black text-[11px] transition-all ${
                                active
                                  ? "bg-indigo-600 text-white shadow"
                                  : "text-slate-400 hover:bg-indigo-50"
                              }`}
                            >
                              {dp.label}
                            </button>
                          );
                        })}
                      </div>

                      {/* F1 & F2 */}
                      {["F", "F2"].map((fk) => {
                        const active = isInPhase(entity.id, fk);
                        return (
                          <button
                            key={fk}
                            onClick={() => onToggleFinalPhase(entity.id, fk)}
                            className={`px-2.5 py-1 rounded-lg font-black text-xs border transition-all ${
                              active
                                ? "bg-[#d4af37] text-[#0a1930] border-[#d4af37] shadow"
                                : "bg-white text-slate-400 border-slate-200"
                            }`}
                          >
                            {fk === "F" ? "F1" : "F2"}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Récapitulatif visuel des phases finales */}
          <div className="grid grid-cols-2 gap-2">
            {["F", "F2"].map((fk) => {
              const list = tournament.poules?.[fk] || [];
              if (list.length === 0) return null;
              return (
                <div
                  key={fk}
                  className="bg-white p-3 rounded-xl shadow-sm border-2 border-[#d4af37] col-span-2"
                >
                  <div className="text-xs font-black uppercase mb-2 border-b pb-1 text-[#0a1930] flex justify-between items-center">
                    <span className="flex items-center gap-1.5">
                      <Crown size={12} className="text-[#d4af37]" />
                      {fk === "F" ? "FINALE F1" : "FINALE F2"} (
                      {getPhaseRangeLabel(fk, tournament.phaseConfig)})
                    </span>
                    <span className="text-slate-400">{list.length}</span>
                  </div>
                  <ul className="text-xs space-y-1">
                    {list.map((eId) => (
                      <li key={eId} className="font-bold">
                        - {resolveEntityName(eId)}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}

            {DEMI_POULES.map((dp) => {
              const list = tournament.poules?.[dp.key] || [];
              if (list.length === 0) return null;
              return (
                <div
                  key={dp.key}
                  className="bg-white p-3 rounded-xl shadow-sm border border-indigo-300"
                >
                  <div className="text-xs font-black uppercase mb-2 border-b pb-1 text-indigo-700 flex justify-between">
                    <span>{dp.fullLabel}</span>
                    <span className="text-slate-400">{list.length}</span>
                  </div>
                  <ul className="text-xs space-y-1">
                    {list.map((eId) => (
                      <li key={eId} className="font-bold truncate">
                        - {resolveEntityName(eId)}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}

            {QUART_POULES.map((qp) => {
              const list = tournament.poules?.[qp.key] || [];
              if (list.length === 0) return null;
              return (
                <div
                  key={qp.key}
                  className="bg-white p-3 rounded-xl shadow-sm border border-sky-300"
                >
                  <div className="text-xs font-black uppercase mb-2 border-b pb-1 text-sky-700 flex justify-between">
                    <span>{qp.fullLabel}</span>
                    <span className="text-slate-400">{list.length}</span>
                  </div>
                  <ul className="text-xs space-y-1">
                    {list.map((eId) => (
                      <li key={eId} className="font-bold truncate">
                        - {resolveEntityName(eId)}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};

// ==============================================
// 10. FEUILLE DE TOUR (SAISIE 4 JOUEURS + GARDE-FOU TOUR PAR TOUR)
// ==============================================

const TeamMatchSheet = ({ tournament, onUpdate, notify }) => {
  const [players, setPlayers] = useState([null, null, null, null]);
  const [grid, setGrid] = useState(
    Array(8)
      .fill(null)
      .map(() => [null, null, null, null])
  );
  const [activeCell, setActiveCell] = useState(null);
  const [tourNum, setTourNum] = useState(tournament.lastTourNum || "");
  const [nextPlayerToFocus, setNextPlayerToFocus] = useState(0);
  const [phaseFilterOverride, setPhaseFilterOverride] = useState("AUTO");
  const [showMissingList, setShowMissingList] = useState(false);

  // Recalage automatique sur AUTO dès qu'on change le numéro de tour
  useEffect(() => {
    setPhaseFilterOverride("AUTO");
    setShowMissingList(false);
  }, [tourNum]);

  const tourStatus = useMemo(
    () => analyzeTourStatus(tournament, tourNum, phaseFilterOverride),
    [tournament, tourNum, phaseFilterOverride]
  );

  const addGameColumn = () => {
    setGrid([...grid, [null, null, null, null]]);
  };

  const isBlackedOut = (pIdx, gIdx) => {
    if (pIdx === 0 && (gIdx === 0 || gIdx === 1)) return true;
    if (pIdx === 1 && (gIdx === 2 || gIdx === 3)) return true;
    if (pIdx === 2 && (gIdx === 4 || gIdx === 5)) return true;
    if (pIdx === 3 && (gIdx === 6 || gIdx === 7)) return true;
    return false;
  };

  const setScore = (score) => {
    if (!activeCell) return;
    const newGrid = grid.map((row) => [...row]);
    newGrid[activeCell.r][activeCell.c] = score;
    setGrid(newGrid);

    let nextGameIdx = activeCell.r + 1;
    while (nextGameIdx < grid.length) {
      if (!isBlackedOut(activeCell.c, nextGameIdx)) {
        setActiveCell({ r: nextGameIdx, c: activeCell.c });
        return;
      }
      nextGameIdx++;
    }
    setActiveCell(null);
  };

  const validateAndSave = () => {
    if (players.some((p) => p === null)) {
      notify("Sélectionnez les 4 joueurs du tour !", "error");
      return;
    }
    if (new Set(players).size !== 4) {
      notify("Erreur : un même joueur est sélectionné deux fois !", "error");
      return;
    }
    if (!tourNum) {
      notify("Veuillez saisir le numéro du tour !", "error");
      return;
    }

    // Garde-fou strict anti-doublon sur le même tour
    if (tourStatus && tourStatus.scoredIds.size > 0) {
      const duplicates = players
        .filter((pid) => tourStatus.scoredIds.has(pid))
        .map(
          (pid) =>
            tournament.registrations.find((r) => r.playerId === pid)?.name ||
            `#${pid}`
        );
      if (duplicates.length > 0) {
        notify(
          `DOUBLE SAISIE BLOQUÉE (TOUR ${tourNum}) : ${duplicates.join(
            ", "
          )} a/ont déjà un score sur ce tour !`,
          "error"
        );
        return;
      }
    }

    let newGames = [];
    for (let gIdx = 0; gIdx < grid.length; gIdx++) {
      const gameScores = grid[gIdx];
      const filledScores = gameScores
        .map((s, pIdx) => ({ playerId: players[pIdx], score: s }))
        .filter((x) => x.score !== null);

      if (filledScores.length === 0) continue;

      if (filledScores.length !== 3) {
        notify(
          `Erreur Partie ${
            gIdx + 1
          } : Il faut exactement 3 scores (1 joueur ne joue pas).`,
          "error"
        );
        return;
      }

      let give = 0,
        take = 0;
      const sVals = filledScores.map((x) => x.score);
      sVals.forEach((x) => {
        if (x === 5) give += 2;
        if (x === 4) give += 1;
        if (x === -1) take += 1;
      });
      if (give !== take) {
        notify(
          `Erreur Partie ${
            gIdx + 1
          } : Balance incorrecte (${give} donnés / ${take} reçus).`,
          "error"
        );
        return;
      }
      if (sVals.includes(5) && sVals.filter((x) => x === -1).length !== 2) {
        notify(`Erreur Partie ${gIdx + 1} : +5 nécessite deux -1.`, "error");
        return;
      }
      if (sVals.includes(4) && sVals.filter((x) => x === -1).length < 1) {
        notify(`Erreur Partie ${gIdx + 1} : +4 nécessite un -1.`, "error");
        return;
      }

      newGames.push({
        id: Date.now() + gIdx,
        date: new Date().toLocaleDateString("fr-FR"),
        time: new Date().toLocaleTimeString("fr-FR", {
          hour: "2-digit",
          minute: "2-digit",
        }),
        table: `TOUR ${tourNum}`,
        results: filledScores,
      });
    }

    if (newGames.length === 0) {
      notify("Aucune partie saisie !", "error");
      return;
    }

    onUpdate({
      ...tournament,
      games: [...newGames, ...tournament.games],
      lastTourNum: tourNum,
    });

    notify(`Tour ${tourNum} validé ! (${newGames.length} parties ajoutées)`);

    setGrid(
      Array(8)
        .fill(null)
        .map(() => [null, null, null, null])
    );
    setPlayers([null, null, null, null]);
    setNextPlayerToFocus(0);
    setActiveCell(null);
  };

  return (
    <div className="space-y-4">
      <div className="bg-white p-4 rounded-xl shadow border-l-8 border-indigo-600">
        <h3 className="font-bold text-indigo-900 mb-4 flex items-center gap-2">
          <Grid /> FEUILLE DE TOUR (4 Joueurs)
        </h3>

        {/* 1. NUMÉRO DU TOUR & GARDE-FOU */}
        <div className="mb-4 space-y-2">
          <label className="block text-xs font-bold text-slate-500 uppercase">
            Numéro du Tour
          </label>
          <input
            type="text"
            value={tourNum}
            onChange={(e) => setTourNum(e.target.value)}
            placeholder="Ex: 1"
            className="w-full p-2 border border-slate-300 rounded font-bold text-lg"
          />

          {tourStatus && (
            <div
              className={`rounded-xl p-3 border-2 transition-all ${
                tourStatus.isComplete
                  ? "bg-emerald-50 border-emerald-400 text-emerald-900"
                  : "bg-amber-50 border-amber-400 text-amber-900"
              }`}
            >
              <div className="flex flex-wrap justify-between items-center gap-2">
                <div className="flex items-center gap-2 text-xs font-black">
                  {tourStatus.isComplete ? (
                    <CheckCircle
                      size={16}
                      className="text-emerald-600 shrink-0"
                    />
                  ) : (
                    <ShieldAlert
                      size={16}
                      className="text-amber-600 shrink-0"
                    />
                  )}
                  <span>
                    TOUR {tourStatus.tourNum} ({tourStatus.detectedPhaseLabel})
                    :{" "}
                    {tourStatus.isComplete
                      ? `COMPLET (${tourStatus.expectedScoredCount}/${tourStatus.totalExpected} joueurs)`
                      : `${tourStatus.missingPlayers.length} joueur(s) sans score (${tourStatus.expectedScoredCount}/${tourStatus.totalExpected} saisis)`}
                  </span>
                </div>

                {!tourStatus.isComplete && (
                  <button
                    onClick={() => setShowMissingList(!showMissingList)}
                    className="text-[11px] font-black bg-amber-600 text-white px-2.5 py-1 rounded-lg hover:bg-amber-700"
                  >
                    {showMissingList ? "Masquer" : "Voir manquants"}
                  </button>
                )}
              </div>

              {/* Sélecteur rapide de phase pour le garde-fou */}
              <div className="flex flex-wrap items-center gap-1 mt-2 pt-2 border-t border-black/10">
                <span className="text-[10px] font-bold uppercase opacity-60 mr-1">
                  Contrôle :
                </span>
                {[
                  { key: "AUTO", label: "Auto" },
                  { key: "8E", label: "8e" },
                  { key: "QUART", label: "1/4" },
                  { key: "DEMI", label: "1/2" },
                  { key: "F", label: "F1" },
                  { key: "ALL", label: "Tous" },
                ].map((opt) => {
                  const active = phaseFilterOverride === opt.key;
                  return (
                    <button
                      key={opt.key}
                      onClick={() => setPhaseFilterOverride(opt.key)}
                      className={`px-2 py-0.5 rounded text-[10px] font-black transition-all ${
                        active
                          ? "bg-[#0a1930] text-[#d4af37]"
                          : "bg-white/70 text-slate-600 hover:bg-white"
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              {showMissingList && tourStatus.missingPlayers.length > 0 && (
                <div className="mt-2 pt-2 border-t border-amber-200 flex flex-wrap gap-1.5 max-h-36 overflow-y-auto">
                  {tourStatus.missingPlayers.map((mp) => (
                    <span
                      key={mp.playerId}
                      className="text-[11px] bg-white border border-amber-300 px-2 py-0.5 rounded-md font-bold text-slate-700"
                    >
                      #{mp.tourneyNumber} {mp.name}
                      {mp.team ? ` (${mp.team})` : ""}
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* 2. SÉLECTION DES 4 JOUEURS */}
        <div className="grid grid-cols-2 gap-2 mb-4">
          {[0, 1, 2, 3].map((i) => {
            const pObj = players[i]
              ? tournament.registrations.find((r) => r.playerId === players[i])
              : null;
            const isDup =
              players[i] &&
              tourStatus &&
              tourStatus.scoredIds.has(players[i]);

            return (
              <div key={i} className="relative">
                <div className="text-[10px] uppercase font-bold text-slate-400 mb-1">
                  Joueur {i + 1}
                </div>
                {pObj ? (
                  <div
                    className={`flex justify-between items-center p-2 rounded border h-[46px] ${
                      isDup
                        ? "bg-red-50 border-red-400 text-red-800"
                        : "bg-indigo-50 border-indigo-200"
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="font-bold text-sm truncate">
                        {pObj.name}
                      </div>
                      {isDup && (
                        <div className="text-[9px] font-black text-red-600 uppercase">
                          ⚠️ Déjà saisi T{tourNum}
                        </div>
                      )}
                    </div>
                    <button
                      onClick={() => {
                        const newP = [...players];
                        newP[i] = null;
                        setPlayers(newP);
                      }}
                    >
                      <X size={14} />
                    </button>
                  </div>
                ) : (
                  <PlayerSearch
                    registeredPlayers={tournament.registrations}
                    mode="TOURNAMENT"
                    selectedId={null}
                    autoFocusTrigger={nextPlayerToFocus === i}
                    alreadyScoredIds={tourStatus ? tourStatus.scoredIds : null}
                    onSelect={(id) => {
                      const newP = [...players];
                      newP[i] = id;
                      setPlayers(newP);
                      setNextPlayerToFocus(i + 1);
                    }}
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* 3. GRILLE DE SAISIE */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-center border-collapse min-w-[760px]">
            <thead>
              <tr className="bg-slate-100 text-slate-600">
                <th className="p-2 border bg-white sticky left-0 z-10 w-32"></th>
                {grid.map((_, idx) => (
                  <th key={idx} className="p-2 border min-w-[60px]">
                    P{idx + 1}
                  </th>
                ))}
                <th className="p-2 border bg-indigo-100 text-indigo-900 font-black min-w-[60px]">
                  TOTAL
                </th>
                <th className="p-2 border">
                  <button
                    onClick={addGameColumn}
                    className="bg-indigo-100 text-indigo-600 rounded-full w-6 h-6 flex items-center justify-center font-bold"
                  >
                    +
                  </button>
                </th>
              </tr>
            </thead>
            <tbody>
              {[0, 1, 2, 3].map((pIdx) => {
                const rowTotal = grid.reduce(
                  (sum, gameRow) => sum + (gameRow[pIdx] || 0),
                  0
                );
                return (
                  <tr key={pIdx}>
                    <td className="p-2 border font-bold text-left bg-slate-50 w-32 truncate sticky left-0 z-10 shadow-sm">
                      {players[pIdx]
                        ? tournament.registrations.find(
                            (r) => r.playerId === players[pIdx]
                          )?.name
                        : `J ${pIdx + 1}`}
                    </td>
                    {grid.map((gameRow, gIdx) => {
                      const score = gameRow[pIdx];
                      const isActive =
                        activeCell?.r === gIdx && activeCell?.c === pIdx;
                      const isBlack = isBlackedOut(pIdx, gIdx);
                      return (
                        <td
                          key={gIdx}
                          className={`p-1 border ${
                            isBlack ? "bg-black cursor-not-allowed" : ""
                          }`}
                        >
                          <button
                            disabled={isBlack}
                            onClick={() => setActiveCell({ r: gIdx, c: pIdx })}
                            className={`w-full h-10 rounded font-black transition-all ${
                              isBlack
                                ? "opacity-0"
                                : isActive
                                ? "ring-2 ring-indigo-500 bg-white shadow-lg z-20 relative"
                                : score !== null
                                ? score > 0
                                  ? "bg-green-100 text-green-800"
                                  : "bg-red-100 text-red-800"
                                : "bg-slate-50 text-slate-300"
                            }`}
                          >
                            {score !== null
                              ? score > 0
                                ? `+${score}`
                                : score
                              : "-"}
                          </button>
                        </td>
                      );
                    })}
                    <td className="p-2 border bg-indigo-50 font-black text-indigo-900 text-lg">
                      {rowTotal !== 0
                        ? rowTotal > 0
                          ? `+${rowTotal}`
                          : rowTotal
                        : "0"}
                    </td>
                    <td className="border bg-slate-50"></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* 4. CLAVIER SCORE */}
        {activeCell && (
          <div className="fixed bottom-0 left-0 w-full p-2 bg-slate-800 z-[60] flex justify-center gap-2 animate-in slide-in-from-bottom-2 border-t border-[#d4af37] pb-8">
            {[5, 4, 2, 1].map((s) => (
              <button
                key={s}
                onClick={() => setScore(s)}
                className="w-12 h-12 bg-emerald-500 text-white font-black rounded-lg text-lg shadow-lg hover:scale-110 transition-transform"
              >
                +{s}
              </button>
            ))}
            <button
              onClick={() => setScore(-1)}
              className="w-12 h-12 bg-red-500 text-white font-black rounded-lg text-lg shadow-lg hover:scale-110 transition-transform"
            >
              -1
            </button>
            <button
              onClick={() => setScore(null)}
              className="w-12 h-12 bg-slate-500 text-white font-black rounded-lg text-xs shadow-lg hover:scale-110 transition-transform"
            >
              VIDE
            </button>
          </div>
        )}

        <button
          onClick={validateAndSave}
          className="w-full mt-6 bg-indigo-600 text-white py-3 rounded-lg font-black text-lg hover:bg-indigo-700 shadow-lg flex items-center justify-center gap-2"
        >
          <Save /> VALIDER LE TOUR
        </button>
      </div>
    </div>
  );
};

// ==============================================
// 11. ÉDITION D'UN MATCH EXISTANT (3 JOUEURS)
// ==============================================

const MatchEntry = ({
  tournament,
  onUpdate,
  editingMatchId,
  clearEditing,
  notify,
}) => {
  const initialTable = useMemo(() => {
    if (editingMatchId) {
      const m = tournament.games.find((g) => g.id === editingMatchId);
      return m ? m.table : "";
    }
    return tournament.lastTableNum ? parseInt(tournament.lastTableNum, 10) + 1 : "";
  }, [tournament.lastTableNum, tournament.games, editingMatchId]);

  const [tableNum, setTableNum] = useState(initialTable);
  const [slots, setSlots] = useState([
    { playerId: null, score: null, score2: null },
    { playerId: null, score: null, score2: null },
    { playerId: null, score: null, score2: null },
  ]);
  const [error, setError] = useState(null);
  const [activeCell, setActiveCell] = useState(null);
  const [nextPlayerToFocus, setNextPlayerToFocus] = useState(0);

  useEffect(() => {
    if (editingMatchId) {
      const m = tournament.games.find((g) => g.id === editingMatchId);
      if (m) {
        setTableNum(m.table);
        setSlots(
          m.results.map((r) => ({
            playerId: r.playerId,
            score: r.score,
            score2: null,
          }))
        );
      }
    }
    setError(null);
  }, [editingMatchId, tournament]);

  const validateOneGame = (gameScores) => {
    const s = gameScores;
    if (s.includes(5) && s.filter((x) => x === -1).length !== 2)
      return "+5 nécessite deux -1";
    if (s.includes(4) && s.filter((x) => x === -1).length < 1)
      return "+4 nécessite un -1";
    let give = 0,
      take = 0;
    s.forEach((x) => {
      if (x === 5) give += 2;
      if (x === 4) give += 1;
      if (x === -1) take += 1;
    });
    if (give !== take)
      return `Balance Incorrecte (${give} donnés / ${take} reçus)`;
    return null;
  };

  const validate = () => {
    if (!tableNum) return "Table/Tour manquant";
    if (slots.some((x) => !x.playerId)) return "Joueur manquant";
    if (new Set(slots.map((x) => x.playerId)).size !== 3) return "Doublon";

    const s1 = slots.map((x) => x.score);
    if (s1.some((x) => x === null)) return "Partie 1 Incomplète";
    const err1 = validateOneGame(s1);
    if (err1) return `Partie 1: ${err1}`;

    return null;
  };

  const save = () => {
    const err = validate();
    if (err) {
      setError(err);
      return;
    }

    const newGame1 = {
      id: editingMatchId || Date.now(),
      time: new Date().toLocaleTimeString("fr-FR", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      date: new Date().toLocaleDateString("fr-FR"),
      table: tableNum,
      results: slots.map((s) => ({ playerId: s.playerId, score: s.score })),
    };

    const newGames = editingMatchId
      ? tournament.games.map((g) => (g.id === editingMatchId ? newGame1 : g))
      : [newGame1, ...tournament.games];

    onUpdate({
      ...tournament,
      games: newGames,
    });

    clearEditing();
    setError(null);
    setActiveCell(null);
    notify("Match corrigé !");
  };

  const setGridScore = (val) => {
    if (!activeCell) return;
    const newSlots = slots.map((slot, idx) =>
      idx === activeCell.row ? { ...slot, [activeCell.col]: val } : slot
    );
    setSlots(newSlots);
    if (activeCell.row < 2) {
      setActiveCell({ row: activeCell.row + 1, col: activeCell.col });
    } else {
      setActiveCell(null);
    }
  };

  return (
    <div className="space-y-4">
      {editingMatchId && (
        <div className="bg-amber-100 p-3 rounded-xl text-sm text-amber-800 flex justify-between font-bold">
          <span>Modification en cours</span>
          <button onClick={clearEditing} className="underline">
            Annuler
          </button>
        </div>
      )}
      {error && (
        <div className="bg-red-100 p-3 rounded-xl text-red-800 text-sm font-bold">
          {error}
        </div>
      )}
      <div className="bg-white p-4 rounded-xl border-l-8 border-[#0a1930] flex justify-between items-center">
        <h2 className="font-black text-lg">TABLE / TOUR</h2>
        <input
          type="text"
          value={tableNum}
          onChange={(e) => setTableNum(e.target.value)}
          className="w-36 text-xl font-black text-center bg-slate-100 rounded p-2"
        />
      </div>

      <div className="bg-white p-3 rounded-xl border shadow-sm">
        <h3 className="font-bold text-xs text-slate-400 uppercase mb-3">
          Joueurs
        </h3>
        <div className="grid grid-cols-1 gap-2">
          {[0, 1, 2].map((i) => (
            <div key={i} className="relative">
              {slots[i].playerId ? (
                <div className="flex justify-between items-center bg-indigo-50 p-2 rounded border border-indigo-200 h-[46px]">
                  <span className="font-bold text-sm truncate">
                    {
                      tournament.registrations.find(
                        (r) => r.playerId === slots[i].playerId
                      )?.name
                    }
                  </span>
                  <button
                    onClick={() => {
                      const newS = [...slots];
                      newS[i].playerId = null;
                      setSlots(newS);
                    }}
                  >
                    <X size={14} />
                  </button>
                </div>
              ) : (
                <PlayerSearch
                  registeredPlayers={tournament.registrations}
                  mode="TOURNAMENT"
                  selectedId={slots[i].playerId}
                  autoFocusTrigger={nextPlayerToFocus === i}
                  onSelect={(id) => {
                    const s = [...slots];
                    s[i].playerId = id;
                    s[i].score = null;
                    setSlots(s);
                    setNextPlayerToFocus(i + 1);
                  }}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto bg-white rounded-xl shadow-sm border">
        <table className="w-full text-sm text-center border-collapse">
          <thead>
            <tr className="bg-slate-100 text-slate-600">
              <th className="p-2 border text-left pl-4">JOUEUR</th>
              <th className="p-2 border w-24">SCORE</th>
            </tr>
          </thead>
          <tbody>
            {[0, 1, 2].map((i) => {
              const pName = slots[i].playerId
                ? tournament.registrations.find(
                    (r) => r.playerId === slots[i].playerId
                  )?.name
                : `Joueur ${i + 1}`;
              const val = slots[i].score;
              const isActive =
                activeCell?.row === i && activeCell?.col === "score";
              return (
                <tr key={i}>
                  <td className="p-2 border text-left font-bold text-slate-700 pl-4 truncate">
                    {pName}
                  </td>
                  <td className="p-1 border">
                    <button
                      onClick={() => setActiveCell({ row: i, col: "score" })}
                      className={`w-full h-10 rounded font-black transition-all ${
                        isActive
                          ? "ring-2 ring-indigo-500 bg-white shadow-lg z-20 relative"
                          : val !== null
                          ? val > 0
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                          : "bg-slate-50 text-slate-300"
                      }`}
                    >
                      {val !== null ? (val > 0 ? `+${val}` : val) : "-"}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {activeCell && (
        <div className="fixed bottom-0 left-0 w-full p-2 bg-slate-800 z-[60] flex justify-center gap-2 border-t border-[#d4af37] pb-8">
          {[5, 4, 2, 1].map((s) => (
            <button
              key={s}
              onClick={() => setGridScore(s)}
              className="w-12 h-12 bg-emerald-500 text-white font-black rounded-lg text-lg shadow-lg"
            >
              +{s}
            </button>
          ))}
          <button
            onClick={() => setGridScore(-1)}
            className="w-12 h-12 bg-red-500 text-white font-black rounded-lg text-lg shadow-lg"
          >
            -1
          </button>
          <button
            onClick={() => setGridScore(null)}
            className="w-12 h-12 bg-slate-500 text-white font-black rounded-lg text-xs shadow-lg"
          >
            VIDE
          </button>
        </div>
      )}

      <button
        onClick={save}
        className="w-full bg-[#0a1930] text-[#d4af37] py-4 rounded-xl font-black text-lg mb-10"
      >
        CORRIGER
      </button>
    </div>
  );
};

// ==============================================
// 12. CLASSEMENTS (ÉQUIPES, JOUEURS, VUE TABLEAU)
// ==============================================

const TournamentRanking = ({ tournament }) => {
  const [audit, setAudit] = useState(null);
  const [mode, setMode] = useState(
    tournament.isTeamMode ? "TEAM" : "INDIVIDUAL"
  );
  const [expandedPlayer, setExpandedPlayer] = useState(null);

  const getDelta = (p) => p.counts[5] * 2 + p.counts[4] - p.counts["-1"];

  const ranking = useMemo(() => {
    const stats = {};
    (tournament.games || []).forEach((g) =>
      (g.results || []).forEach((r) => {
        if (!stats[r.playerId]) {
          const reg = (tournament.registrations || []).find(
            (x) => x.playerId === r.playerId
          );
          if (!reg) return;
          stats[r.playerId] = {
            ...reg,
            totalScore: 0,
            games: 0,
            counts: { 5: 0, 4: 0, 2: 0, 1: 0, "-1": 0 },
            history: [],
          };
        }
        if (stats[r.playerId]) {
          stats[r.playerId].totalScore += r.score;
          stats[r.playerId].games += 1;
          if (stats[r.playerId].counts[r.score] !== undefined)
            stats[r.playerId].counts[r.score] += 1;
          stats[r.playerId].history.push({ tour: g.table, score: r.score });
        }
      })
    );
    return Object.values(stats).sort((a, b) => {
      if (b.totalScore !== a.totalScore) return b.totalScore - a.totalScore;
      return getDelta(b) - getDelta(a);
    });
  }, [tournament]);

  const maxGames = useMemo(() => {
    let maxTour = 0;
    ranking.forEach((p) => {
      p.history.forEach((h) => {
        const tNum = extractTourNumber(h.tour);
        if (tNum && tNum > maxTour) maxTour = tNum;
      });
    });
    return Math.max(5, maxTour);
  }, [ranking]);

  const activePoulesList = useMemo(() => {
    const count = getActivePouleCount(tournament);
    return QUALIF_POULES.slice(0, count);
  }, [tournament]);

  const hasQuartSubPoules = QUART_POULE_KEYS.some(
    (k) => (tournament.poules?.[k] || []).length > 0
  );
  const hasDemiSubPoules = DEMI_POULE_KEYS.some(
    (k) => (tournament.poules?.[k] || []).length > 0
  );

  // Vérifie si un joueur appartient à une poule/phase (gère le mode Équipe ET Individuel)
  const playerMatchesGroup = (player, groupKey) => {
    const entities = getPhaseEntities(tournament, groupKey);
    if (entities.length === 0) return false;
    if (tournament.isTeamMode) {
      return entities.includes(player.team);
    }
    return entities.includes(player.playerId.toString());
  };

  const isFinalKey = (key) =>
    ["F", "F2", "DEMI", "QUART", "8E", ...QUART_POULE_KEYS, ...DEMI_POULE_KEYS].includes(
      key
    );

  const getTeamRanking = (filterKey = null) => {
    const teams = {};
    const finalMode = filterKey && isFinalKey(filterKey);

    ranking.forEach((p) => {
      const tName = p.team || "Sans Équipe";
      if (filterKey) {
        const entities = getPhaseEntities(tournament, filterKey);
        if (!entities.includes(tName)) return;
      }
      if (!teams[tName]) teams[tName] = { name: tName, score: 0, players: 0 };

      const scoreToCount = finalMode
        ? computePhaseScore(p.history, filterKey, tournament.phaseConfig)
        : p.totalScore;

      teams[tName].score += scoreToCount;
      teams[tName].players += 1;
    });

    return Object.values(teams).sort((a, b) => b.score - a.score);
  };

  const getIndividualRanking = (filterKey = null) => {
    let players = ranking;
    if (filterKey) {
      players = players.filter((p) => playerMatchesGroup(p, filterKey));
    }
    const finalMode = filterKey && isFinalKey(filterKey);

    return players
      .map((p) => ({
        ...p,
        displayScore: finalMode
          ? computePhaseScore(p.history, filterKey, tournament.phaseConfig)
          : p.totalScore,
      }))
      .sort((a, b) => {
        if (b.displayScore !== a.displayScore)
          return b.displayScore - a.displayScore;
        return getDelta(b) - getDelta(a);
      });
  };

  const renderPlayerRow = (p, i, listLength) => {
    const cochonsDonnes = p.counts[5] * 2 + p.counts[4];
    const numPhases = Math.max(1, Math.ceil(maxGames / 5));
    const phaseSums = Array(numPhases).fill(0);
    const playedPhases = new Set();
    (p.history || []).forEach((h) => {
      const tNum = extractTourNumber(h.tour);
      if (tNum && tNum >= 1) {
        const pIdx = Math.floor((tNum - 1) / 5);
        if (pIdx < numPhases) {
          phaseSums[pIdx] += h.score;
          playedPhases.add(pIdx);
        }
      }
    });
    const avgPerPhase =
      playedPhases.size > 0
        ? (p.totalScore / playedPhases.size).toFixed(1).replace(".", ",")
        : "0";

    return (
      <div key={p.playerId} className="flex flex-col border-b border-gray-100">
        <div
          onClick={() =>
            setExpandedPlayer(expandedPlayer === p.playerId ? null : p.playerId)
          }
          className={`p-3 sm:p-4 flex items-center cursor-pointer border-l-8 ${
            i === 0
              ? "bg-yellow-50 border-yellow-500"
              : i === 1
              ? "bg-gray-50 border-gray-400"
              : i === 2
              ? "bg-orange-50 border-orange-600"
              : i === 3
              ? "bg-blue-50 border-blue-300"
              : listLength > 1 && i === listLength - 1
              ? "bg-red-50 border-red-500"
              : "border-transparent hover:bg-slate-50"
          } print:bg-white print:border-b-2 print:border-l-0`}
        >
          <div
            className={`w-9 h-9 font-black flex items-center justify-center rounded-full mr-3 text-white text-base shrink-0 ${
              i === 0
                ? "bg-yellow-500"
                : i === 1
                ? "bg-gray-400"
                : i === 2
                ? "bg-amber-700"
                : i === 3
                ? "bg-blue-400"
                : listLength > 1 && i === listLength - 1
                ? "bg-red-500"
                : "bg-slate-300"
            } print:text-black print:border`}
          >
            {i + 1}
          </div>
          <div className="flex-1 min-w-0">
            <div className="mb-1 flex flex-wrap items-center gap-1.5">
              <span className="font-bold text-lg text-slate-900">
                {p.name}
              </span>
              <span className="text-xs text-slate-400">
                #{p.tourneyNumber}
              </span>
              {p.team && (
                <span className="text-[11px] bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded font-bold print:border print:bg-white print:text-black">
                  {p.team}
                </span>
              )}
            </div>
            <div className="grid grid-cols-7 gap-1.5 mt-1.5 items-center w-full">
              <div className="flex flex-col text-[10px] font-black text-slate-400 text-right pr-1 leading-tight">
                <span>D:{getDelta(p)}</span>
                <span className="text-red-500">CD:{cochonsDonnes}</span>
              </div>
              <span className="bg-amber-100 text-center font-black text-amber-800 rounded py-1 border border-amber-200 text-sm print:border">
                {p.counts[5]}
              </span>
              <span className="bg-emerald-100 text-center font-black text-emerald-800 rounded py-1 border border-emerald-200 text-sm print:border">
                {p.counts[4]}
              </span>
              <span className="bg-blue-100 text-center font-bold text-blue-800 rounded py-1 border border-blue-200 text-sm print:border">
                {p.counts[2]}
              </span>
              <span className="bg-slate-200 text-center font-bold text-slate-800 rounded py-1 border border-slate-300 text-sm print:border">
                {p.counts[1]}
              </span>
              <span className="bg-red-100 text-center font-bold text-red-800 rounded py-1 border border-red-200 text-sm print:border">
                {p.counts["-1"]}
              </span>
              <span className="text-center font-black text-black text-2xl">
                {p.displayScore !== undefined ? p.displayScore : p.totalScore}
              </span>
            </div>
          </div>
        </div>
        {expandedPlayer === p.playerId && (
          <div className="bg-slate-50 p-4 text-sm print:hidden border-b border-slate-200">
            <div className="flex flex-wrap gap-1.5 mb-3 pb-2 border-b border-slate-200 items-center">
              {phaseSums.map((sc, pIdx) => (
                <span
                  key={pIdx}
                  className={`text-[11px] px-2 py-0.5 rounded font-black border ${
                    playedPhases.has(pIdx)
                      ? "bg-indigo-50 text-indigo-900 border-indigo-200"
                      : "bg-slate-100 text-slate-400 border-slate-200"
                  }`}
                >
                  P{pIdx + 1} (T{pIdx * 5 + 1}–T{(pIdx + 1) * 5}) :{" "}
                  {playedPhases.has(pIdx) ? (sc > 0 ? `+${sc}` : sc) : 0}
                </span>
              ))}
              <span className="text-[11px] px-2 py-0.5 rounded font-black bg-[#0a1930] text-[#d4af37]">
                Moy/Phase : {avgPerPhase}
              </span>
            </div>
            <div className="flex justify-between items-center mb-2">
              <span className="font-bold text-slate-500 uppercase tracking-wide text-xs">
                Détail des scores (Tour par Tour)
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setAudit(p);
                }}
                className="text-xs font-black text-indigo-600 underline"
              >
                Voir historique complet
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {p.history.map((h, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 flex flex-col items-center min-w-[54px] shadow-xs"
                >
                  <span className="text-[9px] text-slate-400 uppercase font-bold">
                    {h.tour}
                  </span>
                  <span
                    className={`font-black text-base ${
                      h.score > 0
                        ? "text-green-600"
                        : h.score < 0
                        ? "text-red-500"
                        : "text-slate-400"
                    }`}
                  >
                    {h.score > 0 ? "+" : ""}
                    {h.score}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  // Rendu d'un tableau matriciel (Vue Tableau) pour un groupe donné (Poule ou Phase)
  const renderMatrixTable = (groupKey, title, headerClass, finalMode) => {
    const groupPlayers = ranking
      .filter((p) => playerMatchesGroup(p, groupKey))
      .sort((a, b) => a.tourneyNumber - b.tourneyNumber);
    if (groupPlayers.length === 0) return null;

    let maxT = 5;
    groupPlayers.forEach((p) => {
      p.history.forEach((h) => {
        const tNum = extractTourNumber(h.tour);
        if (tNum && tNum > maxT) maxT = tNum;
      });
    });
    const tourColumns = Array.from({ length: maxT }, (_, i) => i + 1);

    return (
      <div
        key={groupKey}
        className="mb-8 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden break-inside-avoid"
      >
        <div
          className={`p-2 text-center font-black uppercase tracking-widest text-xs ${headerClass}`}
        >
          {title}{" "}
          {finalMode && (
            <span className="opacity-80">
              ({getPhaseRangeLabel(groupKey, tournament.phaseConfig)})
            </span>
          )}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-center">
            <thead>
              <tr className="bg-slate-100 border-b">
                <th className="p-2 text-left min-w-[140px]">JOUEUR</th>
                {tourColumns.map((t) => (
                  <th key={t} className="p-2 w-10">
                    T{t}
                  </th>
                ))}
                <th className="p-2 w-16 bg-slate-200">TOTAL</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {groupPlayers.map((player) => {
                const tours = {};
                player.history.forEach((h) => {
                  const tNum = extractTourNumber(h.tour);
                  if (tNum) tours[tNum] = (tours[tNum] || 0) + h.score;
                });

                const displayTotal = finalMode
                  ? computePhaseScore(
                      player.history,
                      groupKey,
                      tournament.phaseConfig
                    )
                  : player.totalScore;

                return (
                  <tr key={player.playerId} className="hover:bg-slate-50">
                    <td className="p-2 text-left font-bold truncate border-r">
                      <span className="mr-1.5 text-slate-400">
                        #{player.tourneyNumber}
                      </span>
                      {player.name}
                      {player.team && (
                        <div className="text-[9px] text-indigo-500">
                          {player.team}
                        </div>
                      )}
                    </td>
                    {tourColumns.map((t) => (
                      <td
                        key={t}
                        className="p-2 border-r font-medium text-slate-600"
                      >
                        {tours[t] !== undefined
                          ? tours[t] > 0
                            ? `+${tours[t]}`
                            : tours[t]
                          : "-"}
                      </td>
                    ))}
                    <td className="p-2 font-black bg-slate-50 text-indigo-900 text-sm">
                      {displayTotal}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  // Calcul des stats par phases (tranches de 5 tours) pour un historique de parties
  const computePhasesStats = (history, numPhases) => {
    const phaseScores = Array(numPhases).fill(0);
    const phasesPlayed = new Set();
    const toursPlayed = new Set();
    (history || []).forEach((h) => {
      const tNum = extractTourNumber(h.tour);
      if (tNum && tNum >= 1) {
        const pIdx = Math.floor((tNum - 1) / 5);
        if (pIdx < numPhases) {
          phaseScores[pIdx] += h.score;
          phasesPlayed.add(pIdx);
        }
        toursPlayed.add(tNum);
      }
    });
    return {
      phaseScores,
      nbPhases: phasesPlayed.size,
      nbTours: toursPlayed.size,
    };
  };

  const formatFrDec = (val) => Number(val).toFixed(2).replace(".", ",");

  const dl = () => {
    const numPhases = Math.max(1, Math.ceil(maxGames / 5));
    const phaseHeaders = Array.from(
      { length: numPhases },
      (_, idx) => `PHASE ${idx + 1} (T${idx * 5 + 1}-T${(idx + 1) * 5})`
    ).join(";");

    // Export ÉQUIPES (si mode Équipe actif dans un tournoi par équipes)
    if (tournament.isTeamMode && mode === "TEAM") {
      const teamStats = {};
      ranking.forEach((p) => {
        const tName = p.team || "Sans Équipe";
        if (!teamStats[tName]) {
          teamStats[tName] = {
            name: tName,
            totalScore: 0,
            playersCount: 0,
            counts: { 5: 0, 4: 0, 2: 0, 1: 0, "-1": 0 },
            history: [],
          };
        }
        teamStats[tName].totalScore += p.totalScore;
        teamStats[tName].playersCount += 1;
        [5, 4, 2, 1, "-1"].forEach((k) => {
          teamStats[tName].counts[k] += p.counts[k] || 0;
        });
        teamStats[tName].history.push(...(p.history || []));
      });

      const sortedTeams = Object.values(teamStats).sort(
        (a, b) => b.totalScore - a.totalScore
      );

      let csv = `\uFEFFEQUIPE;JOUEURS;SCORE;5;4;2;1;-1;DONNES;PRIS;1+2;DELTA;${phaseHeaders};NB_PHASES;MOY_PHASE;NB_TOURS;MOY_TOUR\n`;
      sortedTeams.forEach((t) => {
        const c = t.counts;
        const d = c[5] * 2 + c[4];
        const pr = c["-1"];
        const sum = c[1] + c[2];
        const ps = computePhasesStats(t.history, numPhases);
        const moyPhase =
          ps.nbPhases > 0 ? formatFrDec(t.totalScore / ps.nbPhases) : "0";
        const moyTour =
          ps.nbTours > 0 ? formatFrDec(t.totalScore / ps.nbTours) : "0";
        csv += `${t.name};${t.playersCount};${t.totalScore};${c[5]};${c[4]};${c[2]};${c[1]};${c["-1"]};${d};${pr};${sum};${d - pr};${ps.phaseScores.join(";")};${ps.nbPhases};${moyPhase};${ps.nbTours};${moyTour}\n`;
      });

      const a = document.createElement("a");
      a.href = URL.createObjectURL(
        new Blob([csv], { type: "text/csv;charset=utf-8;" })
      );
      a.download = `Rank_Equipes_${tournament.name}.csv`;
      a.click();
      return;
    }

    // Export JOUEURS (Individuel & Par Équipe en vue Joueurs / Tableau)
    let csv = `\uFEFFADH;NOM;EQUIPE;SCORE;5;4;2;1;-1;DONNES;PRIS;1+2;DELTA;${phaseHeaders};NB_PHASES;MOY_PHASE;NB_TOURS;MOY_TOUR\n`;
    ranking.forEach((p) => {
      const c = p.counts;
      const d = c[5] * 2 + c[4];
      const pr = c["-1"];
      const sum = c[1] + c[2];
      const ps = computePhasesStats(p.history, numPhases);
      const moyPhase =
        ps.nbPhases > 0 ? formatFrDec(p.totalScore / ps.nbPhases) : "0";
      const moyTour =
        ps.nbTours > 0 ? formatFrDec(p.totalScore / ps.nbTours) : "0";
      csv += `${p.memberNumber};${p.name};${p.team || ""};${p.totalScore};${c[5]};${c[4]};${c[2]};${c[1]};${c["-1"]};${d};${pr};${sum};${d - pr};${ps.phaseScores.join(";")};${ps.nbPhases};${moyPhase};${ps.nbTours};${moyTour}\n`;
    });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(
      new Blob([csv], { type: "text/csv;charset=utf-8;" })
    );
    a.download = `Rank_Joueurs_${tournament.name}.csv`;
    a.click();
  };

  const totalCochonsGiven = useMemo(() => {
    let count = 0;
    (tournament.games || []).forEach((g) => {
      (g.results || []).forEach((r) => {
        if (r.score === -1) count++;
      });
    });
    return count;
  }, [tournament]);

  // Liste ordonnée des sections de phases finales à afficher
  const finalSections = useMemo(() => {
    const sections = [];
    sections.push({
      key: "F",
      title: "FINALE F1",
      bgClass: "bg-[#0a1930] text-[#d4af37] border-[#d4af37]",
      matrixHeader: "bg-[#d4af37] text-[#0a1930]",
      icon: Crown,
    });
    sections.push({
      key: "F2",
      title: "FINALE F2",
      bgClass: "bg-[#0a1930] text-[#d4af37] border-[#d4af37]",
      matrixHeader: "bg-amber-300 text-[#0a1930]",
      icon: Trophy,
    });
    if (hasDemiSubPoules) {
      DEMI_POULES.forEach((dp) =>
        sections.push({
          key: dp.key,
          title: dp.fullLabel,
          bgClass: "bg-indigo-950 text-indigo-200 border-indigo-400",
          matrixHeader: "bg-indigo-700 text-white",
          icon: Trophy,
        })
      );
    } else {
      sections.push({
        key: "DEMI",
        title: "DEMI-FINALES",
        bgClass: "bg-indigo-950 text-indigo-200 border-indigo-400",
        matrixHeader: "bg-indigo-700 text-white",
        icon: Trophy,
      });
    }
    if (hasQuartSubPoules) {
      QUART_POULES.forEach((qp) =>
        sections.push({
          key: qp.key,
          title: qp.fullLabel,
          bgClass: "bg-sky-950 text-sky-200 border-sky-400",
          matrixHeader: "bg-sky-700 text-white",
          icon: Trophy,
        })
      );
    } else {
      sections.push({
        key: "QUART",
        title: "QUARTS DE FINALE",
        bgClass: "bg-sky-950 text-sky-200 border-sky-400",
        matrixHeader: "bg-sky-700 text-white",
        icon: Trophy,
      });
    }
    sections.push({
      key: "8E",
      title: "8e DE FINALE",
      bgClass: "bg-teal-950 text-teal-200 border-teal-400",
      matrixHeader: "bg-teal-700 text-white",
      icon: Trophy,
    });
    return sections;
  }, [hasDemiSubPoules, hasQuartSubPoules]);

  return (
    <>
      {audit && (
        <PlayerAudit
          player={audit}
          games={tournament.games}
          registeredPlayers={tournament.registrations}
          onClose={() => setAudit(null)}
        />
      )}
      <div className="bg-white rounded-xl overflow-hidden pb-10 print:pb-0 print:shadow-none shadow">
        <div className="p-3 bg-[#0a1930] text-[#d4af37] font-bold flex flex-wrap justify-between items-center gap-2 print:hidden">
          <span>Classement</span>
          <div className="flex flex-wrap gap-1.5">
            {tournament.isTeamMode && (
              <button
                onClick={() =>
                  setMode(mode === "TEAM" ? "INDIVIDUAL" : "TEAM")
                }
                className="bg-[#d4af37] text-[#0a1930] px-2.5 py-1 rounded text-xs font-black"
              >
                {mode === "TEAM" ? "VOIR JOUEURS" : "VOIR ÉQUIPES"}
              </button>
            )}
            <button
              onClick={() =>
                setMode(
                  mode === "MATRIX"
                    ? tournament.isTeamMode
                      ? "TEAM"
                      : "INDIVIDUAL"
                    : "MATRIX"
                )
              }
              className="bg-[#0a1930] text-white px-2.5 py-1 rounded text-xs font-black flex items-center gap-1 border border-[#d4af37]"
            >
              <Table size={12} />{" "}
              {mode === "MATRIX" ? "CLASSEMENT" : "VUE TABLEAU"}
            </button>
            <button
              onClick={() => window.print()}
              className="bg-white text-[#0a1930] px-2.5 py-1 rounded text-xs font-black flex items-center gap-1"
            >
              <Printer size={12} /> IMPRIMER
            </button>
            <button
              onClick={dl}
              className="bg-emerald-600 text-white px-2.5 py-1 rounded text-xs font-black flex items-center gap-1 hover:bg-emerald-700"
              title="Exporter le classement détaillé par phases (CSV)"
            >
              <Download size={12} />{" "}
              {tournament.isTeamMode && mode === "TEAM"
                ? "CSV ÉQUIPES"
                : "CSV JOUEURS"}
            </button>
          </div>
        </div>

        {/* En-tête impression */}
        <div className="hidden print:block text-center p-4">
          <h1 className="text-2xl font-black">{tournament.name}</h1>
          <p className="text-sm text-gray-500">
            Classement Officiel{" "}
            {mode === "TEAM"
              ? "Équipes"
              : mode === "MATRIX"
              ? "Tableau Suivi"
              : "Joueurs"}
          </p>
        </div>

        {!tournament.isTeamMode || mode !== "TEAM" ? (
          <div className="p-2 bg-red-50 border-b border-red-100 text-center">
            <span className="text-xs font-bold text-red-800 uppercase tracking-wider">
              Total Cochons Distribués : {totalCochonsGiven} 🐷
            </span>
          </div>
        ) : null}

        {mode === "MATRIX" ? (
          <div className="p-4 bg-slate-50 min-h-screen">
            {/* Phases Finales en Vue Tableau */}
            {finalSections.map((sec) =>
              renderMatrixTable(sec.key, sec.title, sec.matrixHeader, true)
            )}

            {/* Poules de qualification en Vue Tableau */}
            {activePoulesList.map((p) =>
              renderMatrixTable(
                p.key,
                `POULE ${p.label}`,
                "bg-purple-100 text-purple-900",
                false
              )
            )}

            {/* Suivi Général */}
            <div className="mb-8 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden break-inside-avoid">
              <div className="p-2 text-center font-black uppercase tracking-widest bg-slate-200 text-slate-800 text-xs">
                SUIVI DES RÉSULTATS (GÉNÉRAL)
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-center">
                  <thead>
                    <tr className="bg-slate-100 border-b">
                      <th className="p-2 text-left min-w-[140px]">JOUEUR</th>
                      {Array.from({ length: maxGames }, (_, i) => i + 1).map(
                        (t) => (
                          <th key={t} className="p-2 w-10">
                            T{t}
                          </th>
                        )
                      )}
                      <th className="p-2 w-16 bg-slate-200">TOTAL</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {[...ranking]
                      .sort((a, b) => a.tourneyNumber - b.tourneyNumber)
                      .map((player) => {
                        const tours = {};
                        player.history.forEach((h) => {
                          const tNum = extractTourNumber(h.tour);
                          if (tNum) tours[tNum] = (tours[tNum] || 0) + h.score;
                        });
                        return (
                          <tr
                            key={player.playerId}
                            className="hover:bg-slate-50"
                          >
                            <td className="p-2 text-left font-bold truncate border-r">
                              <span className="mr-1.5 text-slate-400">
                                #{player.tourneyNumber}
                              </span>
                              {player.name}
                              {player.team && (
                                <div className="text-[9px] text-indigo-500">
                                  {player.team}
                                </div>
                              )}
                            </td>
                            {Array.from(
                              { length: maxGames },
                              (_, i) => i + 1
                            ).map((t) => (
                              <td
                                key={t}
                                className="p-2 border-r font-medium text-slate-600"
                              >
                                {tours[t] !== undefined
                                  ? tours[t] > 0
                                    ? `+${tours[t]}`
                                    : tours[t]
                                  : "-"}
                              </td>
                            ))}
                            <td className="p-2 font-black bg-slate-50 text-indigo-900 text-sm">
                              {player.totalScore}
                            </td>
                          </tr>
                        );
                      })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        ) : mode === "TEAM" && tournament.isTeamMode ? (
          <div className="divide-y bg-slate-50 print:bg-white">
            {/* PHASES FINALES ÉQUIPES */}
            {finalSections.map((sec) => {
              const list = getTeamRanking(sec.key);
              if (list.length === 0) return null;
              const IconComp = sec.icon;
              return (
                <div
                  key={sec.key}
                  className={`mb-4 border-b-4 break-inside-avoid ${sec.bgClass} print:bg-white print:text-black print:border-black`}
                >
                  <div className="p-3 text-center font-black uppercase tracking-widest text-base flex items-center justify-center gap-2">
                    <IconComp size={18} /> {sec.title}
                    <span className="text-[10px] opacity-80 font-bold ml-1">
                      ({getPhaseRangeLabel(sec.key, tournament.phaseConfig)})
                    </span>
                  </div>
                  {list.map((t, i) => (
                    <div
                      key={t.name}
                      className="p-3.5 flex items-center justify-between bg-white/10 backdrop-blur-sm border-t border-white/10 print:bg-white print:border-b"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full flex items-center justify-center font-black text-[#0a1930] bg-[#d4af37] text-lg shadow border-2 border-white print:border-black print:text-black print:bg-white">
                          {i + 1}
                        </div>
                        <div className="font-bold text-lg text-white print:text-black">
                          {t.name}
                        </div>
                      </div>
                      <div className="text-2xl font-black text-[#d4af37] print:text-black">
                        {t.score}
                      </div>
                    </div>
                  ))}
                </div>
              );
            })}

            {/* CLASSEMENT GÉNÉRAL ÉQUIPES */}
            <div className="bg-indigo-900 text-white p-2 text-xs font-black uppercase text-center tracking-widest print:bg-black print:text-white">
              Classement Général
            </div>
            {getTeamRanking().map((t, i) => (
              <div
                key={t.name}
                className="p-4 flex items-center justify-between bg-white border-b"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center font-black text-white ${
                      i === 0
                        ? "bg-yellow-500"
                        : i === 1
                        ? "bg-gray-400"
                        : i === 2
                        ? "bg-amber-700"
                        : "bg-slate-300"
                    } print:text-black print:bg-white print:border`}
                  >
                    {i + 1}
                  </div>
                  <div className="font-bold text-lg">{t.name}</div>
                </div>
                <div className="text-2xl font-black text-indigo-900 print:text-black">
                  {t.score}
                </div>
              </div>
            ))}

            {/* POULES DE QUALIFICATION ÉQUIPES (A..L) */}
            {activePoulesList.map((p) => {
              const pouleRank = getTeamRanking(p.key);
              if (pouleRank.length === 0) return null;
              return (
                <div
                  key={p.key}
                  className="mt-4 border-t-4 border-purple-600 break-inside-avoid"
                >
                  <div className="bg-purple-100 text-purple-900 p-2 text-xs font-black uppercase text-center tracking-widest print:bg-gray-200 print:text-black">
                    POULE {p.label}
                  </div>
                  {pouleRank.map((t, i) => (
                    <div
                      key={t.name}
                      className="p-3 flex items-center justify-between bg-white border-b pl-8"
                    >
                      <div className="flex items-center gap-3">
                        <div className="text-slate-400 font-bold text-sm">
                          #{i + 1}
                        </div>
                        <div className="font-bold text-slate-700">{t.name}</div>
                      </div>
                      <div className="font-black text-purple-900">
                        {t.score}
                      </div>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="divide-y bg-slate-50 print:bg-white">
            {/* PHASES FINALES JOUEURS */}
            {finalSections.map((sec) => {
              const list = getIndividualRanking(sec.key);
              if (list.length === 0) return null;
              const IconComp = sec.icon;
              return (
                <div
                  key={sec.key}
                  className={`mb-4 border-b-4 break-inside-avoid ${sec.bgClass} print:bg-white print:text-black print:border-black`}
                >
                  <div className="p-3 text-center font-black uppercase tracking-widest text-base flex items-center justify-center gap-2">
                    <IconComp size={18} /> {sec.title}
                    <span className="text-[10px] opacity-80 font-bold ml-1">
                      ({getPhaseRangeLabel(sec.key, tournament.phaseConfig)})
                    </span>
                  </div>
                  <div className="bg-white text-slate-900">
                    {list.map((p, i, arr) => renderPlayerRow(p, i, arr.length))}
                  </div>
                </div>
              );
            })}

            {/* CLASSEMENT GÉNÉRAL JOUEURS */}
            <div className="bg-indigo-900 text-white p-2 text-xs font-black uppercase text-center tracking-widest print:bg-black print:text-white">
              Classement Général (Joueurs)
            </div>
            <div className="grid grid-cols-7 gap-2 text-xs text-center font-bold bg-slate-100 p-2 print:bg-white print:border-b">
              <span></span>
              <span className="text-orange-600 font-black">+5</span>
              <span className="text-green-600 font-black">+4</span>
              <span>+2</span>
              <span>+1</span>
              <span>-1</span>
              <span className="text-black font-black">TOT</span>
            </div>
            <div className="divide-y bg-white">
              {getIndividualRanking().map((p, i, arr) =>
                renderPlayerRow(p, i, arr.length)
              )}
            </div>

            {/* POULES DE QUALIFICATION JOUEURS (A..L) */}
            {activePoulesList.map((p) => {
              const pouleRank = getIndividualRanking(p.key);
              if (pouleRank.length === 0) return null;
              return (
                <div
                  key={p.key}
                  className="mt-4 border-t-4 border-purple-600 break-inside-avoid"
                >
                  <div className="bg-purple-100 text-purple-900 p-2 text-xs font-black uppercase text-center tracking-widest print:bg-gray-200 print:text-black">
                    POULE {p.label}
                  </div>
                  <div className="divide-y bg-white">
                    {pouleRank.map((pl, i, arr) =>
                      renderPlayerRow(pl, i, arr.length)
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
};

// ==============================================
// 13. JOURNAL DES PARTIES
// ==============================================

const TournamentHistory = ({
  tournament,
  onUpdate,
  onEdit,
  askConfirm,
  notify,
}) => {
  const [showSwapPanel, setShowSwapPanel] = useState(false);
  const [swapTour, setSwapTour] = useState("ALL");
  const [wrongPlayerId, setWrongPlayerId] = useState(null);
  const [correctPlayerId, setCorrectPlayerId] = useState(null);
  const [filterTour, setFilterTour] = useState("ALL");
  const [filterQuery, setFilterQuery] = useState("");

  // Liste triée des tours / tables présents dans le journal
  const availableTours = useMemo(() => {
    const set = new Set();
    (tournament.games || []).forEach((g) => {
      if (g.table !== undefined && g.table !== null && g.table !== "") {
        set.add(String(g.table));
      }
    });
    return Array.from(set).sort((a, b) => {
      const na = extractTourNumber(a);
      const nb = extractTourNumber(b);
      if (na !== null && nb !== null) return na - nb;
      return a.localeCompare(b);
    });
  }, [tournament.games]);

  // Aperçu en temps réel des parties impactées par le remplacement de joueur
  const swapPreview = useMemo(() => {
    if (!wrongPlayerId) {
      return { matchedGames: [], conflictGames: [] };
    }
    const matchedGames = (tournament.games || []).filter((g) => {
      const tourOk = swapTour === "ALL" || String(g.table) === swapTour;
      if (!tourOk) return false;
      return (g.results || []).some((r) => r.playerId === wrongPlayerId);
    });
    const conflictGames = correctPlayerId
      ? matchedGames.filter((g) =>
          (g.results || []).some((r) => r.playerId === correctPlayerId)
        )
      : [];
    return { matchedGames, conflictGames };
  }, [tournament.games, swapTour, wrongPlayerId, correctPlayerId]);

  const executePlayerSwap = () => {
    if (!wrongPlayerId || !correctPlayerId) {
      notify(
        "Sélectionnez le joueur erroné ET le bon joueur remplaçant.",
        "error"
      );
      return;
    }
    if (wrongPlayerId === correctPlayerId) {
      notify("Vous avez sélectionné deux fois le même joueur.", "error");
      return;
    }
    if (swapPreview.matchedGames.length === 0) {
      notify("Aucune partie trouvée pour ce joueur sur ce périmètre.", "warning");
      return;
    }
    if (swapPreview.conflictGames.length > 0) {
      notify(
        `Impossible : le joueur remplaçant joue déjà dans ${swapPreview.conflictGames.length} de ces parties (même table).`,
        "error"
      );
      return;
    }

    const wrongName =
      tournament.registrations.find((r) => r.playerId === wrongPlayerId)
        ?.name || `#${wrongPlayerId}`;
    const correctName =
      tournament.registrations.find((r) => r.playerId === correctPlayerId)
        ?.name || `#${correctPlayerId}`;
    const scopeLabel = swapTour === "ALL" ? "TOUS LES TOURS" : swapTour;
    const count = swapPreview.matchedGames.length;

    askConfirm({
      title: "Remplacer un joueur",
      message: `Remplacer "${wrongName}" par "${correctName}" sur ${scopeLabel} ?\n\n${count} partie(s) seront mises à jour automatiquement sans rien retaper.`,
      confirmLabel: "Remplacer maintenant",
      onConfirm: () => {
        const matchedIds = new Set(swapPreview.matchedGames.map((g) => g.id));
        const updatedGames = (tournament.games || []).map((g) => {
          if (!matchedIds.has(g.id)) return g;
          return {
            ...g,
            results: (g.results || []).map((r) =>
              r.playerId === wrongPlayerId
                ? { ...r, playerId: correctPlayerId }
                : r
            ),
          };
        });
        onUpdate({
          ...tournament,
          games: updatedGames,
        });
        setWrongPlayerId(null);
        setCorrectPlayerId(null);
        notify(
          `${count} partie(s) corrigée(s) : ${wrongName} → ${correctName} (${scopeLabel}).`
        );
      },
    });
  };

  // Filtrage du journal par tour et par recherche joueur/équipe
  const filteredGames = useMemo(() => {
    const q = filterQuery.trim().toLowerCase();
    return (tournament.games || []).filter((g) => {
      if (filterTour !== "ALL" && String(g.table) !== filterTour) return false;
      if (!q) return true;
      if (g.table && String(g.table).toLowerCase().includes(q)) return true;
      return (g.results || []).some((r) => {
        const reg = tournament.registrations.find(
          (x) => x.playerId === r.playerId
        );
        if (!reg) return false;
        return (
          (reg.name && reg.name.toLowerCase().includes(q)) ||
          (reg.team && reg.team.toLowerCase().includes(q)) ||
          String(reg.tourneyNumber).includes(q)
        );
      });
    });
  }, [tournament.games, tournament.registrations, filterTour, filterQuery]);

  const del = (id) => {
    askConfirm({
      title: "Supprimer cette partie",
      message: "Voulez-vous vraiment supprimer ce match du journal ?",
      confirmLabel: "Supprimer",
      danger: true,
      onConfirm: () => {
        onUpdate({
          ...tournament,
          games: tournament.games.filter((g) => g.id !== id),
        });
        notify("Match supprimé.", "warning");
      },
    });
  };

  const dl = () => {
    let csv = "\uFEFFID;DATE;HEURE;TABLE;J1;S1;J2;S2;J3;S3\n";
    tournament.games.forEach((g) => {
      const row = [g.id, g.date, g.time, g.table];
      (g.results || []).forEach((r) => {
        row.push(
          tournament.registrations.find((x) => x.playerId === r.playerId)?.name,
          r.score
        );
      });
      csv += row.join("; ") + "\n";
    });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    a.download = `Journal_${tournament.name}.csv`;
    a.click();
  };

  return (
    <div className="space-y-3">
      {/* Barre d'actions du Journal */}
      <div className="flex flex-wrap justify-between items-center gap-2">
        <span className="text-xs font-bold text-slate-500">
          {filteredGames.length} / {tournament.games.length} partie(s)
        </span>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowSwapPanel(!showSwapPanel)}
            className={`text-xs font-black px-2.5 py-1.5 rounded-lg flex items-center gap-1.5 transition-all ${
              showSwapPanel
                ? "bg-amber-500 text-[#0a1930] shadow"
                : "bg-indigo-600 text-white hover:bg-indigo-700"
            }`}
          >
            <RotateCcw size={13} /> Corriger un joueur
          </button>
          <button
            onClick={dl}
            className="text-xs font-bold text-[#d4af37] bg-[#0a1930] px-2.5 py-1.5 rounded-lg"
          >
            EXPORT CSV
          </button>
        </div>
      </div>

      {/* Panneau de remplacement rapide d'un joueur sans retaper la feuille */}
      {showSwapPanel && (
        <div className="bg-white p-4 rounded-xl shadow-md border-2 border-indigo-500 space-y-3 animate-in fade-in">
          <div className="flex justify-between items-center border-b pb-2">
            <h3 className="font-black text-indigo-900 text-sm flex items-center gap-1.5 uppercase">
              <Users size={16} /> Remplacer un joueur (sans retaper)
            </h3>
            <button
              onClick={() => setShowSwapPanel(false)}
              className="text-slate-400 hover:text-slate-700 p-1"
            >
              <X size={16} />
            </button>
          </div>

          <p className="text-[11px] text-slate-500">
            Idéal en cas de confusion entre deux noms proches (ex. LUDY /
            LUDJY) : tous les scores sont transférés instantanément vers le bon
            joueur.
          </p>

          <div>
            <label className="block text-[10px] font-black uppercase text-slate-400 mb-1">
              1. Périmètre (Tour concerné)
            </label>
            <select
              value={swapTour}
              onChange={(e) => setSwapTour(e.target.value)}
              className="w-full p-2 border-2 border-slate-200 rounded-lg font-bold text-sm bg-slate-50 focus:border-indigo-500 outline-none"
            >
              <option value="ALL">Tous les tours du tournoi</option>
              {availableTours.map((t) => (
                <option key={t} value={t}>
                  Uniquement : {t}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-black uppercase text-red-500 mb-1">
              2. Joueur saisi par erreur (à remplacer)
            </label>
            <PlayerSearch
              registeredPlayers={tournament.registrations}
              mode="TOURNAMENT"
              selectedId={wrongPlayerId}
              onSelect={(id) => setWrongPlayerId(id)}
            />
          </div>

          <div>
            <label className="block text-[10px] font-black uppercase text-emerald-600 mb-1">
              3. Bon joueur (qui doit recevoir les scores)
            </label>
            <PlayerSearch
              registeredPlayers={tournament.registrations}
              mode="TOURNAMENT"
              selectedId={correctPlayerId}
              onSelect={(id) => setCorrectPlayerId(id)}
            />
          </div>

          {wrongPlayerId && (
            <div
              className={`p-2.5 rounded-lg text-xs font-bold flex items-center gap-2 ${
                swapPreview.conflictGames.length > 0
                  ? "bg-red-50 text-red-700 border border-red-200"
                  : swapPreview.matchedGames.length > 0
                  ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                  : "bg-slate-100 text-slate-500"
              }`}
            >
              {swapPreview.conflictGames.length > 0 ? (
                <>
                  <AlertTriangle size={15} className="shrink-0" />
                  <span>
                    Conflit : le remplaçant est déjà présent dans{" "}
                    {swapPreview.conflictGames.length} partie(s).
                  </span>
                </>
              ) : (
                <>
                  <CheckCircle size={15} className="shrink-0" />
                  <span>
                    {swapPreview.matchedGames.length} partie(s) trouvée(s) sur{" "}
                    {swapTour === "ALL" ? "tout le tournoi" : swapTour}.
                  </span>
                </>
              )}
            </div>
          )}

          <button
            onClick={executePlayerSwap}
            disabled={
              !wrongPlayerId ||
              !correctPlayerId ||
              swapPreview.matchedGames.length === 0 ||
              swapPreview.conflictGames.length > 0
            }
            className="w-full bg-indigo-600 text-white py-2.5 rounded-lg font-black text-sm hover:bg-indigo-700 disabled:opacity-40 shadow"
          >
            APPLIQUER LE REMPLACEMENT
          </button>
        </div>
      )}

      {/* Filtres rapides du journal */}
      {tournament.games.length > 0 && (
        <div className="flex gap-2">
          <div className="relative flex-1">
            <input
              type="text"
              value={filterQuery}
              onChange={(e) => setFilterQuery(e.target.value)}
              placeholder="Filtrer par joueur, équipe ou n°..."
              className="w-full pl-8 p-2 bg-white border border-slate-200 rounded-lg text-xs font-bold outline-none focus:border-[#d4af37]"
            />
            <Search
              size={14}
              className="absolute left-2.5 top-2.5 text-slate-400"
            />
          </div>
          <select
            value={filterTour}
            onChange={(e) => setFilterTour(e.target.value)}
            className="p-2 bg-white border border-slate-200 rounded-lg text-xs font-bold outline-none focus:border-[#d4af37]"
          >
            <option value="ALL">Tous tours</option>
            {availableTours.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      )}

      {filteredGames.length === 0 && (
        <div className="text-center text-gray-400 py-8 italic">
          Aucun match trouvé.
        </div>
      )}

      {filteredGames.map((g) => (
        <div
          key={g.id}
          className="bg-white p-3 rounded-xl border-l-4 border-slate-400 shadow-sm"
        >
          <div className="flex justify-between mb-2 border-b pb-1">
            <div>
              <span className="font-black bg-slate-200 px-2 rounded text-xs mr-2">
                {g.table && g.table.toString().startsWith("TOUR")
                  ? g.table
                  : `TABLE ${g.table}`}
              </span>
              <span className="text-xs text-slate-400 font-bold">
                {g.date} • {g.time}
              </span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => onEdit(g)}
                className="text-slate-400 hover:text-blue-600"
              >
                <Pencil size={16} />
              </button>
              <button
                onClick={() => del(g.id)}
                className="text-red-300 hover:text-red-500"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
          {(g.results || []).map((r, i) => {
            const reg = tournament.registrations.find(
              (x) => x.playerId === r.playerId
            );
            const playerName = reg ? reg.name : "Joueur Inconnu";
            const playerNum = reg ? reg.tourneyNumber : "?";
            const playerTeam = reg ? reg.team : null;
            return (
              <div
                key={i}
                className="flex justify-between text-sm items-center py-0.5"
              >
                <span className="flex items-center gap-1.5">
                  <span className="font-black bg-[#0a1930] text-[#d4af37] px-1.5 rounded text-[10px] min-w-[22px] text-center">
                    #{playerNum}
                  </span>
                  <span className="font-bold text-slate-700">{playerName}</span>
                  {playerTeam && (
                    <span className="text-[9px] bg-indigo-50 text-indigo-500 px-1.5 rounded border border-indigo-100">
                      {playerTeam}
                    </span>
                  )}
                </span>
                <span
                  className={`font-black text-lg ${
                    r.score > 0
                      ? "text-green-600"
                      : r.score < 0
                      ? "text-red-500"
                      : "text-slate-400"
                  }`}
                >
                  {r.score > 0 ? "+" : ""}
                  {r.score}
                </span>
              </div>
            );
          })}
          {(g.results || []).length === 0 && (
            <div className="text-xs text-red-400 italic">
              Données de match incomplètes
            </div>
          )}
        </div>
      ))}
    </div>
  );
};
