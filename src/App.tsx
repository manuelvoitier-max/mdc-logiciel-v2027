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
  Calendar,
  ArrowLeft,
  Settings,
  Eye,
  Crown,
  Banknote,
  Ticket,
  Phone,
  MapPin,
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
  FileText,
  Award,
  Plus,
  Sliders,
} from "lucide-react";

// ==============================================
// 1. CONFIGURATION & THEME (VERSION 2027)
// ==============================================
const STORAGE_KEY = "mdc_app_v27_2027";
const LEGACY_STORAGE_KEY = "mdc_app_v26_simul_finale";

const THEME = {
  bg: "bg-[#0a1930]",
  gold: "text-[#d4af37]",
  goldBorder: "border-[#d4af37]",
  goldBg: "bg-[#d4af37]",
};

// Définition des Poules de qualification (jusqu'à 12 poules : A à L)
// Note : "POULE_F" est utilisé en interne pour la Poule F afin de préserver
// la compatibilité à 100% avec la clé "F" qui représente "FINALE F1" dans les sauvegardes v26.
const ALL_POULE_DEFS = [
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

const QUALIF_POULE_KEYS = ALL_POULE_DEFS.map((p) => p.key);

// Définition des Phases Finales (8e, Quart, Demi, Finale F1, Finale F2)
const FINAL_PHASE_DEFS = [
  {
    key: "8E",
    label: "8e de Finale",
    short: "8e",
    defaultMinTour: 6,
    btnActive: "bg-sky-600 text-white border-sky-600 shadow-md",
    headerClass: "bg-sky-900 text-white border-b-4 border-sky-400",
    matrixHeaderClass: "bg-sky-100 text-sky-900",
    badgeClass: "bg-sky-100 text-sky-800 border-sky-200",
  },
  {
    key: "QUART",
    label: "Quarts de Finale",
    short: "1/4",
    defaultMinTour: 6,
    btnActive: "bg-indigo-600 text-white border-indigo-600 shadow-md",
    headerClass: "bg-indigo-900 text-white border-b-4 border-indigo-400",
    matrixHeaderClass: "bg-indigo-100 text-indigo-900",
    badgeClass: "bg-indigo-100 text-indigo-800 border-indigo-200",
  },
  {
    key: "DEMI",
    label: "Demi-Finales",
    short: "1/2",
    defaultMinTour: 6,
    btnActive: "bg-amber-600 text-white border-amber-600 shadow-md",
    headerClass: "bg-amber-800 text-white border-b-4 border-amber-400",
    matrixHeaderClass: "bg-amber-100 text-amber-900",
    badgeClass: "bg-amber-100 text-amber-800 border-amber-200",
  },
  {
    key: "F",
    label: "Finale F1",
    short: "F1",
    defaultMinTour: 6,
    btnActive: "bg-[#d4af37] text-[#0a1930] border-[#d4af37] shadow-lg scale-105",
    headerClass: "bg-[#0a1930] text-[#d4af37] border-b-4 border-[#d4af37]",
    matrixHeaderClass: "bg-[#d4af37] text-[#0a1930]",
    badgeClass: "bg-[#d4af37] text-[#0a1930] border-[#d4af37]",
  },
  {
    key: "F2",
    label: "Finale F2",
    short: "F2",
    defaultMinTour: 6,
    btnActive: "bg-slate-700 text-[#d4af37] border-slate-700 shadow-lg scale-105",
    headerClass: "bg-[#0a1930] text-[#d4af37] border-b-4 border-[#d4af37]",
    matrixHeaderClass: "bg-[#d4af37] text-[#0a1930]",
    badgeClass: "bg-slate-700 text-[#d4af37] border-slate-700",
  },
];

// Ordre d'affichage des phases finales dans les classements (du plus prestigieux au premier tour final)
const FINAL_PHASE_DISPLAY_ORDER = ["F", "F2", "DEMI", "QUART", "8E"];

// Sous-poules dédiées aux Quarts de Finale (4 poules de 4)
const QUART_POULE_DEFS = [
  { key: "QUART_A", label: "A", short: "1/4 A", title: "Quarts de Finale — Poule A" },
  { key: "QUART_B", label: "B", short: "1/4 B", title: "Quarts de Finale — Poule B" },
  { key: "QUART_C", label: "C", short: "1/4 C", title: "Quarts de Finale — Poule C" },
  { key: "QUART_D", label: "D", short: "1/4 D", title: "Quarts de Finale — Poule D" },
];
const QUART_POULE_KEYS = QUART_POULE_DEFS.map((p) => p.key);

// Sous-poules dédiées aux Demi-Finales (2 poules de 4 : Demi-Finale 1 & Demi-Finale 2)
const DEMI_POULE_DEFS = [
  { key: "DEMI_1", label: "1", short: "1/2 (1)", title: "Demi-Finale 1" },
  { key: "DEMI_2", label: "2", short: "1/2 (2)", title: "Demi-Finale 2" },
];
const DEMI_POULE_KEYS = DEMI_POULE_DEFS.map((p) => p.key);

const getPouleDef = (key) => ALL_POULE_DEFS.find((p) => p.key === key);
const getFinalPhaseDef = (key) => FINAL_PHASE_DEFS.find((p) => p.key === key);
const getQuartPouleDef = (key) => QUART_POULE_DEFS.find((p) => p.key === key);
const getDemiPouleDef = (key) => DEMI_POULE_DEFS.find((p) => p.key === key);

// Calcul du nombre de poules actives pour un tournoi donné (minimum 4)
const getActivePouleCount = (tournament) => {
  let highestIdx = 3; // Par défaut : A, B, C, D (indices 0..3)
  ALL_POULE_DEFS.forEach((def, idx) => {
    if (tournament?.poules?.[def.key]?.length > 0 && idx > highestIdx) {
      highestIdx = idx;
    }
  });
  return Math.max(4, tournament?.pouleCount || 4, highestIdx + 1);
};

// Calcul du score d'un joueur pour une phase finale selon la configuration des tours (minTour / maxTour)
const computeFinalPhaseScore = (playerHistory, phaseKey, phaseConfig) => {
  const effectiveKey = QUART_POULE_KEYS.includes(phaseKey)
    ? "QUART"
    : DEMI_POULE_KEYS.includes(phaseKey)
    ? "DEMI"
    : phaseKey;
  const def = getFinalPhaseDef(effectiveKey);
  const cfg = phaseConfig?.[effectiveKey] || {};
  const minTour =
    cfg.minTour !== undefined && cfg.minTour !== ""
      ? parseInt(cfg.minTour, 10)
      : def?.defaultMinTour ?? 6;
  const maxTour =
    cfg.maxTour !== undefined && cfg.maxTour !== ""
      ? parseInt(cfg.maxTour, 10)
      : null;

  let total = 0;
  playerHistory.forEach((h) => {
    const match = h.tour?.toString().match(/TOUR\s*(\d+)/i);
    if (match) {
      const tNum = parseInt(match[1], 10);
      if (tNum >= minTour && (maxTour === null || tNum <= maxTour)) {
        total += h.score;
      }
    }
  });
  return total;
};

// Libellé de la plage de tours affichée pour une phase finale
const getPhaseTourRangeLabel = (phaseKey, phaseConfig) => {
  const effectiveKey = QUART_POULE_KEYS.includes(phaseKey)
    ? "QUART"
    : DEMI_POULE_KEYS.includes(phaseKey)
    ? "DEMI"
    : phaseKey;
  const def = getFinalPhaseDef(effectiveKey);
  const cfg = phaseConfig?.[effectiveKey] || {};
  const minTour =
    cfg.minTour !== undefined && cfg.minTour !== ""
      ? parseInt(cfg.minTour, 10)
      : def?.defaultMinTour ?? 6;
  const maxTour =
    cfg.maxTour !== undefined && cfg.maxTour !== ""
      ? parseInt(cfg.maxTour, 10)
      : null;
  return maxTour ? `T${minTour} à T${maxTour}` : `T${minTour}+`;
};

// ==============================================
// 2. BASE DE DONNÉES COMPLÈTE (SIMULATION 80 JOUEURS + FINALE)
// ==============================================
const mockMembers = Array.from({ length: 80 }, (_, i) => ({
  id: i + 1,
  memberNumber: i + 1,
  name: `Joueur ${i + 1}`,
  pseudo2: "",
  lastName: "Simul",
  firstName: "",
  address: "",
  email: "",
  phone: "",
}));

const mockRegistrations = mockMembers.map((m) => ({
  playerId: m.id,
  memberNumber: m.memberNumber,
  name: m.name,
  tourneyNumber: m.id,
  paid: true,
  team: null,
}));

// Sélection de 20 finalistes (les 5 premiers de chaque poule)
const finalistsIds = [
  1, 2, 3, 4, 5, // De la poule A
  21, 22, 23, 24, 25, // De la poule B
  41, 42, 43, 44, 45, // De la poule C
  61, 62, 63, 64, 65, // De la poule D
];

const mockPoules = {
  A: mockMembers.slice(0, 20).map((m) => m.id.toString()),
  B: mockMembers.slice(20, 40).map((m) => m.id.toString()),
  C: mockMembers.slice(40, 60).map((m) => m.id.toString()),
  D: mockMembers.slice(60, 80).map((m) => m.id.toString()),
  F: finalistsIds.map(String), // Les 20 finalistes
};

const mockGames = [];
let gId = 1;
const scoreScenarios = [
  [5, -1, -1],
  [4, -1, 1],
  [2, 1, 1],
  [4, -1, 2],
];

// PHASE 1 : 5 Tours de qualification pour les 80 joueurs
for (let tour = 1; tour <= 5; tour++) {
  for (let t = 0; t < 20; t++) {
    const tablePlayers = [t * 4 + 1, t * 4 + 2, t * 4 + 3, t * 4 + 4];
    for (let h = 0; h < 8; h++) {
      const shuffled = [...tablePlayers].sort(() => 0.5 - Math.random());
      const scenario =
        scoreScenarios[Math.floor(Math.random() * scoreScenarios.length)];
      mockGames.push({
        id: gId++,
        table: `TOUR ${tour}`,
        date: "13/05/2026",
        time: "15:00",
        results: [
          { playerId: shuffled[0], score: scenario[0] },
          { playerId: shuffled[1], score: scenario[1] },
          { playerId: shuffled[2], score: scenario[2] },
        ],
      });
    }
  }
}

// PHASE 2 : 6 Tours de Finale pour les 20 qualifiés
for (let tour = 6; tour <= 11; tour++) {
  for (let t = 0; t < 5; t++) {
    const tablePlayers = [
      finalistsIds[t * 4],
      finalistsIds[t * 4 + 1],
      finalistsIds[t * 4 + 2],
      finalistsIds[t * 4 + 3],
    ];
    for (let h = 0; h < 8; h++) {
      const shuffled = [...tablePlayers].sort(() => 0.5 - Math.random());
      const scenario =
        scoreScenarios[Math.floor(Math.random() * scoreScenarios.length)];
      mockGames.push({
        id: gId++,
        table: `TOUR ${tour}`,
        date: "13/05/2026",
        time: "18:00",
        results: [
          { playerId: shuffled[0], score: scenario[0] },
          { playerId: shuffled[1], score: scenario[1] },
          { playerId: shuffled[2], score: scenario[2] },
        ],
      });
    }
  }
}

// ==============================================
// SIMULATION OFFICIELLE : COUPE DE MARTINIQUE (24 ÉQUIPES)
// 8e : 24 équipes (6 Poules de 4) -> Quarts : 16 (4 Poules A-D) -> Demis : 8 -> Finale unique : 4
// ==============================================
const COUPE_MARTINIQUE_TEAMS = [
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

// Liste de 96 noms réalistes pour les joueurs de la simulation Coupe de Martinique
const SIMUL_FIRST_NAMES = [
  "Kévin", "Steeve", "Yannick", "Fabrice", "Cédric", "Loïc", "Mickaël", "Olivier",
  "Didier", "Thierry", "Laurent", "Sébastien", "Jean-Marc", "Jean-Luc", "Willy", "Éric",
  "Patrice", "Franck", "David", "Pascal", "Lionel", "Stéphane", "Bruno", "Christophe",
  "Gilles", "Hervé", "Julien", "Mathieu", "Nicolas", "Romain", "Thomas", "Vincent",
  "Alex", "Damien", "Florian", "Gaël", "Hugo", "Jérémy", "Ludovic", "Maxime",
  "Nadia", "Sandrine", "Céline", "Aurélie", "Mélanie", "Sabrina", "Vanessa", "Jessica",
];

const SIMUL_LAST_INITIALS = [
  "L.", "M.", "B.", "D.", "R.", "C.", "P.", "G.", "T.", "V.", "N.", "S.",
];

const buildCoupeMartiniqueSimulation = () => {
  const teamNames = COUPE_MARTINIQUE_TEAMS.map((t) => t.name);
  const registrations = [];
  const teamPlayersMap = {};
  let tourneyNum = 1;

  // 4 joueurs par équipe = 96 joueurs avec des noms distincts
  COUPE_MARTINIQUE_TEAMS.forEach((team, tIdx) => {
    teamPlayersMap[team.name] = [];
    for (let p = 1; p <= 4; p++) {
      const globalIdx = tIdx * 4 + (p - 1);
      const playerId = 1000 + tIdx * 4 + p;
      const firstName = SIMUL_FIRST_NAMES[globalIdx % SIMUL_FIRST_NAMES.length];
      const lastInit =
        SIMUL_LAST_INITIALS[
          (Math.floor(globalIdx / SIMUL_FIRST_NAMES.length) * 4 + tIdx + p) %
            SIMUL_LAST_INITIALS.length
        ];
      teamPlayersMap[team.name].push(playerId);
      registrations.push({
        playerId,
        memberNumber: playerId,
        name: `${firstName} ${lastInit}`,
        tourneyNumber: tourneyNum++,
        paid: team.paid,
        team: team.name,
      });
    }
  });

  // Répartition en 6 poules de 4 (tirage serpentin selon le classement officiel)
  const pouleKeys6 = ["A", "B", "C", "D", "E", "POULE_F"];
  const poules = {
    A: [],
    B: [],
    C: [],
    D: [],
    E: [],
    POULE_F: [],
    "8E": [],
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

  teamNames.forEach((tName, idx) => {
    const pot = Math.floor(idx / 6);
    const pos = idx % 6;
    const pouleIdx = pot % 2 === 0 ? pos : 5 - pos;
    poules[pouleKeys6[pouleIdx]].push(tName);
  });

  const games = [];
  let gameId = 50000;

  // Simule une phase complète pour des groupes de 4 équipes sur une plage de tours
  const simulatePhase = (groupsOf4Teams, tourStart, tourEnd, dateStr, timeStr) => {
    const phaseScores = {};
    groupsOf4Teams.flat().forEach((t) => {
      phaseScores[t] = 0;
    });

    for (let tour = tourStart; tour <= tourEnd; tour++) {
      groupsOf4Teams.forEach((groupTeams) => {
        for (let tableIdx = 0; tableIdx < 4; tableIdx++) {
          const tablePlayers = groupTeams.map((tName, teamOffset) => {
            const pSlot = (tableIdx + tour + teamOffset) % 4;
            return {
              playerId: teamPlayersMap[tName][pSlot],
              team: tName,
            };
          });

          for (let h = 0; h < 8; h++) {
            const restingIdx = Math.floor(h / 2) % 4;
            const activeThree = tablePlayers
              .filter((_, idx) => idx !== restingIdx)
              .sort(() => 0.5 - Math.random());
            const scenario =
              scoreScenarios[Math.floor(Math.random() * scoreScenarios.length)];

            const results = activeThree.map((entry, idx) => {
              const pts = scenario[idx];
              phaseScores[entry.team] = (phaseScores[entry.team] || 0) + pts;
              return { playerId: entry.playerId, score: pts };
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

    return phaseScores;
  };

  const chunk4 = (arr) => {
    const res = [];
    for (let i = 0; i < arr.length; i += 4) {
      res.push(arr.slice(i, i + 4));
    }
    return res;
  };

  // PHASE 1 : 8e de Finale — 24 équipes en 6 Poules de 4 (5 tours : Tours 1 à 5)
  const pouleGroups = pouleKeys6.map((k) => poules[k]);
  poules["8E"] = [...teamNames];
  const scores8e = simulatePhase(pouleGroups, 1, 5, "05/12/2026", "14:00");

  // Qualification Quarts : les 16 meilleures équipes à l'issue des 8e
  const qualifiedQuarts = [...teamNames]
    .sort((a, b) => (scores8e[b] || 0) - (scores8e[a] || 0))
    .slice(0, 16);
  poules.QUART = qualifiedQuarts;

  // Répartition des 16 qualifiés en 4 poules de 4 (Quart Poule A, B, C, D) en serpentin
  qualifiedQuarts.forEach((tName, idx) => {
    const pot = Math.floor(idx / 4);
    const pos = idx % 4;
    const qIdx = pot % 2 === 0 ? pos : 3 - pos;
    poules[QUART_POULE_KEYS[qIdx]].push(tName);
  });

  // PHASE 2 : Quarts de Finale — 16 équipes en 4 poules de 4 (5 tours : Tours 6 à 10)
  const quartGroups = QUART_POULE_KEYS.map((k) => poules[k]);
  const scoresQuarts = simulatePhase(
    quartGroups,
    6,
    10,
    "05/12/2026",
    "17:30"
  );
  const qualifiedDemis = [...qualifiedQuarts]
    .sort((a, b) => (scoresQuarts[b] || 0) - (scoresQuarts[a] || 0))
    .slice(0, 8);
  poules.DEMI = qualifiedDemis;

  // Répartition des 8 qualifiés en 2 poules de 4 (Demi-Finale 1 & Demi-Finale 2) en serpentin
  qualifiedDemis.forEach((tName, idx) => {
    const pot = Math.floor(idx / 2);
    const pos = idx % 2;
    const dIdx = pot % 2 === 0 ? pos : 1 - pos;
    poules[DEMI_POULE_KEYS[dIdx]].push(tName);
  });

  // PHASE 3 : Demi-Finales — 8 équipes en 2 poules de 4 (5 tours : Tours 11 à 15)
  const demiGroups = DEMI_POULE_KEYS.map((k) => poules[k]);
  const scoresDemis = simulatePhase(
    demiGroups,
    11,
    15,
    "06/12/2026",
    "11:00"
  );
  const finalistsF1 = [...qualifiedDemis]
    .sort((a, b) => (scoresDemis[b] || 0) - (scoresDemis[a] || 0))
    .slice(0, 4);
  poules.F = finalistsF1;
  poules.F2 = []; // Une seule finale

  // PHASE 4 : Finale unique — 4 équipes (5 tours : Tours 16 à 20)
  simulatePhase([finalistsF1], 16, 20, "06/12/2026", "16:00");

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
    },
    registrations,
    teams: teamNames,
    poules,
    games,
  };
};

const initialCoupeMartinique = buildCoupeMartiniqueSimulation();

const initialData = {
  members: mockMembers,
  savedTeams: COUPE_MARTINIQUE_TEAMS.map((t) => t.name),
  tournaments: [
    initialCoupeMartinique,
    {
      id: 999999,
      name: "SIMULATION 80 JOUEURS + FINALE",
      date: "13/05/2026",
      entryFee: 20,
      isTeamMode: false,
      pouleCount: 4,
      phaseConfig: {
        F: { minTour: 6, maxTour: "" },
        F2: { minTour: 6, maxTour: "" },
      },
      registrations: mockRegistrations,
      teams: [],
      poules: mockPoules,
      games: mockGames,
    },
  ],
  logo: null,
};

// Utilitaire d'extraction du numéro de tour depuis le champ `table` (ex: "TOUR 3" -> 3)
const extractTourNumber = (tableVal) => {
  if (tableVal === null || tableVal === undefined) return null;
  const match = tableVal.toString().trim().match(/^TOUR\s*(\d+)$/i);
  return match ? parseInt(match[1], 10) : null;
};

// Garde-fou tour par tour : calcule les joueurs déjà saisis et les joueurs manquants pour un tour donné
const computeTourGuardStats = (tournament, tourNumRaw, scopeOverride = "AUTO") => {
  const tNum = parseInt(tourNumRaw, 10);
  if (!tNum || isNaN(tNum)) {
    return {
      valid: false,
      scoredIds: new Set(),
      expectedPlayers: [],
      missingPlayers: [],
      scopeLabel: "",
      activeScopeKey: "ALL",
      availablePhases: [],
    };
  }

  const scoredIds = new Set();
  (tournament.games || []).forEach((g) => {
    if (extractTourNumber(g.table) === tNum) {
      (g.results || []).forEach((r) => {
        if (r.playerId !== null && r.playerId !== undefined) {
          scoredIds.add(r.playerId);
        }
      });
    }
  });

  const allRegistrations = tournament.registrations || [];
  const availablePhases = [];
  const matchedPhases = [];

  for (const phase of FINAL_PHASE_DEFS) {
    let entries = tournament.poules?.[phase.key] || [];
    if (phase.key === "QUART") {
      const merged = new Set(entries);
      QUART_POULE_KEYS.forEach((qk) => {
        (tournament.poules?.[qk] || []).forEach((id) => merged.add(id));
      });
      entries = Array.from(merged);
    } else if (phase.key === "DEMI") {
      const merged = new Set(entries);
      DEMI_POULE_KEYS.forEach((dk) => {
        (tournament.poules?.[dk] || []).forEach((id) => merged.add(id));
      });
      entries = Array.from(merged);
    }
    if (entries.length === 0) continue;

    const phasePlayers = tournament.isTeamMode
      ? allRegistrations.filter((r) => entries.includes(r.team))
      : allRegistrations.filter((r) => entries.includes(r.playerId.toString()));

    const cfg = tournament.phaseConfig?.[phase.key] || {};
    const minT =
      cfg.minTour !== undefined && cfg.minTour !== ""
        ? parseInt(cfg.minTour, 10)
        : phase.defaultMinTour;
    const maxT =
      cfg.maxTour !== undefined && cfg.maxTour !== ""
        ? parseInt(cfg.maxTour, 10)
        : null;

    const phaseInfo = {
      def: phase,
      entries,
      players: phasePlayers,
      minT,
      maxT,
    };
    availablePhases.push(phaseInfo);

    if (tNum >= minT && (maxT === null || tNum <= maxT)) {
      matchedPhases.push(phaseInfo);
    }
  }

  let expectedPlayers = allRegistrations;
  let scopeLabel = "Tous les inscrits";
  let activeScopeKey = "ALL";

  if (scopeOverride !== "ALL") {
    if (scopeOverride !== "AUTO") {
      const manualPhase = availablePhases.find((p) => p.def.key === scopeOverride);
      if (manualPhase) {
        expectedPlayers = manualPhase.players;
        scopeLabel = manualPhase.def.label;
        activeScopeKey = manualPhase.def.key;
      }
    } else if (matchedPhases.length > 0) {
      const uniqueMap = new Map();
      matchedPhases.forEach((mp) => {
        mp.players.forEach((p) => uniqueMap.set(p.playerId, p));
      });
      expectedPlayers = Array.from(uniqueMap.values());
      scopeLabel = matchedPhases.map((mp) => mp.def.label).join(" + ");
      activeScopeKey = matchedPhases.map((mp) => mp.def.key).join("+");
    }
  }

  const missingPlayers = expectedPlayers
    .filter((p) => !scoredIds.has(p.playerId))
    .sort((a, b) => a.tourneyNumber - b.tourneyNumber);

  return {
    valid: true,
    tourNum: tNum,
    scoredIds,
    expectedPlayers,
    missingPlayers,
    scopeLabel,
    activeScopeKey,
    availablePhases,
  };
};

// ==============================================
// 3. UTILITAIRES & COMPOSANTS UI (MODALES / TOASTS)
// ==============================================

const ToastBanner = ({ toast, onClose }) => {
  if (!toast) return null;
  const styles =
    toast.type === "error"
      ? "bg-red-600 text-white border-red-800"
      : toast.type === "warning"
      ? "bg-amber-500 text-white border-amber-700"
      : "bg-emerald-600 text-white border-emerald-800";

  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[200] w-[92%] max-w-md animate-in fade-in slide-in-from-top-2 print:hidden">
      <div
        className={`${styles} px-4 py-3 rounded-xl shadow-2xl border-2 flex items-center justify-between gap-3`}
      >
        <div className="flex items-center gap-2 text-sm font-bold">
          {toast.type === "error" ? (
            <AlertTriangle size={18} className="shrink-0" />
          ) : (
            <CheckCircle size={18} className="shrink-0" />
          )}
          <span>{toast.message}</span>
        </div>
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

const MDCLogo = ({ size = "w-24 h-24" }) => (
  <div
    className={`${size} relative rounded-full border-2 border-[#d4af37] flex items-center justify-center bg-[#0a1930] shadow-2xl shrink-0`}
  >
    <div className="absolute inset-1 border border-[#d4af37] rounded-full opacity-50"></div>
    <div className="flex flex-col items-center">
      <Crown size={16} className="text-[#d4af37] mb-0.5 fill-[#d4af37]" />
      <div className="text-[#d4af37] font-serif text-[8px] tracking-widest mt-0.5 uppercase">
        MDC
      </div>
    </div>
  </div>
);

const ScoreSelector = ({ value, onChange }) => {
  const scores = [
    {
      v: 5,
      l: "5",
      sub: "Double",
      bg: "bg-amber-500",
      border: "border-amber-700",
    },
    {
      v: 4,
      l: "4",
      sub: "Simple",
      bg: "bg-emerald-500",
      border: "border-emerald-700",
    },
    {
      v: 2,
      l: "2",
      sub: "Vict.",
      bg: "bg-blue-600",
      border: "border-blue-800",
    },
    {
      v: 1,
      l: "1",
      sub: "Chiré",
      bg: "bg-slate-400",
      border: "border-slate-600",
    },
    {
      v: -1,
      l: "-1",
      sub: "Cochon",
      bg: "bg-red-500",
      border: "border-red-700",
    },
  ];
  return (
    <div className="flex gap-2 justify-end mt-2 overflow-x-auto py-2">
      {scores.map((s) => {
        const isSelected = value === s.v;
        return (
          <button
            key={s.v}
            onClick={() => onChange(s.v)}
            className={`relative flex flex-col items-center justify-center w-14 h-14 rounded-xl border-b-4 transition-all duration-200 ${
              isSelected
                ? `${s.bg} ${s.border} text-white scale-110 shadow-lg -translate-y-1 ring-2 ring-offset-2 ring-slate-300 z-10`
                : "bg-slate-100 border-slate-300 text-slate-400 hover:bg-slate-200 opacity-60 hover:opacity-100"
            }`}
          >
            {isSelected && (
              <div className="absolute -top-2 -right-2 bg-black text-white rounded-full p-0.5">
                <CheckCircle size={12} fill="currentColor" />
              </div>
            )}
            <span className="text-2xl font-black leading-none">{s.l}</span>
            <span className="text-[9px] font-bold uppercase opacity-80">
              {s.sub}
            </span>
          </button>
        );
      })}
    </div>
  );
};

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
      if (idx < dist.length) dist[idx] = parseInt(edits[idx], 10) || 0;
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
  members,
  registeredPlayers,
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

  if (selectedDisplay)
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
          <div className="flex flex-col leading-tight">
            <span className="font-bold text-sm truncate">
              {selectedDisplay.name}
            </span>
            <div className="flex items-center gap-1">
              <span className="text-[10px] opacity-70 italic">
                {selectedDisplay.sub}
              </span>
              {selectedDisplay.team && (
                <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#d4af37] text-[#0a1930] font-black">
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
          className="opacity-50 hover:opacity-100 p-2"
        >
          <X size={18} />
        </button>
      </div>
    );

  const filtered = (mode === "GLOBAL" ? members : registeredPlayers).filter(
    (p) => {
      if (!query) return false;
      const q = query.toLowerCase();
      const num = mode === "GLOBAL" ? p.memberNumber : p.tourneyNumber;
      return (
        num.toString().startsWith(q) ||
        p.name.toLowerCase().includes(q) ||
        (p.pseudo2 && p.pseudo2.toLowerCase().includes(q))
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
                      <div>
                        <span className="font-bold text-slate-700">
                          {p.name}
                        </span>
                        <span className="text-[10px] text-slate-400 italic ml-2">
                          (Principal)
                        </span>
                      </div>
                      <span className="text-sm font-mono px-2 py-1 rounded font-black bg-slate-100 text-slate-600">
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
                      <div>
                        <span className="font-bold text-slate-700">
                          {p.pseudo2}
                        </span>
                        <span className="text-[10px] text-slate-400 italic ml-2">
                          (Secondaire)
                        </span>
                      </div>
                      <span className="text-sm font-mono px-2 py-1 rounded font-black bg-slate-100 text-slate-600">
                        #{displayNum}
                      </span>
                    </li>
                  </Fragment>
                );
              }

              return (
                <li
                  key={mode === "GLOBAL" ? p.id : p.playerId}
                  onClick={() => {
                    onSelect(
                      mode === "GLOBAL" ? p.id : p.playerId,
                      mode === "GLOBAL" ? p.name : null
                    );
                    setIsOpen(false);
                    setQuery("");
                  }}
                  className={`p-3 hover:bg-indigo-50 cursor-pointer border-b border-slate-50 flex justify-between items-center group ${
                    mode === "TOURNAMENT" &&
                    alreadyScoredIds &&
                    alreadyScoredIds.has(p.playerId)
                      ? "bg-red-50/70"
                      : ""
                  }`}
                >
                  <div className="flex flex-col">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="font-bold text-slate-700">{p.name}</span>{" "}
                      {p.pseudo2 && (
                        <span className="text-xs text-slate-400 italic">
                          ({p.pseudo2})
                        </span>
                      )}
                      {mode === "TOURNAMENT" && p.team && (
                        <span className="text-[9px] bg-indigo-100 text-indigo-800 px-1.5 py-0.5 rounded font-bold">
                          {p.team}
                        </span>
                      )}
                    </div>
                    {mode === "TOURNAMENT" &&
                      alreadyScoredIds &&
                      alreadyScoredIds.has(p.playerId) && (
                        <span className="text-[10px] font-black text-red-600 uppercase mt-0.5">
                          ⚠️ Déjà saisi sur ce tour
                        </span>
                      )}
                  </div>
                  <span
                    className={`text-sm font-mono px-2 py-1 rounded font-black ${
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

// ==============================================
// 4. LOGIQUE PRINCIPALE & ROUTAGE
// ==============================================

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
                      TABLE {game.table}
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

export default function App() {
  const [data, setData] = useState(() => {
    const hydrateSavedTeams = (parsed) => {
      const teamSet = new Set(
        Array.isArray(parsed.savedTeams) ? parsed.savedTeams : []
      );
      (parsed.tournaments || []).forEach((t) => {
        (t.teams || []).forEach((tm) => tm && teamSet.add(tm));
        (t.registrations || []).forEach((r) => r.team && teamSet.add(r.team));
      });
      return {
        ...parsed,
        savedTeams: Array.from(teamSet),
      };
    };

    try {
      const savedV27 = localStorage.getItem(STORAGE_KEY);
      if (savedV27) return hydrateSavedTeams(JSON.parse(savedV27));
      const savedV26 = localStorage.getItem(LEGACY_STORAGE_KEY);
      if (savedV26) return hydrateSavedTeams(JSON.parse(savedV26));
    } catch (e) {
      console.error("Erreur de lecture localStorage:", e);
    }
    return initialData;
  });

  const [currentTournamentId, setCurrentTournamentId] = useState(null);
  const [view, setView] = useState("HOME");
  const [toast, setToast] = useState(null);
  const [confirmModal, setConfirmModal] = useState(null);
  const toastTimerRef = useRef(null);

  const notify = (message, type = "success") => {
    setToast({ message, type });
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(null), 3500);
  };

  const askConfirm = (options) => {
    setConfirmModal(options);
  };

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      console.error("Erreur de sauvegarde localStorage:", e);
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
      phaseConfig: {
        "8E": { minTour: 6, maxTour: "" },
        QUART: { minTour: 6, maxTour: "" },
        DEMI: { minTour: 6, maxTour: "" },
        F: { minTour: 6, maxTour: "" },
        F2: { minTour: 6, maxTour: "" },
      },
      registrations: [],
      teams: [],
      poules: {},
      games: [],
    };
    setData((prev) => ({ ...prev, tournaments: [newT, ...prev.tournaments] }));
    setCurrentTournamentId(newT.id);
    setView("TOURNAMENT_HOME");
  };

  const launchCoupeMartiniqueSimulation = () => {
    const simT = buildCoupeMartiniqueSimulation();
    setData((prev) => ({
      ...prev,
      tournaments: [
        simT,
        ...prev.tournaments.filter((t) => t.id !== simT.id),
      ],
    }));
    setCurrentTournamentId(simT.id);
    setView("TOURNAMENT_RANKING");
    notify(
      "Simulation générée : 8e (T1-T5) → 1/4 A-D (T6-T10) → 1/2 1&2 (T11-T15) → Finale (T16-T20) !"
    );
  };

  const deleteTournament = (id) => {
    askConfirm({
      title: "Supprimer le tournoi",
      message: "Voulez-vous vraiment supprimer ce tournoi et tous ses résultats ?",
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
        return false;
      }
      const newM = {
        ...mData,
        id: Date.now(),
        memberNumber: parseInt(mData.memberNumber, 10),
      };
      setData((prev) => ({ ...prev, members: [...prev.members, newM] }));
      notify("Nouveau membre enregistré.");
    }
    return true;
  };

  const deleteMember = (id) => {
    askConfirm({
      title: "Supprimer le membre",
      message: "Voulez-vous vraiment supprimer cet adhérent de la base ?",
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
      const existing = Array.isArray(prev.savedTeams) ? prev.savedTeams : [];
      if (existing.some((t) => t.toLowerCase() === clean.toLowerCase())) {
        return prev;
      }
      return { ...prev, savedTeams: [...existing, clean] };
    });
  };

  const deleteGlobalTeam = (teamName) => {
    askConfirm({
      title: "Retirer de la mémoire",
      message: `Retirer "${teamName}" de la liste des équipes mémorisées ?\n(Les tournois existants ne seront pas modifiés.)`,
      confirmLabel: "Retirer",
      danger: true,
      onConfirm: () => {
        setData((prev) => ({
          ...prev,
          savedTeams: (prev.savedTeams || []).filter((t) => t !== teamName),
        }));
        notify(`"${teamName}" retirée de la mémoire.`, "warning");
      },
    });
  };

  const exportBackup = () => {
    const json = JSON.stringify(data);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `MDC_BACKUP_V2027_${
      new Date().toISOString().split("T")[0]
    }.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    notify("Sauvegarde exportée.");
  };

  const importBackup = (e) => {
    const file = e.target.files[0];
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
          message: `Fichier détecté : ${memberCount} membre(s) et ${tourneyCount} tournoi(s).\n\nChoisissez le mode de restauration :`,
          confirmLabel: "Restauration complète",
          secondaryAction: {
            label: "Membres uniquement",
            onClick: () => {
              setData((prev) => ({
                ...prev,
                members: Array.isArray(parsed.members) ? parsed.members : [],
                tournaments: [],
                logo: parsed.logo || prev.logo,
              }));
              notify(
                `Base de membres récupérée avec succès (${memberCount} joueurs).`
              );
            },
          },
          onConfirm: () => {
            const safeTournaments = Array.isArray(parsed.tournaments)
              ? parsed.tournaments.map((t) => ({
                  ...t,
                  id: t.id || Date.now(),
                  name: t.name || "Tournoi",
                  entryFee: t.entryFee || 0,
                  isTeamMode: !!t.isTeamMode,
                  pouleCount: t.pouleCount || 4,
                  phaseConfig:
                    typeof t.phaseConfig === "object" &&
                    t.phaseConfig !== null
                      ? t.phaseConfig
                      : {},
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
              : [];

            const restoredTeamSet = new Set(
              Array.isArray(parsed.savedTeams) ? parsed.savedTeams : []
            );
            safeTournaments.forEach((t) => {
              t.teams.forEach((tm) => tm && restoredTeamSet.add(tm));
              t.registrations.forEach(
                (r) => r.team && restoredTeamSet.add(r.team)
              );
            });

            const safeData = {
              members: Array.isArray(parsed.members) ? parsed.members : [],
              savedTeams: Array.from(restoredTeamSet),
              logo: parsed.logo || null,
              tournaments: safeTournaments,
            };
            setData(safeData);
            notify("Restauration complète réussie !");
          },
        });
      } catch (err) {
        notify(
          "Erreur fichier : Impossible de lire la sauvegarde JSON.",
          "error"
        );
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
        onManageMembers={() => setView("MEMBERS")}
        memberCount={data.members.length}
        logo={data.logo}
        onLogoUpload={updateLogo}
        onExportBackup={exportBackup}
        onImportBackup={importBackup}
        onLaunchSimul24={launchCoupeMartiniqueSimulation}
      />
    );
  } else if (view === "MEMBERS") {
    content = (
      <MembersManager
        members={data.members}
        onSave={saveMember}
        onDelete={deleteMember}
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
          initialView={view === "TOURNAMENT_RANKING" ? "RANKING" : "REGISTRATION"}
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
      {content}
    </>
  );
}

// ==============================================
// 5. VUES (DASHBOARD, MEMBRES, TOURNOI)
// ==============================================

const Dashboard = ({
  tournaments,
  onCreate,
  onSelect,
  onDelete,
  onManageMembers,
  memberCount,
  logo,
  onLogoUpload,
  onExportBackup,
  onImportBackup,
  onLaunchSimul24,
}) => {
  const [newName, setNewName] = useState("");
  const [newFee, setNewFee] = useState("20");
  const [isTeam, setIsTeam] = useState(false);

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
                  e.target.files[0] && onLogoUpload(e.target.files[0])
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
          <span className="mt-1 px-3 py-0.5 rounded-full bg-[#d4af37]/15 border border-[#d4af37]/40 text-[#d4af37] text-[10px] font-black tracking-widest uppercase">
            Édition 2027 • Poules & Phases Finales
          </span>
        </header>
        <div className="grid gap-6">
          <div className="bg-white/10 backdrop-blur-md border border-[#d4af37]/30 rounded-2xl p-6 text-white shadow-xl">
            <h2 className="font-bold text-[#d4af37] text-lg mb-4 flex items-center gap-2 uppercase tracking-wide">
              <PlusCircle size={20} /> Créer Tournoi
            </h2>
            <div className="flex flex-col gap-3">
              <input
                type="text"
                placeholder="Nom (ex: Coupe de Noël)"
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
                  {memberCount} Fiches Actives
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
          <div>
            <h3 className="font-bold text-[#d4af37]/50 text-xs uppercase mb-3 ml-2 tracking-widest">
              Historique
            </h3>
            <div className="space-y-3">
              {tournaments.map((t) => (
                <div
                  key={t.id}
                  onClick={() => onSelect(t.id)}
                  className="group bg-white rounded-xl p-4 flex justify-between items-center cursor-pointer shadow-lg border-l-4 border-transparent hover:border-[#d4af37]"
                >
                  <div>
                    <h4 className="font-black text-[#0a1930] text-lg">
                      {t.name}
                    </h4>
                    <p className="text-xs text-slate-400 flex items-center gap-1 font-medium">
                      <Users size={12} /> {t.registrations.length} inscrits •{" "}
                      <Coins size={12} /> {t.entryFee}€{" "}
                      {t.isTeamMode && (
                        <span className="bg-[#d4af37] text-[#0a1930] px-1 rounded ml-1 text-[9px] font-black">
                          ÉQUIPE
                        </span>
                      )}
                    </p>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDelete(t.id);
                    }}
                    className="p-2 text-slate-300 hover:text-red-500 rounded-full"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const MembersManager = ({ members, onSave, onDelete, onBack, notify }) => {
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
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
  };

  const handleSave = () => {
    if (!num || !pseudo) {
      notify(
        "Le Numéro et le Pseudo Principal sont obligatoires.",
        "error"
      );
      return;
    }
    const ok = onSave({
      id: editingId,
      memberNumber: parseInt(num, 10),
      name: pseudo,
      pseudo2,
      lastName,
      firstName,
      address,
      email,
      phone,
    });
    if (ok !== false) resetForm();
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
  };

  const exportMembers = () => {
    let csv = "\uFEFFNUM;PSEUDO;PSEUDO 2;NOM;PRENOM;TELEPHONE;EMAIL;ADRESSE\n";
    members.forEach((m) => {
      csv += `${m.memberNumber};${m.name};${m.pseudo2 || ""};${m.lastName};${
        m.firstName
      };${m.phone};${m.email};${m.address}\n`;
    });
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Membres_MDC.csv";
    link.click();
  };

  const filteredMembers = members.filter((m) => {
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
          <div className="p-3 border-b border-slate-100 bg-slate-50">
            <div className="relative">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Chercher un membre (Nom, N°, Pseudo...)"
                className="w-full pl-9 p-2 rounded-lg border border-slate-300 focus:border-[#d4af37] outline-none text-sm font-bold"
              />
              <Search
                size={16}
                className="absolute left-3 top-2.5 text-slate-400"
              />
            </div>
          </div>
          <div className="bg-slate-50 p-3 text-xs font-bold text-slate-500 uppercase flex justify-between">
            <span>Base ({filteredMembers.length})</span>
            <button
              onClick={exportMembers}
              className="bg-emerald-100 text-emerald-800 px-2 py-1 rounded text-[10px] font-black flex items-center gap-1"
            >
              <Download size={10} /> EXPORT CSV
            </button>
          </div>
          <div className="divide-y divide-slate-100 max-h-[60vh] overflow-y-auto">
            {filteredMembers
              .sort((a, b) => a.memberNumber - b.memberNumber)
              .map((p) => (
                <div
                  key={p.id}
                  className="p-4 flex justify-between items-center hover:bg-slate-50 group"
                >
                  <div
                    className="flex items-center gap-4 cursor-pointer flex-1"
                    onClick={() => startEdit(p)}
                  >
                    <span className="w-10 h-10 flex items-center justify-center bg-[#0a1930] text-[#d4af37] font-black rounded-lg text-sm shadow-sm border border-[#d4af37]">
                      #{p.memberNumber}
                    </span>
                    <div>
                      <div className="font-bold text-slate-800 text-lg flex items-center gap-2">
                        {p.name}
                        {p.phone && (
                          <Phone size={12} className="text-slate-300" />
                        )}
                      </div>
                      <div className="text-[10px] text-slate-400 uppercase font-bold">
                        {p.firstName} {p.lastName}{" "}
                        {p.pseudo2 && `• ${p.pseudo2}`}
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => startEdit(p)}
                      className="text-slate-400 p-2"
                    >
                      <Pencil size={18} />
                    </button>
                    <button
                      onClick={() => onDelete(p.id)}
                      className="text-slate-300 hover:text-red-500 p-2"
                    >
                      <Trash2 size={18} />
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

const TournamentInterface = ({
  tournament,
  allMembers,
  savedTeams = [],
  onSaveGlobalTeam,
  onDeleteGlobalTeam,
  onUpdate,
  onBack,
  notify,
  askConfirm,
  initialView = "REGISTRATION",
}) => {
  const [view, setView] = useState(initialView);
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
    if (!name || !name.trim()) return;
    const clean = name.trim();
    if (onSaveGlobalTeam) onSaveGlobalTeam(clean);
    if (tournament.teams?.includes(clean)) return;
    onUpdate({ ...tournament, teams: [...(tournament.teams || []), clean] });
  };

  const updateQualificationPoule = (entityId, pouleKey) => {
    const newPoules = { ...(tournament.poules || {}) };
    QUALIF_POULE_KEYS.forEach((pk) => {
      if (newPoules[pk]) {
        newPoules[pk] = newPoules[pk].filter((id) => id !== entityId);
      }
    });
    if (pouleKey) {
      if (!newPoules[pouleKey]) newPoules[pouleKey] = [];
      newPoules[pouleKey] = [...newPoules[pouleKey], entityId];
    }
    onUpdate({ ...tournament, poules: newPoules });
  };

  const toggleFinalPhase = (entityId, phaseKey) => {
    const newPoules = { ...(tournament.poules || {}) };
    const current = newPoules[phaseKey] || [];
    if (current.includes(entityId)) {
      newPoules[phaseKey] = current.filter((id) => id !== entityId);
      if (phaseKey === "QUART") {
        QUART_POULE_KEYS.forEach((qk) => {
          if (newPoules[qk]) {
            newPoules[qk] = newPoules[qk].filter((id) => id !== entityId);
          }
        });
      } else if (phaseKey === "DEMI") {
        DEMI_POULE_KEYS.forEach((dk) => {
          if (newPoules[dk]) {
            newPoules[dk] = newPoules[dk].filter((id) => id !== entityId);
          }
        });
      }
    } else {
      newPoules[phaseKey] = [...current, entityId];
    }
    onUpdate({ ...tournament, poules: newPoules });
  };

  const updateQuartPoule = (entityId, quartPouleKey) => {
    const newPoules = { ...(tournament.poules || {}) };
    QUART_POULE_KEYS.forEach((qk) => {
      if (newPoules[qk]) {
        newPoules[qk] = newPoules[qk].filter((id) => id !== entityId);
      }
    });
    const currentQuart = newPoules.QUART || [];
    if (quartPouleKey) {
      if (!newPoules[quartPouleKey]) newPoules[quartPouleKey] = [];
      newPoules[quartPouleKey] = [...newPoules[quartPouleKey], entityId];
      if (!currentQuart.includes(entityId)) {
        newPoules.QUART = [...currentQuart, entityId];
      }
    } else {
      newPoules.QUART = currentQuart.filter((id) => id !== entityId);
    }
    onUpdate({ ...tournament, poules: newPoules });
  };

  const updateDemiPoule = (entityId, demiPouleKey) => {
    const newPoules = { ...(tournament.poules || {}) };
    DEMI_POULE_KEYS.forEach((dk) => {
      if (newPoules[dk]) {
        newPoules[dk] = newPoules[dk].filter((id) => id !== entityId);
      }
    });
    const currentDemi = newPoules.DEMI || [];
    if (demiPouleKey) {
      if (!newPoules[demiPouleKey]) newPoules[demiPouleKey] = [];
      newPoules[demiPouleKey] = [...newPoules[demiPouleKey], entityId];
      if (!currentDemi.includes(entityId)) {
        newPoules.DEMI = [...currentDemi, entityId];
      }
    } else {
      newPoules.DEMI = currentDemi.filter((id) => id !== entityId);
    }
    onUpdate({ ...tournament, poules: newPoules });
  };

  const changePouleCount = (delta) => {
    const currentCount = getActivePouleCount(tournament);
    const nextCount = Math.min(
      ALL_POULE_DEFS.length,
      Math.max(4, currentCount + delta)
    );
    onUpdate({ ...tournament, pouleCount: nextCount });
  };

  const updatePhaseConfig = (phaseKey, field, value) => {
    const prevCfg = tournament.phaseConfig || {};
    const phaseObj = prevCfg[phaseKey] || { minTour: 6, maxTour: "" };
    onUpdate({
      ...tournament,
      phaseConfig: {
        ...prevCfg,
        [phaseKey]: {
          ...phaseObj,
          [field]: value,
        },
      },
    });
  };

  const renderView = () => {
    if (view === "REGISTRATION")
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
    if (view === "POULES")
      return (
        <PouleManagement
          tournament={tournament}
          onUpdateQualifPoule={updateQualificationPoule}
          onToggleFinalPhase={toggleFinalPhase}
          onUpdateQuartPoule={updateQuartPoule}
          onUpdateDemiPoule={updateDemiPoule}
          onChangePouleCount={changePouleCount}
          onUpdatePhaseConfig={updatePhaseConfig}
        />
      );
    if (view === "MATCH") {
      if (editingMatchId)
        return (
          <MatchEntry
            tournament={tournament}
            onUpdate={onUpdate}
            editingMatchId={editingMatchId}
            clearEditing={() => setEditingMatchId(null)}
            notify={notify}
          />
        );
      return (
        <TeamMatchSheet
          tournament={tournament}
          onUpdate={onUpdate}
          notify={notify}
        />
      );
    }
    if (view === "RANKING")
      return <TournamentRanking tournament={tournament} />;
    if (view === "HISTORY")
      return (
        <TournamentHistory
          tournament={tournament}
          onUpdate={onUpdate}
          onEdit={handleEdit}
          askConfirm={askConfirm}
          notify={notify}
        />
      );
  };

  const isWideView = view === "MATCH" || view === "POULES";

  return (
    <div className="min-h-screen bg-slate-100 font-sans pb-24 print:bg-white print:p-0">
      <div className="bg-[#0a1930] text-white p-4 sticky top-0 z-50 shadow-xl border-b border-[#d4af37] print:hidden">
        <div
          className={`mx-auto flex justify-between items-center ${
            isWideView ? "max-w-4xl" : "max-w-md"
          }`}
        >
          <div className="flex items-center gap-3">
            <button onClick={onBack}>
              <ArrowLeft />
            </button>
            <div>
              <div className="font-black flex items-center gap-2">
                {tournament.name}{" "}
                {tournament.isTeamMode && (
                  <span className="bg-[#d4af37] text-[#0a1930] text-[8px] px-1 rounded uppercase">
                    ÉQUIPE
                  </span>
                )}
              </div>
              <div className="text-[10px] opacity-70">
                Table 3 Joueurs • V2027
              </div>
            </div>
          </div>
          <span className="bg-[#d4af37] text-[#0a1930] px-2 rounded text-xs font-bold">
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
  const [showMemoryTeams, setShowMemoryTeams] = useState(false);

  const availableSavedTeams = useMemo(() => {
    const q = newTeamName.trim().toLowerCase();
    return savedTeams
      .filter((t) => !existingTeams.includes(t))
      .filter((t) => !q || t.toLowerCase().includes(q))
      .sort((a, b) => a.localeCompare(b, "fr"));
  }, [savedTeams, existingTeams, newTeamName]);

  return (
    <div className="space-y-4">
      {isTeamMode && (
        <div className="bg-white p-4 rounded-xl shadow border-l-8 border-indigo-500">
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-bold text-indigo-900 flex items-center gap-2">
              <Briefcase size={18} /> Gestion des Équipes
            </h3>
            {savedTeams.length > 0 && (
              <button
                onClick={() => setShowMemoryTeams(!showMemoryTeams)}
                className="text-[11px] font-black text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 px-2.5 py-1 rounded-lg flex items-center gap-1"
              >
                <Layers size={12} />
                Mémoire ({availableSavedTeams.length})
                {showMemoryTeams ? (
                  <ChevronUp size={12} />
                ) : (
                  <ChevronDown size={12} />
                )}
              </button>
            )}
          </div>
          <div className="flex gap-2 mb-3">
            <input
              type="text"
              placeholder="Nom nouvelle équipe ou filtrer mémoire..."
              value={newTeamName}
              onChange={(e) => setNewTeamName(e.target.value)}
              className="flex-1 border p-2 rounded text-sm"
            />
            <button
              onClick={() => {
                if (!newTeamName.trim()) return;
                onAddTeam(newTeamName);
                setSelectedTeam(newTeamName.trim());
                setNewTeamName("");
              }}
              className="bg-indigo-600 text-white px-3 py-2 rounded font-bold text-sm"
              title="Ajouter au tournoi et mémoriser"
            >
              +
            </button>
          </div>

          {(showMemoryTeams || newTeamName.trim().length > 0) &&
            availableSavedTeams.length > 0 && (
              <div className="mb-3 p-2.5 bg-slate-50 rounded-lg border border-slate-200">
                <div className="text-[10px] font-black uppercase text-slate-400 mb-2">
                  Équipes en mémoire — cliquez pour ajouter au tournoi :
                </div>
                <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto">
                  {availableSavedTeams.map((t) => (
                    <div
                      key={t}
                      className="inline-flex items-center bg-white border border-indigo-200 rounded-full overflow-hidden shadow-sm"
                    >
                      <button
                        onClick={() => {
                          onAddTeam(t);
                          setSelectedTeam(t);
                          setNewTeamName("");
                        }}
                        className="px-2.5 py-1 text-xs font-bold text-indigo-800 hover:bg-indigo-50 flex items-center gap-1"
                      >
                        <Plus size={11} /> {t}
                      </button>
                      {onDeleteGlobalTeam && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onDeleteGlobalTeam(t);
                          }}
                          className="pr-2 pl-1 py-1 text-slate-300 hover:text-red-500"
                          title="Retirer de la mémoire globale"
                        >
                          <X size={11} />
                        </button>
                      )}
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
                className={`px-3 py-1 rounded-full text-xs font-bold border ${
                  selectedTeam === t
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "bg-slate-100 text-slate-600 border-slate-200"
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
          mode="GLOBAL"
          selectedId={null}
          onSelect={(id, name) => id && onRegister(id, selectedTeam, name)}
        />
      </div>
      <PayoutSimulator playerCount={registrations.length} entryFee={entryFee} />
      <div className="bg-white rounded-xl shadow overflow-hidden">
        <div className="bg-slate-50 p-3 font-bold text-xs uppercase">
          Inscrits
        </div>
        <div className="divide-y">
          {registrations.map((r) => (
            <div
              key={r.playerId}
              className="p-3 flex justify-between items-center"
            >
              <div>
                <span className="font-bold mr-2">
                  #{r.tourneyNumber} {r.name}
                </span>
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
          ))}
        </div>
      </div>
    </div>
  );
};

// ==============================================
// GESTION DES POULES (>4) & PHASES FINALES (8e, 1/4 A-D, 1/2 1-2, F1, F2)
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
  const [subTab, setSubTab] = useState("QUALIF"); // "QUALIF" | "FINALES"
  const [searchFilter, setSearchFilter] = useState("");
  const [showTourConfig, setShowTourConfig] = useState(false);

  const activePouleCount = getActivePouleCount(tournament);
  const visiblePoules = ALL_POULE_DEFS.slice(0, activePouleCount);

  const entities = useMemo(() => {
    if (tournament.isTeamMode) {
      const uniqueTeams = new Set();
      tournament.registrations.forEach((r) => {
        if (r.team) uniqueTeams.add(r.team);
      });
      if (tournament.teams) tournament.teams.forEach((t) => uniqueTeams.add(t));
      return Array.from(uniqueTeams).map((t) => ({ id: t, name: t }));
    } else {
      return tournament.registrations.map((r) => ({
        id: r.playerId.toString(),
        name: r.name,
        num: r.tourneyNumber,
      }));
    }
  }, [tournament]);

  const filteredEntities = useMemo(() => {
    if (!searchFilter.trim()) return entities;
    const q = searchFilter.toLowerCase();
    return entities.filter(
      (e) =>
        e.name.toLowerCase().includes(q) ||
        (e.num && e.num.toString().includes(q))
    );
  }, [entities, searchFilter]);

  const getQualifPoule = (id) => {
    for (const def of ALL_POULE_DEFS) {
      if (tournament.poules?.[def.key]?.includes(id)) return def.key;
    }
    return "";
  };

  const getQuartPoule = (id) => {
    for (const qDef of QUART_POULE_DEFS) {
      if (tournament.poules?.[qDef.key]?.includes(id)) return qDef.key;
    }
    return "";
  };

  const getDemiPoule = (id) => {
    for (const dDef of DEMI_POULE_DEFS) {
      if (tournament.poules?.[dDef.key]?.includes(id)) return dDef.key;
    }
    return "";
  };

  const isInPhase = (id, phaseKey) => {
    return (tournament.poules?.[phaseKey] || []).includes(id);
  };

  const getEntityDisplayName = (eId) => {
    if (tournament.isTeamMode) return eId;
    const r = tournament.registrations.find(
      (x) => x.playerId.toString() === eId
    );
    return r ? `#${r.tourneyNumber} ${r.name}` : eId;
  };

  return (
    <div className="space-y-4">
      <div className="bg-white p-2 rounded-xl shadow flex gap-2 border border-slate-200">
        <button
          onClick={() => setSubTab("QUALIF")}
          className={`flex-1 py-2.5 px-3 rounded-lg font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${
            subTab === "QUALIF"
              ? "bg-purple-700 text-white shadow-md"
              : "bg-slate-100 text-slate-500 hover:bg-slate-200"
          }`}
        >
          <Grid size={16} /> Poules ({activePouleCount})
        </button>
        <button
          onClick={() => setSubTab("FINALES")}
          className={`flex-1 py-2.5 px-3 rounded-lg font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${
            subTab === "FINALES"
              ? "bg-[#0a1930] text-[#d4af37] shadow-md border border-[#d4af37]"
              : "bg-slate-100 text-slate-500 hover:bg-slate-200"
          }`}
        >
          <Crown size={16} /> Phases Finales (8e → F)
        </button>
      </div>

      <div className="relative">
        <input
          type="text"
          value={searchFilter}
          onChange={(e) => setSearchFilter(e.target.value)}
          placeholder={`Filtrer une ${
            tournament.isTeamMode ? "équipe" : "fiche joueur"
          }...`}
          className="w-full p-2.5 pl-9 bg-white border border-slate-300 rounded-xl text-sm font-bold focus:border-[#d4af37] outline-none shadow-sm"
        />
        <Search size={16} className="absolute left-3 top-3 text-slate-400" />
      </div>

      {subTab === "QUALIF" ? (
        <>
          <div className="bg-white p-4 rounded-xl shadow border-l-8 border-purple-600">
            <div className="flex flex-wrap justify-between items-center gap-2 mb-3">
              <div>
                <h3 className="font-bold text-lg text-purple-900 flex items-center gap-2">
                  <Grid size={18} /> Répartition des Poules
                </h3>
                <p className="text-xs text-slate-500">
                  Assignez chaque {tournament.isTeamMode ? "équipe" : "joueur"}{" "}
                  à sa poule de qualification.
                </p>
              </div>
              <div className="flex items-center gap-2">
                {activePouleCount > 4 && (
                  <button
                    onClick={() => onChangePouleCount(-1)}
                    className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold text-xs"
                    title="Réduire le nombre de poules affichées"
                  >
                    - Poule
                  </button>
                )}
                {activePouleCount < ALL_POULE_DEFS.length && (
                  <button
                    onClick={() => onChangePouleCount(1)}
                    className="px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-700 text-white font-black text-xs flex items-center gap-1 shadow-sm"
                  >
                    <Plus size={14} /> Ajouter Poule{" "}
                    {ALL_POULE_DEFS[activePouleCount].label}
                  </button>
                )}
              </div>
            </div>

            <div className="space-y-2 max-h-[55vh] overflow-y-auto pr-1">
              {filteredEntities.length === 0 ? (
                <div className="text-center text-xs text-slate-400 py-6 italic">
                  Aucune {tournament.isTeamMode ? "équipe" : "inscription"}{" "}
                  trouvée.
                </div>
              ) : (
                filteredEntities.map((entity) => {
                  const currentPoule = getQualifPoule(entity.id);
                  return (
                    <div
                      key={entity.id}
                      className="flex flex-wrap items-center justify-between gap-2 bg-slate-50 p-3 rounded-lg border border-slate-100"
                    >
                      <span className="font-bold text-slate-700 text-sm">
                        {entity.num ? `#${entity.num} ` : ""}
                        {entity.name}
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {visiblePoules.map((pDef) => {
                          const isActive = currentPoule === pDef.key;
                          return (
                            <button
                              key={pDef.key}
                              onClick={() =>
                                onUpdateQualifPoule(
                                  entity.id,
                                  isActive ? null : pDef.key
                                )
                              }
                              className={`w-8 h-8 rounded-full font-black text-xs border transition-all ${
                                isActive
                                  ? "bg-purple-600 text-white border-purple-600 scale-105 shadow"
                                  : "bg-white text-slate-400 border-slate-200 hover:border-purple-300"
                              }`}
                            >
                              {pDef.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {visiblePoules.map((pDef) => {
              const entitiesIn = tournament.poules?.[pDef.key] || [];
              if (entitiesIn.length === 0) return null;
              return (
                <div
                  key={pDef.key}
                  className="bg-white p-3 rounded-xl shadow-sm border border-slate-200"
                >
                  <div className="text-xs font-black uppercase mb-2 border-b pb-1 text-purple-600 flex justify-between items-center">
                    <span>Poule {pDef.label}</span>
                    <span className="bg-purple-100 text-purple-800 px-1.5 rounded text-[10px]">
                      {entitiesIn.length}
                    </span>
                  </div>
                  <ul className="text-xs space-y-1 max-h-40 overflow-y-auto">
                    {entitiesIn.map((eId) => (
                      <li key={eId} className="font-bold truncate">
                        - {getEntityDisplayName(eId)}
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
            <div className="flex flex-wrap justify-between items-center gap-2 mb-3">
              <div>
                <h3 className="font-bold text-lg text-[#0a1930] flex items-center gap-2">
                  <Crown size={18} className="text-[#d4af37]" /> Phases Finales
                </h3>
                <p className="text-xs text-slate-500">
                  Qualifiez les {tournament.isTeamMode ? "équipes" : "joueurs"}{" "}
                  pour les 8e, Quarts (4 poules A-D), Demis (1 & 2) et Finales
                  sans perdre leur poule d&apos;origine.
                </p>
              </div>
              <button
                onClick={() => setShowTourConfig(!showTourConfig)}
                className="px-3 py-1.5 rounded-lg bg-[#0a1930] text-[#d4af37] font-bold text-xs flex items-center gap-1.5 shadow-sm"
              >
                <Sliders size={14} />{" "}
                {showTourConfig ? "Masquer Tours" : "Configurer Tours"}
              </button>
            </div>

            {showTourConfig && (
              <div className="mb-4 p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                <div className="text-[10px] font-black uppercase text-slate-500 tracking-wider">
                  Plage de tours comptabilisée par phase (Reset des scores)
                </div>
                {FINAL_PHASE_DEFS.map((phase) => {
                  const cfg = tournament.phaseConfig?.[phase.key] || {
                    minTour: phase.defaultMinTour,
                    maxTour: "",
                  };
                  return (
                    <div
                      key={phase.key}
                      className="flex flex-wrap items-center justify-between gap-2 bg-white p-2 rounded-lg border border-slate-100"
                    >
                      <span className="font-bold text-xs text-slate-700 w-32">
                        {phase.label}
                      </span>
                      <div className="flex items-center gap-2 text-xs">
                        <label className="text-slate-400 font-bold">De T</label>
                        <input
                          type="number"
                          min="1"
                          value={cfg.minTour ?? phase.defaultMinTour}
                          onChange={(e) =>
                            onUpdatePhaseConfig(
                              phase.key,
                              "minTour",
                              e.target.value
                            )
                          }
                          className="w-14 p-1 border rounded text-center font-black"
                        />
                        <label className="text-slate-400 font-bold">à T</label>
                        <input
                          type="number"
                          min="1"
                          placeholder="∞"
                          value={cfg.maxTour ?? ""}
                          onChange={(e) =>
                            onUpdatePhaseConfig(
                              phase.key,
                              "maxTour",
                              e.target.value
                            )
                          }
                          className="w-14 p-1 border rounded text-center font-black"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="space-y-2 max-h-[55vh] overflow-y-auto pr-1">
              {filteredEntities.length === 0 ? (
                <div className="text-center text-xs text-slate-400 py-6 italic">
                  Aucune {tournament.isTeamMode ? "équipe" : "inscription"}{" "}
                  trouvée.
                </div>
              ) : (
                filteredEntities.map((entity) => {
                  const qualifPouleKey = getQualifPoule(entity.id);
                  const qualifLabel = qualifPouleKey
                    ? getPouleDef(qualifPouleKey)?.label
                    : null;
                  return (
                    <div
                      key={entity.id}
                      className="flex flex-wrap items-center justify-between gap-2 bg-slate-50 p-3 rounded-lg border border-slate-100"
                    >
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-700 text-sm">
                          {entity.num ? `#${entity.num} ` : ""}
                          {entity.name}
                        </span>
                        {qualifLabel && (
                          <span className="text-[10px] font-black bg-purple-100 text-purple-700 px-1.5 py-0.5 rounded">
                            Poule {qualifLabel}
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap gap-1.5 items-center">
                        {/* 8e de Finale */}
                        {(() => {
                          const phase8e = getFinalPhaseDef("8E");
                          const active = isInPhase(entity.id, "8E");
                          return (
                            <button
                              onClick={() => onToggleFinalPhase(entity.id, "8E")}
                              className={`px-2.5 h-8 rounded-full font-black text-xs border transition-all ${
                                active
                                  ? phase8e.btnActive
                                  : "bg-white text-slate-400 border-slate-200 hover:border-slate-400"
                              }`}
                            >
                              {phase8e.short}
                            </button>
                          );
                        })()}

                        {/* Quarts de Finale : 4 Poules (A, B, C, D) */}
                        <div className="flex items-center gap-1 bg-indigo-50/70 px-1.5 py-0.5 rounded-full border border-indigo-200">
                          <span className="text-[9px] font-black text-indigo-700 uppercase pl-1">
                            1/4:
                          </span>
                          {QUART_POULE_DEFS.map((qDef) => {
                            const isQActive =
                              getQuartPoule(entity.id) === qDef.key;
                            return (
                              <button
                                key={qDef.key}
                                onClick={() =>
                                  onUpdateQuartPoule(
                                    entity.id,
                                    isQActive ? null : qDef.key
                                  )
                                }
                                className={`w-7 h-7 rounded-full font-black text-xs border transition-all ${
                                  isQActive
                                    ? "bg-indigo-600 text-white border-indigo-600 shadow-md scale-105"
                                    : "bg-white text-slate-400 border-slate-200 hover:border-indigo-400"
                                }`}
                                title={qDef.title}
                              >
                                {qDef.label}
                              </button>
                            );
                          })}
                        </div>

                        {/* Demi-Finales : 2 Poules de 4 (Demi-Finale 1 & Demi-Finale 2) */}
                        <div className="flex items-center gap-1 bg-amber-50/80 px-1.5 py-0.5 rounded-full border border-amber-300">
                          <span className="text-[9px] font-black text-amber-800 uppercase pl-1">
                            1/2:
                          </span>
                          {DEMI_POULE_DEFS.map((dDef) => {
                            const isDActive =
                              getDemiPoule(entity.id) === dDef.key;
                            return (
                              <button
                                key={dDef.key}
                                onClick={() =>
                                  onUpdateDemiPoule(
                                    entity.id,
                                    isDActive ? null : dDef.key
                                  )
                                }
                                className={`w-7 h-7 rounded-full font-black text-xs border transition-all ${
                                  isDActive
                                    ? "bg-amber-600 text-white border-amber-600 shadow-md scale-105"
                                    : "bg-white text-slate-400 border-slate-200 hover:border-amber-400"
                                }`}
                                title={dDef.title}
                              >
                                {dDef.label}
                              </button>
                            );
                          })}
                        </div>

                        {/* Finale F1, Finale F2 */}
                        {["F", "F2"].map((pKey) => {
                          const phase = getFinalPhaseDef(pKey);
                          const active = isInPhase(entity.id, phase.key);
                          return (
                            <button
                              key={phase.key}
                              onClick={() =>
                                onToggleFinalPhase(entity.id, phase.key)
                              }
                              className={`px-2.5 h-8 rounded-full font-black text-xs border transition-all ${
                                active
                                  ? phase.btnActive
                                  : "bg-white text-slate-400 border-slate-200 hover:border-slate-400"
                              }`}
                            >
                              {phase.short}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* RÉCAPITULATIF DES 2 POULES DE DEMI-FINALES (DEMI-FINALE 1 & 2) */}
          {DEMI_POULE_DEFS.some(
            (dDef) => (tournament.poules?.[dDef.key] || []).length > 0
          ) && (
            <div className="bg-amber-50/70 p-3 rounded-xl border border-amber-300">
              <div className="text-xs font-black uppercase text-amber-900 mb-2 flex justify-between items-center">
                <span className="flex items-center gap-1.5">
                  <Trophy size={14} className="text-amber-600" /> Demi-Finales —
                  2 Poules de 4
                </span>
                <span className="text-[10px] font-bold bg-amber-100 text-amber-900 px-2 py-0.5 rounded">
                  {getPhaseTourRangeLabel("DEMI", tournament.phaseConfig)}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {DEMI_POULE_DEFS.map((dDef) => {
                  const entitiesIn = tournament.poules?.[dDef.key] || [];
                  return (
                    <div
                      key={dDef.key}
                      className="bg-white p-2.5 rounded-lg shadow-sm border border-amber-200"
                    >
                      <div className="text-xs font-black uppercase mb-1.5 border-b pb-1 text-amber-800 flex justify-between items-center">
                        <span>{dDef.title}</span>
                        <span className="bg-amber-100 text-amber-900 px-1.5 rounded text-[10px]">
                          {entitiesIn.length}
                        </span>
                      </div>
                      {entitiesIn.length === 0 ? (
                        <div className="text-[11px] text-slate-400 italic">
                          Vide
                        </div>
                      ) : (
                        <ul className="text-xs space-y-1 max-h-36 overflow-y-auto">
                          {entitiesIn.map((eId) => (
                            <li key={eId} className="font-bold truncate">
                              - {getEntityDisplayName(eId)}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* RÉCAPITULATIF DES 4 POULES DE QUARTS DE FINALE (A, B, C, D) */}
          {QUART_POULE_DEFS.some(
            (qDef) => (tournament.poules?.[qDef.key] || []).length > 0
          ) && (
            <div className="bg-indigo-50/60 p-3 rounded-xl border border-indigo-200">
              <div className="text-xs font-black uppercase text-indigo-900 mb-2 flex justify-between items-center">
                <span className="flex items-center gap-1.5">
                  <Trophy size={14} className="text-indigo-600" /> Quarts de
                  Finale — 4 Poules de 4
                </span>
                <span className="text-[10px] font-bold bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded">
                  {getPhaseTourRangeLabel("QUART", tournament.phaseConfig)}
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {QUART_POULE_DEFS.map((qDef) => {
                  const entitiesIn = tournament.poules?.[qDef.key] || [];
                  return (
                    <div
                      key={qDef.key}
                      className="bg-white p-2.5 rounded-lg shadow-sm border border-indigo-200"
                    >
                      <div className="text-xs font-black uppercase mb-1.5 border-b pb-1 text-indigo-700 flex justify-between items-center">
                        <span>Poule {qDef.label}</span>
                        <span className="bg-indigo-100 text-indigo-800 px-1.5 rounded text-[10px]">
                          {entitiesIn.length}
                        </span>
                      </div>
                      {entitiesIn.length === 0 ? (
                        <div className="text-[11px] text-slate-400 italic">
                          Vide
                        </div>
                      ) : (
                        <ul className="text-xs space-y-1 max-h-36 overflow-y-auto">
                          {entitiesIn.map((eId) => (
                            <li key={eId} className="font-bold truncate">
                              - {getEntityDisplayName(eId)}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* RÉCAPITULATIF DES AUTRES PHASES FINALES ACTIVES */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {FINAL_PHASE_DEFS.filter(
              (p) => p.key !== "QUART" && p.key !== "DEMI"
            ).map((phase) => {
              const entitiesIn = tournament.poules?.[phase.key] || [];
              if (entitiesIn.length === 0) return null;
              return (
                <div
                  key={phase.key}
                  className={`bg-white p-3 rounded-xl shadow-sm border ${
                    phase.key === "F" || phase.key === "F2"
                      ? "border-[#d4af37]"
                      : "border-slate-200"
                  }`}
                >
                  <div className="text-xs font-black uppercase mb-2 border-b pb-1 flex justify-between items-center">
                    <span className="flex items-center gap-1.5 text-[#0a1930]">
                      {phase.key === "F" ? (
                        <Crown size={14} className="text-[#d4af37]" />
                      ) : (
                        <Trophy size={14} className="text-amber-500" />
                      )}
                      {phase.label}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                      {entitiesIn.length} •{" "}
                      {getPhaseTourRangeLabel(
                        phase.key,
                        tournament.phaseConfig
                      )}
                    </span>
                  </div>
                  <ul className="text-xs space-y-1 max-h-40 overflow-y-auto">
                    {entitiesIn.map((eId) => (
                      <li key={eId} className="font-bold truncate">
                        - {getEntityDisplayName(eId)}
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
  const [showMissingList, setShowMissingList] = useState(false);
  const [scopeOverride, setScopeOverride] = useState("AUTO");

  useEffect(() => {
    setScopeOverride("AUTO");
    setShowMissingList(false);
  }, [tourNum]);

  const tourGuard = useMemo(
    () => computeTourGuardStats(tournament, tourNum, scopeOverride),
    [tournament, tourNum, scopeOverride]
  );

  const addGameColumn = () => {
    setGrid([...grid, [null, null, null, null]]);
  };

  const setScore = (score) => {
    if (!activeCell) return;
    const newGrid = [...grid];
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

  const isBlackedOut = (pIdx, gIdx) => {
    if (pIdx === 0 && (gIdx === 0 || gIdx === 1)) return true;
    if (pIdx === 1 && (gIdx === 2 || gIdx === 3)) return true;
    if (pIdx === 2 && (gIdx === 4 || gIdx === 5)) return true;
    if (pIdx === 3 && (gIdx === 6 || gIdx === 7)) return true;
    return false;
  };

  const validateAndSave = () => {
    if (players.some((p) => p === null)) {
      notify("Sélectionnez les 4 joueurs du tour !", "error");
      return;
    }
    if (new Set(players).size !== 4) {
      notify(
        "Un même joueur est sélectionné plusieurs fois sur cette feuille !",
        "error"
      );
      return;
    }
    if (!tourNum) {
      notify("Veuillez saisir le numéro du tour !", "error");
      return;
    }

    if (tourGuard.valid) {
      const alreadyScoredPlayers = players
        .filter((pid) => tourGuard.scoredIds.has(pid))
        .map((pid) => {
          const r = tournament.registrations.find((x) => x.playerId === pid);
          return r ? `#${r.tourneyNumber} ${r.name}` : `#${pid}`;
        });
      if (alreadyScoredPlayers.length > 0) {
        notify(
          `Saisie bloquée sur TOUR ${tourGuard.tourNum} : score déjà enregistré pour ${alreadyScoredPlayers.join(
            ", "
          )} !`,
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
      notify("Aucune partie saisie !", "warning");
      return;
    }

    onUpdate({
      ...tournament,
      games: [...newGames, ...tournament.games],
      lastTourNum: tourNum,
    });

    notify(`Tour Validé ! (${newGames.length} matchs ajoutés)`);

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

        <div className="grid grid-cols-2 gap-2 mb-4">
          <div className="col-span-2 mb-2">
            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">
              Numéro du Tour
            </label>
            <input
              type="text"
              value={tourNum}
              onChange={(e) => setTourNum(e.target.value)}
              placeholder="Ex: 1"
              className="w-full p-2 border border-slate-300 rounded font-bold text-lg"
            />
          </div>

          {tourGuard.valid && tourGuard.expectedPlayers.length > 0 && (
            <div className="col-span-2 mb-2">
              <div
                className={`p-3 rounded-xl border-2 transition-all ${
                  tourGuard.missingPlayers.length === 0
                    ? "bg-emerald-50 border-emerald-400 text-emerald-900"
                    : "bg-amber-50 border-amber-400 text-amber-900"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-black text-xs sm:text-sm">
                    {tourGuard.missingPlayers.length === 0 ? (
                      <CheckCircle
                        size={18}
                        className="text-emerald-600 shrink-0"
                      />
                    ) : (
                      <ShieldAlert
                        size={18}
                        className="text-amber-600 shrink-0"
                      />
                    )}
                    <span>
                      TOUR {tourGuard.tourNum} ({tourGuard.scopeLabel}) :{" "}
                      {tourGuard.missingPlayers.length === 0
                        ? `COMPLET — Tous les joueurs (${tourGuard.expectedPlayers.length}/${tourGuard.expectedPlayers.length}) ont un score !`
                        : `${tourGuard.missingPlayers.length} joueur(s) sans score (${
                            tourGuard.expectedPlayers.length -
                            tourGuard.missingPlayers.length
                          }/${tourGuard.expectedPlayers.length} saisis)`}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    {tourGuard.missingPlayers.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setShowMissingList(!showMissingList)}
                        className="px-2.5 py-1 rounded-lg bg-amber-600 text-white text-[11px] font-black flex items-center gap-1 shadow-sm"
                      >
                        {showMissingList ? "Masquer" : "Voir manquants"}
                        {showMissingList ? (
                          <ChevronUp size={12} />
                        ) : (
                          <ChevronDown size={12} />
                        )}
                      </button>
                    )}
                  </div>
                </div>

                {tourGuard.availablePhases.length > 0 && (
                  <div className="mt-2 pt-2 border-t border-black/10 flex flex-wrap items-center gap-1.5">
                    <span className="text-[10px] font-black uppercase opacity-60 mr-1">
                      Périmètre :
                    </span>
                    <button
                      type="button"
                      onClick={() => setScopeOverride("AUTO")}
                      className={`px-2 py-0.5 rounded-full text-[10px] font-black border transition-all ${
                        scopeOverride === "AUTO"
                          ? "bg-[#0a1930] text-[#d4af37] border-[#0a1930]"
                          : "bg-white/70 text-slate-600 border-slate-300 hover:bg-white"
                      }`}
                    >
                      Auto
                    </button>
                    {tourGuard.availablePhases.map((ap) => (
                      <button
                        key={ap.def.key}
                        type="button"
                        onClick={() => setScopeOverride(ap.def.key)}
                        className={`px-2 py-0.5 rounded-full text-[10px] font-black border transition-all ${
                          scopeOverride === ap.def.key
                            ? "bg-[#0a1930] text-[#d4af37] border-[#0a1930]"
                            : "bg-white/70 text-slate-600 border-slate-300 hover:bg-white"
                        }`}
                      >
                        {ap.def.short} ({ap.players.length})
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => setScopeOverride("ALL")}
                      className={`px-2 py-0.5 rounded-full text-[10px] font-black border transition-all ${
                        scopeOverride === "ALL"
                          ? "bg-[#0a1930] text-[#d4af37] border-[#0a1930]"
                          : "bg-white/70 text-slate-600 border-slate-300 hover:bg-white"
                      }`}
                    >
                      Tous ({tournament.registrations.length})
                    </button>
                  </div>
                )}

                {showMissingList && tourGuard.missingPlayers.length > 0 && (
                  <div className="mt-2.5 pt-2.5 border-t border-amber-200 max-h-40 overflow-y-auto flex flex-wrap gap-1.5">
                    {tourGuard.missingPlayers.map((mp) => (
                      <span
                        key={mp.playerId}
                        className="inline-flex items-center gap-1 bg-white border border-amber-300 text-amber-900 px-2 py-0.5 rounded-full text-xs font-bold shadow-sm"
                      >
                        <span className="text-[10px] font-black text-amber-600">
                          #{mp.tourneyNumber}
                        </span>
                        {mp.name}
                        {mp.team && (
                          <span className="text-[9px] text-slate-400">
                            ({mp.team})
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {[0, 1, 2, 3].map((i) => {
            const isAlreadyScored =
              players[i] !== null &&
              tourGuard.valid &&
              tourGuard.scoredIds.has(players[i]);
            return (
              <div key={i} className="relative">
                <div className="text-[10px] uppercase font-bold text-slate-400 mb-1 flex justify-between items-center">
                  <span>Joueur {i + 1}</span>
                  {isAlreadyScored && (
                    <span className="text-red-600 font-black">
                      ⚠️ Déjà saisi T{tourGuard.tourNum}
                    </span>
                  )}
                </div>
                {players[i] ? (
                  <div
                    className={`flex justify-between items-center p-2 rounded border h-[46px] ${
                      isAlreadyScored
                        ? "bg-red-50 border-red-400 text-red-800"
                        : "bg-indigo-50 border-indigo-200"
                    }`}
                  >
                    <span className="font-bold text-sm truncate">
                      {
                        tournament.registrations.find(
                          (r) => r.playerId === players[i]
                        )?.name
                      }
                    </span>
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
                    alreadyScoredIds={tourGuard.valid ? tourGuard.scoredIds : null}
                    autoFocusTrigger={nextPlayerToFocus === i}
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

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-center border-collapse min-w-[800px]">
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
                const rowTotal = grid.reduce((sum, gameRow) => {
                  const val = gameRow[pIdx];
                  return sum + (val || 0);
                }, 0);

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
    return tournament.lastTableNum
      ? parseInt(tournament.lastTableNum, 10) + 1
      : "";
  }, [tournament.lastTableNum, editingMatchId, tournament.games]);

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
    } else {
      if (!tableNum && tournament.lastTableNum) {
        setTableNum(parseInt(tournament.lastTableNum, 10) + 1);
      }
      setSlots([
        { playerId: null, score: null, score2: null },
        { playerId: null, score: null, score2: null },
        { playerId: null, score: null, score2: null },
      ]);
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
    if (!tableNum) return "Table manquante";
    if (slots.some((x) => !x.playerId)) return "Joueur manquant";
    if (new Set(slots.map((x) => x.playerId)).size !== 3) return "Doublon";

    const parsedTour = extractTourNumber(tableNum);
    if (parsedTour && !editingMatchId) {
      const guard = computeTourGuardStats(tournament, parsedTour, "ALL");
      const dupes = slots
        .filter((s) => guard.scoredIds.has(s.playerId))
        .map((s) => {
          const r = tournament.registrations.find(
            (x) => x.playerId === s.playerId
          );
          return r ? r.name : `#${s.playerId}`;
        });
      if (dupes.length > 0) {
        return `Score déjà saisi sur TOUR ${parsedTour} pour : ${dupes.join(
          ", "
        )}`;
      }
    }

    const s1 = slots.map((x) => x.score);
    if (s1.some((x) => x === null)) return "Partie 1 Incomplète";
    const err1 = validateOneGame(s1);
    if (err1) return `Partie 1: ${err1}`;

    const s2 = slots.map((x) => x.score2);
    const hasAnyScore2 = s2.some((x) => x !== null);
    if (hasAnyScore2) {
      if (s2.some((x) => x === null)) return "Partie 2 Incomplète";
      const err2 = validateOneGame(s2);
      if (err2) return `Partie 2: ${err2}`;
    }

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

    let newGames = editingMatchId
      ? tournament.games.map((g) => (g.id === editingMatchId ? newGame1 : g))
      : [newGame1, ...tournament.games];

    const hasAnyScore2 = slots.some((x) => x.score2 !== null);
    if (hasAnyScore2 && !editingMatchId) {
      const newGame2 = {
        id: Date.now() + 1,
        time: new Date().toLocaleTimeString("fr-FR", {
          hour: "2-digit",
          minute: "2-digit",
        }),
        date: new Date().toLocaleDateString("fr-FR"),
        table: tableNum,
        results: slots.map((s) => ({ playerId: s.playerId, score: s.score2 })),
      };
      newGames = [newGame2, ...newGames];
    }

    onUpdate({
      ...tournament,
      games: newGames,
      lastTableNum: parseInt(tableNum, 10) || tournament.lastTableNum,
    });

    setTableNum(parseInt(tableNum, 10) ? parseInt(tableNum, 10) + 1 : tableNum);
    setSlots([
      { playerId: null, score: null, score2: null },
      { playerId: null, score: null, score2: null },
      { playerId: null, score: null, score2: null },
    ]);
    clearEditing();
    setError(null);
    setNextPlayerToFocus(0);
    setActiveCell(null);
    notify(
      editingMatchId
        ? "Match modifié."
        : hasAnyScore2
        ? "2 Parties Validées."
        : "Partie Validée."
    );
  };

  const setGridScore = (val) => {
    if (!activeCell) return;
    const newSlots = slots.map((slot, idx) => {
      if (idx === activeCell.row) {
        return { ...slot, [activeCell.col]: val };
      }
      return slot;
    });
    setSlots(newSlots);

    let nextCell = null;
    if (activeCell.col === "score") {
      if (activeCell.row < 2) {
        nextCell = { row: activeCell.row + 1, col: "score" };
      } else {
        nextCell = { row: 0, col: "score2" };
      }
    } else if (activeCell.col === "score2") {
      if (activeCell.row < 2) {
        nextCell = { row: activeCell.row + 1, col: "score2" };
      } else {
        nextCell = null;
      }
    }
    setActiveCell(nextCell);
  };

  return (
    <div className="space-y-4">
      {editingMatchId && (
        <div className="bg-amber-100 p-2 text-sm text-amber-800 flex justify-between rounded-lg">
          <span>Modification en cours (Partie 1 seulement)</span>
          <button onClick={clearEditing} className="font-bold underline">
            Annuler
          </button>
        </div>
      )}
      {error && (
        <div className="bg-red-100 p-2 text-red-800 text-sm font-bold rounded-lg">
          {error}
        </div>
      )}
      <div className="bg-white p-4 rounded-xl border-l-8 border-[#2a0a10] flex justify-between items-center">
        <h2 className="font-black text-xl">TABLE / TOUR</h2>
        <input
          type="text"
          value={tableNum}
          onChange={(e) => setTableNum(e.target.value)}
          className="w-32 text-2xl font-black text-center bg-slate-100 rounded p-1"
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
                    s[i].score2 = null;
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
              <th className="p-2 border w-20">P1</th>
              <th className="p-2 border w-20">P2</th>
              <th className="p-2 border w-16 bg-slate-200 text-slate-700">
                TOT
              </th>
            </tr>
          </thead>
          <tbody>
            {[0, 1, 2].map((i) => {
              const pName = slots[i].playerId
                ? tournament.registrations.find(
                    (r) => r.playerId === slots[i].playerId
                  )?.name
                : `Joueur ${i + 1}`;
              const total = (slots[i].score || 0) + (slots[i].score2 || 0);

              return (
                <tr key={i}>
                  <td className="p-2 border text-left font-bold text-slate-700 pl-4 truncate max-w-[150px]">
                    {pName}
                  </td>
                  {["score", "score2"].map((key) => {
                    const val = slots[i][key];
                    const isActive =
                      activeCell?.row === i && activeCell?.col === key;
                    return (
                      <td key={key} className="p-1 border">
                        <button
                          onClick={() => setActiveCell({ row: i, col: key })}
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
                    );
                  })}
                  <td className="p-2 border font-black text-slate-500 bg-slate-50">
                    {total > 0 ? `+${total}` : total}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {activeCell && (
        <div className="fixed bottom-0 left-0 w-full p-2 bg-slate-800 z-[60] flex justify-center gap-2 animate-in slide-in-from-bottom-2 border-t border-[#d4af37] pb-8">
          {[5, 4, 2, 1].map((s) => (
            <button
              key={s}
              onClick={() => setGridScore(s)}
              className="w-12 h-12 bg-emerald-500 text-white font-black rounded-lg text-lg shadow-lg hover:scale-110 transition-transform"
            >
              +{s}
            </button>
          ))}
          <button
            onClick={() => setGridScore(-1)}
            className="w-12 h-12 bg-red-500 text-white font-black rounded-lg text-lg shadow-lg hover:scale-110 transition-transform"
          >
            -1
          </button>
          <button
            onClick={() => setGridScore(null)}
            className="w-12 h-12 bg-slate-500 text-white font-black rounded-lg text-xs shadow-lg hover:scale-110 transition-transform"
          >
            VIDE
          </button>
        </div>
      )}

      <button
        onClick={save}
        className="w-full bg-[#0a1930] text-[#d4af37] py-4 rounded-xl font-black text-lg mb-10"
      >
        {editingMatchId ? "CORRIGER" : "VALIDER"}
      </button>
    </div>
  );
};

const TournamentRanking = ({ tournament }) => {
  const [audit, setAudit] = useState(null);
  const [mode, setMode] = useState(
    tournament.isTeamMode ? "TEAM" : "INDIVIDUAL"
  );
  const [expandedPlayer, setExpandedPlayer] = useState(null);

  const getDelta = (p) => p.counts[5] * 2 + p.counts[4] - p.counts["-1"];

  const ranking = useMemo(() => {
    const stats = {};
    tournament.games.forEach((g) =>
      g.results.forEach((r) => {
        if (!stats[r.playerId]) {
          const reg = tournament.registrations.find(
            (x) => x.playerId === r.playerId
          );
          if (reg) {
            stats[r.playerId] = {
              ...reg,
              totalScore: 0,
              games: 0,
              counts: { 5: 0, 4: 0, 2: 0, 1: 0, "-1": 0 },
              history: [],
            };
          }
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
        const match = h.tour?.toString().match(/TOUR\s*(\d+)/i);
        if (match) {
          const tNum = parseInt(match[1], 10);
          if (tNum > maxTour) maxTour = tNum;
        }
      });
    });
    return Math.max(5, maxTour);
  }, [ranking]);

  const activeQualifPoules = useMemo(() => {
    return ALL_POULE_DEFS.filter(
      (def) => (tournament.poules?.[def.key] || []).length > 0
    );
  }, [tournament.poules]);

  const activeFinalPhases = useMemo(() => {
    return FINAL_PHASE_DISPLAY_ORDER.map((k) => getFinalPhaseDef(k)).filter(
      (def) => {
        if (!def) return false;
        if (def.key === "QUART") {
          return (
            (tournament.poules?.QUART || []).length > 0 ||
            QUART_POULE_KEYS.some(
              (qk) => (tournament.poules?.[qk] || []).length > 0
            )
          );
        }
        if (def.key === "DEMI") {
          return (
            (tournament.poules?.DEMI || []).length > 0 ||
            DEMI_POULE_KEYS.some(
              (dk) => (tournament.poules?.[dk] || []).length > 0
            )
          );
        }
        return (tournament.poules?.[def.key] || []).length > 0;
      }
    );
  }, [tournament.poules]);

  const hasQuartSubPoules = useMemo(() => {
    return QUART_POULE_KEYS.some(
      (qk) => (tournament.poules?.[qk] || []).length > 0
    );
  }, [tournament.poules]);

  const hasDemiSubPoules = useMemo(() => {
    return DEMI_POULE_KEYS.some(
      (dk) => (tournament.poules?.[dk] || []).length > 0
    );
  }, [tournament.poules]);

  const isFinalPhaseKey = (key) =>
    FINAL_PHASE_DISPLAY_ORDER.includes(key) ||
    QUART_POULE_KEYS.includes(key) ||
    DEMI_POULE_KEYS.includes(key);

  const getTeamRanking = (filterKey = null) => {
    const teams = {};
    const isFinal = filterKey && isFinalPhaseKey(filterKey);

    ranking.forEach((p) => {
      const tName = p.team || "Sans Équipe";

      if (filterKey) {
        const teamsInGroup = tournament.poules?.[filterKey] || [];
        if (!teamsInGroup.includes(tName)) return;
      }

      if (!teams[tName]) teams[tName] = { name: tName, score: 0, players: 0 };

      const scoreToCount = isFinal
        ? computeFinalPhaseScore(p.history, filterKey, tournament.phaseConfig)
        : p.totalScore;

      teams[tName].score += scoreToCount;
      teams[tName].players += 1;
    });
    return Object.values(teams).sort((a, b) => b.score - a.score);
  };

  const getIndividualRanking = (filterKey = null) => {
    let players = ranking;
    const isFinal = filterKey && isFinalPhaseKey(filterKey);

    if (filterKey) {
      const entriesInGroup = tournament.poules?.[filterKey] || [];
      players = players.filter((p) =>
        tournament.isTeamMode
          ? entriesInGroup.includes(p.team)
          : entriesInGroup.includes(p.playerId.toString())
      );
    }

    return players
      .map((p) => {
        const scoreToCount = isFinal
          ? computeFinalPhaseScore(p.history, filterKey, tournament.phaseConfig)
          : p.totalScore;
        return { ...p, displayScore: scoreToCount };
      })
      .sort((a, b) => {
        if (b.displayScore !== a.displayScore)
          return b.displayScore - a.displayScore;
        return getDelta(b) - getDelta(a);
      });
  };

  const renderPlayerRow = (p, i, listLength) => {
    const cochonsDonnes = p.counts[5] * 2 + p.counts[4];
    return (
      <div key={p.playerId} className="flex flex-col border-b border-gray-100">
        <div
          onClick={() =>
            setExpandedPlayer(expandedPlayer === p.playerId ? null : p.playerId)
          }
          className={`p-4 flex items-center cursor-pointer border-l-8 ${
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
            className={`w-10 h-10 font-black flex items-center justify-center rounded-full mr-4 text-white text-lg ${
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
          <div className="flex-1">
            <div className="mb-1">
              <span className="font-bold text-xl">{p.name}</span>{" "}
              <span className="text-sm text-slate-400">
                #{p.tourneyNumber}
              </span>{" "}
              {p.team && (
                <span className="text-xs bg-indigo-100 text-indigo-800 px-2 py-1 rounded font-bold ml-2 print:border print:bg-white print:text-black">
                  {p.team}
                </span>
              )}
            </div>
            <div className="grid grid-cols-7 gap-2 mt-2 items-center w-full">
              <div className="flex flex-col text-[10px] font-black text-slate-400 text-right pr-2 leading-tight">
                <span>D:{getDelta(p)}</span>
                <span className="text-red-500">CD:{cochonsDonnes}</span>
              </div>
              <span className="bg-amber-100 text-center font-black text-amber-800 rounded py-1 border border-amber-200 text-lg print:border">
                {p.counts[5]}
              </span>
              <span className="bg-emerald-100 text-center font-black text-emerald-800 rounded py-1 border border-emerald-200 text-lg print:border">
                {p.counts[4]}
              </span>
              <span className="bg-blue-100 text-center font-bold text-blue-800 rounded py-1 border border-blue-200 print:border">
                {p.counts[2]}
              </span>
              <span className="bg-slate-200 text-center font-bold text-slate-800 rounded py-1 border border-slate-300 print:border">
                {p.counts[1]}
              </span>
              <span className="bg-red-100 text-center font-bold text-red-800 rounded py-1 border border-red-200 print:border">
                {p.counts["-1"]}
              </span>
              <span className="text-center font-black text-black text-3xl">
                {p.displayScore !== undefined ? p.displayScore : p.totalScore}
              </span>
            </div>
          </div>
        </div>
        {expandedPlayer === p.playerId && (
          <div className="bg-slate-50 p-4 text-sm animate-in slide-in-from-top-1 print:hidden border-b border-slate-200">
            <div className="flex justify-between items-center mb-2">
              <div className="font-bold text-slate-500 uppercase tracking-wide">
                Détail des scores (Tour par Tour)
              </div>
              <button
                onClick={() => setAudit(p)}
                className="text-xs font-bold text-indigo-600 underline flex items-center gap-1"
              >
                <Eye size={14} /> Audit complet
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {p.history.map((h, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-slate-200 rounded-lg px-3 py-2 flex flex-col items-center min-w-[60px] shadow-sm"
                >
                  <span className="text-[10px] text-slate-400 uppercase font-bold mb-1">
                    {h.tour}
                  </span>
                  <span
                    className={`font-black text-lg ${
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

  const renderMatrixBlock = (groupKey, title, headerClass, isFinal) => {
    const groupEntries = tournament.poules?.[groupKey] || [];
    if (groupEntries.length === 0) return null;

    const groupPlayers = tournament.isTeamMode
      ? ranking.filter((p) => groupEntries.includes(p.team))
      : ranking.filter((p) => groupEntries.includes(p.playerId.toString()));

    if (groupPlayers.length === 0) return null;

    const sortedPlayers = [...groupPlayers].sort(
      (a, b) => a.tourneyNumber - b.tourneyNumber
    );

    let maxTourG = 5;
    sortedPlayers.forEach((p) => {
      p.history.forEach((h) => {
        const match = h.tour?.toString().match(/TOUR\s*(\d+)/i);
        if (match) {
          const t = parseInt(match[1], 10);
          if (t > maxTourG) maxTourG = t;
        }
      });
    });
    const tourColumns = Array.from({ length: maxTourG }, (_, i) => i + 1);

    return (
      <div
        key={groupKey}
        className="mb-8 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden break-inside-avoid"
      >
        <div
          className={`p-2 text-center font-black uppercase tracking-widest ${headerClass}`}
        >
          {title}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-center">
            <thead>
              <tr className="bg-slate-100 border-b">
                <th className="p-2 text-left w-40">JOUEUR</th>
                {tourColumns.map((t) => (
                  <th key={t} className="p-2 w-10">
                    T{t}
                  </th>
                ))}
                <th className="p-2 w-16 bg-slate-200">TOTAL</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {sortedPlayers.map((player) => {
                const tours = {};
                player.history.forEach((h) => {
                  const match = h.tour?.toString().match(/TOUR\s*(\d+)/i);
                  if (match) {
                    const tNum = parseInt(match[1], 10);
                    tours[tNum] = (tours[tNum] || 0) + h.score;
                  }
                });

                const displayTotal = isFinal
                  ? computeFinalPhaseScore(
                      player.history,
                      groupKey,
                      tournament.phaseConfig
                    )
                  : player.totalScore;

                return (
                  <tr key={player.playerId} className="hover:bg-slate-50">
                    <td className="p-2 text-left font-bold truncate border-r">
                      <span className="mr-2 text-slate-400">
                        #{player.tourneyNumber}
                      </span>
                      {player.name}
                      {tournament.isTeamMode && player.team && (
                        <div className="text-[9px] text-slate-400">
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

  const dl = () => {
    let csv = "\uFEFFADH;NOM;EQUIPE;SCORE;5;4;2;1;-1;DONNES;PRIS;1-2;DELTA\n";
    ranking.forEach((p) => {
      const c = p.counts;
      const d = c[5] * 2 + c[4];
      const pr = c["-1"];
      const sum = c[1] + c[2];
      csv += `${p.memberNumber};${p.name};${p.team || ""};${p.totalScore};${
        c[5]
      };${c[4]};${c[2]};${c[1]};${c["-1"]};${d};${pr};${sum};${d - pr}\n`;
    });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    a.download = `Rank_${tournament.name}.csv`;
    a.click();
  };

  const totalCochonsGiven = useMemo(() => {
    let count = 0;
    tournament.games.forEach((g) => {
      g.results.forEach((r) => {
        if (r.score === -1) count++;
      });
    });
    return count;
  }, [tournament]);

  const print = () => {
    window.print();
  };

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
      <div className="bg-white rounded-xl overflow-hidden pb-10 print:pb-0 print:shadow-none">
        <div className="p-3 bg-[#0a1930] text-[#d4af37] font-bold flex justify-between items-center print:hidden">
          <span>Classement</span>
          <div className="flex gap-2">
            {tournament.isTeamMode && (
              <button
                onClick={() => setMode(mode === "TEAM" ? "INDIVIDUAL" : "TEAM")}
                className="bg-[#d4af37] text-[#0a1930] px-2 py-1 rounded text-xs font-black"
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
              className="bg-[#0a1930] text-white px-2 py-1 rounded text-xs font-black flex items-center gap-1 border border-[#d4af37]"
            >
              <Table size={12} />{" "}
              {mode === "MATRIX" ? "CLASSEMENT" : "VUE TABLEAU"}
            </button>
            <button
              onClick={print}
              className="bg-white text-[#0a1930] px-2 py-1 rounded text-xs font-black flex items-center gap-1"
            >
              <Printer size={12} /> IMPRIMER
            </button>
            <button onClick={dl} className="text-white">
              <Download size={16} />
            </button>
          </div>
        </div>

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
            {/* POULES DE QUALIFICATION EN MODE TABLEAU (A..L) */}
            {activeQualifPoules.map((pDef) =>
              renderMatrixBlock(
                pDef.key,
                `POULE ${pDef.label}`,
                "bg-purple-100 text-purple-900",
                false
              )
            )}

            {/* PHASES FINALES EN MODE TABLEAU (8e, 1/4 A-D, 1/2 1-2, F1, F2) */}
            {FINAL_PHASE_DEFS.map((phase) => {
              if (phase.key === "QUART" && hasQuartSubPoules) {
                return QUART_POULE_DEFS.map((qDef) =>
                  renderMatrixBlock(
                    qDef.key,
                    `${qDef.title.toUpperCase()} (${getPhaseTourRangeLabel(
                      "QUART",
                      tournament.phaseConfig
                    )})`,
                    phase.matrixHeaderClass,
                    true
                  )
                );
              }
              if (phase.key === "DEMI" && hasDemiSubPoules) {
                return DEMI_POULE_DEFS.map((dDef) =>
                  renderMatrixBlock(
                    dDef.key,
                    `${dDef.title.toUpperCase()} (${getPhaseTourRangeLabel(
                      "DEMI",
                      tournament.phaseConfig
                    )})`,
                    phase.matrixHeaderClass,
                    true
                  )
                );
              }
              return renderMatrixBlock(
                phase.key,
                `${phase.label.toUpperCase()} (${getPhaseTourRangeLabel(
                  phase.key,
                  tournament.phaseConfig
                )})`,
                phase.matrixHeaderClass,
                true
              );
            })}

            {/* SUIVI GÉNÉRAL (EN MODE INDIVIDUEL) */}
            {!tournament.isTeamMode && (
              <div className="mb-8 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden break-inside-avoid">
                <div className="p-2 text-center font-black uppercase tracking-widest bg-slate-200 text-slate-800">
                  SUIVI DES RÉSULTATS (GÉNÉRAL)
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-center">
                    <thead>
                      <tr className="bg-slate-100 border-b">
                        <th className="p-2 text-left w-40">JOUEUR</th>
                        <th className="p-2 w-12 border-r">POULE</th>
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
                            const match = h.tour
                              ?.toString()
                              .match(/TOUR\s*(\d+)/i);
                            if (match) {
                              const tNum = parseInt(match[1], 10);
                              tours[tNum] = (tours[tNum] || 0) + h.score;
                            }
                          });

                          let playerPoule = "-";
                          for (const def of ALL_POULE_DEFS) {
                            if (
                              tournament.poules?.[def.key]?.includes(
                                player.playerId.toString()
                              )
                            ) {
                              playerPoule = def.label;
                              break;
                            }
                          }
                          for (const fKey of FINAL_PHASE_DISPLAY_ORDER) {
                            if (
                              tournament.poules?.[fKey]?.includes(
                                player.playerId.toString()
                              )
                            ) {
                              playerPoule = getFinalPhaseDef(fKey)?.short || fKey;
                              break;
                            }
                          }

                          return (
                            <tr
                              key={player.playerId}
                              className="hover:bg-slate-50"
                            >
                              <td className="p-2 text-left font-bold truncate border-r">
                                <span className="mr-2 text-slate-400">
                                  #{player.tourneyNumber}
                                </span>
                                {player.name}
                              </td>
                              <td className="p-2 border-r font-black text-slate-500 bg-slate-50/50">
                                {playerPoule}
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
            )}
          </div>
        ) : mode === "TEAM" && tournament.isTeamMode ? (
          <div className="divide-y bg-slate-50 print:bg-white">
            {/* PHASES FINALES ÉQUIPES (F1, F2, DEMI 1-2, QUART A-D, 8E) */}
            {activeFinalPhases.map((phase) => {
              if (phase.key === "DEMI" && hasDemiSubPoules) {
                return (
                  <div
                    key="DEMI"
                    className={`mb-4 ${phase.headerClass} print:bg-white print:text-black print:border-black`}
                  >
                    <div className="p-3 text-center font-black uppercase tracking-widest text-lg flex items-center justify-center gap-2">
                      <Trophy /> {phase.label} (2 Poules de 4)
                      <span className="text-[10px] font-bold opacity-80 bg-black/20 px-2 py-0.5 rounded-full">
                        {getPhaseTourRangeLabel("DEMI", tournament.phaseConfig)}
                      </span>
                    </div>
                    <div className="bg-slate-100 text-slate-900 p-2 space-y-3 print:bg-white">
                      {DEMI_POULE_DEFS.map((dDef) => {
                        const dRank = getTeamRanking(dDef.key);
                        if (dRank.length === 0) return null;
                        return (
                          <div
                            key={dDef.key}
                            className="bg-white rounded-xl overflow-hidden shadow-sm border border-amber-300 break-inside-avoid"
                          >
                            <div className="bg-amber-100 text-amber-900 px-3 py-1.5 text-xs font-black uppercase tracking-widest flex justify-between items-center print:bg-gray-200 print:text-black">
                              <span>{dDef.title.toUpperCase()}</span>
                              <span>{dRank.length} équipes</span>
                            </div>
                            {dRank.map((t, i) => (
                              <div
                                key={t.name}
                                className="p-3 flex items-center justify-between border-t border-slate-100"
                              >
                                <div className="flex items-center gap-3">
                                  <div
                                    className={`w-8 h-8 rounded-full flex items-center justify-center font-black text-sm ${
                                      i < 2
                                        ? "bg-amber-600 text-white"
                                        : "bg-slate-200 text-slate-600"
                                    } print:border print:text-black print:bg-white`}
                                  >
                                    {i + 1}
                                  </div>
                                  <div className="font-bold text-base text-slate-800">
                                    {t.name}
                                  </div>
                                </div>
                                <div className="text-2xl font-black text-amber-900 print:text-black">
                                  {t.score}
                                </div>
                              </div>
                            ))}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              }

              if (phase.key === "QUART" && hasQuartSubPoules) {
                return (
                  <div
                    key="QUART"
                    className={`mb-4 ${phase.headerClass} print:bg-white print:text-black print:border-black`}
                  >
                    <div className="p-3 text-center font-black uppercase tracking-widest text-lg flex items-center justify-center gap-2">
                      <Trophy /> {phase.label} (4 Poules de 4)
                      <span className="text-[10px] font-bold opacity-80 bg-black/20 px-2 py-0.5 rounded-full">
                        {getPhaseTourRangeLabel(
                          "QUART",
                          tournament.phaseConfig
                        )}
                      </span>
                    </div>
                    <div className="bg-slate-100 text-slate-900 p-2 space-y-3 print:bg-white">
                      {QUART_POULE_DEFS.map((qDef) => {
                        const qRank = getTeamRanking(qDef.key);
                        if (qRank.length === 0) return null;
                        return (
                          <div
                            key={qDef.key}
                            className="bg-white rounded-xl overflow-hidden shadow-sm border border-indigo-200 break-inside-avoid"
                          >
                            <div className="bg-indigo-100 text-indigo-900 px-3 py-1.5 text-xs font-black uppercase tracking-widest flex justify-between items-center print:bg-gray-200 print:text-black">
                              <span>QUART — POULE {qDef.label}</span>
                              <span>{qRank.length} équipes</span>
                            </div>
                            {qRank.map((t, i) => (
                              <div
                                key={t.name}
                                className="p-3 flex items-center justify-between border-t border-slate-100"
                              >
                                <div className="flex items-center gap-3">
                                  <div
                                    className={`w-8 h-8 rounded-full flex items-center justify-center font-black text-sm ${
                                      i < 2
                                        ? "bg-indigo-600 text-white"
                                        : "bg-slate-200 text-slate-600"
                                    } print:border print:text-black print:bg-white`}
                                  >
                                    {i + 1}
                                  </div>
                                  <div className="font-bold text-base text-slate-800">
                                    {t.name}
                                  </div>
                                </div>
                                <div className="text-2xl font-black text-indigo-900 print:text-black">
                                  {t.score}
                                </div>
                              </div>
                            ))}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              }

              const phaseRank = getTeamRanking(phase.key);
              if (phaseRank.length === 0) return null;
              return (
                <div
                  key={phase.key}
                  className={`mb-4 ${phase.headerClass} print:bg-white print:text-black print:border-black break-inside-avoid`}
                >
                  <div className="p-3 text-center font-black uppercase tracking-widest text-lg flex items-center justify-center gap-2">
                    {phase.key === "F" ? <Crown /> : <Trophy />} {phase.label}
                    <span className="text-[10px] font-bold opacity-80 bg-black/20 px-2 py-0.5 rounded-full">
                      {getPhaseTourRangeLabel(
                        phase.key,
                        tournament.phaseConfig
                      )}
                    </span>
                  </div>
                  {phaseRank.map((t, i) => (
                    <div
                      key={t.name}
                      className="p-4 flex items-center justify-between bg-white/10 backdrop-blur-sm border-t border-white/10 print:bg-white print:border-b"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full flex items-center justify-center font-black text-[#0a1930] bg-[#d4af37] text-xl shadow-lg border-2 border-white print:border-black print:text-black print:bg-white">
                          {i + 1}
                        </div>
                        <div>
                          <div className="font-bold text-xl text-white print:text-black">
                            {t.name}
                          </div>
                        </div>
                      </div>
                      <div className="text-3xl font-black text-[#d4af37] print:text-black">
                        {t.score}
                      </div>
                    </div>
                  ))}
                </div>
              );
            })}

            {/* GLOBAL ÉQUIPES */}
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
                  <div>
                    <div className="font-bold text-lg">{t.name}</div>
                  </div>
                </div>
                <div className="text-2xl font-black text-indigo-900 print:text-black">
                  {t.score}
                </div>
              </div>
            ))}

            {/* PAR POULE ÉQUIPES (A..L) */}
            {activeQualifPoules.map((pDef) => {
              const pouleRank = getTeamRanking(pDef.key);
              if (pouleRank.length === 0) return null;
              return (
                <div
                  key={pDef.key}
                  className="mt-4 border-t-4 border-purple-600 break-inside-avoid"
                >
                  <div className="bg-purple-100 text-purple-900 p-2 text-xs font-black uppercase text-center tracking-widest print:bg-gray-200 print:text-black">
                    POULE {pDef.label}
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
            {/* PHASES FINALES INDIVIDUEL (F1, F2, DEMI 1-2, QUART A-D, 8E) */}
            {activeFinalPhases.map((phase) => {
              if (phase.key === "DEMI" && hasDemiSubPoules) {
                return (
                  <div
                    key="DEMI"
                    className={`mb-4 ${phase.headerClass} print:bg-white print:text-black print:border-black`}
                  >
                    <div className="p-3 text-center font-black uppercase tracking-widest text-lg flex items-center justify-center gap-2">
                      <Trophy /> {phase.label} (2 Poules de 4)
                      <span className="text-[10px] font-bold opacity-80 bg-black/20 px-2 py-0.5 rounded-full">
                        {getPhaseTourRangeLabel("DEMI", tournament.phaseConfig)}
                      </span>
                    </div>
                    <div className="bg-slate-100 text-slate-900 p-2 space-y-3 print:bg-white">
                      {DEMI_POULE_DEFS.map((dDef) => {
                        const dRank = getIndividualRanking(dDef.key);
                        if (dRank.length === 0) return null;
                        return (
                          <div
                            key={dDef.key}
                            className="bg-white rounded-xl overflow-hidden shadow-sm border border-amber-300 break-inside-avoid"
                          >
                            <div className="bg-amber-100 text-amber-900 px-3 py-1.5 text-xs font-black uppercase tracking-widest flex justify-between items-center print:bg-gray-200 print:text-black">
                              <span>{dDef.title.toUpperCase()}</span>
                              <span>{dRank.length} joueurs</span>
                            </div>
                            <div className="divide-y bg-white">
                              {dRank.map((p, i, arr) =>
                                renderPlayerRow(p, i, arr.length)
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              }

              if (phase.key === "QUART" && hasQuartSubPoules) {
                return (
                  <div
                    key="QUART"
                    className={`mb-4 ${phase.headerClass} print:bg-white print:text-black print:border-black`}
                  >
                    <div className="p-3 text-center font-black uppercase tracking-widest text-lg flex items-center justify-center gap-2">
                      <Trophy /> {phase.label} (4 Poules de 4)
                      <span className="text-[10px] font-bold opacity-80 bg-black/20 px-2 py-0.5 rounded-full">
                        {getPhaseTourRangeLabel(
                          "QUART",
                          tournament.phaseConfig
                        )}
                      </span>
                    </div>
                    <div className="bg-slate-100 text-slate-900 p-2 space-y-3 print:bg-white">
                      {QUART_POULE_DEFS.map((qDef) => {
                        const qRank = getIndividualRanking(qDef.key);
                        if (qRank.length === 0) return null;
                        return (
                          <div
                            key={qDef.key}
                            className="bg-white rounded-xl overflow-hidden shadow-sm border border-indigo-200 break-inside-avoid"
                          >
                            <div className="bg-indigo-100 text-indigo-900 px-3 py-1.5 text-xs font-black uppercase tracking-widest flex justify-between items-center print:bg-gray-200 print:text-black">
                              <span>QUART — POULE {qDef.label}</span>
                              <span>{qRank.length} joueurs</span>
                            </div>
                            <div className="divide-y bg-white">
                              {qRank.map((p, i, arr) =>
                                renderPlayerRow(p, i, arr.length)
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              }

              const phaseRank = getIndividualRanking(phase.key);
              if (phaseRank.length === 0) return null;
              return (
                <div
                  key={phase.key}
                  className={`mb-4 ${phase.headerClass} print:bg-white print:text-black print:border-black break-inside-avoid`}
                >
                  <div className="p-3 text-center font-black uppercase tracking-widest text-lg flex items-center justify-center gap-2">
                    {phase.key === "F" ? <Crown /> : <Trophy />} {phase.label}
                    <span className="text-[10px] font-bold opacity-80 bg-black/20 px-2 py-0.5 rounded-full">
                      {getPhaseTourRangeLabel(
                        phase.key,
                        tournament.phaseConfig
                      )}
                    </span>
                  </div>
                  <div className="bg-white text-slate-900">
                    {phaseRank.map((p, i, arr) =>
                      renderPlayerRow(p, i, arr.length)
                    )}
                  </div>
                </div>
              );
            })}

            {/* GLOBAL INDIVIDUEL */}
            <div className="bg-indigo-900 text-white p-2 text-xs font-black uppercase text-center tracking-widest print:bg-black print:text-white">
              Classement Général
            </div>
            <div className="grid grid-cols-7 gap-2 text-sm text-center font-bold bg-slate-100 p-2 print:bg-white print:border-b">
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

            {/* PAR POULE INDIVIDUEL (A..L) */}
            {activeQualifPoules.map((pDef) => {
              const pouleRank = getIndividualRanking(pDef.key);
              if (pouleRank.length === 0) return null;
              return (
                <div
                  key={pDef.key}
                  className="mt-4 border-t-4 border-purple-600 break-inside-avoid"
                >
                  <div className="bg-purple-100 text-purple-900 p-2 text-xs font-black uppercase text-center tracking-widest print:bg-gray-200 print:text-black">
                    POULE {pDef.label}
                  </div>
                  <div className="divide-y bg-white">
                    {pouleRank.map((p, i, arr) =>
                      renderPlayerRow(p, i, arr.length)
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

const TournamentHistory = ({
  tournament,
  onUpdate,
  onEdit,
  askConfirm,
  notify,
}) => {
  const del = (id) => {
    askConfirm({
      title: "Supprimer la partie",
      message: "Voulez-vous vraiment supprimer cette partie du journal ?",
      confirmLabel: "Supprimer",
      danger: true,
      onConfirm: () => {
        onUpdate({
          ...tournament,
          games: tournament.games.filter((g) => g.id !== id),
        });
        notify("Partie supprimée.", "warning");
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
    <div className="space-y-2">
      <div className="flex justify-end">
        <button
          onClick={dl}
          className="text-xs font-bold text-[#d4af37] bg-[#0a1930] px-2 py-1 rounded"
        >
          EXPORT CSV
        </button>
      </div>
      {tournament.games.length === 0 && (
        <div className="text-center text-gray-400 py-4 italic">
          Aucun match enregistré.
        </div>
      )}
      {tournament.games.map((g) => (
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
                <span className="flex items-center gap-1">
                  <span className="font-black bg-[#0a1930] text-[#d4af37] px-1.5 rounded text-[10px] min-w-[20px] text-center">
                    #{playerNum}
                  </span>
                  <span className="font-bold text-slate-700">{playerName}</span>{" "}
                  {playerTeam && (
                    <span className="text-[9px] bg-indigo-50 text-indigo-400 px-1 rounded border border-indigo-100">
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
