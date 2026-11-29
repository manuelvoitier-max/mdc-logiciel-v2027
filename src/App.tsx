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
} from "lucide-react";

// ==============================================
// 1. CONFIGURATION & THEME (VERSION 26 - SIMULATION FINALE)
// ==============================================
const STORAGE_KEY = "mdc_app_v26_simul_finale";
const THEME = {
  bg: "bg-[#0a1930]",
  gold: "text-[#d4af37]",
  goldBorder: "border-[#d4af37]",
  goldBg: "bg-[#d4af37]",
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

const mockRegistrations = mockMembers.map(m => ({
  playerId: m.id,
  memberNumber: m.memberNumber,
  name: m.name,
  tourneyNumber: m.id,
  paid: true,
  team: null,
}));

// Sélection de 20 finalistes (les 5 premiers de chaque poule)
const finalistsIds = [
  1, 2, 3, 4, 5,       // De la poule A
  21, 22, 23, 24, 25,  // De la poule B
  41, 42, 43, 44, 45,  // De la poule C
  61, 62, 63, 64, 65   // De la poule D
];

const mockPoules = {
  A: mockMembers.slice(0, 20).map(m => m.id.toString()),
  B: mockMembers.slice(20, 40).map(m => m.id.toString()),
  C: mockMembers.slice(40, 60).map(m => m.id.toString()),
  D: mockMembers.slice(60, 80).map(m => m.id.toString()),
  F: finalistsIds.map(String) // Les 20 finalistes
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
for(let tour=1; tour<=5; tour++) {
  // 20 tables de 4 joueurs
  for(let t=0; t<20; t++) {
    const tablePlayers = [t*4+1, t*4+2, t*4+3, t*4+4]; 
    for(let h=0; h<8; h++) {
      const shuffled = [...tablePlayers].sort(() => 0.5 - Math.random());
      const scenario = scoreScenarios[Math.floor(Math.random() * scoreScenarios.length)];
      mockGames.push({
        id: gId++,
        table: `TOUR ${tour}`,
        date: "13/05/2026",
        time: "15:00",
        results: [
          { playerId: shuffled[0], score: scenario[0] },
          { playerId: shuffled[1], score: scenario[1] },
          { playerId: shuffled[2], score: scenario[2] },
        ]
      });
    }
  }
}

// PHASE 2 : 6 Tours de Finale pour les 20 qualifiés
for(let tour=6; tour<=11; tour++) {
  // 5 tables de 4 joueurs
  for(let t=0; t<5; t++) {
    const tablePlayers = [
      finalistsIds[t*4], 
      finalistsIds[t*4+1], 
      finalistsIds[t*4+2], 
      finalistsIds[t*4+3]
    ];
    for(let h=0; h<8; h++) {
      const shuffled = [...tablePlayers].sort(() => 0.5 - Math.random());
      const scenario = scoreScenarios[Math.floor(Math.random() * scoreScenarios.length)];
      mockGames.push({
        id: gId++,
        table: `TOUR ${tour}`,
        date: "13/05/2026",
        time: "18:00", // Heure de la finale
        results: [
          { playerId: shuffled[0], score: scenario[0] },
          { playerId: shuffled[1], score: scenario[1] },
          { playerId: shuffled[2], score: scenario[2] },
        ]
      });
    }
  }
}

const initialData = {
  members: mockMembers,
  tournaments: [
    {
      id: 999999,
      name: "SIMULATION 80 JOUEURS + FINALE",
      date: "13/05/2026",
      entryFee: 20,
      isTeamMode: false,
      registrations: mockRegistrations,
      teams: [],
      poules: mockPoules,
      games: mockGames,
    }
  ],
  logo: null,
};

// ==============================================
// 3. UTILITAIRES & COMPOSANTS UI
// ==============================================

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
      if (idx < dist.length) dist[idx] = parseInt(edits[idx]) || 0;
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
  autoFocusTrigger = false, // NOUVEAU PROP POUR FOCUS AUTO
}) => {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const inputRef = useRef(null);

  // EFFET POUR FOCUS AUTO
  useEffect(() => {
    if (autoFocusTrigger && inputRef.current) {
      inputRef.current.focus();
    }
  }, [autoFocusTrigger]);

  // EFFET POUR NETTOYER LA RECHERCHE QUAND LA SELECTION EST ANNULEE PAR LE PARENT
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

              // --- MODIFICATION: GESTION DES 2 PSEUDOS LORS DE L'INSCRIPTION ---
              if (mode === "GLOBAL" && p.pseudo2) {
                return (
                  <Fragment key={p.id}>
                    {/* OPTION 1 : PSEUDO PRINCIPAL */}
                    <li
                      onClick={() => {
                        onSelect(p.id, p.name);
                        setIsOpen(false);
                        setQuery(""); // REMISE A ZERO DU CHAMP DE RECHERCHE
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
                    {/* OPTION 2 : PSEUDO SECONDAIRE */}
                    <li
                      onClick={() => {
                        onSelect(p.id, p.pseudo2);
                        setIsOpen(false);
                        setQuery(""); // REMISE A ZERO DU CHAMP DE RECHERCHE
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
              // -------------------------------------------------------------

              return (
                <li
                  key={mode === "GLOBAL" ? p.id : p.playerId}
                  onClick={() => {
                    onSelect(
                      mode === "GLOBAL" ? p.id : p.playerId,
                      mode === "GLOBAL" ? p.name : null
                    );
                    setIsOpen(false);
                    setQuery(""); // REMISE A ZERO DU CHAMP DE RECHERCHE
                  }}
                  className="p-3 hover:bg-indigo-50 cursor-pointer border-b border-slate-50 flex justify-between items-center group"
                >
                  <div>
                    <span className="font-bold text-slate-700">{p.name}</span>{" "}
                    {p.pseudo2 && (
                      <span className="text-xs text-slate-400 italic">
                        ({p.pseudo2})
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
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : initialData;
  });
  const [currentTournamentId, setCurrentTournamentId] = useState(null);
  const [view, setView] = useState("HOME");

  // FONCTION DE MIGRATION POUR LA COMPATIBILITE
  useEffect(() => {
    // Vérifier si des données existent et si elles ont besoin d'être patchées
    if (data && data.tournaments) {
      const patchedTournaments = data.tournaments.map((t) => {
        // Si les matchs sont dans l'ancien format (simple objet sans tableau results)
        const patchedGames = t.games.map((g) => {
          // Si 'results' n'existe pas, c'est un vieux format, on le reconstruit si possible ou on le garde tel quel
          // Ici on assume que le format V13 est déjà utilisé ou que V8 a déjà structuré en 'results'
          // La correction principale est souvent sur l'affichage du nom de table 'TOUR X'
          return g;
        });
        return { ...t, games: patchedGames };
      });
      // Si on détecte une différence, on sauvegarde (ici c'est juste préventif)
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  const createTournament = (name, fee, isTeam) => {
    const newT = {
      id: Date.now(),
      name: name || `Tournoi ${new Date().toLocaleDateString("fr-FR")}`,
      date: new Date().toLocaleDateString("fr-FR"),
      entryFee: parseInt(fee) || 20,
      isTeamMode: isTeam,
      registrations: [],
      teams: [],
      poules: {},
      games: [],
    };
    setData((prev) => ({ ...prev, tournaments: [newT, ...prev.tournaments] }));
    setCurrentTournamentId(newT.id);
    setView("TOURNAMENT_HOME");
  };
  const deleteTournament = (id) => {
    if (confirm("Supprimer ?"))
      setData((prev) => ({
        ...prev,
        tournaments: prev.tournaments.filter((t) => t.id !== id),
      }));
  };
  const saveMember = (mData) => {
    if (mData.id) {
      setData((prev) => ({
        ...prev,
        members: prev.members.map((m) => (m.id === mData.id ? mData : m)),
      }));
    } else {
      if (
        data.members.some(
          (p) => p.memberNumber === parseInt(mData.memberNumber)
        )
      )
        return alert("Numéro pris !");
      const newM = {
        ...mData,
        id: Date.now(),
        memberNumber: parseInt(mData.memberNumber),
      };
      setData((prev) => ({ ...prev, members: [...prev.members, newM] }));
    }
  };
  const deleteMember = (id) => {
    if (confirm("Supprimer membre ?"))
      setData((prev) => ({
        ...prev,
        members: prev.members.filter((p) => p.id !== id),
      }));
  };
  const updateLogo = (file) => {
    const r = new FileReader();
    r.onloadend = () => setData((prev) => ({ ...prev, logo: r.result }));
    r.readAsDataURL(file);
  };
  const exportBackup = () => {
    const json = JSON.stringify(data);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `MDC_BACKUP_${new Date().toISOString().split("T")[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  const importBackup = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const parsed = JSON.parse(evt.target.result);
        
        // OPTION 1 : SAUVETAGE DES MEMBRES UNIQUEMENT
        if (confirm("🎯 SAUVETAGE : Voulez-vous restaurer UNIQUEMENT la base de membres ?\n\n(Cliquez sur OK pour récupérer uniquement vos joueurs et supprimer les tournois qui font planter l'application)")) {
             setData((prev) => ({
                 members: Array.isArray(parsed.members) ? parsed.members : [],
                 tournaments: [],
                 logo: parsed.logo || prev.logo
             }));
             alert("✅ Base de membres récupérée avec succès ! (" + (parsed.members ? parsed.members.length : 0) + " joueurs)");
             e.target.value = ''; // Réinitialise le bouton fichier
             return;
        }

        // OPTION 2 : TENTATIVE DE RESTAURATION COMPLÈTE
        if (confirm("⚠️ RESTAURATION COMPLÈTE : Tenter de restaurer les Membres ET les Tournois ?")) {
          const safeData = {
            members: Array.isArray(parsed.members) ? parsed.members : [],
            logo: parsed.logo || null,
            tournaments: Array.isArray(parsed.tournaments) ? parsed.tournaments.map(t => ({
              ...t,
              id: t.id || Date.now(),
              name: t.name || "Tournoi",
              entryFee: t.entryFee || 0,
              isTeamMode: !!t.isTeamMode,
              registrations: Array.isArray(t.registrations) ? t.registrations : [],
              teams: Array.isArray(t.teams) ? t.teams : [],
              poules: (typeof t.poules === 'object' && t.poules !== null && !Array.isArray(t.poules)) ? t.poules : {},
              games: Array.isArray(t.games) ? t.games.map(g => ({
                ...g,
                id: g.id || Date.now(),
                results: Array.isArray(g.results) ? g.results : []
              })) : []
            })) : []
          };

          setData(safeData);
          alert("✅ Restauration complète réussie !");
        }
      } catch (err) {
        alert("❌ Erreur fichier : Impossible de lire la sauvegarde.");
      }
      e.target.value = ''; // Réinitialise le bouton fichier
    };
    reader.readAsText(file);
  };

  if (view === "HOME")
    return (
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
      />
    );
  if (view === "MEMBERS")
    return (
      <MembersManager
        members={data.members}
        onSave={saveMember}
        onDelete={deleteMember}
        onBack={() => setView("HOME")}
      />
    );
  if (view.startsWith("TOURNAMENT") && currentTournamentId) {
    const t = data.tournaments.find((x) => x.id === currentTournamentId);
    if (!t) return setView("HOME");
    const updateTournament = (updatedT) =>
      setData((prev) => ({
        ...prev,
        tournaments: prev.tournaments.map((x) =>
          x.id === updatedT.id ? updatedT : x
        ),
      }));
    return (
      <TournamentInterface
        tournament={t}
        allMembers={data.members}
        onUpdate={updateTournament}
        onBack={() => setView("HOME")}
      />
    );
  }
  return null;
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
            <img
              src={logo || "https://via.placeholder.com/150?text=LOGO+MDC"}
              alt="Logo MDC"
              className="w-28 h-28 rounded-full border-4 border-[#d4af37] shadow-2xl object-cover bg-black"
              onError={(e) => {
                e.target.src = "https://via.placeholder.com/150?text=LOGO+MDC";
              }}
            />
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

const MembersManager = ({ members, onSave, onDelete, onBack }) => {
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
    if (!num || !pseudo)
      return alert("Le Numéro et le Pseudo Principal sont obligatoires.");
    onSave({
      id: editingId,
      memberNumber: parseInt(num),
      name: pseudo,
      pseudo2,
      lastName,
      firstName,
      address,
      email,
      phone,
    });
    resetForm();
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

const TournamentInterface = ({ tournament, allMembers, onUpdate, onBack }) => {
  const [view, setView] = useState("REGISTRATION");
  const [editingMatchId, setEditingMatchId] = useState(null);
  const registerPlayer = (memberId, teamName = null, nameOverride = null) => {
    if (tournament.registrations.some((r) => r.playerId === memberId))
      return alert("Déjà inscrit");
    const m = allMembers.find((x) => x.id === memberId);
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
    if (!name) return;
    if (tournament.teams?.includes(name)) return;
    onUpdate({ ...tournament, teams: [...(tournament.teams || []), name] });
  };
  const updatePoule = (team, poule) => {
    const newPoules = { ...tournament.poules };
    if (!newPoules[poule]) newPoules[poule] = [];
    Object.keys(newPoules).forEach((p) => {
      newPoules[p] = newPoules[p].filter((t) => t !== team);
    });
    if (poule) newPoules[poule].push(team);
    onUpdate({ ...tournament, poules: newPoules });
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
          onAddTeam={addTeam}
        />
      );
    if (view === "POULES")
      return (
        <PouleManagement tournament={tournament} onUpdatePoule={updatePoule} />
      );
    if (view === "MATCH") {
      if (editingMatchId)
        return (
          <MatchEntry
            tournament={tournament}
            onUpdate={onUpdate}
            editingMatchId={editingMatchId}
            clearEditing={() => setEditingMatchId(null)}
          />
        );
      // Toujours retourner la grille (4 joueurs) pour les nouvelles saisies, individuel comme équipe
      return <TeamMatchSheet tournament={tournament} onUpdate={onUpdate} />;
    }
    if (view === "RANKING")
      return <TournamentRanking tournament={tournament} />;
    if (view === "HISTORY")
      return (
        <TournamentHistory
          tournament={tournament}
          onUpdate={onUpdate}
          onEdit={handleEdit}
        />
      );
  };
  // MODIFICATION ICI POUR LARGIR LE CONTENEUR SUR LA VUE DE MATCH PAR EQUIPE
  const isWideView = view === "MATCH"; // S'applique désormais à tout le monde vu qu'ils partagent la même saisie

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
              <div className="text-[10px] opacity-70">Table 3 Joueurs</div>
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
        {/* L'onglet POULES est maintenant visible dans les deux modes (Individuel et Equipe) */}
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
  onAddTeam,
}) => {
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [newTeamName, setNewTeamName] = useState("");
  return (
    <div className="space-y-4">
      {isTeamMode && (
        <div className="bg-white p-4 rounded-xl shadow border-l-8 border-indigo-500">
          <h3 className="font-bold text-indigo-900 mb-2 flex items-center gap-2">
            <Briefcase size={18} /> Gestion des Équipes
          </h3>
          <div className="flex gap-2 mb-3">
            <input
              type="text"
              placeholder="Nom nouvelle équipe..."
              value={newTeamName}
              onChange={(e) => setNewTeamName(e.target.value)}
              className="flex-1 border p-2 rounded text-sm"
            />
            <button
              onClick={() => {
                onAddTeam(newTeamName);
                setNewTeamName("");
              }}
              className="bg-indigo-600 text-white px-3 py-2 rounded font-bold text-sm"
            >
              +
            </button>
          </div>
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

const PouleManagement = ({ tournament, onUpdatePoule }) => {
  const entities = useMemo(() => {
    if (tournament.isTeamMode) {
      const uniqueTeams = new Set();
      tournament.registrations.forEach((r) => {
        if (r.team) uniqueTeams.add(r.team);
      });
      if (tournament.teams) tournament.teams.forEach((t) => uniqueTeams.add(t));
      return Array.from(uniqueTeams).map(t => ({ id: t, name: t }));
    } else {
      return tournament.registrations.map(r => ({ id: r.playerId.toString(), name: r.name }));
    }
  }, [tournament]);

  const getPoule = (id) => {
    for (const [poule, entitiesIn] of Object.entries(tournament.poules || {})) {
      if (entitiesIn.includes(id)) return poule;
    }
    return "";
  };

  return (
    <div className="space-y-4">
      <div className="bg-white p-4 rounded-xl shadow border-l-8 border-purple-600">
        <h3 className="font-bold text-lg text-purple-900 mb-2 flex items-center gap-2">
          <Grid /> Répartition des Poules
        </h3>
        <p className="text-xs text-slate-500 mb-4">
          Assignez chaque {tournament.isTeamMode ? "équipe" : "joueur"} à une poule (A, B, C, D...).
        </p>
        <div className="space-y-2">
          {entities.map((entity) => (
            <div
              key={entity.id}
              className="flex items-center justify-between bg-slate-50 p-3 rounded-lg"
            >
              <span className="font-bold text-slate-700">{entity.name}</span>
              <div className="flex gap-1">
                {["A", "B", "C", "D", "F", "F2"].map((p) => {
                  const isActive = getPoule(entity.id) === p;
                  const isFinale = p === "F" || p === "F2";
                  return (
                    <button
                      key={p}
                      onClick={() => onUpdatePoule(entity.id, isActive ? null : p)}
                      className={`w-8 h-8 rounded-full font-black text-xs border transition-all ${
                        isActive
                          ? isFinale
                            ? "bg-[#d4af37] text-[#0a1930] border-[#d4af37] scale-110 shadow-lg"
                            : "bg-purple-600 text-white border-purple-600"
                          : "bg-white text-slate-400 border-slate-200"
                      }`}
                    >
                      {p}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {["F", "F2", "A", "B", "C", "D"].map((p) => {
          const entitiesIn = tournament.poules?.[p] || [];
          if (entitiesIn.length === 0) return null;
          const isFinale = p === "F" || p === "F2";
          return (
            <div
              key={p}
              className={`bg-white p-3 rounded-xl shadow-sm border ${
                isFinale ? "border-[#d4af37] col-span-2" : "border-slate-200"
              }`}
            >
              <div
                className={`text-xs font-black uppercase mb-2 border-b pb-1 ${
                  isFinale
                    ? "text-[#d4af37] flex items-center gap-2"
                    : "text-purple-600"
                }`}
              >
                {p === "F" ? (
                  <>
                    <Crown size={12} /> FINALE F1
                  </>
                ) : p === "F2" ? (
                  <>
                    <Trophy size={12} /> FINALE F2
                  </>
                ) : (
                  `Poule ${p}`
                )}
              </div>
              <ul className="text-xs space-y-1">
                {entitiesIn.map((eId) => {
                  let dName = eId;
                  if (!tournament.isTeamMode) {
                    const r = tournament.registrations.find(x => x.playerId.toString() === eId);
                    if (r) dName = r.name;
                  }
                  return (
                    <li key={eId} className="font-bold">
                      • {dName}
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const TeamMatchSheet = ({ tournament, onUpdate }) => {
  // 4 Slots for Players
  const [players, setPlayers] = useState([null, null, null, null]);
  // 8 Games x 4 Players Grid (Initialize with 8 games by default)
  // grid[gameIndex][playerIndex] = score
  const [grid, setGrid] = useState(
    Array(8)
      .fill(null)
      .map(() => [null, null, null, null])
  );
  const [activeCell, setActiveCell] = useState(null); // { r: gameIdx, c: playerIdx }
  const [tourNum, setTourNum] = useState(tournament.lastTourNum || ""); // PERSISTANCE DU TOUR
  const [nextPlayerToFocus, setNextPlayerToFocus] = useState(0); // FOCUS TRACKER

  const addGameColumn = () => {
    setGrid([...grid, [null, null, null, null]]);
  };

  const setScore = (score) => {
    if (!activeCell) return;
    const newGrid = [...grid];
    newGrid[activeCell.r][activeCell.c] = score;
    setGrid(newGrid);

    // Déplacement automatique vers la prochaine case valide du joueur
    let nextGameIdx = activeCell.r + 1;
    while (nextGameIdx < grid.length) {
      if (!isBlackedOut(activeCell.c, nextGameIdx)) {
        setActiveCell({ r: nextGameIdx, c: activeCell.c });
        return;
      }
      nextGameIdx++;
    }

    // Si plus de case, on désélectionne
    setActiveCell(null);
  };

  const isBlackedOut = (pIdx, gIdx) => {
    // Joueur 1 (index 0) ne joue pas P1 (0) et P2 (1)
    if (pIdx === 0 && (gIdx === 0 || gIdx === 1)) return true;
    // Joueur 2 (index 1) ne joue pas P3 (2) et P4 (3)
    if (pIdx === 1 && (gIdx === 2 || gIdx === 3)) return true;
    // Joueur 3 (index 2) ne joue pas P5 (4) et P6 (5)
    if (pIdx === 2 && (gIdx === 4 || gIdx === 5)) return true;
    // Joueur 4 (index 3) ne joue pas P7 (6) et P8 (7)
    if (pIdx === 3 && (gIdx === 6 || gIdx === 7)) return true;
    return false;
  };

  const validateAndSave = () => {
    // Validate Inputs
    if (players.some((p) => p === null))
      return alert("Sélectionnez les 4 joueurs du tour !");
    if (!tourNum) return alert("Veuillez saisir le numéro du tour !");

    let newGames = [];
    // Loop through each game
    for (let gIdx = 0; gIdx < grid.length; gIdx++) {
      const gameScores = grid[gIdx];
      const filledScores = gameScores
        .map((s, pIdx) => ({ playerId: players[pIdx], score: s }))
        .filter((x) => x.score !== null);

      // If line is empty, skip
      if (filledScores.length === 0) continue;

      // Rule: Exactly 3 players must play (unless logic is blacked out, but here we count filled scores)
      if (filledScores.length !== 3) {
        return alert(
          `Erreur Partie ${
            gIdx + 1
          } : Il faut exactement 3 scores (1 joueur ne joue pas).`
        );
      }

      // Rule: Balance
      let give = 0,
        take = 0;
      const sVals = filledScores.map((x) => x.score);
      sVals.forEach((x) => {
        if (x === 5) give += 2;
        if (x === 4) give += 1;
        if (x === -1) take += 1;
      });
      if (give !== take)
        return alert(
          `Erreur Partie ${
            gIdx + 1
          } : Balance incorrecte (${give} donnés / ${take} reçus).`
        );

      // Rule: Cochons checks
      if (sVals.includes(5) && sVals.filter((x) => x === -1).length !== 2)
        return alert(`Erreur Partie ${gIdx + 1} : +5 nécessite deux -1.`);
      if (sVals.includes(4) && sVals.filter((x) => x === -1).length < 1)
        return alert(`Erreur Partie ${gIdx + 1} : +4 nécessite un -1.`);

      // Create Game Object
      newGames.push({
        id: Date.now() + gIdx, // Unique ID sequence
        date: new Date().toLocaleDateString("fr-FR"),
        time: new Date().toLocaleTimeString("fr-FR", {
          hour: "2-digit",
          minute: "2-digit",
        }),
        table: `TOUR ${tourNum}`, // USE TOUR NUMBER HERE
        results: filledScores,
      });
    }

    if (newGames.length === 0) return alert("Aucune partie saisie !");

    // Save All with lastTourNum
    onUpdate({
      ...tournament,
      games: [...newGames, ...tournament.games],
      lastTourNum: tourNum,
    });

    alert(`Tour Validé ! (${newGames.length} matchs ajoutés)`);

    // Reset Grid (Scores)
    setGrid(
      Array(8)
        .fill(null)
        .map(() => [null, null, null, null])
    );

    // Reset Players (Amélioration Rapidité)
    setPlayers([null, null, null, null]);
    setNextPlayerToFocus(0); // RESET FOCUS
    setActiveCell(null); // RESET ACTIVE CELL TO HIDE BAR

    // On ne reset PAS tourNum
  };

  return (
    <div className="space-y-4">
      <div className="bg-white p-4 rounded-xl shadow border-l-8 border-indigo-600">
        <h3 className="font-bold text-indigo-900 mb-4 flex items-center gap-2">
          <Grid /> FEUILLE DE TOUR (4 Joueurs)
        </h3>

        {/* 1. PLAYER SELECTION & TOUR NUMBER */}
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
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="relative">
              <div className="text-[10px] uppercase font-bold text-slate-400 mb-1">
                Joueur {i + 1}
              </div>
              {players[i] ? (
                <div className="flex justify-between items-center bg-indigo-50 p-2 rounded border border-indigo-200 h-[46px]">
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
                  autoFocusTrigger={nextPlayerToFocus === i} // TRIGGER FOCUS
                  onSelect={(id) => {
                    const newP = [...players];
                    newP[i] = id;
                    setPlayers(newP);
                    setNextPlayerToFocus(i + 1); // MOVE TO NEXT
                  }}
                />
              )}
            </div>
          ))}
        </div>

        {/* 2. GRID ENTRY */}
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
                // Calculate row total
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

        {/* 3. SCORE PICKER */}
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

const MatchEntry = ({ tournament, onUpdate, editingMatchId, clearEditing }) => {
  // Initialisation intelligente de la table
  const initialTable = useMemo(() => {
    if (editingMatchId) {
      const m = tournament.games.find((g) => g.id === editingMatchId);
      return m ? m.table : "";
    }
    return tournament.lastTableNum ? parseInt(tournament.lastTableNum) + 1 : "";
  }, [tournament.lastTableNum, editingMatchId]);

  const [tableNum, setTableNum] = useState(initialTable);
  const [slots, setSlots] = useState([
    { playerId: null, score: null, score2: null },
    { playerId: null, score: null, score2: null },
    { playerId: null, score: null, score2: null },
  ]);
  const [error, setError] = useState(null);
  const [activeCell, setActiveCell] = useState(null); // { row: 0-2, col: 'score'|'score2' }
  const [nextPlayerToFocus, setNextPlayerToFocus] = useState(0); // FOCUS TRACKER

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
      // Si on n'édite pas, on garde la logique d'incrémentation
      if (!tableNum && tournament.lastTableNum) {
        setTableNum(parseInt(tournament.lastTableNum) + 1);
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

    // Validate Game 1
    const s1 = slots.map((x) => x.score);
    if (s1.some((x) => x === null)) return "Partie 1 Incomplète";
    const err1 = validateOneGame(s1);
    if (err1) return `Partie 1: ${err1}`;

    // Validate Game 2 (only if partially filled)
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

    // GAME 1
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

    // GAME 2 (If exists)
    const hasAnyScore2 = slots.some((x) => x.score2 !== null);
    if (hasAnyScore2 && !editingMatchId) {
      const newGame2 = {
        id: Date.now() + 1, // Ensure different ID
        time: new Date().toLocaleTimeString("fr-FR", {
          hour: "2-digit",
          minute: "2-digit",
        }),
        date: new Date().toLocaleDateString("fr-FR"),
        table: tableNum, // Same table
        results: slots.map((s) => ({ playerId: s.playerId, score: s.score2 })),
      };
      newGames = [newGame2, ...newGames];
    }

    // SAUVEGARDE AVEC MISE A JOUR DE LA DERNIERE TABLE
    onUpdate({
      ...tournament,
      games: newGames,
      lastTableNum: parseInt(tableNum), // On retient la table validée
    });

    // PREPARATION DU COUP SUIVANT (AUTO INCREMENT)
    setTableNum(parseInt(tableNum) + 1);
    setSlots([
      { playerId: null, score: null, score2: null },
      { playerId: null, score: null, score2: null },
      { playerId: null, score: null, score2: null },
    ]);
    clearEditing();
    setError(null);
    setNextPlayerToFocus(0); // RESET FOCUS SUR JOUEUR 1
    setActiveCell(null); // RESET ACTIVE CELL TO HIDE BAR
    alert(
      editingMatchId
        ? "Modifié"
        : hasAnyScore2
        ? "2 Parties Validées"
        : "Validé"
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

    // Auto-advance logic
    // Order: P1(J1)->P1(J2)->P1(J3) -> P2(J1)->P2(J2)->P2(J3) -> Done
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
        <div className="bg-amber-100 p-2 text-sm text-amber-800 flex justify-between">
          <span>Modification en cours (Partie 1 seulement)</span>
          <button onClick={clearEditing}>Annuler</button>
        </div>
      )}
      {error && (
        <div className="bg-red-100 p-2 text-red-800 text-sm font-bold">
          {error}
        </div>
      )}
      <div className="bg-white p-4 rounded-xl border-l-8 border-[#2a0a10] flex justify-between items-center">
        <h2 className="font-black text-xl">TABLE</h2>
        <input
          type="number"
          value={tableNum}
          onChange={(e) => setTableNum(e.target.value)}
          className="w-20 text-4xl font-black text-center bg-slate-100 rounded"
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
                  autoFocusTrigger={nextPlayerToFocus === i} // TRIGGER FOCUS
                  onSelect={(id) => {
                    const s = [...slots];
                    s[i].playerId = id;
                    s[i].score = null;
                    s[i].score2 = null;
                    setSlots(s);
                    setNextPlayerToFocus(i + 1); // MOVE TO NEXT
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

              // CALCULATE TOTAL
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

  // Fonction utilitaire Delta
  const getDelta = (p) => p.counts[5] * 2 + p.counts[4] - p.counts["-1"];

  const ranking = useMemo(() => {
    const stats = {};
    tournament.games.forEach((g) =>
      g.results.forEach((r) => {
        if (!stats[r.playerId]) {
          const reg = tournament.registrations.find(
            (x) => x.playerId === r.playerId
          );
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
    // TRI : SCORE puis DELTA
    return Object.values(stats).sort((a, b) => {
      if (b.totalScore !== a.totalScore) return b.totalScore - a.totalScore;
      return getDelta(b) - getDelta(a);
    });
  }, [tournament]);

  // INDIVIDUAL MODE MATRIX (GLOBAL)
  // Calcul dynamique du nombre de tours maximum
  const maxGames = useMemo(() => {
    let maxTour = 0;
    ranking.forEach(p => {
       p.history.forEach(h => {
         const match = h.tour.toString().match(/TOUR\s*(\d+)/i);
         if (match) {
           const tNum = parseInt(match[1]);
           if (tNum > maxTour) maxTour = tNum;
         }
       })
    });
    return Math.max(5, maxTour);
  }, [ranking]);

  const getTeamRanking = (filterPoule = null) => {
    const teams = {};
    ranking.forEach((p) => {
      const tName = p.team || "Sans Équipe";

      // Check Poule Filter
      if (filterPoule) {
        const teamsInPoule = tournament.poules?.[filterPoule] || [];
        if (!teamsInPoule.includes(tName)) return;
      }

      if (!teams[tName]) teams[tName] = { name: tName, score: 0, players: 0 };

      // LOGIQUE DE SCORE MODIFIEE POUR LA FINALE (RESET)
      let scoreToCount = 0;

      if (filterPoule === "F" || filterPoule === "F2") {
        // Finale Rule: Only Tours 6+
        p.history.forEach((h) => {
          const match = h.tour.toString().match(/TOUR\s*(\d+)/i);
          if (match) {
            const tNum = parseInt(match[1]);
            if (tNum >= 6) {
              scoreToCount += h.score;
            }
          }
        });
      } else {
        // Default: All scores
        scoreToCount = p.totalScore;
      }

      teams[tName].score += scoreToCount;
      teams[tName].players += 1;
    });
    return Object.values(teams).sort((a, b) => b.score - a.score);
  };

  const getIndividualRanking = (filterPoule = null) => {
    let players = ranking;
    if (filterPoule) {
      const idsInPoule = tournament.poules?.[filterPoule] || [];
      players = players.filter((p) =>
        idsInPoule.includes(p.playerId.toString())
      );
    }

    return players
      .map((p) => {
        let scoreToCount = p.totalScore;
        if (filterPoule === "F" || filterPoule === "F2") {
          scoreToCount = 0;
          p.history.forEach((h) => {
            const match = h.tour.toString().match(/TOUR\s*(\d+)/i);
            if (match) {
              const tNum = parseInt(match[1]);
              if (tNum >= 6) {
                scoreToCount += h.score;
              }
            }
          });
        }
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
            <div className="font-bold text-slate-500 mb-2 uppercase tracking-wide">
              Détail des scores (Tour par Tour)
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

  // Calculate total cochons (-1) given in the tournament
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
              onClick={() => setMode("MATRIX")}
              className="bg-[#0a1930] text-white px-2 py-1 rounded text-xs font-black flex items-center gap-1 border border-[#d4af37]"
            >
              <Table size={12} /> VUE TABLEAU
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

        {/* Header impression */}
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

        {/* Total Cochons Given Display */}
        {!tournament.isTeamMode || mode !== "TEAM" ? (
          <div className="p-2 bg-red-50 border-b border-red-100 text-center">
            <span className="text-xs font-bold text-red-800 uppercase tracking-wider">
              Total Cochons Distribués : {totalCochonsGiven} 🐷
            </span>
          </div>
        ) : null}

        {mode === "MATRIX" ? (
          <div className="p-4 bg-slate-50 min-h-screen">
            {tournament.isTeamMode ? (
              // TEAM MODE MATRIX (POULES)
              ["A", "B", "C", "D", "F", "F2"].map((poule) => {
                // Filter players in this poule
                const pouleTeams = tournament.poules?.[poule] || [];
                if (pouleTeams.length === 0) return null;

                // Get all players that belong to these teams
                const poulePlayers = ranking.filter((p) =>
                  pouleTeams.includes(p.team)
                );
                if (poulePlayers.length === 0) return null;

                // Sort by registration order (tourneyNumber)
                poulePlayers.sort((a, b) => a.tourneyNumber - b.tourneyNumber);

                // Determine max tour number dynamically for this poule
                let maxTourP = 5;
                poulePlayers.forEach((p) => {
                  p.history.forEach((h) => {
                    const match = h.tour.toString().match(/TOUR\s*(\d+)/i);
                    if (match) {
                      const t = parseInt(match[1]);
                      if (t > maxTourP) maxTourP = t;
                    }
                  });
                });
                const tourColumns = Array.from(
                  { length: maxTourP },
                  (_, i) => i + 1
                );

                return (
                  <div
                    key={poule}
                    className="mb-8 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden break-inside-avoid"
                  >
                    <div
                      className={`p-2 text-center font-black uppercase tracking-widest ${
                        poule === "F" || poule === "F2"
                          ? "bg-[#d4af37] text-[#0a1930]"
                          : "bg-purple-100 text-purple-900"
                      }`}
                    >
                      {poule === "F"
                        ? "FINALE F1 (RESET T6+)"
                        : poule === "F2"
                        ? "FINALE F2 (RESET T6+)"
                        : `POULE ${poule}`}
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
                          {poulePlayers.map((player) => {
                            // Calculate scores per tour
                            const tours = {};
                            player.history.forEach((h) => {
                              const match = h.tour
                                .toString()
                                .match(/TOUR\s*(\d+)/i);
                              if (match) {
                                const tNum = parseInt(match[1]);
                                tours[tNum] = (tours[tNum] || 0) + h.score;
                              }
                            });

                            // CALCUL TOTAL (SPECIAL FINALE)
                            let displayTotal = player.totalScore;
                            if (poule === "F" || poule === "F2") {
                              displayTotal = 0;
                              player.history.forEach((h) => {
                                const match = h.tour
                                  .toString()
                                  .match(/TOUR\s*(\d+)/i);
                                if (match) {
                                  const tNum = parseInt(match[1]);
                                  if (tNum >= 6)
                                    displayTotal += h.score;
                                }
                              });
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
                                  <div className="text-[9px] text-slate-400">
                                    {player.team}
                                  </div>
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
              })
            ) : (
              // INDIVIDUAL MODE MATRIX (GLOBAL & POULES)
              <>
                {["A", "B", "C", "D", "F", "F2"].map((poule) => {
                  const idsInPoule = tournament.poules?.[poule] || [];
                  if (idsInPoule.length === 0) return null;

                  const poulePlayers = ranking.filter((p) =>
                    idsInPoule.includes(p.playerId.toString())
                  );
                  if (poulePlayers.length === 0) return null;

                  poulePlayers.sort(
                    (a, b) => a.tourneyNumber - b.tourneyNumber
                  );

                  let pMax = 5;
                  poulePlayers.forEach((p) => {
                    p.history.forEach((h) => {
                      const match = h.tour.toString().match(/TOUR\s*(\d+)/i);
                      if (match) {
                        const t = parseInt(match[1]);
                        if (t > pMax) pMax = t;
                      }
                    });
                  });
                  const tourColumns = Array.from(
                    { length: pMax },
                    (_, i) => i + 1
                  );

                  return (
                    <div
                      key={poule}
                      className="mb-8 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden break-inside-avoid"
                    >
                      <div
                        className={`p-2 text-center font-black uppercase tracking-widest ${
                          poule === "F" || poule === "F2"
                            ? "bg-[#d4af37] text-[#0a1930]"
                            : "bg-purple-100 text-purple-900"
                        }`}
                      >
                        {poule === "F"
                          ? "FINALE F1 (RESET T6+)"
                          : poule === "F2"
                          ? "FINALE F2 (RESET T6+)"
                          : `POULE ${poule}`}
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
                            {poulePlayers.map((player) => {
                              const tours = {};
                              player.history.forEach((h) => {
                                const match = h.tour
                                  .toString()
                                  .match(/TOUR\s*(\d+)/i);
                                if (match) {
                                  const tNum = parseInt(match[1]);
                                  tours[tNum] = (tours[tNum] || 0) + h.score;
                                }
                              });

                              let displayTotal = player.totalScore;
                              if (poule === "F" || poule === "F2") {
                                displayTotal = 0;
                                player.history.forEach((h) => {
                                  const match = h.tour
                                    .toString()
                                    .match(/TOUR\s*(\d+)/i);
                                  if (match) {
                                    const tNum = parseInt(match[1]);
                                    if (tNum >= 6)
                                      displayTotal += h.score;
                                  }
                                });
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
                })}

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
                          {Array.from(
                            { length: maxGames },
                            (_, i) => i + 1
                          ).map((t) => (
                            <th key={t} className="p-2 w-10">
                              T{t}
                            </th>
                          ))}
                          <th className="p-2 w-16 bg-slate-200">TOTAL</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y">
                        {ranking
                          .sort((a, b) => a.tourneyNumber - b.tourneyNumber)
                          .map((player) => {
                            const tours = {};
                            player.history.forEach((h) => {
                              const match = h.tour
                                .toString()
                                .match(/TOUR\s*(\d+)/i);
                              if (match) {
                                const tNum = parseInt(match[1]);
                                tours[tNum] = (tours[tNum] || 0) + h.score;
                              }
                            });
                            
                            let playerPoule = "-";
                            for (const [pouleName, entities] of Object.entries(tournament.poules || {})) {
                              if (entities.includes(player.playerId.toString())) {
                                playerPoule = pouleName;
                                // F écrase la lettre de poule de base si on le trouve (puisque F est après)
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
              </>
            )}
          </div>
        ) : mode === "TEAM" && tournament.isTeamMode ? (
          <div className="divide-y bg-slate-50 print:bg-white">
            {/* FINALE F1 */}
            {getTeamRanking("F").length > 0 && (
              <div className="mb-4 bg-[#0a1930] text-[#d4af37] border-b-4 border-[#d4af37] print:bg-white print:text-black print:border-black">
                <div className="p-3 text-center font-black uppercase tracking-widest text-lg flex items-center justify-center gap-2">
                  <Crown /> FINALE F1
                </div>
                {getTeamRanking("F").map((t, i) => (
                  <div
                    key={t.name}
                    className="p-4 flex items-center justify-between bg-white/10 backdrop-blur-sm print:bg-white print:border-b"
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center font-black text-[#0a1930] bg-[#d4af37] text-xl shadow-lg border-2 border-white print:border-black print:text-black print:bg-white`}
                      >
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
            )}

            {/* FINALE F2 */}
            {getTeamRanking("F2").length > 0 && (
              <div className="mb-4 bg-[#0a1930] text-[#d4af37] border-b-4 border-[#d4af37] print:bg-white print:text-black print:border-black">
                <div className="p-3 text-center font-black uppercase tracking-widest text-lg flex items-center justify-center gap-2">
                  <Trophy /> FINALE F2
                </div>
                {getTeamRanking("F2").map((t, i) => (
                  <div
                    key={t.name}
                    className="p-4 flex items-center justify-between bg-white/10 backdrop-blur-sm print:bg-white print:border-b"
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center font-black text-[#0a1930] bg-[#d4af37] text-xl shadow-lg border-2 border-white print:border-black print:text-black print:bg-white`}
                      >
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
            )}

            {/* GLOBAL */}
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

            {/* PAR POULE */}
            {["A", "B", "C", "D"].map((p) => {
              const pouleRank = getTeamRanking(p);
              if (pouleRank.length === 0) return null;
              return (
                <div
                  key={p}
                  className="mt-4 border-t-4 border-purple-600 break-inside-avoid"
                >
                  <div className="bg-purple-100 text-purple-900 p-2 text-xs font-black uppercase text-center tracking-widest print:bg-gray-200 print:text-black">
                    POULE {p}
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
            {/* FINALE F1 */}
            {getIndividualRanking("F").length > 0 && (
              <div className="mb-4 bg-[#0a1930] text-[#d4af37] border-b-4 border-[#d4af37] print:bg-white print:text-black print:border-black">
                <div className="p-3 text-center font-black uppercase tracking-widest text-lg flex items-center justify-center gap-2">
                  <Crown /> FINALE F1
                </div>
                <div className="bg-white">
                  {getIndividualRanking("F").map((p, i, arr) =>
                    renderPlayerRow(p, i, arr.length)
                  )}
                </div>
              </div>
            )}

            {/* FINALE F2 */}
            {getIndividualRanking("F2").length > 0 && (
              <div className="mb-4 bg-[#0a1930] text-[#d4af37] border-b-4 border-[#d4af37] print:bg-white print:text-black print:border-black">
                <div className="p-3 text-center font-black uppercase tracking-widest text-lg flex items-center justify-center gap-2">
                  <Trophy /> FINALE F2
                </div>
                <div className="bg-white">
                  {getIndividualRanking("F2").map((p, i, arr) =>
                    renderPlayerRow(p, i, arr.length)
                  )}
                </div>
              </div>
            )}

            {/* GLOBAL */}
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

            {/* PAR POULE */}
            {["A", "B", "C", "D"].map((poule) => {
              const pouleRank = getIndividualRanking(poule);
              if (pouleRank.length === 0) return null;
              return (
                <div
                  key={poule}
                  className="mt-4 border-t-4 border-purple-600 break-inside-avoid"
                >
                  <div className="bg-purple-100 text-purple-900 p-2 text-xs font-black uppercase text-center tracking-widest print:bg-gray-200 print:text-black">
                    POULE {poule}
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

const TournamentHistory = ({ tournament, onUpdate, onEdit }) => {
  const del = (id) => {
    if (confirm("Supprimer ?"))
      onUpdate({
        ...tournament,
        games: tournament.games.filter((g) => g.id !== id),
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
