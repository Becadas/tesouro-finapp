import React, { useState, useEffect, useReducer, useMemo, useRef } from 'react';
import {
  Home, ArrowLeftRight, Target, PiggyBank, BarChart3, Settings as SettingsIcon,
  Plus, Search, Filter, Calendar, TrendingUp, TrendingDown, Wallet, CreditCard,
  Banknote, Smartphone, ShoppingBag, UtensilsCrossed, Car, Heart, Home as HomeIcon,
  Gamepad2, GraduationCap, Plane, Coffee, Shirt, Zap, Phone, Briefcase, Gift,
  HelpCircle, X, Edit3, Trash2, Check, AlertCircle, ChevronRight, Flame, Sparkles,
  ArrowUpRight, ArrowDownRight, Eye, EyeOff, MoreVertical, RefreshCw, PieChart as PieChartIcon,
  Repeat, Lightbulb, ShieldCheck, Bell, Moon, Sun, ChevronLeft, DollarSign, Tag,
  Download, Upload, Save
} from 'lucide-react';
import {
  PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis,
  Tooltip, LineChart, Line, CartesianGrid, Area, AreaChart, Legend
} from 'recharts';

/* =========================================================
   FONTES E ESTILOS GLOBAIS
   ========================================================= */
const FONT_LINK = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;0,9..144,500;0,9..144,600;0,9..144,700;1,9..144,400&family=Manrope:wght@300;400;500;600;700;800&display=swap');

* { -webkit-tap-highlight-color: transparent; }
.font-display { font-family: 'Fraunces', Georgia, serif; font-feature-settings: 'ss01','ss02'; letter-spacing: -0.02em; }
.font-body { font-family: 'Manrope', system-ui, sans-serif; }
.tabular { font-variant-numeric: tabular-nums; }

@keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
@keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
@keyframes scaleIn { from { opacity: 0; transform: scale(0.96); } to { opacity: 1; transform: scale(1); } }
@keyframes shimmer { 0% { background-position: -1000px 0; } 100% { background-position: 1000px 0; } }
.fade-in { animation: fadeIn 0.4s ease-out; }
.slide-up { animation: slideUp 0.4s ease-out; }
.scale-in { animation: scaleIn 0.2s ease-out; }
.stagger > * { animation: fadeIn 0.5s ease-out backwards; }
.stagger > *:nth-child(1) { animation-delay: 0.05s; }
.stagger > *:nth-child(2) { animation-delay: 0.10s; }
.stagger > *:nth-child(3) { animation-delay: 0.15s; }
.stagger > *:nth-child(4) { animation-delay: 0.20s; }
.stagger > *:nth-child(5) { animation-delay: 0.25s; }
.stagger > *:nth-child(6) { animation-delay: 0.30s; }

/* Scrollbar refinada */
::-webkit-scrollbar { width: 8px; height: 8px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: rgba(245,241,232,0.08); border-radius: 4px; }
::-webkit-scrollbar-thumb:hover { background: rgba(245,241,232,0.15); }
`;

/* =========================================================
   PALETA E DESIGN TOKENS
   ========================================================= */
const T = {
  bg: '#0d0d0c',
  bgAlt: '#131310',
  card: '#1a1917',
  cardHover: '#22211e',
  border: '#2a2925',
  borderLight: '#3a3935',
  text: '#f5f1e8',
  textDim: '#9a958a',
  textFaint: '#5a564f',
  accent: '#c8e87c',       // Chartreuse vibrante
  accentDark: '#a3c454',
  income: '#86c46a',       // Verde sage
  expense: '#e8845c',      // Coral quente
  warning: '#e8c46a',      // Âmbar
  info: '#7cb8e8',         // Azul suave
};

/* =========================================================
   CATEGORIAS PADRÃO
   ========================================================= */
const ICON_MAP = {
  shopping: ShoppingBag, food: UtensilsCrossed, transport: Car, health: Heart,
  home: HomeIcon, leisure: Gamepad2, education: GraduationCap, travel: Plane,
  cafe: Coffee, clothes: Shirt, bills: Zap, phone: Phone, work: Briefcase,
  gift: Gift, card: CreditCard, cash: Banknote, bank: Wallet, pix: Smartphone,
  other: HelpCircle,
};

const DEFAULT_CATEGORIES = [
  // Despesas
  { id: 'cat-food',     name: 'Alimentação',   icon: 'food',       color: '#e8845c', type: 'expense' },
  { id: 'cat-transport',name: 'Transporte',    icon: 'transport',  color: '#7cb8e8', type: 'expense' },
  { id: 'cat-home',     name: 'Moradia',       icon: 'home',       color: '#c8a87c', type: 'expense' },
  { id: 'cat-bills',    name: 'Contas',        icon: 'bills',      color: '#e8c46a', type: 'expense' },
  { id: 'cat-health',   name: 'Saúde',         icon: 'health',     color: '#e87c9c', type: 'expense' },
  { id: 'cat-leisure',  name: 'Lazer',         icon: 'leisure',    color: '#b884e8', type: 'expense' },
  { id: 'cat-shopping', name: 'Compras',       icon: 'shopping',   color: '#e8b87c', type: 'expense' },
  { id: 'cat-cafe',     name: 'Restaurantes',  icon: 'cafe',       color: '#d49566', type: 'expense' },
  { id: 'cat-education',name: 'Educação',      icon: 'education',  color: '#7ce8c4', type: 'expense' },
  { id: 'cat-clothes',  name: 'Vestuário',     icon: 'clothes',    color: '#c8e87c', type: 'expense' },
  { id: 'cat-travel',   name: 'Viagem',        icon: 'travel',     color: '#84d4e8', type: 'expense' },
  { id: 'cat-phone',    name: 'Telefone',      icon: 'phone',      color: '#a4a4e8', type: 'expense' },
  { id: 'cat-other-e',  name: 'Outros',        icon: 'other',      color: '#9a958a', type: 'expense' },
  // Receitas
  { id: 'cat-salary',   name: 'Salário',       icon: 'work',       color: '#86c46a', type: 'income' },
  { id: 'cat-freelance',name: 'Freelance',     icon: 'briefcase',  color: '#7ccfa4', type: 'income' },
  { id: 'cat-gift',     name: 'Presente',      icon: 'gift',       color: '#e8b8c4', type: 'income' },
  { id: 'cat-other-i',  name: 'Outros',        icon: 'other',      color: '#9a958a', type: 'income' },
];

/* =========================================================
   DADOS INICIAIS DE EXEMPLO (BRASIL)
   ========================================================= */
const today = new Date();
const ymd = (d) => d.toISOString().slice(0, 10);
const daysAgo = (n) => { const d = new Date(today); d.setDate(d.getDate() - n); return ymd(d); };

// Sem dados de exemplo - usuario começa do zero pelo onboarding
const SAMPLE_ACCOUNTS = [];
const SAMPLE_TRANSACTIONS = [];
const SAMPLE_BUDGETS = [];
const SAMPLE_GOALS = [];

/* =========================================================
   HELPERS
   ========================================================= */
const formatBRL = (n) => {
  if (n === null || n === undefined || isNaN(n)) return 'R$ 0,00';
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(n);
};
const formatBRLShort = (n) => {
  if (Math.abs(n) >= 1000) return 'R$ ' + (n / 1000).toFixed(1).replace('.', ',') + 'k';
  return formatBRL(n);
};
// Para uso em cards apertados: abrevia só valores muito grandes (>= 100 mil)
const formatBRLCompact = (n) => {
  const abs = Math.abs(n);
  const sign = n < 0 ? '-' : '';
  if (abs >= 1_000_000) return sign + 'R$ ' + (abs / 1_000_000).toFixed(2).replace('.', ',') + ' mi';
  if (abs >= 100_000)   return sign + 'R$ ' + (abs / 1_000).toFixed(1).replace('.', ',') + ' mil';
  return formatBRL(n);
};
const formatDate = (dateStr) => {
  const d = new Date(dateStr + 'T12:00:00');
  return d.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' });
};
const formatDateLong = (dateStr) => {
  const d = new Date(dateStr + 'T12:00:00');
  return d.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });
};
const monthName = (date) => date.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
const inMonth = (dateStr, refDate) => {
  const d = new Date(dateStr + 'T12:00:00');
  return d.getMonth() === refDate.getMonth() && d.getFullYear() === refDate.getFullYear();
};
const uid = () => Math.random().toString(36).slice(2, 10);

/* =========================================================
   STORAGE LAYER
   ========================================================= */
const STORAGE_KEY = 'finapp-state-v1';

const loadState = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) return JSON.parse(data);
  } catch { /* sem dado salvo, ok */ }
  return null;
};

const saveState = (state) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) { console.error('Erro ao salvar:', e); }
};

/* =========================================================
   REDUCER
   ========================================================= */
const initialState = {
  transactions: SAMPLE_TRANSACTIONS,
  accounts: SAMPLE_ACCOUNTS,
  categories: DEFAULT_CATEGORIES,
  budgets: SAMPLE_BUDGETS,
  goals: SAMPLE_GOALS,
  emergencyTarget: 6, // meses de despesas
  userName: '',
  onboardingDone: false,
};

function reducer(state, action) {
  switch (action.type) {
    case 'HYDRATE': return { ...state, ...action.payload };
    case 'ADD_TRANSACTION': return { ...state, transactions: [{ ...action.payload, id: uid() }, ...state.transactions] };
    case 'UPDATE_TRANSACTION': return { ...state, transactions: state.transactions.map(t => t.id === action.payload.id ? action.payload : t) };
    case 'DELETE_TRANSACTION': return { ...state, transactions: state.transactions.filter(t => t.id !== action.payload) };
    case 'ADD_ACCOUNT': return { ...state, accounts: [...state.accounts, { ...action.payload, id: uid() }] };
    case 'UPDATE_ACCOUNT': return { ...state, accounts: state.accounts.map(a => a.id === action.payload.id ? action.payload : a) };
    case 'DELETE_ACCOUNT': return { ...state, accounts: state.accounts.filter(a => a.id !== action.payload) };
    case 'SET_BUDGET': {
      const exists = state.budgets.find(b => b.categoryId === action.payload.categoryId);
      if (exists) return { ...state, budgets: state.budgets.map(b => b.categoryId === action.payload.categoryId ? action.payload : b) };
      return { ...state, budgets: [...state.budgets, action.payload] };
    }
    case 'DELETE_BUDGET': return { ...state, budgets: state.budgets.filter(b => b.categoryId !== action.payload) };
    case 'ADD_GOAL': return { ...state, goals: [...state.goals, { ...action.payload, id: uid() }] };
    case 'UPDATE_GOAL': return { ...state, goals: state.goals.map(g => g.id === action.payload.id ? action.payload : g) };
    case 'DELETE_GOAL': return { ...state, goals: state.goals.filter(g => g.id !== action.payload) };
    case 'ADD_CATEGORY': return { ...state, categories: [...state.categories, { ...action.payload, id: uid() }] };
    case 'DELETE_CATEGORY': return { ...state, categories: state.categories.filter(c => c.id !== action.payload) };
    case 'RESET': return initialState;
    case 'FINISH_ONBOARDING': return {
      ...initialState,
      userName: action.payload.userName,
      accounts: action.payload.accounts,
      onboardingDone: true,
    };
    default: return state;
  }
}

/* =========================================================
   APP PRINCIPAL
   ========================================================= */
export default function App() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [tab, setTab] = useState('dashboard');
  const [loaded, setLoaded] = useState(false);
  const [hideBalance, setHideBalance] = useState(false);
  const [refDate, setRefDate] = useState(new Date());
  const [quickAdd, setQuickAdd] = useState(null);
  const firstSave = useRef(true);

  // Carrega do storage na montagem
  useEffect(() => {
    const saved = loadState();
    if (saved) dispatch({ type: 'HYDRATE', payload: saved });
    setLoaded(true);
  }, []);

  // Persiste alterações (ignora 1ª render)
  useEffect(() => {
    if (!loaded) return;
    if (firstSave.current) { firstSave.current = false; return; }
    const t = setTimeout(() => saveState(state), 400);
    return () => clearTimeout(t);
  }, [state, loaded]);

  const tabs = [
    { id: 'dashboard',    label: 'Início',      icon: Home },
    { id: 'transactions', label: 'Transações',  icon: ArrowLeftRight },
    { id: 'budgets',      label: 'Orçamento',   icon: Target },
    { id: 'goals',        label: 'Metas',       icon: PiggyBank },
    { id: 'reports',      label: 'Relatórios',  icon: BarChart3 },
    { id: 'settings',     label: 'Ajustes',     icon: SettingsIcon },
  ];

  if (!loaded) {
    return (
      <div className="min-h-screen flex items-center justify-center font-body" style={{ background: T.bg, color: T.text }}>
        <style>{FONT_LINK}</style>
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-full border-2 animate-spin" style={{ borderColor: T.border, borderTopColor: T.accent }} />
          <p className="text-sm" style={{ color: T.textDim }}>Carregando seus dados…</p>
        </div>
      </div>
    );
  }

  if (!state.onboardingDone) {
    return <Onboarding dispatch={dispatch} />;
  }

  const sharedProps = { state, dispatch, hideBalance, setHideBalance, refDate, setRefDate, openAdd: (d) => setQuickAdd(d || {}) };

  return (
    <div className="min-h-screen font-body" style={{ background: T.bg, color: T.text }}>
      <style>{FONT_LINK}</style>

      {/* Layout: sidebar desktop + bottom nav mobile */}
      <div className="flex min-h-screen">
        {/* SIDEBAR DESKTOP */}
        <aside className="hidden md:flex flex-col w-64 border-r p-6 sticky top-0 h-screen" style={{ borderColor: T.border, background: T.bgAlt }}>
          <div className="mb-10 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: T.accent }}>
              <span className="font-display font-bold text-xl" style={{ color: T.bg }}>$</span>
            </div>
            <div>
              <h1 className="font-display text-xl font-semibold leading-none">Tesouro</h1>
              <p className="text-xs mt-1" style={{ color: T.textDim }}>finanças pessoais</p>
            </div>
          </div>

          <nav className="flex flex-col gap-1">
            {tabs.map(t => {
              const Ico = t.icon; const active = tab === t.id;
              return (
                <button key={t.id} onClick={() => setTab(t.id)}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all"
                  style={{
                    background: active ? T.card : 'transparent',
                    color: active ? T.text : T.textDim,
                    fontWeight: active ? 600 : 500,
                  }}
                  onMouseEnter={e => !active && (e.currentTarget.style.background = T.card)}
                  onMouseLeave={e => !active && (e.currentTarget.style.background = 'transparent')}
                >
                  <Ico size={18} strokeWidth={active ? 2.2 : 1.8} />
                  {t.label}
                  {active && <ChevronRight size={14} className="ml-auto" />}
                </button>
              );
            })}
          </nav>

          <div className="mt-auto pt-6 border-t" style={{ borderColor: T.border }}>
            <button onClick={() => setQuickAdd({})}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm transition-transform hover:scale-[1.02]"
              style={{ background: T.accent, color: T.bg }}>
              <Plus size={18} strokeWidth={2.5} /> Nova transação
            </button>
            <p className="text-[11px] mt-4 text-center" style={{ color: T.textFaint }}>v1.0 · feito com ☕</p>
          </div>
        </aside>

        {/* CONTEÚDO */}
        <main className="flex-1 min-w-0 pb-24 md:pb-8 pt-[env(safe-area-inset-top)] md:pt-0">
          {tab === 'dashboard'    && <Dashboard {...sharedProps} setTab={setTab} />}
          {tab === 'transactions' && <Transactions {...sharedProps} />}
          {tab === 'budgets'      && <Budgets {...sharedProps} />}
          {tab === 'goals'        && <Goals {...sharedProps} />}
          {tab === 'reports'      && <Reports {...sharedProps} />}
          {tab === 'settings'     && <Settings {...sharedProps} />}
        </main>
      </div>

      {/* BOTTOM NAV MOBILE */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 border-t backdrop-blur-xl z-30 pb-[env(safe-area-inset-bottom)]"
        style={{ borderColor: T.border, background: 'rgba(13,13,12,0.92)' }}>
        <div className="flex justify-around items-center px-0.5 py-2">
          {tabs.map(t => {
            const Ico = t.icon; const active = tab === t.id;
            return (
              <button key={t.id} onClick={() => setTab(t.id)}
                className="flex flex-col items-center gap-1 px-1 py-1.5 rounded-lg transition-all flex-1 min-w-0">
                <Ico size={19} strokeWidth={active ? 2.4 : 1.8} style={{ color: active ? T.accent : T.textDim }} />
                <span className="text-[9px] font-medium truncate max-w-full" style={{ color: active ? T.text : T.textDim }}>{t.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* FAB MOBILE */}
      <button onClick={() => setQuickAdd({})}
        className="md:hidden fixed bottom-[calc(5rem+env(safe-area-inset-bottom))] right-5 w-14 h-14 rounded-full flex items-center justify-center shadow-2xl z-30 active:scale-95 transition-transform"
        style={{ background: T.accent, boxShadow: '0 10px 30px rgba(200,232,124,0.35)' }}>
        <Plus size={26} strokeWidth={2.5} style={{ color: T.bg }} />
      </button>

      {/* QUICK ADD MODAL */}
      {quickAdd && <TransactionModal initial={quickAdd} state={state} dispatch={dispatch} onClose={() => setQuickAdd(null)} />}
    </div>
  );
}

/* =========================================================
   DASHBOARD
   ========================================================= */
function Dashboard({ state, dispatch, hideBalance, setHideBalance, refDate, setRefDate, openAdd, setTab }) {
  const { transactions, accounts, categories, budgets, goals } = state;

  const monthTx = useMemo(() => transactions.filter(t => inMonth(t.date, refDate)), [transactions, refDate]);
  const income  = useMemo(() => monthTx.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0), [monthTx]);
  const expense = useMemo(() => monthTx.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0), [monthTx]);
  const totalBalance = useMemo(() =>
    accounts.filter(a => a.type !== 'credit').reduce((s, a) => s + (a.balance || 0), 0)
  , [accounts]);
  const totalInvoice = useMemo(() =>
    accounts.filter(a => a.type === 'credit').reduce((s, a) => s + (a.invoice || 0), 0)
  , [accounts]);

  // Insights
  const insights = useMemo(() => generateInsights(transactions, categories, budgets, refDate), [transactions, categories, budgets, refDate]);

  // Top categorias do mês
  const topCategories = useMemo(() => {
    const map = {};
    monthTx.filter(t => t.type === 'expense').forEach(t => {
      map[t.categoryId] = (map[t.categoryId] || 0) + t.amount;
    });
    return Object.entries(map)
      .map(([id, val]) => ({ category: categories.find(c => c.id === id), value: val }))
      .filter(x => x.category)
      .sort((a, b) => b.value - a.value)
      .slice(0, 5);
  }, [monthTx, categories]);

  // Streak: dias consecutivos sem estourar nenhum orçamento (até hoje)
  const streak = useMemo(() => calcStreak(transactions, budgets, categories), [transactions, budgets, categories]);

  // Reserva de emergência
  const avgMonthExpense = useMemo(() => {
    const last3 = [0, 1, 2].map(off => {
      const d = new Date(); d.setMonth(d.getMonth() - off);
      return transactions.filter(t => t.type === 'expense' && inMonth(t.date, d)).reduce((s, t) => s + t.amount, 0);
    });
    const valid = last3.filter(v => v > 0);
    return valid.length ? valid.reduce((a, b) => a + b, 0) / valid.length : 0;
  }, [transactions]);
  const monthsCovered = avgMonthExpense > 0 ? totalBalance / avgMonthExpense : 0;

  // Mini gráfico dos últimos 6 meses
  const sixMonthsData = useMemo(() => {
    const arr = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date(); d.setMonth(d.getMonth() - i); d.setDate(1);
      const inc = transactions.filter(t => t.type === 'income'  && inMonth(t.date, d)).reduce((s, t) => s + t.amount, 0);
      const exp = transactions.filter(t => t.type === 'expense' && inMonth(t.date, d)).reduce((s, t) => s + t.amount, 0);
      arr.push({ month: d.toLocaleDateString('pt-BR', { month: 'short' }).replace('.', ''), receitas: inc, despesas: exp });
    }
    return arr;
  }, [transactions]);

  const recent = transactions.slice(0, 5);
  const balance = income - expense;

  return (
    <div className="p-5 md:p-10 max-w-7xl mx-auto fade-in">
      {/* Header */}
      <header className="flex items-start justify-between mb-8">
        <div>
          <p className="text-sm" style={{ color: T.textDim }}>{saudacao()}{state.userName ? `, ${state.userName}` : ''}</p>
          <h2 className="font-display text-3xl md:text-4xl mt-1">Sua visão geral</h2>
        </div>
        <button onClick={() => setHideBalance(!hideBalance)}
          className="p-2.5 rounded-xl transition-colors" style={{ background: T.card }}>
          {hideBalance ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </header>

      {/* CARD HERO – SALDO */}
      <div className="rounded-3xl p-6 md:p-8 mb-6 relative overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${T.card} 0%, ${T.bgAlt} 100%)`, border: `1px solid ${T.border}` }}>
        <div className="absolute -right-10 -top-10 w-48 h-48 rounded-full opacity-10 blur-3xl" style={{ background: T.accent }} />
        <div className="relative">
          <div className="flex items-center gap-2 mb-2">
            <Wallet size={14} style={{ color: T.textDim }} />
            <p className="text-xs uppercase tracking-wider" style={{ color: T.textDim }}>Saldo total · {monthName(refDate)}</p>
          </div>
          <h1 className="font-display tabular text-5xl md:text-7xl font-light leading-none mb-1">
            {hideBalance ? '••••••' : formatBRL(totalBalance)}
          </h1>
          <div className="flex flex-wrap gap-x-6 gap-y-2 mt-6">
            <Metric label="Receitas" value={income} color={T.income} hide={hideBalance} icon={ArrowDownRight} />
            <Metric label="Despesas" value={expense} color={T.expense} hide={hideBalance} icon={ArrowUpRight} />
            <Metric label="Saldo do mês" value={balance} color={balance >= 0 ? T.income : T.expense} hide={hideBalance} signed />
            {totalInvoice > 0 && <Metric label="Fatura aberta" value={totalInvoice} color={T.warning} hide={hideBalance} icon={CreditCard} />}
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mb-6 stagger">
        {/* INSIGHTS */}
        <div className="rounded-2xl p-5 md:col-span-2" style={{ background: T.card, border: `1px solid ${T.border}` }}>
          <div className="flex items-center gap-2 mb-4">
            <Sparkles size={16} style={{ color: T.accent }} />
            <h3 className="font-semibold text-sm uppercase tracking-wider" style={{ color: T.textDim }}>Insights</h3>
          </div>
          {insights.length === 0 ? (
            <p className="text-sm py-4" style={{ color: T.textDim }}>Sem novidades por enquanto. Continue registrando suas transações!</p>
          ) : (
            <div className="space-y-3">
              {insights.slice(0, 3).map((ins, i) => (
                <div key={i} className="flex gap-3 items-start p-3 rounded-xl" style={{ background: T.bgAlt }}>
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                       style={{ background: ins.color + '20', color: ins.color }}>
                    <ins.icon size={16} />
                  </div>
                  <div className="text-sm leading-relaxed">
                    <p style={{ color: T.text }}>{ins.text}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* STREAK */}
        <div className="rounded-2xl p-5 relative overflow-hidden" style={{ background: T.card, border: `1px solid ${T.border}` }}>
          <div className="flex items-center gap-2 mb-2">
            <Flame size={16} style={{ color: T.expense }} />
            <h3 className="font-semibold text-sm uppercase tracking-wider" style={{ color: T.textDim }}>Sequência</h3>
          </div>
          <h2 className="font-display text-5xl tabular leading-none">{streak}</h2>
          <p className="text-sm mt-2" style={{ color: T.textDim }}>
            {streak === 0 ? 'Comece sua sequência hoje' : streak === 1 ? 'dia dentro do orçamento' : 'dias dentro do orçamento'}
          </p>
          <div className="flex gap-1 mt-4">
            {Array.from({ length: 14 }, (_, i) => (
              <div key={i} className="flex-1 h-2 rounded-full" style={{ background: i < streak ? T.expense : T.border }} />
            ))}
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mb-6">
        {/* GRÁFICO 6 MESES */}
        <div className="rounded-2xl p-5 md:col-span-2" style={{ background: T.card, border: `1px solid ${T.border}` }}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-sm uppercase tracking-wider" style={{ color: T.textDim }}>Últimos 6 meses</h3>
            <button onClick={() => setTab('reports')} className="text-xs flex items-center gap-1" style={{ color: T.accent }}>
              Ver mais <ChevronRight size={12} />
            </button>
          </div>
          <div style={{ height: 200 }}>
            <ResponsiveContainer>
              <AreaChart data={sixMonthsData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="gIncome" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={T.income} stopOpacity={0.4} />
                    <stop offset="100%" stopColor={T.income} stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gExpense" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={T.expense} stopOpacity={0.4} />
                    <stop offset="100%" stopColor={T.expense} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={T.border} vertical={false} />
                <XAxis dataKey="month" stroke={T.textDim} tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis stroke={T.textDim} tick={{ fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => 'R$' + (v/1000).toFixed(0) + 'k'} />
                <Tooltip
                  contentStyle={{ background: T.bgAlt, border: `1px solid ${T.border}`, borderRadius: 12, color: T.text }}
                  formatter={(v) => formatBRL(v)}
                />
                <Area type="monotone" dataKey="receitas" stroke={T.income} fill="url(#gIncome)" strokeWidth={2} />
                <Area type="monotone" dataKey="despesas" stroke={T.expense} fill="url(#gExpense)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* RESERVA DE EMERGÊNCIA */}
        <div className="rounded-2xl p-5" style={{ background: T.card, border: `1px solid ${T.border}` }}>
          <div className="flex items-center gap-2 mb-3">
            <ShieldCheck size={16} style={{ color: T.income }} />
            <h3 className="font-semibold text-sm uppercase tracking-wider" style={{ color: T.textDim }}>Reserva</h3>
          </div>
          <h2 className="font-display text-4xl tabular leading-none">
            {hideBalance ? '••' : monthsCovered.toFixed(1)}
            <span className="text-lg ml-1" style={{ color: T.textDim }}>meses</span>
          </h2>
          <p className="text-xs mt-2" style={{ color: T.textDim }}>cobertura de despesas</p>
          <div className="mt-4 h-2 rounded-full overflow-hidden" style={{ background: T.border }}>
            <div className="h-full rounded-full transition-all"
              style={{ width: Math.min(100, (monthsCovered / 6) * 100) + '%',
                       background: monthsCovered >= 6 ? T.income : monthsCovered >= 3 ? T.warning : T.expense }} />
          </div>
          <p className="text-xs mt-3" style={{ color: T.textFaint }}>
            {monthsCovered >= 6 ? '✓ Reserva ideal alcançada' :
             monthsCovered >= 3 ? 'Caminhando bem · meta 6 meses' :
             'Construa pelo menos 3 meses de reserva'}
          </p>
        </div>
      </div>

      {/* TOP CATEGORIAS + RECENTES */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="rounded-2xl p-5" style={{ background: T.card, border: `1px solid ${T.border}` }}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-sm uppercase tracking-wider" style={{ color: T.textDim }}>Onde foi seu dinheiro</h3>
            <PieChartIcon size={14} style={{ color: T.textDim }} />
          </div>
          {topCategories.length === 0 ? (
            <p className="text-sm py-6 text-center" style={{ color: T.textDim }}>Sem despesas neste mês</p>
          ) : (
            <div className="space-y-3">
              {topCategories.map((tc, i) => {
                const pct = expense > 0 ? (tc.value / expense) * 100 : 0;
                const Ico = ICON_MAP[tc.category.icon] || HelpCircle;
                return (
                  <div key={i}>
                    <div className="flex items-center gap-3 mb-1.5">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                           style={{ background: tc.category.color + '25', color: tc.category.color }}>
                        <Ico size={15} />
                      </div>
                      <div className="flex-1 flex justify-between items-baseline">
                        <span className="text-sm">{tc.category.name}</span>
                        <span className="tabular text-sm font-medium">{hideBalance ? '•••' : formatBRL(tc.value)}</span>
                      </div>
                    </div>
                    <div className="h-1.5 rounded-full overflow-hidden ml-11" style={{ background: T.border }}>
                      <div className="h-full rounded-full" style={{ width: pct + '%', background: tc.category.color }} />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="rounded-2xl p-5" style={{ background: T.card, border: `1px solid ${T.border}` }}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-sm uppercase tracking-wider" style={{ color: T.textDim }}>Últimas movimentações</h3>
            <button onClick={() => setTab('transactions')} className="text-xs flex items-center gap-1" style={{ color: T.accent }}>
              Ver todas <ChevronRight size={12} />
            </button>
          </div>
          <div className="space-y-1">
            {recent.length === 0 ? (
              <p className="text-sm py-6 text-center" style={{ color: T.textDim }}>Nenhuma transação ainda</p>
            ) : recent.map(tx => (
              <TransactionRow key={tx.id} tx={tx} categories={state.categories} accounts={state.accounts} hideBalance={hideBalance}
                onEdit={() => openAdd(tx)} onDelete={() => dispatch({ type: 'DELETE_TRANSACTION', payload: tx.id })} compact />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Metric({ label, value, color, icon: Icon, hide, signed }) {
  return (
    <div>
      <div className="flex items-center gap-1.5 mb-1">
        {Icon && <Icon size={12} style={{ color }} />}
        <span className="text-xs uppercase tracking-wider" style={{ color: T.textDim }}>{label}</span>
      </div>
      <p className="font-display tabular text-xl md:text-2xl" style={{ color }}>
        {hide ? '••••' : (signed && value > 0 ? '+ ' : signed && value < 0 ? '− ' : '') + formatBRL(Math.abs(value))}
      </p>
    </div>
  );
}

function saudacao() {
  const h = new Date().getHours();
  if (h < 5) return 'Boa madrugada';
  if (h < 12) return 'Bom dia';
  if (h < 18) return 'Boa tarde';
  return 'Boa noite';
}

/* =========================================================
   INSIGHTS
   ========================================================= */
function generateInsights(transactions, categories, budgets, refDate) {
  const insights = [];

  // 1. Comparação com mês anterior por categoria (top 1 com maior aumento)
  const lastMonth = new Date(refDate); lastMonth.setMonth(lastMonth.getMonth() - 1);
  const thisExp = {}; const lastExp = {};
  transactions.forEach(t => {
    if (t.type !== 'expense') return;
    if (inMonth(t.date, refDate))   thisExp[t.categoryId] = (thisExp[t.categoryId] || 0) + t.amount;
    if (inMonth(t.date, lastMonth)) lastExp[t.categoryId] = (lastExp[t.categoryId] || 0) + t.amount;
  });
  let biggest = null;
  Object.keys(thisExp).forEach(cid => {
    if (lastExp[cid] && lastExp[cid] > 50) {
      const diff = thisExp[cid] - lastExp[cid];
      const pct = (diff / lastExp[cid]) * 100;
      if (pct > 20 && (!biggest || pct > biggest.pct)) {
        const cat = categories.find(c => c.id === cid);
        if (cat) biggest = { pct, diff, cat };
      }
    }
  });
  if (biggest) insights.push({
    icon: TrendingUp, color: T.expense,
    text: `Você gastou ${biggest.pct.toFixed(0)}% a mais com ${biggest.cat.name} esse mês — um aumento de ${formatBRL(biggest.diff)} comparado ao mês passado.`,
  });

  // 2. Orçamento próximo do limite
  budgets.forEach(b => {
    const spent = transactions.filter(t => t.type === 'expense' && t.categoryId === b.categoryId && inMonth(t.date, refDate))
      .reduce((s, t) => s + t.amount, 0);
    const pct = (spent / b.amount) * 100;
    const cat = categories.find(c => c.id === b.categoryId);
    if (cat && pct >= 90 && pct < 100 && insights.length < 5) {
      insights.push({
        icon: AlertCircle, color: T.warning,
        text: `Atenção: você usou ${pct.toFixed(0)}% do orçamento de ${cat.name} (${formatBRL(spent)} de ${formatBRL(b.amount)}).`,
      });
    } else if (cat && pct >= 100 && insights.length < 5) {
      insights.push({
        icon: AlertCircle, color: T.expense,
        text: `Orçamento de ${cat.name} estourado em ${formatBRL(spent - b.amount)}.`,
      });
    }
  });

  // 3. Assinaturas detectadas
  const recurring = transactions.filter(t => t.recurring && t.type === 'expense');
  const recIds = new Set();
  const recList = [];
  recurring.forEach(t => {
    const k = t.description.toLowerCase();
    if (!recIds.has(k)) { recIds.add(k); recList.push(t); }
  });
  if (recList.length > 0 && insights.length < 5) {
    const total = recList.reduce((s, t) => s + t.amount, 0);
    insights.push({
      icon: Repeat, color: T.info,
      text: `Você tem ${recList.length} ${recList.length === 1 ? 'assinatura ativa' : 'assinaturas ativas'} totalizando ${formatBRL(total)}/mês: ${recList.map(r => r.description).join(', ')}.`,
    });
  }

  // 4. Mensagem motivacional ou dica geral
  const monthIncome = transactions.filter(t => t.type === 'income' && inMonth(t.date, refDate)).reduce((s, t) => s + t.amount, 0);
  const monthExp = transactions.filter(t => t.type === 'expense' && inMonth(t.date, refDate)).reduce((s, t) => s + t.amount, 0);
  if (monthIncome > 0 && insights.length < 5) {
    const savingsRate = ((monthIncome - monthExp) / monthIncome) * 100;
    if (savingsRate >= 20) {
      insights.push({
        icon: Sparkles, color: T.income,
        text: `Excelente! Você está poupando ${savingsRate.toFixed(0)}% da sua renda esse mês. Continue assim!`,
      });
    } else if (savingsRate < 0) {
      insights.push({
        icon: AlertCircle, color: T.expense,
        text: `Cuidado: suas despesas superaram a renda em ${formatBRL(Math.abs(monthIncome - monthExp))} esse mês.`,
      });
    }
  }

  return insights;
}

function calcStreak(transactions, budgets, categories) {
  if (budgets.length === 0) return 0;
  let streak = 0;
  for (let i = 0; i < 60; i++) {
    const d = new Date(); d.setDate(d.getDate() - i);
    const dStr = ymd(d);
    // Para esse dia, soma despesas até esse dia no mês
    const monthRef = new Date(d.getFullYear(), d.getMonth(), 1);
    const monthEndOfDay = new Date(d); monthEndOfDay.setHours(23,59,59);
    let exceeded = false;
    for (const b of budgets) {
      const spent = transactions
        .filter(t => t.type === 'expense' && t.categoryId === b.categoryId && inMonth(t.date, monthRef) && new Date(t.date + 'T12:00:00') <= monthEndOfDay)
        .reduce((s, t) => s + t.amount, 0);
      if (spent > b.amount) { exceeded = true; break; }
    }
    if (exceeded) break;
    streak++;
  }
  return streak;
}

/* =========================================================
   TRANSAÇÕES
   ========================================================= */
function Transactions({ state, dispatch, hideBalance, refDate, setRefDate, openAdd }) {
  const [search, setSearch] = useState('');
  const [filterCat, setFilterCat] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [filterAcc, setFilterAcc] = useState('all');

  const filtered = useMemo(() => {
    return state.transactions.filter(t => {
      if (filterType !== 'all' && t.type !== filterType) return false;
      if (filterCat !== 'all' && t.categoryId !== filterCat) return false;
      if (filterAcc !== 'all' && t.accountId !== filterAcc) return false;
      if (search && !t.description.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
  }, [state.transactions, search, filterCat, filterType, filterAcc]);

  // Agrupa por data
  const grouped = useMemo(() => {
    const g = {};
    filtered.forEach(t => { (g[t.date] = g[t.date] || []).push(t); });
    return Object.entries(g).sort((a, b) => b[0].localeCompare(a[0]));
  }, [filtered]);

  const totalIn = filtered.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const totalOut = filtered.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);

  return (
    <div className="p-5 md:p-10 max-w-7xl mx-auto fade-in">
      <header className="flex items-start justify-between mb-6">
        <div>
          <p className="text-sm" style={{ color: T.textDim }}>Histórico</p>
          <h2 className="font-display text-3xl md:text-4xl mt-1">Transações</h2>
        </div>
        <button onClick={() => openAdd({})} className="hidden md:flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm"
          style={{ background: T.accent, color: T.bg }}>
          <Plus size={16} strokeWidth={2.5} /> Adicionar
        </button>
      </header>

      {/* Resumo do filtro */}
      <div className="grid grid-cols-3 gap-2 md:gap-3 mb-5">
        <div className="rounded-xl p-3 md:p-4 min-w-0 overflow-hidden" style={{ background: T.card, border: `1px solid ${T.border}` }}>
          <p className="text-[10px] md:text-xs uppercase tracking-wider mb-1 truncate" style={{ color: T.textDim }}>Entradas</p>
          <p className="font-display tabular text-base md:text-xl truncate" style={{ color: T.income }}>{hideBalance ? '•••' : formatBRLCompact(totalIn)}</p>
        </div>
        <div className="rounded-xl p-3 md:p-4 min-w-0 overflow-hidden" style={{ background: T.card, border: `1px solid ${T.border}` }}>
          <p className="text-[10px] md:text-xs uppercase tracking-wider mb-1 truncate" style={{ color: T.textDim }}>Saídas</p>
          <p className="font-display tabular text-base md:text-xl truncate" style={{ color: T.expense }}>{hideBalance ? '•••' : formatBRLCompact(totalOut)}</p>
        </div>
        <div className="rounded-xl p-3 md:p-4 min-w-0 overflow-hidden" style={{ background: T.card, border: `1px solid ${T.border}` }}>
          <p className="text-[10px] md:text-xs uppercase tracking-wider mb-1 truncate" style={{ color: T.textDim }}>Resultado</p>
          <p className="font-display tabular text-base md:text-xl truncate" style={{ color: totalIn - totalOut >= 0 ? T.income : T.expense }}>
            {hideBalance ? '•••' : formatBRLCompact(totalIn - totalOut)}
          </p>
        </div>
      </div>

      {/* Filtros */}
      <div className="rounded-2xl p-4 mb-5" style={{ background: T.card, border: `1px solid ${T.border}` }}>
        <div className="flex items-center gap-2 mb-3">
          <Search size={16} style={{ color: T.textDim }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar por descrição…"
            className="flex-1 bg-transparent outline-none text-sm" style={{ color: T.text }} />
        </div>
        <div className="flex flex-wrap gap-2">
          <FilterPill label="Tipo" value={filterType} onChange={setFilterType}
            options={[['all','Todos'],['income','Receitas'],['expense','Despesas']]} />
          <FilterPill label="Categoria" value={filterCat} onChange={setFilterCat}
            options={[['all','Todas'], ...state.categories.map(c => [c.id, c.name])]} />
          <FilterPill label="Conta" value={filterAcc} onChange={setFilterAcc}
            options={[['all','Todas'], ...state.accounts.map(a => [a.id, a.name])]} />
        </div>
      </div>

      {/* Lista agrupada */}
      <div className="space-y-5">
        {grouped.length === 0 ? (
          <div className="text-center py-16">
            <p style={{ color: T.textDim }}>Nenhuma transação encontrada</p>
          </div>
        ) : grouped.map(([date, txs]) => (
          <div key={date}>
            <p className="text-xs uppercase tracking-wider mb-2 px-1" style={{ color: T.textDim }}>{formatDateLong(date)}</p>
            <div className="rounded-2xl overflow-hidden" style={{ background: T.card, border: `1px solid ${T.border}` }}>
              {txs.map((tx, i) => (
                <TransactionRow key={tx.id} tx={tx} categories={state.categories} accounts={state.accounts} hideBalance={hideBalance}
                  onEdit={() => openAdd(tx)} onDelete={() => dispatch({ type: 'DELETE_TRANSACTION', payload: tx.id })}
                  divider={i < txs.length - 1} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FilterPill({ label, value, onChange, options }) {
  return (
    <div className="flex items-center gap-2 text-xs">
      <span style={{ color: T.textDim }}>{label}:</span>
      <select value={value} onChange={e => onChange(e.target.value)}
        className="rounded-lg px-3 py-1.5 outline-none cursor-pointer"
        style={{ background: T.bgAlt, border: `1px solid ${T.border}`, color: T.text }}>
        {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
    </div>
  );
}

function TransactionRow({ tx, categories, accounts, hideBalance, onEdit, onDelete, compact, divider }) {
  const cat = categories.find(c => c.id === tx.categoryId);
  const acc = accounts.find(a => a.id === tx.accountId);
  const Ico = cat ? (ICON_MAP[cat.icon] || HelpCircle) : HelpCircle;
  const [menu, setMenu] = useState(false);
  const [menuPos, setMenuPos] = useState({ top: 0, right: 0 });

  return (
    <div className="group flex items-center gap-3 px-4 py-3 transition-colors hover:bg-black/20 relative"
      style={{ borderBottom: divider ? `1px solid ${T.border}` : 'none' }}>
      <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{ background: (cat?.color || T.textDim) + '25', color: cat?.color || T.textDim }}>
        <Ico size={17} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className="font-medium text-sm truncate">{tx.description}</p>
          {tx.recurring && <Repeat size={11} style={{ color: T.info }} />}
        </div>
        <p className="text-xs truncate" style={{ color: T.textDim }}>
          {cat?.name || 'Sem categoria'}{acc && ` · ${acc.name}`}
          {compact && ` · ${formatDate(tx.date)}`}
        </p>
      </div>
      <div className="text-right flex-shrink-0">
        <p className="font-display tabular text-base"
          style={{ color: tx.type === 'income' ? T.income : T.text }}>
          {hideBalance ? '•••' : (tx.type === 'income' ? '+ ' : '− ') + formatBRL(tx.amount)}
        </p>
      </div>
      {!compact && (
        <div className="relative flex-shrink-0">
          <button onClick={(e) => {
              if (!menu) {
                const rect = e.currentTarget.getBoundingClientRect();
                setMenuPos({ top: rect.bottom + 4, right: window.innerWidth - rect.right });
              }
              setMenu(!menu);
            }}
            className="p-2 rounded-lg transition-opacity"
            style={{ color: T.textDim }}>
            <MoreVertical size={16} />
          </button>
          {menu && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setMenu(false)} />
              <div className="fixed rounded-xl overflow-hidden z-50 min-w-[160px] shadow-2xl scale-in"
                style={{
                  top: menuPos.top,
                  right: menuPos.right,
                  background: T.bgAlt,
                  border: `1px solid ${T.borderLight}`,
                }}>
                <button onClick={() => { onEdit(); setMenu(false); }}
                  className="w-full px-4 py-3 text-sm flex items-center gap-2.5 hover:bg-black/30 active:bg-black/40"
                  style={{ color: T.text }}>
                  <Edit3 size={14} /> Editar
                </button>
                <div style={{ height: 1, background: T.border }} />
                <button onClick={() => { onDelete(); setMenu(false); }}
                  className="w-full px-4 py-3 text-sm flex items-center gap-2.5 hover:bg-black/30 active:bg-black/40"
                  style={{ color: T.expense }}>
                  <Trash2 size={14} /> Excluir
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

/* =========================================================
   MODAL DE TRANSAÇÃO
   ========================================================= */
function TransactionModal({ initial, state, dispatch, onClose }) {
  const isEdit = !!initial.id;
  const [type, setType] = useState(initial.type || 'expense');
  const [amount, setAmount] = useState(initial.amount || '');
  const [description, setDescription] = useState(initial.description || '');
  const [categoryId, setCategoryId] = useState(initial.categoryId || '');
  const [accountId, setAccountId] = useState(initial.accountId || state.accounts[0]?.id || '');
  const [date, setDate] = useState(initial.date || ymd(new Date()));
  const [recurring, setRecurring] = useState(!!initial.recurring);

  const cats = state.categories.filter(c => c.type === type);

  useEffect(() => {
    // se trocar tipo e a categoria atual não existir, escolhe a primeira
    if (!cats.find(c => c.id === categoryId)) setCategoryId(cats[0]?.id || '');
  }, [type]); // eslint-disable-line

  const submit = () => {
    if (!amount || isNaN(parseFloat(amount)) || parseFloat(amount) <= 0) return alert('Informe um valor válido');
    if (!description.trim()) return alert('Adicione uma descrição');
    if (!categoryId) return alert('Selecione uma categoria');
    if (!accountId) return alert('Selecione uma conta');

    const data = {
      ...(isEdit ? { id: initial.id } : {}),
      type, amount: parseFloat(amount), description: description.trim(),
      categoryId, accountId, date, recurring,
    };
    dispatch({ type: isEdit ? 'UPDATE_TRANSACTION' : 'ADD_TRANSACTION', payload: data });
    onClose();
  };

  return (
    <Modal onClose={onClose} title={isEdit ? 'Editar transação' : 'Nova transação'}>
      {/* Toggle tipo */}
      <div className="flex gap-2 p-1 rounded-xl mb-5" style={{ background: T.bgAlt }}>
        <button onClick={() => setType('expense')}
          className="flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all"
          style={{ background: type === 'expense' ? T.expense : 'transparent', color: type === 'expense' ? T.bg : T.textDim }}>
          ↑ Despesa
        </button>
        <button onClick={() => setType('income')}
          className="flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all"
          style={{ background: type === 'income' ? T.income : 'transparent', color: type === 'income' ? T.bg : T.textDim }}>
          ↓ Receita
        </button>
      </div>

      {/* Valor */}
      <div className="mb-5 text-center">
        <label className="text-xs uppercase tracking-wider" style={{ color: T.textDim }}>Valor</label>
        <div className="flex items-baseline justify-center gap-2 mt-1">
          <span className="font-display text-2xl" style={{ color: T.textDim }}>R$</span>
          <input type="number" step="0.01" value={amount} onChange={e => setAmount(e.target.value)} placeholder="0,00"
            className="font-display tabular text-5xl bg-transparent outline-none text-center w-full max-w-[260px]"
            style={{ color: type === 'income' ? T.income : T.expense }} autoFocus />
        </div>
      </div>

      <Field label="Descrição">
        <input value={description} onChange={e => setDescription(e.target.value)} placeholder="ex: Mercado da semana"
          className="w-full bg-transparent outline-none py-2.5 px-3 rounded-lg text-sm"
          style={{ background: T.bgAlt, border: `1px solid ${T.border}` }} />
      </Field>

      <Field label="Categoria">
        <div className="grid grid-cols-4 sm:grid-cols-5 gap-2 max-h-48 overflow-y-auto pr-1">
          {cats.map(c => {
            const Ico = ICON_MAP[c.icon] || HelpCircle;
            const active = categoryId === c.id;
            return (
              <button key={c.id} onClick={() => setCategoryId(c.id)}
                className="p-2 rounded-xl flex flex-col items-center gap-1 transition-all"
                style={{
                  background: active ? c.color + '25' : T.bgAlt,
                  border: `1px solid ${active ? c.color : T.border}`,
                }}>
                <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                     style={{ background: c.color + '30', color: c.color }}>
                  <Ico size={16} />
                </div>
                <span className="text-[10px] text-center leading-tight">{c.name}</span>
              </button>
            );
          })}
        </div>
      </Field>

      <div className="grid grid-cols-2 gap-3">
        <Field label="Conta">
          <select value={accountId} onChange={e => setAccountId(e.target.value)}
            className="w-full py-2.5 px-3 rounded-lg text-sm outline-none"
            style={{ background: T.bgAlt, border: `1px solid ${T.border}`, color: T.text }}>
            {state.accounts.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
          </select>
        </Field>
        <Field label="Data">
          <input type="date" value={date} onChange={e => setDate(e.target.value)}
            className="w-full py-2.5 px-3 rounded-lg text-sm outline-none"
            style={{ background: T.bgAlt, border: `1px solid ${T.border}`, color: T.text }} />
        </Field>
      </div>

      <label className="flex items-center gap-2 text-sm cursor-pointer mt-2" style={{ color: T.textDim }}>
        <input type="checkbox" checked={recurring} onChange={e => setRecurring(e.target.checked)} className="accent-current" />
        <Repeat size={14} /> Marcar como recorrente (assinatura)
      </label>

      <div className="flex gap-2 mt-6">
        {isEdit && (
          <button onClick={() => { dispatch({ type: 'DELETE_TRANSACTION', payload: initial.id }); onClose(); }}
            className="px-4 py-3 rounded-xl text-sm font-medium"
            style={{ background: T.expense + '20', color: T.expense }}>
            <Trash2 size={16} />
          </button>
        )}
        <button onClick={onClose} className="flex-1 py-3 rounded-xl text-sm font-medium"
          style={{ background: T.bgAlt, color: T.text }}>Cancelar</button>
        <button onClick={submit} className="flex-1 py-3 rounded-xl text-sm font-semibold"
          style={{ background: T.accent, color: T.bg }}>
          {isEdit ? 'Salvar' : 'Adicionar'}
        </button>
      </div>
    </Modal>
  );
}

function Field({ label, children }) {
  return (
    <div className="mb-3">
      <label className="text-xs uppercase tracking-wider mb-1.5 block" style={{ color: T.textDim }}>{label}</label>
      {children}
    </div>
  );
}

function Modal({ children, onClose, title }) {
  const contentRef = useRef(null);

  useEffect(() => {
    const fn = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', fn);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Quando um input ganha foco, garante que ele esteja visível acima do teclado
    const handleFocus = (e) => {
      if (!contentRef.current) return;
      const tag = e.target.tagName;
      if (tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT') return;
      // Espera o teclado abrir antes de fazer scroll (iOS demora ~300ms)
      setTimeout(() => {
        try {
          e.target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } catch { /* navegador antigo */ }
      }, 350);
    };

    const node = contentRef.current;
    if (node) node.addEventListener('focusin', handleFocus);

    return () => {
      window.removeEventListener('keydown', fn);
      if (node) node.removeEventListener('focusin', handleFocus);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-4"
      style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)' }} onClick={onClose}>
      <div ref={contentRef}
        className="w-full md:max-w-md md:rounded-3xl rounded-t-3xl p-6 overflow-y-auto slide-up"
        style={{
          background: T.card,
          border: `1px solid ${T.border}`,
          maxHeight: '92dvh',
          paddingBottom: 'calc(1.5rem + env(safe-area-inset-bottom))',
        }}
        onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-5 sticky top-0 -mt-1 pt-1 pb-2 z-10"
             style={{ background: T.card }}>
          <h2 className="font-display text-2xl">{title}</h2>
          <button onClick={onClose} className="p-2 rounded-lg" style={{ background: T.bgAlt }}><X size={16} /></button>
        </div>
        {children}
        {/* Espaço extra pro teclado mobile não cobrir o último botão */}
        <div className="md:hidden" style={{ height: '6rem' }} />
      </div>
    </div>
  );
}

/* =========================================================
   ORÇAMENTOS
   ========================================================= */
function Budgets({ state, dispatch, hideBalance, refDate }) {
  const [editing, setEditing] = useState(null);
  const expenseCats = state.categories.filter(c => c.type === 'expense');

  const monthExpenses = state.transactions.filter(t => t.type === 'expense' && inMonth(t.date, refDate));

  const totalBudget = state.budgets.reduce((s, b) => s + b.amount, 0);
  const totalSpent = state.budgets.reduce((s, b) => {
    const v = monthExpenses.filter(t => t.categoryId === b.categoryId).reduce((a, t) => a + t.amount, 0);
    return s + Math.min(v, b.amount); // limita ao orçamento p/ % geral
  }, 0);
  const totalActualSpent = state.budgets.reduce((s, b) => {
    const v = monthExpenses.filter(t => t.categoryId === b.categoryId).reduce((a, t) => a + t.amount, 0);
    return s + v;
  }, 0);

  return (
    <div className="p-5 md:p-10 max-w-5xl mx-auto fade-in">
      <header className="flex items-start justify-between mb-6">
        <div>
          <p className="text-sm" style={{ color: T.textDim }}>Planejamento · {monthName(refDate)}</p>
          <h2 className="font-display text-3xl md:text-4xl mt-1">Orçamento</h2>
        </div>
        <button onClick={() => setEditing({})} className="hidden md:flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm"
          style={{ background: T.accent, color: T.bg }}>
          <Plus size={16} strokeWidth={2.5} /> Novo limite
        </button>
      </header>

      {/* Resumo geral */}
      <div className="rounded-3xl p-6 mb-6" style={{ background: `linear-gradient(135deg, ${T.card} 0%, ${T.bgAlt} 100%)`, border: `1px solid ${T.border}` }}>
        <p className="text-xs uppercase tracking-wider mb-1" style={{ color: T.textDim }}>Total orçado</p>
        <h1 className="font-display text-4xl md:text-5xl tabular leading-none">{hideBalance ? '••••' : formatBRL(totalBudget)}</h1>
        <div className="flex justify-between text-sm mt-4 mb-2">
          <span style={{ color: T.textDim }}>Gasto: <span style={{ color: T.text }}>{formatBRL(totalActualSpent)}</span></span>
          <span style={{ color: T.textDim }}>Restante: <span style={{ color: totalBudget - totalActualSpent >= 0 ? T.income : T.expense }}>
            {formatBRL(totalBudget - totalActualSpent)}
          </span></span>
        </div>
        <div className="h-3 rounded-full overflow-hidden" style={{ background: T.border }}>
          <div className="h-full transition-all"
            style={{ width: Math.min(100, (totalActualSpent / Math.max(totalBudget, 1)) * 100) + '%',
                     background: totalActualSpent > totalBudget ? T.expense : T.accent }} />
        </div>
      </div>

      {state.budgets.length === 0 ? (
        <EmptyState icon={Target} title="Sem orçamentos definidos"
          desc="Crie limites de gastos por categoria pra ter mais controle do seu mês"
          action={() => setEditing({})} actionLabel="Criar primeiro orçamento" />
      ) : (
        <div className="space-y-3 stagger">
          {state.budgets.map(b => {
            const cat = expenseCats.find(c => c.id === b.categoryId);
            if (!cat) return null;
            const spent = monthExpenses.filter(t => t.categoryId === b.categoryId).reduce((s, t) => s + t.amount, 0);
            const pct = Math.min(100, (spent / b.amount) * 100);
            const over = spent > b.amount;
            const Ico = ICON_MAP[cat.icon] || HelpCircle;

            return (
              <button key={b.categoryId} onClick={() => setEditing({ categoryId: b.categoryId, amount: b.amount })}
                className="w-full text-left rounded-2xl p-4 md:p-5 transition-all hover:scale-[1.005]"
                style={{ background: T.card, border: `1px solid ${over ? T.expense + '60' : T.border}` }}>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                       style={{ background: cat.color + '25', color: cat.color }}>
                    <Ico size={18} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium">{cat.name}</p>
                    <p className="text-xs" style={{ color: T.textDim }}>
                      {formatBRL(spent)} de {formatBRL(b.amount)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-display tabular text-lg" style={{ color: over ? T.expense : T.text }}>
                      {pct.toFixed(0)}%
                    </p>
                    {over && <p className="text-[10px]" style={{ color: T.expense }}>+{formatBRL(spent - b.amount)}</p>}
                  </div>
                </div>
                <div className="h-2 rounded-full overflow-hidden" style={{ background: T.border }}>
                  <div className="h-full transition-all"
                    style={{ width: pct + '%', background: over ? T.expense : pct > 80 ? T.warning : cat.color }} />
                </div>
              </button>
            );
          })}
        </div>
      )}

      <button onClick={() => setEditing({})} className="md:hidden w-full mt-5 py-3 rounded-xl flex items-center justify-center gap-2 font-semibold"
        style={{ background: T.accent, color: T.bg }}>
        <Plus size={18} /> Novo limite
      </button>

      {editing && (
        <BudgetModal categories={expenseCats} budgets={state.budgets} initial={editing} dispatch={dispatch}
          onClose={() => setEditing(null)} />
      )}
    </div>
  );
}

function BudgetModal({ initial, categories, budgets, dispatch, onClose }) {
  const isEdit = !!initial.categoryId;
  const [categoryId, setCategoryId] = useState(initial.categoryId || '');
  const [amount, setAmount] = useState(initial.amount || '');
  const available = isEdit ? categories.filter(c => c.id === initial.categoryId)
                           : categories.filter(c => !budgets.find(b => b.categoryId === c.id));

  const submit = () => {
    if (!categoryId) return alert('Escolha uma categoria');
    if (!amount || parseFloat(amount) <= 0) return alert('Informe um valor');
    dispatch({ type: 'SET_BUDGET', payload: { categoryId, amount: parseFloat(amount) } });
    onClose();
  };

  return (
    <Modal onClose={onClose} title={isEdit ? 'Editar limite' : 'Novo limite'}>
      <Field label="Categoria">
        {isEdit ? (
          <p className="text-sm py-2.5">{categories.find(c => c.id === categoryId)?.name}</p>
        ) : available.length === 0 ? (
          <p className="text-xs py-2.5" style={{ color: T.textDim }}>Todas categorias já têm orçamento</p>
        ) : (
          <select value={categoryId} onChange={e => setCategoryId(e.target.value)}
            className="w-full py-2.5 px-3 rounded-lg text-sm outline-none"
            style={{ background: T.bgAlt, border: `1px solid ${T.border}`, color: T.text }}>
            <option value="">Selecione…</option>
            {available.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        )}
      </Field>
      <Field label="Limite mensal (R$)">
        <input type="number" step="0.01" value={amount} onChange={e => setAmount(e.target.value)} placeholder="0,00" autoFocus
          className="w-full py-2.5 px-3 rounded-lg text-sm outline-none font-display tabular text-2xl"
          style={{ background: T.bgAlt, border: `1px solid ${T.border}`, color: T.text }} />
      </Field>
      <div className="flex gap-2 mt-6">
        {isEdit && (
          <button onClick={() => { dispatch({ type: 'DELETE_BUDGET', payload: initial.categoryId }); onClose(); }}
            className="px-4 py-3 rounded-xl text-sm font-medium" style={{ background: T.expense + '20', color: T.expense }}>
            <Trash2 size={16} />
          </button>
        )}
        <button onClick={onClose} className="flex-1 py-3 rounded-xl text-sm font-medium" style={{ background: T.bgAlt }}>Cancelar</button>
        <button onClick={submit} className="flex-1 py-3 rounded-xl text-sm font-semibold" style={{ background: T.accent, color: T.bg }}>
          {isEdit ? 'Salvar' : 'Adicionar'}
        </button>
      </div>
    </Modal>
  );
}

/* =========================================================
   METAS
   ========================================================= */
function Goals({ state, dispatch, hideBalance }) {
  const [modal, setModal] = useState(null); // { goal? } pra novo/edit
  const [adding, setAdding] = useState(null); // pra adicionar dinheiro a uma meta

  return (
    <div className="p-5 md:p-10 max-w-5xl mx-auto fade-in">
      <header className="flex items-start justify-between mb-6">
        <div>
          <p className="text-sm" style={{ color: T.textDim }}>Sonhos com prazo</p>
          <h2 className="font-display text-3xl md:text-4xl mt-1">Metas</h2>
        </div>
        <button onClick={() => setModal({})} className="hidden md:flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm"
          style={{ background: T.accent, color: T.bg }}>
          <Plus size={16} strokeWidth={2.5} /> Nova meta
        </button>
      </header>

      {state.goals.length === 0 ? (
        <EmptyState icon={PiggyBank} title="Nenhuma meta criada"
          desc="Defina objetivos financeiros e acompanhe sua evolução até alcançá-los"
          action={() => setModal({})} actionLabel="Criar primeira meta" />
      ) : (
        <div className="grid md:grid-cols-2 gap-4 stagger">
          {state.goals.map(g => {
            const pct = Math.min(100, (g.saved / g.target) * 100);
            const remaining = g.target - g.saved;
            const daysLeft = g.deadline ? Math.max(0, Math.ceil((new Date(g.deadline) - new Date()) / (1000*60*60*24))) : null;
            const monthlyNeed = daysLeft && daysLeft > 0 ? (remaining / (daysLeft / 30)) : 0;
            const done = pct >= 100;

            return (
              <div key={g.id} className="rounded-2xl p-5 relative overflow-hidden"
                style={{ background: T.card, border: `1px solid ${done ? T.income + '60' : T.border}` }}>
                <div className="absolute -right-4 -top-4 w-24 h-24 rounded-full opacity-10 blur-2xl" style={{ background: g.color || T.accent }} />
                <div className="relative">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="font-medium text-base">{g.name}</p>
                      <p className="text-xs" style={{ color: T.textDim }}>
                        Meta: {formatBRL(g.target)}
                        {g.deadline && ` · ${formatDateLong(g.deadline)}`}
                      </p>
                    </div>
                    <button onClick={() => setModal({ goal: g })} className="p-1.5 rounded-lg" style={{ color: T.textDim }}>
                      <Edit3 size={14} />
                    </button>
                  </div>

                  <div className="my-4">
                    <div className="flex justify-between items-baseline mb-1.5">
                      <span className="font-display text-3xl tabular" style={{ color: g.color || T.accent }}>
                        {hideBalance ? '••••' : formatBRL(g.saved)}
                      </span>
                      <span className="text-xs" style={{ color: T.textDim }}>{pct.toFixed(0)}%</span>
                    </div>
                    <div className="h-2.5 rounded-full overflow-hidden" style={{ background: T.border }}>
                      <div className="h-full transition-all" style={{ width: pct + '%', background: g.color || T.accent }} />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs mb-4">
                    <div>
                      <p style={{ color: T.textDim }}>Falta</p>
                      <p className="font-medium tabular" style={{ color: T.text }}>{formatBRL(remaining)}</p>
                    </div>
                    {daysLeft !== null && (
                      <div>
                        <p style={{ color: T.textDim }}>Por mês</p>
                        <p className="font-medium tabular" style={{ color: T.text }}>{formatBRL(monthlyNeed)}</p>
                      </div>
                    )}
                  </div>

                  {done ? (
                    <div className="text-center py-2 rounded-xl text-sm font-semibold flex items-center justify-center gap-2"
                      style={{ background: T.income + '20', color: T.income }}>
                      <Check size={16} /> Meta alcançada!
                    </div>
                  ) : (
                    <button onClick={() => setAdding(g)}
                      className="w-full py-2.5 rounded-xl text-sm font-medium transition-all"
                      style={{ background: T.bgAlt, color: T.text, border: `1px solid ${T.border}` }}>
                      + Guardar dinheiro
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      <button onClick={() => setModal({})} className="md:hidden w-full mt-5 py-3 rounded-xl flex items-center justify-center gap-2 font-semibold"
        style={{ background: T.accent, color: T.bg }}>
        <Plus size={18} /> Nova meta
      </button>

      {modal && <GoalModal initial={modal.goal || {}} dispatch={dispatch} onClose={() => setModal(null)} />}
      {adding && <AddToGoalModal goal={adding} dispatch={dispatch} onClose={() => setAdding(null)} />}
    </div>
  );
}

function GoalModal({ initial, dispatch, onClose }) {
  const isEdit = !!initial.id;
  const [name, setName] = useState(initial.name || '');
  const [target, setTarget] = useState(initial.target || '');
  const [saved, setSaved] = useState(initial.saved || 0);
  const [deadline, setDeadline] = useState(initial.deadline || '');
  const [color, setColor] = useState(initial.color || T.accent);

  const colors = [T.accent, T.income, T.info, T.warning, T.expense, '#b884e8', '#e8b8c4'];

  const submit = () => {
    if (!name.trim()) return alert('Dê um nome à meta');
    if (!target || parseFloat(target) <= 0) return alert('Informe o valor da meta');
    const data = {
      ...(isEdit ? { id: initial.id } : {}),
      name: name.trim(),
      target: parseFloat(target),
      saved: parseFloat(saved) || 0,
      deadline: deadline || null,
      color,
    };
    dispatch({ type: isEdit ? 'UPDATE_GOAL' : 'ADD_GOAL', payload: data });
    onClose();
  };

  return (
    <Modal onClose={onClose} title={isEdit ? 'Editar meta' : 'Nova meta'}>
      <Field label="Nome">
        <input value={name} onChange={e => setName(e.target.value)} placeholder="ex: Viagem para o Chile" autoFocus
          className="w-full py-2.5 px-3 rounded-lg text-sm outline-none"
          style={{ background: T.bgAlt, border: `1px solid ${T.border}`, color: T.text }} />
      </Field>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Meta (R$)">
          <input type="number" step="0.01" value={target} onChange={e => setTarget(e.target.value)} placeholder="10000"
            className="w-full py-2.5 px-3 rounded-lg text-sm outline-none tabular"
            style={{ background: T.bgAlt, border: `1px solid ${T.border}`, color: T.text }} />
        </Field>
        <Field label="Já guardado">
          <input type="number" step="0.01" value={saved} onChange={e => setSaved(e.target.value)} placeholder="0"
            className="w-full py-2.5 px-3 rounded-lg text-sm outline-none tabular"
            style={{ background: T.bgAlt, border: `1px solid ${T.border}`, color: T.text }} />
        </Field>
      </div>
      <Field label="Prazo (opcional)">
        <input type="date" value={deadline} onChange={e => setDeadline(e.target.value)}
          className="w-full py-2.5 px-3 rounded-lg text-sm outline-none"
          style={{ background: T.bgAlt, border: `1px solid ${T.border}`, color: T.text }} />
      </Field>
      <Field label="Cor">
        <div className="flex gap-2">
          {colors.map(c => (
            <button key={c} onClick={() => setColor(c)}
              className="w-8 h-8 rounded-full transition-transform"
              style={{ background: c, transform: color === c ? 'scale(1.15)' : 'scale(1)',
                       boxShadow: color === c ? `0 0 0 2px ${T.bg}, 0 0 0 4px ${c}` : 'none' }} />
          ))}
        </div>
      </Field>
      <div className="flex gap-2 mt-6">
        {isEdit && (
          <button onClick={() => { dispatch({ type: 'DELETE_GOAL', payload: initial.id }); onClose(); }}
            className="px-4 py-3 rounded-xl text-sm font-medium" style={{ background: T.expense + '20', color: T.expense }}>
            <Trash2 size={16} />
          </button>
        )}
        <button onClick={onClose} className="flex-1 py-3 rounded-xl text-sm font-medium" style={{ background: T.bgAlt }}>Cancelar</button>
        <button onClick={submit} className="flex-1 py-3 rounded-xl text-sm font-semibold" style={{ background: T.accent, color: T.bg }}>
          {isEdit ? 'Salvar' : 'Criar meta'}
        </button>
      </div>
    </Modal>
  );
}

function AddToGoalModal({ goal, dispatch, onClose }) {
  const [amount, setAmount] = useState('');
  const submit = () => {
    const v = parseFloat(amount);
    if (!v || v <= 0) return alert('Informe um valor');
    dispatch({ type: 'UPDATE_GOAL', payload: { ...goal, saved: goal.saved + v } });
    onClose();
  };
  return (
    <Modal onClose={onClose} title={`Guardar em ${goal.name}`}>
      <p className="text-sm mb-4" style={{ color: T.textDim }}>
        Você já tem <span style={{ color: T.text }} className="tabular">{formatBRL(goal.saved)}</span> dos <span className="tabular">{formatBRL(goal.target)}</span>.
      </p>
      <Field label="Quanto guardar?">
        <input type="number" step="0.01" value={amount} onChange={e => setAmount(e.target.value)} placeholder="0,00" autoFocus
          className="w-full py-2.5 px-3 rounded-lg outline-none font-display tabular text-3xl text-center"
          style={{ background: T.bgAlt, border: `1px solid ${T.border}`, color: T.text }} />
      </Field>
      <div className="flex gap-2 mt-4">
        <button onClick={onClose} className="flex-1 py-3 rounded-xl text-sm font-medium" style={{ background: T.bgAlt }}>Cancelar</button>
        <button onClick={submit} className="flex-1 py-3 rounded-xl text-sm font-semibold" style={{ background: T.accent, color: T.bg }}>
          Guardar
        </button>
      </div>
    </Modal>
  );
}

/* =========================================================
   RELATÓRIOS
   ========================================================= */
function Reports({ state, refDate, setRefDate }) {
  const monthTx = state.transactions.filter(t => inMonth(t.date, refDate));

  // Pizza por categoria (despesas)
  const pieData = useMemo(() => {
    const m = {};
    monthTx.filter(t => t.type === 'expense').forEach(t => {
      m[t.categoryId] = (m[t.categoryId] || 0) + t.amount;
    });
    return Object.entries(m).map(([cid, val]) => {
      const c = state.categories.find(x => x.id === cid);
      return { name: c?.name || '?', value: val, color: c?.color || T.textDim };
    }).sort((a, b) => b.value - a.value);
  }, [monthTx, state.categories]);

  // Barras: receitas vs despesas últimos 6 meses
  const barData = useMemo(() => {
    const arr = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date(); d.setMonth(d.getMonth() - i); d.setDate(1);
      const inc = state.transactions.filter(t => t.type === 'income'  && inMonth(t.date, d)).reduce((s, t) => s + t.amount, 0);
      const exp = state.transactions.filter(t => t.type === 'expense' && inMonth(t.date, d)).reduce((s, t) => s + t.amount, 0);
      arr.push({ month: d.toLocaleDateString('pt-BR', { month: 'short' }).replace('.', ''), Receitas: inc, Despesas: exp });
    }
    return arr;
  }, [state.transactions]);

  const totalExp = pieData.reduce((s, x) => s + x.value, 0);

  const changeMonth = (delta) => {
    const d = new Date(refDate); d.setMonth(d.getMonth() + delta); setRefDate(d);
  };

  return (
    <div className="p-5 md:p-10 max-w-7xl mx-auto fade-in">
      <header className="flex items-start justify-between mb-6 flex-wrap gap-3">
        <div>
          <p className="text-sm" style={{ color: T.textDim }}>Análise visual</p>
          <h2 className="font-display text-3xl md:text-4xl mt-1">Relatórios</h2>
        </div>
        <div className="flex items-center gap-2 rounded-xl p-1" style={{ background: T.card, border: `1px solid ${T.border}` }}>
          <button onClick={() => changeMonth(-1)} className="p-2 rounded-lg hover:bg-black/30"><ChevronLeft size={16} /></button>
          <span className="text-sm font-medium px-2 capitalize">{monthName(refDate)}</span>
          <button onClick={() => changeMonth(1)} className="p-2 rounded-lg hover:bg-black/30"><ChevronRight size={16} /></button>
        </div>
      </header>

      <div className="grid lg:grid-cols-2 gap-5 stagger">
        {/* Pizza */}
        <div className="rounded-2xl p-5 md:p-6" style={{ background: T.card, border: `1px solid ${T.border}` }}>
          <h3 className="font-semibold text-sm uppercase tracking-wider mb-4" style={{ color: T.textDim }}>Distribuição de despesas</h3>
          {pieData.length === 0 ? (
            <p className="text-sm py-12 text-center" style={{ color: T.textDim }}>Sem despesas neste mês</p>
          ) : (
            <>
              <div style={{ height: 260 }}>
                <ResponsiveContainer>
                  <PieChart>
                    <Pie data={pieData} dataKey="value" innerRadius={70} outerRadius={110} paddingAngle={2}>
                      {pieData.map((d, i) => <Cell key={i} fill={d.color} stroke="none" />)}
                    </Pie>
                    <Tooltip
                      contentStyle={{ background: T.bgAlt, border: `1px solid ${T.border}`, borderRadius: 12, color: T.text }}
                      formatter={(v) => formatBRL(v)} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2 mt-2">
                {pieData.slice(0, 6).map((d, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm">
                    <div className="w-3 h-3 rounded-full" style={{ background: d.color }} />
                    <span className="flex-1 truncate">{d.name}</span>
                    <span className="tabular text-xs" style={{ color: T.textDim }}>{((d.value / totalExp) * 100).toFixed(0)}%</span>
                    <span className="tabular text-sm">{formatBRL(d.value)}</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Barras */}
        <div className="rounded-2xl p-5 md:p-6" style={{ background: T.card, border: `1px solid ${T.border}` }}>
          <h3 className="font-semibold text-sm uppercase tracking-wider mb-4" style={{ color: T.textDim }}>Receitas × Despesas (6 meses)</h3>
          <div style={{ height: 320 }}>
            <ResponsiveContainer>
              <BarChart data={barData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={T.border} vertical={false} />
                <XAxis dataKey="month" stroke={T.textDim} tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis stroke={T.textDim} tick={{ fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => 'R$' + (v/1000).toFixed(0) + 'k'} />
                <Tooltip
                  contentStyle={{ background: T.bgAlt, border: `1px solid ${T.border}`, borderRadius: 12, color: T.text }}
                  cursor={{ fill: T.border + '60' }}
                  formatter={(v) => formatBRL(v)} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="Receitas" fill={T.income} radius={[6, 6, 0, 0]} />
                <Bar dataKey="Despesas" fill={T.expense} radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top transações */}
        <div className="rounded-2xl p-5 md:p-6 lg:col-span-2" style={{ background: T.card, border: `1px solid ${T.border}` }}>
          <h3 className="font-semibold text-sm uppercase tracking-wider mb-4" style={{ color: T.textDim }}>Maiores despesas do mês</h3>
          {monthTx.filter(t => t.type === 'expense').length === 0 ? (
            <p className="text-sm py-8 text-center" style={{ color: T.textDim }}>Sem despesas</p>
          ) : (
            <div className="space-y-1">
              {monthTx.filter(t => t.type === 'expense').sort((a, b) => b.amount - a.amount).slice(0, 8).map((tx, i) => {
                const c = state.categories.find(x => x.id === tx.categoryId);
                const Ico = c ? (ICON_MAP[c.icon] || HelpCircle) : HelpCircle;
                return (
                  <div key={tx.id} className="flex items-center gap-3 py-2.5 border-b last:border-0" style={{ borderColor: T.border }}>
                    <span className="font-display text-lg w-6 text-center" style={{ color: T.textDim }}>{i + 1}</span>
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center"
                         style={{ background: (c?.color || T.textDim) + '25', color: c?.color || T.textDim }}>
                      <Ico size={15} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{tx.description}</p>
                      <p className="text-xs" style={{ color: T.textDim }}>{c?.name} · {formatDate(tx.date)}</p>
                    </div>
                    <p className="font-display tabular">{formatBRL(tx.amount)}</p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   AJUSTES (CONTAS, CATEGORIAS, ETC)
   ========================================================= */
function Settings({ state, dispatch }) {
  const [accModal, setAccModal] = useState(null);
  const [showCats, setShowCats] = useState(false);
  const [quickBalanceId, setQuickBalanceId] = useState(null);
  const [quickBalanceVal, setQuickBalanceVal] = useState('');
  const fileInputRef = useRef(null);

  return (
    <div className="p-5 md:p-10 max-w-3xl mx-auto fade-in">
      <header className="mb-6">
        <p className="text-sm" style={{ color: T.textDim }}>Personalize</p>
        <h2 className="font-display text-3xl md:text-4xl mt-1">Ajustes</h2>
      </header>

      {/* Contas */}
      <section className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-sm uppercase tracking-wider" style={{ color: T.textDim }}>Minhas contas</h3>
          <button onClick={() => setAccModal({})} className="text-xs flex items-center gap-1" style={{ color: T.accent }}>
            <Plus size={12} /> Adicionar
          </button>
        </div>
        <div className="rounded-2xl overflow-hidden" style={{ background: T.card, border: `1px solid ${T.border}` }}>
          {state.accounts.length === 0 ? (
            <div className="px-4 py-8 text-center">
              <p className="text-sm" style={{ color: T.textDim }}>Nenhuma conta cadastrada</p>
            </div>
          ) : state.accounts.map((a, i) => {
            const Ico = ICON_MAP[a.icon] || Wallet;
            const typeName = { checking: 'Conta corrente', savings: 'Poupança', credit: 'Cartão de crédito', cash: 'Dinheiro' }[a.type] || a.type;
            const isEditingBalance = quickBalanceId === a.id;

            return (
              <div key={a.id}
                className="flex items-center gap-3 px-4 py-3.5 transition-colors"
                style={{ borderBottom: i < state.accounts.length - 1 ? `1px solid ${T.border}` : 'none' }}>
                <button onClick={() => setAccModal(a)}
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 active:scale-95 transition-transform"
                  style={{ background: (a.color || T.accent) + '25', color: a.color || T.accent }}>
                  <Ico size={17} />
                </button>
                <button onClick={() => setAccModal(a)} className="flex-1 text-left min-w-0">
                  <p className="font-medium text-sm truncate">{a.name}</p>
                  <p className="text-xs" style={{ color: T.textDim }}>{typeName}</p>
                </button>
                <div className="text-right flex-shrink-0">
                  {isEditingBalance ? (
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs" style={{ color: T.textDim }}>R$</span>
                      <input
                        type="number"
                        step="0.01"
                        value={quickBalanceVal}
                        onChange={e => setQuickBalanceVal(e.target.value)}
                        onKeyDown={e => {
                          if (e.key === 'Enter') {
                            const val = parseFloat(quickBalanceVal);
                            if (!isNaN(val)) {
                              if (a.type === 'credit') {
                                dispatch({ type: 'UPDATE_ACCOUNT', payload: { ...a, invoice: val } });
                              } else {
                                dispatch({ type: 'UPDATE_ACCOUNT', payload: { ...a, balance: val } });
                              }
                            }
                            setQuickBalanceId(null);
                          }
                          if (e.key === 'Escape') setQuickBalanceId(null);
                        }}
                        autoFocus
                        className="w-24 py-1 px-2 rounded-lg text-right text-sm outline-none font-display tabular"
                        style={{ background: T.bgAlt, border: `1px solid ${T.accent}`, color: T.text }}
                      />
                      <button onClick={() => {
                          const val = parseFloat(quickBalanceVal);
                          if (!isNaN(val)) {
                            if (a.type === 'credit') {
                              dispatch({ type: 'UPDATE_ACCOUNT', payload: { ...a, invoice: val } });
                            } else {
                              dispatch({ type: 'UPDATE_ACCOUNT', payload: { ...a, balance: val } });
                            }
                          }
                          setQuickBalanceId(null);
                        }}
                        className="w-7 h-7 rounded-md flex items-center justify-center"
                        style={{ background: T.accent, color: T.bg }}>
                        <Check size={14} />
                      </button>
                      <button onClick={() => setQuickBalanceId(null)}
                        className="w-7 h-7 rounded-md flex items-center justify-center"
                        style={{ background: T.bgAlt, color: T.textDim }}>
                        <X size={14} />
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setQuickBalanceId(a.id);
                        setQuickBalanceVal(a.type === 'credit' ? String(a.invoice || 0) : String(a.balance || 0));
                      }}
                      className="group/bal flex items-center gap-1.5 px-2 py-1 -mr-2 rounded-lg transition-colors hover:bg-black/20 active:bg-black/30"
                    >
                      {a.type === 'credit' ? (
                        <div className="text-right">
                          <p className="font-display tabular text-base" style={{ color: T.expense }}>{formatBRL(a.invoice || 0)}</p>
                          <p className="text-[10px]" style={{ color: T.textDim }}>fatura · dia {a.dueDay || 10}</p>
                        </div>
                      ) : (
                        <p className="font-display tabular text-base">{formatBRL(a.balance || 0)}</p>
                      )}
                      <Edit3 size={12} className="opacity-40 group-hover/bal:opacity-100 transition-opacity" style={{ color: T.textDim }} />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
        <p className="text-[10px] mt-2 px-1" style={{ color: T.textFaint }}>
          Toque no valor pra ajustar o saldo rapidamente · Toque no ícone ou nome pra editar a conta
        </p>
      </section>

      {/* Categorias */}
      <section className="mb-6">
        <button onClick={() => setShowCats(!showCats)}
          className="w-full flex items-center justify-between py-4 px-5 rounded-2xl"
          style={{ background: T.card, border: `1px solid ${T.border}` }}>
          <div className="flex items-center gap-3">
            <Tag size={18} style={{ color: T.accent }} />
            <div className="text-left">
              <p className="font-medium text-sm">Categorias</p>
              <p className="text-xs" style={{ color: T.textDim }}>{state.categories.length} cadastradas</p>
            </div>
          </div>
          <ChevronRight size={16} style={{ color: T.textDim, transform: showCats ? 'rotate(90deg)' : 'none', transition: 'transform .2s' }} />
        </button>
        {showCats && (
          <div className="mt-3 rounded-2xl p-4 grid grid-cols-2 sm:grid-cols-3 gap-2" style={{ background: T.card, border: `1px solid ${T.border}` }}>
            {state.categories.map(c => {
              const Ico = ICON_MAP[c.icon] || HelpCircle;
              return (
                <div key={c.id} className="flex items-center gap-2 px-3 py-2 rounded-lg" style={{ background: T.bgAlt }}>
                  <div className="w-7 h-7 rounded-md flex items-center justify-center" style={{ background: c.color + '30', color: c.color }}>
                    <Ico size={13} />
                  </div>
                  <span className="text-xs truncate flex-1">{c.name}</span>
                  <span className="text-[9px] uppercase" style={{ color: T.textFaint }}>{c.type === 'income' ? 'rec' : 'desp'}</span>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Backup / Exportar / Importar */}
      <section className="mb-6">
        <h3 className="font-semibold text-sm uppercase tracking-wider mb-3 px-1" style={{ color: T.textDim }}>Seus dados</h3>
        <div className="rounded-2xl overflow-hidden" style={{ background: T.card, border: `1px solid ${T.border}` }}>
          {/* Exportar */}
          <button onClick={() => {
              const data = {
                _app: 'tesouro-finapp',
                _version: 1,
                _exported: new Date().toISOString(),
                transactions: state.transactions,
                accounts: state.accounts,
                categories: state.categories,
                budgets: state.budgets,
                goals: state.goals,
                userName: state.userName,
              };
              const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = `tesouro-backup-${new Date().toISOString().slice(0, 10)}.json`;
              document.body.appendChild(a);
              a.click();
              document.body.removeChild(a);
              URL.revokeObjectURL(url);
            }}
            className="w-full flex items-center gap-3 px-4 py-4 hover:bg-black/20 active:bg-black/30 transition-colors"
            style={{ borderBottom: `1px solid ${T.border}` }}>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: T.accent + '25', color: T.accent }}>
              <Download size={17} />
            </div>
            <div className="flex-1 text-left">
              <p className="font-medium text-sm">Exportar backup</p>
              <p className="text-xs" style={{ color: T.textDim }}>Salva um arquivo com todos os seus dados</p>
            </div>
            <ChevronRight size={14} style={{ color: T.textDim }} />
          </button>

          {/* Importar */}
          <button onClick={() => fileInputRef.current?.click()}
            className="w-full flex items-center gap-3 px-4 py-4 hover:bg-black/20 active:bg-black/30 transition-colors">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: T.info + '25', color: T.info }}>
              <Upload size={17} />
            </div>
            <div className="flex-1 text-left">
              <p className="font-medium text-sm">Importar backup</p>
              <p className="text-xs" style={{ color: T.textDim }}>Restaura dados de um arquivo exportado</p>
            </div>
            <ChevronRight size={14} style={{ color: T.textDim }} />
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              const reader = new FileReader();
              reader.onload = (ev) => {
                try {
                  const data = JSON.parse(ev.target.result);
                  if (data._app !== 'tesouro-finapp') {
                    alert('Esse arquivo não é um backup do Tesouro.');
                    return;
                  }
                  if (!window.confirm(
                    `Importar backup de ${data._exported ? new Date(data._exported).toLocaleDateString('pt-BR') : 'data desconhecida'}?\n\n` +
                    `Contas: ${data.accounts?.length || 0}\n` +
                    `Transações: ${data.transactions?.length || 0}\n` +
                    `Metas: ${data.goals?.length || 0}\n\n` +
                    `⚠️ Isso vai SUBSTITUIR todos os dados atuais.`
                  )) return;
                  dispatch({
                    type: 'HYDRATE',
                    payload: {
                      transactions: data.transactions || [],
                      accounts: data.accounts || [],
                      categories: data.categories || state.categories,
                      budgets: data.budgets || [],
                      goals: data.goals || [],
                      userName: data.userName || state.userName,
                      onboardingDone: true,
                    },
                  });
                  alert('Backup importado com sucesso!');
                } catch (err) {
                  alert('Erro ao ler o arquivo. Certifique-se que é um backup válido do Tesouro.');
                }
              };
              reader.readAsText(file);
              // Reset o input pra permitir re-import do mesmo arquivo
              e.target.value = '';
            }}
          />
        </div>
        <p className="text-[10px] mt-2 px-1" style={{ color: T.textFaint }}>
          Recomendamos exportar um backup pelo menos uma vez por mês
        </p>
      </section>

      {/* Sobre / Reset */}
      <section className="rounded-2xl p-5" style={{ background: T.card, border: `1px solid ${T.border}` }}>
        <h3 className="font-semibold text-sm uppercase tracking-wider mb-3" style={{ color: T.textDim }}>Sobre</h3>
        <p className="text-sm leading-relaxed mb-3" style={{ color: T.text }}>
          <span className="font-display text-lg">Tesouro</span> é seu app pessoal de finanças. Os dados ficam salvos no seu navegador (privados) — você pode usar offline.
        </p>
        <p className="text-xs mb-4" style={{ color: T.textDim }}>
          Próximos passos planejados: importar extratos OFX/CSV, exportar relatórios em PDF, sincronização entre dispositivos e versão mobile nativa.
        </p>
        <button onClick={() => {
            if (window.confirm('Tem certeza? Isso vai apagar TUDO (transações, contas, orçamentos e metas) e te levar de volta pra tela inicial de cadastro.')) {
              dispatch({ type: 'RESET' });
            }
          }}
          className="text-xs px-3 py-2 rounded-lg" style={{ background: T.expense + '15', color: T.expense }}>
          Apagar tudo e recomeçar
        </button>
      </section>

      {accModal && <AccountModal initial={accModal} dispatch={dispatch} onClose={() => setAccModal(null)} />}
    </div>
  );
}

function AccountModal({ initial, dispatch, onClose }) {
  const isEdit = !!initial.id;
  const [name, setName] = useState(initial.name || '');
  const [type, setType] = useState(initial.type || 'checking');
  const [balance, setBalance] = useState(initial.balance ?? 0);
  const [limit, setLimit] = useState(initial.limit || 0);
  const [invoice, setInvoice] = useState(initial.invoice || 0);
  const [dueDay, setDueDay] = useState(initial.dueDay || 10);

  const submit = () => {
    if (!name.trim()) return alert('Dê um nome à conta');
    const data = {
      ...(isEdit ? { id: initial.id } : {}),
      name: name.trim(), type,
      icon: type === 'credit' ? 'card' : type === 'cash' ? 'cash' : 'bank',
      color: type === 'credit' ? T.warning : type === 'savings' ? T.income : T.accent,
    };
    if (type === 'credit') { data.balance = 0; data.limit = parseFloat(limit) || 0; data.invoice = parseFloat(invoice) || 0; data.dueDay = parseInt(dueDay) || 10; }
    else { data.balance = parseFloat(balance) || 0; }

    dispatch({ type: isEdit ? 'UPDATE_ACCOUNT' : 'ADD_ACCOUNT', payload: data });
    onClose();
  };

  return (
    <Modal onClose={onClose} title={isEdit ? 'Editar conta' : 'Nova conta'}>
      <Field label="Nome">
        <input value={name} onChange={e => setName(e.target.value)} placeholder="ex: Itaú" autoFocus
          className="w-full py-2.5 px-3 rounded-lg text-sm outline-none"
          style={{ background: T.bgAlt, border: `1px solid ${T.border}`, color: T.text }} />
      </Field>
      <Field label="Tipo">
        <div className="grid grid-cols-2 gap-2">
          {[['checking','Corrente'],['savings','Poupança'],['credit','Cartão crédito'],['cash','Dinheiro']].map(([v, l]) => (
            <button key={v} onClick={() => setType(v)}
              className="py-2 rounded-lg text-sm transition-all"
              style={{ background: type === v ? T.accent : T.bgAlt, color: type === v ? T.bg : T.text,
                       border: `1px solid ${type === v ? T.accent : T.border}` }}>
              {l}
            </button>
          ))}
        </div>
      </Field>
      {type === 'credit' ? (
        <>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Limite (R$)">
              <input type="number" step="0.01" value={limit} onChange={e => setLimit(e.target.value)}
                className="w-full py-2.5 px-3 rounded-lg text-sm outline-none tabular"
                style={{ background: T.bgAlt, border: `1px solid ${T.border}`, color: T.text }} />
            </Field>
            <Field label="Fatura atual">
              <input type="number" step="0.01" value={invoice} onChange={e => setInvoice(e.target.value)}
                className="w-full py-2.5 px-3 rounded-lg text-sm outline-none tabular"
                style={{ background: T.bgAlt, border: `1px solid ${T.border}`, color: T.text }} />
            </Field>
          </div>
          <Field label="Dia do vencimento">
            <input type="number" min="1" max="31" value={dueDay} onChange={e => setDueDay(e.target.value)}
              className="w-full py-2.5 px-3 rounded-lg text-sm outline-none tabular"
              style={{ background: T.bgAlt, border: `1px solid ${T.border}`, color: T.text }} />
          </Field>
        </>
      ) : (
        <Field label="Saldo atual (R$)">
          <input type="number" step="0.01" value={balance} onChange={e => setBalance(e.target.value)}
            className="w-full py-2.5 px-3 rounded-lg text-sm outline-none tabular"
            style={{ background: T.bgAlt, border: `1px solid ${T.border}`, color: T.text }} />
        </Field>
      )}

      <div className="flex gap-2 mt-6">
        {isEdit && (
          <button onClick={() => {
              if (window.confirm('Excluir esta conta?')) {
                dispatch({ type: 'DELETE_ACCOUNT', payload: initial.id });
                onClose();
              }
            }}
            className="px-4 py-3 rounded-xl text-sm font-medium" style={{ background: T.expense + '20', color: T.expense }}>
            <Trash2 size={16} />
          </button>
        )}
        <button onClick={onClose} className="flex-1 py-3 rounded-xl text-sm font-medium" style={{ background: T.bgAlt }}>Cancelar</button>
        <button onClick={submit} className="flex-1 py-3 rounded-xl text-sm font-semibold" style={{ background: T.accent, color: T.bg }}>
          {isEdit ? 'Salvar' : 'Adicionar'}
        </button>
      </div>
    </Modal>
  );
}

/* =========================================================
   ESTADO VAZIO
   ========================================================= */
function EmptyState({ icon: Icon, title, desc, action, actionLabel }) {
  return (
    <div className="rounded-3xl p-10 text-center" style={{ background: T.card, border: `1px dashed ${T.border}` }}>
      <div className="w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center"
        style={{ background: T.accent + '20', color: T.accent }}>
        <Icon size={26} />
      </div>
      <h3 className="font-display text-xl mb-1">{title}</h3>
      <p className="text-sm mb-5" style={{ color: T.textDim }}>{desc}</p>
      {action && (
        <button onClick={action} className="px-5 py-2.5 rounded-xl text-sm font-semibold"
          style={{ background: T.accent, color: T.bg }}>
          {actionLabel}
        </button>
      )}
    </div>
  );
}

/* =========================================================
   ONBOARDING - PRIMEIRA VEZ NO APP
   ========================================================= */
function Onboarding({ dispatch }) {
  const [step, setStep] = useState(0);
  const [userName, setUserName] = useState('');
  const [accountName, setAccountName] = useState('Conta Corrente');
  const [accountType, setAccountType] = useState('checking');
  const [accountBalance, setAccountBalance] = useState('');

  const next = () => {
    if (step === 0) return setStep(1);
    if (step === 1) {
      if (!userName.trim()) return alert('Como você quer ser chamado?');
      return setStep(2);
    }
    if (step === 2) {
      if (!accountName.trim()) return alert('Dê um nome à sua conta');
      const account = {
        id: uid(),
        name: accountName.trim(),
        type: accountType,
        balance: parseFloat(accountBalance) || 0,
        icon: accountType === 'cash' ? 'cash' : accountType === 'credit' ? 'card' : 'bank',
        color: accountType === 'savings' ? T.income : T.accent,
      };
      if (accountType === 'credit') {
        account.balance = 0;
        account.limit = parseFloat(accountBalance) || 0;
        account.invoice = 0;
        account.dueDay = 10;
      }
      dispatch({
        type: 'FINISH_ONBOARDING',
        payload: { userName: userName.trim(), accounts: [account] }
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-body pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] overflow-y-auto" style={{ background: T.bg, color: T.text }}>
      <style>{FONT_LINK}</style>

      {/* Barra de progresso */}
      <div className="px-6 pt-8 pb-4">
        <div className="flex gap-2">
          {[0, 1, 2].map(i => (
            <div key={i} className="flex-1 h-1 rounded-full transition-all"
              style={{ background: i <= step ? T.accent : T.border }} />
          ))}
        </div>
      </div>

      <div className="flex-1 flex items-start md:items-center justify-center px-6 py-8 pb-32 md:pb-8">
        <div className="w-full max-w-md slide-up" key={step}>
          {step === 0 && (
            <div className="text-center">
              <div className="w-20 h-20 rounded-3xl mx-auto mb-6 flex items-center justify-center"
                   style={{ background: T.accent }}>
                <span className="font-display font-bold text-4xl" style={{ color: T.bg }}>$</span>
              </div>
              <h1 className="font-display text-4xl md:text-5xl mb-3 leading-tight">
                Bem-vindo ao <span style={{ color: T.accent }}>Tesouro</span>
              </h1>
              <p className="text-base mb-8 leading-relaxed" style={{ color: T.textDim }}>
                Seu app pessoal pra organizar dinheiro, controlar gastos e alcançar suas metas.
                Vamos te configurar em 30 segundos.
              </p>
              <button onClick={next}
                className="w-full py-4 rounded-2xl font-semibold text-base transition-transform active:scale-[0.98]"
                style={{ background: T.accent, color: T.bg }}>
                Começar
              </button>
              <p className="text-xs mt-4" style={{ color: T.textFaint }}>
                🔒 Seus dados ficam só no seu aparelho. Privacidade total.
              </p>
            </div>
          )}

          {step === 1 && (
            <div>
              <p className="text-sm mb-2" style={{ color: T.textDim }}>Passo 1 de 2</p>
              <h2 className="font-display text-3xl md:text-4xl mb-2">Como você quer ser chamado?</h2>
              <p className="text-sm mb-8" style={{ color: T.textDim }}>
                Vai aparecer só pra você nas mensagens do app.
              </p>
              <input
                value={userName}
                onChange={e => setUserName(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && next()}
                placeholder="Seu nome ou apelido"
                autoFocus
                className="w-full py-4 px-4 rounded-2xl outline-none text-lg mb-6"
                style={{ background: T.card, border: `1px solid ${T.border}`, color: T.text }}
              />
              <div className="flex gap-3">
                <button onClick={() => setStep(0)}
                  className="px-6 py-4 rounded-2xl font-medium text-sm"
                  style={{ background: T.card, color: T.text, border: `1px solid ${T.border}` }}>
                  Voltar
                </button>
                <button onClick={next}
                  className="flex-1 py-4 rounded-2xl font-semibold"
                  style={{ background: T.accent, color: T.bg }}>
                  Próximo
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <p className="text-sm mb-2" style={{ color: T.textDim }}>Passo 2 de 2</p>
              <h2 className="font-display text-3xl md:text-4xl mb-2">Sua primeira conta</h2>
              <p className="text-sm mb-6" style={{ color: T.textDim }}>
                Pode ser sua conta do banco, carteira, ou cartão de crédito. Você pode adicionar mais depois.
              </p>

              <Field label="Nome da conta">
                <input
                  value={accountName}
                  onChange={e => setAccountName(e.target.value)}
                  placeholder="ex: Nubank, Itaú, Carteira"
                  className="w-full py-3 px-4 rounded-xl outline-none"
                  style={{ background: T.card, border: `1px solid ${T.border}`, color: T.text }}
                />
              </Field>

              <Field label="Tipo">
                <div className="grid grid-cols-2 gap-2">
                  {[
                    ['checking', 'Conta corrente'],
                    ['savings',  'Poupança'],
                    ['credit',   'Cartão crédito'],
                    ['cash',     'Dinheiro']
                  ].map(([v, l]) => (
                    <button key={v} onClick={() => setAccountType(v)}
                      className="py-3 rounded-xl text-sm transition-all"
                      style={{
                        background: accountType === v ? T.accent : T.card,
                        color: accountType === v ? T.bg : T.text,
                        border: `1px solid ${accountType === v ? T.accent : T.border}`,
                        fontWeight: accountType === v ? 600 : 500,
                      }}>
                      {l}
                    </button>
                  ))}
                </div>
              </Field>

              <Field label={accountType === 'credit' ? 'Limite do cartão (R$)' : 'Saldo atual (R$)'}>
                <input
                  type="number"
                  step="0.01"
                  value={accountBalance}
                  onChange={e => setAccountBalance(e.target.value)}
                  placeholder="0,00"
                  className="w-full py-3 px-4 rounded-xl outline-none font-display tabular text-2xl"
                  style={{ background: T.card, border: `1px solid ${T.border}`, color: T.text }}
                />
                <p className="text-xs mt-2" style={{ color: T.textFaint }}>
                  {accountType === 'credit'
                    ? 'Pode deixar 0 e ajustar depois.'
                    : 'Pode deixar 0 e ir registrando aos poucos.'}
                </p>
              </Field>

              <div className="flex gap-3 mt-6">
                <button onClick={() => setStep(1)}
                  className="px-6 py-4 rounded-2xl font-medium text-sm"
                  style={{ background: T.card, color: T.text, border: `1px solid ${T.border}` }}>
                  Voltar
                </button>
                <button onClick={next}
                  className="flex-1 py-4 rounded-2xl font-semibold"
                  style={{ background: T.accent, color: T.bg }}>
                  Concluir
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
