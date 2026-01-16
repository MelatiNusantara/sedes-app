import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

// Icons
const Layers = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>;
const Building = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>;
const Users = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>;
const DollarSign = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const TrendingUp = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>;
const Leaf = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>;
const Cloud = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" /></svg>;
const Shield = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>;
const Check = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>;
const ChevronRight = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>;
const ChevronDown = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>;
const Plus = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>;
const X = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>;
const Database = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" /></svg>;
const Briefcase = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>;
const Target = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" strokeWidth={2}/><circle cx="12" cy="12" r="6" strokeWidth={2}/><circle cx="12" cy="12" r="2" strokeWidth={2}/></svg>;
const Clipboard = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>;
const FileText = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>;
const AlertTriangle = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>;

const COLORS = ['#0ea5e9', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444'];
const SDG_COLORS = { 8: '#a21942', 12: '#bf8b2e', 13: '#3f7e44', 17: '#19486a' };

// Enhanced Sample Data
const sampleData = {
  fundInfo: { name: "CNY Impact Fund I", targetSize: 25000000 },
  portfolio: [{
    id: "sme-001", name: "NusaFibre Indonesia", sector: "Natural Fibres - Circular Economy", location: "Central Java, Indonesia",
    employees: 45, foundedYear: 2021,
    riskAssessment: { overallStatus: "Eligible", totalScore: 87, ddTier: 2,
      financial: { score: 85, status: "Low Risk" },
      operational: { score: 82, status: "Low Risk" },
      reputational: { score: 95, status: "Clean Record" }
    },
    layer1: { equity: { investmentAmount: 750000, ownership: 18.5, valuation: 4050000 },
      capTable: [{ name: "Founders", pct: 76.5 }, { name: "CNY Impact Fund I", pct: 18.5 }, { name: "Angels", pct: 5 }]
    },
    layer2: { tradeFinance: { totalLimit: 350000, totalUtilized: 205000 },
      revenue: [{ month: "Oct", amount: 95000 }, { month: "Nov", amount: 112000 }, { month: "Dec", amount: 128000 }]
    },
    layer3: { householdsSupported: 500, womenPercentage: 62, complianceRate: 100,
      sdgs: [{ num: 8, name: "Decent Work", progress: 78 }, { num: 12, name: "Responsible Consumption", progress: 85 }, { num: 13, name: "Climate Action", progress: 72 }, { num: 17, name: "Partnerships", progress: 65 }]
    },
    layer4: { totalCredits: 5200, economicValue: 124800, registry: "Verra VCS", status: "Validated" }
  }],
  investmentPackages: [
    { 
      id: "pkg-001", 
      name: "Pineapple Fiber Circularity Fund", 
      targetReturn: "12-15% IRR", 
      totalValue: 2500000, 
      status: "Active",
      description: "Integrated value chain investment in pineapple leaf fiber processing, connecting 500+ smallholder farmers to German automotive and textile markets.",
      businesses: [
        { name: "NusaFibre Indonesia", allocation: 1300000, type: "Equity + Trade Finance" },
        { name: "AgroFibre Processing", allocation: 800000, type: "Debt" },
        { name: "Circular Packaging Co", allocation: 400000, type: "Equity" }
      ],
      impactMetrics: { farmers: 500, women: 62, carbonCredits: 5200, sdgs: [8, 12, 13] },
      timeline: { start: "Q1 2026", deployment: "18 months", exit: "5-7 years" },
      riskRating: "Medium",
      minTicket: 100000
    },
    { 
      id: "pkg-002", 
      name: "Peatland Business Investment", 
      targetReturn: "10-14% IRR", 
      totalValue: 1500000, 
      status: "Draft",
      description: "Sustainable peatland restoration businesses including paludiculture, eco-tourism, and carbon credit generation.",
      businesses: [
        { name: "Peat Restore Kalimantan", allocation: 600000, type: "Equity" },
        { name: "Sago Palm Cooperative", allocation: 500000, type: "Trade Finance" },
        { name: "Wetland Eco Tours", allocation: 400000, type: "Debt" }
      ],
      impactMetrics: { farmers: 300, women: 45, carbonCredits: 12000, sdgs: [13, 15, 17] },
      timeline: { start: "Q3 2026", deployment: "24 months", exit: "7-10 years" },
      riskRating: "Medium-High",
      minTicket: 150000
    }
  ],
  approvalQueue: [
    { id: "t1", type: "Business Registration", entity: "BioCompost Sumatra", priority: "High" },
    { id: "t2", type: "Risk Assessment", entity: "Rattan Collective", priority: "Medium" },
    { id: "t3", type: "Funding Request", entity: "NusaFibre Indonesia", priority: "High", amount: 100000 }
  ],
  // DD Checklist Categories from KEM Manual
  ddCategories: {
    dataRoom: [
      { id: "A", name: "Fundraising & Investment", items: [
        { id: "A1", item: "Funding need, allocation, runway, and objective", priority: "Mandatory" },
        { id: "A2", item: "Existing valuation and methodology", priority: "Mandatory" },
        { id: "A3", item: "Status of round: commitments, closing deadline", priority: "Mandatory" },
        { id: "A4", item: "List of potential investors for next round", priority: "Mandatory" }
      ]},
      { id: "B", name: "Industry / Market", items: [
        { id: "B1", item: "Market sizing", priority: "Mandatory" },
        { id: "B2", item: "Market trends, evolution and drivers", priority: "Mandatory" },
        { id: "B3", item: "Market structure", priority: "Optional" }
      ]},
      { id: "C", name: "Solution", items: [
        { id: "C1", item: "User journey", priority: "Mandatory" },
        { id: "C2", item: "Solution details and operation model", priority: "Mandatory" },
        { id: "C3", item: "Existing IP rights and/or plan", priority: "Optional" }
      ]},
      { id: "D", name: "Competition", items: [
        { id: "D1", item: "Market position and SWOT analysis", priority: "Mandatory" },
        { id: "D2", item: "Competitor performance list", priority: "Mandatory" }
      ]},
      { id: "E", name: "Team", items: [
        { id: "E1", item: "C-level and senior management backgrounds", priority: "Mandatory" },
        { id: "E2", item: "Organization chart", priority: "Mandatory" },
        { id: "E3", item: "Key positions to be hired", priority: "Mandatory" }
      ]},
      { id: "F", name: "Finance & Accounting", items: [
        { id: "F1", item: "Historical P&L, Balance Sheet, Cash Flow (monthly)", priority: "Mandatory" },
        { id: "F2", item: "Cost structure, CAC/LTV metrics", priority: "Mandatory" },
        { id: "F3", item: "Audit reports", priority: "Mandatory" }
      ]},
      { id: "G", name: "Legal & Compliance", items: [
        { id: "G1", item: "Legal entity type (PT/PT PMA)", priority: "Mandatory" },
        { id: "G2", item: "Tax compliance status", priority: "Mandatory" },
        { id: "G3", item: "Licenses and legal framework compliance", priority: "Optional" }
      ]},
      { id: "H", name: "Impact (Social & Environmental)", items: [
        { id: "H1", item: "Impact measurement system", priority: "Mandatory" },
        { id: "H2", item: "Theory of Change", priority: "Mandatory" },
        { id: "H3", item: "Beneficiary demographics", priority: "Optional" }
      ]},
      { id: "I", name: "Capital Structure", items: [
        { id: "I1", item: "Shareholder list and proportions", priority: "Mandatory" },
        { id: "I2", item: "Financing history (equity, debt, grants)", priority: "Mandatory" }
      ]}
    ],
    needsAssessment: [
      { id: "NA1", question: "What types of investments are you considering? Why?" },
      { id: "NA2", question: "What instruments do you NOT want to pursue right now? Why?" },
      { id: "NA3", question: "What investor profile do you prefer? (hands-on, advisory, financial only)" },
      { id: "NA4", question: "What are red flags you watch out for in potential investors?" },
      { id: "NA5", question: "Are you open for multiple investors coming in together?" },
      { id: "NA6", question: "What non-financial support are you looking for?" },
      { id: "NA7", question: "Which investors have you engaged with? (names or profiles)" },
      { id: "NA8", question: "Which investors do you NOT want to meet?" },
      { id: "NA9", question: "Which specific investors do you want to connect with?" },
      { id: "NA10", question: "What typical feedback have you received from investors?" },
      { id: "NA11", question: "What feedback areas do you expect from investors?" },
      { id: "NA12", question: "Any specific questions for investors?" }
    ],
    kemTiers: [
      { tier: 1, name: "Light Assessment", range: "≤ Rp 500 million", areas: ["Legal & Registration", "Basic Governance", "Financial Statement", "Key Management"] },
      { tier: 2, name: "Moderate Assessment", range: "Rp 500M - 1.5B", areas: ["Registration Info", "Organizational Capacity", "Program Implementation", "M&E System", "Financial Management", "Payment Procedures", "Procurement", "Audit"] },
      { tier: 3, name: "Extensive Assessment", range: "> Rp 1.5 billion", areas: ["Full Capacity Assessment", "Risk Assessment", "Site Visit", "HR Review", "Governance Deep Dive"] }
    ]
  }
};

export default function SEDESPlatform() {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [activeLayer, setActiveLayer] = useState(1);
  const [investors, setInvestors] = useState([]);
  const [showAddInvestor, setShowAddInvestor] = useState(false);
  const [newInvestor, setNewInvestor] = useState({ name: '', type: 'DFI', commitment: '', status: 'Prospect' });
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [ddView, setDdView] = useState('overview');
  const [expandedCategory, setExpandedCategory] = useState(null);
  const [checklistStatus, setChecklistStatus] = useState({});

  const sme = sampleData.portfolio[0];
  const fmt = (n) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);

  const nav = [
    { id: 'dashboard', name: 'Dashboard', icon: Layers, color: 'bg-slate-600' },
    { id: 'layers', name: '4-Layer View', icon: Target, color: 'bg-indigo-600' },
    { id: 'duediligence', name: 'Due Diligence', icon: Shield, color: 'bg-red-600' },
    { id: 'approvals', name: 'Approvals', icon: Clipboard, color: 'bg-orange-600' },
    { id: 'investors', name: 'Investors', icon: Users, color: 'bg-teal-600' },
    { id: 'packages', name: 'Packages', icon: Briefcase, color: 'bg-violet-600' },
    { id: 'integrations', name: 'Integrations', icon: Database, color: 'bg-pink-600' }
  ];

  const addInvestor = () => {
    if (newInvestor.name && newInvestor.commitment) {
      setInvestors([...investors, { ...newInvestor, id: Date.now(), commitment: parseFloat(newInvestor.commitment) }]);
      setNewInvestor({ name: '', type: 'DFI', commitment: '', status: 'Prospect' });
      setShowAddInvestor(false);
    }
  };

  const toggleChecklist = (id) => {
    setChecklistStatus(prev => ({ ...prev, [id]: !prev[id] }));
  };

  // Dashboard Component
  const Dashboard = () => (
    <div className="space-y-4">
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-xl p-4 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 rounded-full blur-3xl"></div>
        <div className="relative flex justify-between items-start">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-emerald-400 rounded-lg flex items-center justify-center"><Layers className="w-5 h-5" /></div>
            <div><h1 className="text-xl font-bold">SEDES</h1><p className="text-slate-400 text-xs">Digital Venture Builder Platform</p></div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">{fmt(investors.filter(i => i.status === 'Committed').reduce((s, i) => s + i.commitment, 0))}</div>
            <div className="text-slate-400 text-sm">of {fmt(sampleData.fundInfo.targetSize)}</div>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-4 gap-3">
        {[
          { layer: 'L1', name: 'Finance', value: fmt(sme.layer1.equity.valuation), icon: DollarSign, bg: 'bg-blue-50 border-blue-200 text-blue-700' },
          { layer: 'L2', name: 'Trade', value: fmt(sme.layer2.tradeFinance.totalUtilized), icon: TrendingUp, bg: 'bg-emerald-50 border-emerald-200 text-emerald-700' },
          { layer: 'L3', name: 'Climate', value: `${sme.layer3.householdsSupported} HH`, icon: Leaf, bg: 'bg-amber-50 border-amber-200 text-amber-700' },
          { layer: 'L4', name: 'Carbon', value: `${sme.layer4.totalCredits.toLocaleString()} t`, icon: Cloud, bg: 'bg-purple-50 border-purple-200 text-purple-700' }
        ].map((l, i) => (
          <div key={i} className={`${l.bg} border rounded-lg p-3 cursor-pointer hover:shadow-md transition`} onClick={() => { setActiveSection('layers'); setActiveLayer(i + 1); }}>
            <div className="flex items-center justify-between mb-1"><span className="text-xs font-semibold">{l.layer}</span><l.icon className="w-4 h-4" /></div>
            <div className="text-xs text-slate-600">{l.name}</div>
            <div className="text-sm font-bold mt-1">{l.value}</div>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white border rounded-lg p-4">
          <h3 className="font-semibold text-sm mb-3 flex items-center gap-2"><Clipboard className="w-4 h-4" /> Pending Approvals</h3>
          <div className="space-y-2">
            {sampleData.approvalQueue.map(t => (
              <div key={t.id} className="flex items-center justify-between p-2 bg-slate-50 rounded">
                <div><div className="font-medium text-xs">{t.entity}</div><div className="text-xs text-slate-500">{t.type}</div></div>
                <span className={`px-2 py-0.5 rounded text-xs ${t.priority === 'High' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'}`}>{t.priority}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white border rounded-lg p-4">
          <h3 className="font-semibold text-sm mb-3 flex items-center gap-2"><Target className="w-4 h-4" /> SDG Impact</h3>
          <div className="grid grid-cols-2 gap-2">
            {sme.layer3.sdgs.map(sdg => (
              <div key={sdg.num} className="p-2 rounded" style={{ backgroundColor: `${SDG_COLORS[sdg.num]}15` }}>
                <div className="flex items-center gap-1 mb-1">
                  <div className="w-5 h-5 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ backgroundColor: SDG_COLORS[sdg.num] }}>{sdg.num}</div>
                  <span className="text-xs font-medium">{sdg.name}</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-1"><div className="h-1 rounded-full" style={{ width: `${sdg.progress}%`, backgroundColor: SDG_COLORS[sdg.num] }}></div></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  // Layer View Component
  const LayerView = () => {
    const layers = [
      { id: 1, name: 'Finance', icon: DollarSign, bg: 'bg-blue-50 border-blue-200 text-blue-700' },
      { id: 2, name: 'Trade', icon: TrendingUp, bg: 'bg-emerald-50 border-emerald-200 text-emerald-700' },
      { id: 3, name: 'Climate', icon: Leaf, bg: 'bg-amber-50 border-amber-200 text-amber-700' },
      { id: 4, name: 'Carbon', icon: Cloud, bg: 'bg-purple-50 border-purple-200 text-purple-700' }
    ];
    return (
      <div className="space-y-4">
        <div className="flex gap-2">
          {layers.map(l => (
            <button key={l.id} onClick={() => setActiveLayer(l.id)} className={`flex-1 p-2 rounded-lg border-2 transition ${activeLayer === l.id ? l.bg : 'bg-white border-slate-200'}`}>
              <div className="flex items-center gap-1 justify-center"><l.icon className="w-4 h-4" /><span className="text-xs font-semibold">L{l.id}: {l.name}</span></div>
            </button>
          ))}
        </div>
        {activeLayer === 1 && (
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white border rounded-lg p-4">
              <h4 className="font-semibold text-sm mb-3">Equity Investment</h4>
              {[['Investment', fmt(sme.layer1.equity.investmentAmount)], ['Ownership', `${sme.layer1.equity.ownership}%`], ['Valuation', fmt(sme.layer1.equity.valuation)]].map(([k, v]) => (
                <div key={k} className="flex justify-between py-1 border-b border-slate-100 text-sm"><span className="text-slate-600">{k}</span><span className="font-medium">{v}</span></div>
              ))}
            </div>
            <div className="bg-white border rounded-lg p-4">
              <h4 className="font-semibold text-sm mb-3">Cap Table</h4>
              <div className="h-32">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart><Pie data={sme.layer1.capTable.map(c => ({ name: c.name, value: c.pct }))} dataKey="value" cx="50%" cy="50%" outerRadius={50} label={({ value }) => `${value}%`}>
                    {sme.layer1.capTable.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                  </Pie><Tooltip /></PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}
        {activeLayer === 2 && (
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3"><div className="text-xs text-slate-600">Total Facility</div><div className="text-lg font-bold text-emerald-700">{fmt(sme.layer2.tradeFinance.totalLimit)}</div></div>
              <div className="bg-white border rounded-lg p-3"><div className="text-xs text-slate-600">Utilized</div><div className="text-lg font-bold">{fmt(sme.layer2.tradeFinance.totalUtilized)}</div></div>
              <div className="bg-white border rounded-lg p-3"><div className="text-xs text-slate-600">Available</div><div className="text-lg font-bold">{fmt(sme.layer2.tradeFinance.totalLimit - sme.layer2.tradeFinance.totalUtilized)}</div></div>
            </div>
            <div className="bg-white border rounded-lg p-4">
              <h4 className="font-semibold text-sm mb-3">Revenue Trend</h4>
              <div className="h-40">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={sme.layer2.revenue}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="month" tick={{fontSize: 12}} /><YAxis tickFormatter={v => `$${v/1000}k`} tick={{fontSize: 12}} /><Tooltip formatter={v => fmt(v)} /><Area type="monotone" dataKey="amount" stroke="#10b981" fill="#10b98130" /></AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}
        {activeLayer === 3 && (
          <div className="space-y-4">
            <div className="grid grid-cols-4 gap-3">
              {[['Households', sme.layer3.householdsSupported], ['Women %', `${sme.layer3.womenPercentage}%`], ['Compliance', `${sme.layer3.complianceRate}%`], ['SDGs', 4]].map(([k, v]) => (
                <div key={k} className="bg-amber-50 border border-amber-200 rounded-lg p-3"><div className="text-xs text-slate-600">{k}</div><div className="text-lg font-bold">{v}</div></div>
              ))}
            </div>
            <div className="bg-white border rounded-lg p-4">
              <h4 className="font-semibold text-sm mb-3">SDG Alignment</h4>
              <div className="space-y-2">
                {sme.layer3.sdgs.map(sdg => (
                  <div key={sdg.num} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded flex items-center justify-center text-white font-bold text-sm" style={{ backgroundColor: SDG_COLORS[sdg.num] }}>{sdg.num}</div>
                    <div className="flex-1"><div className="text-sm font-medium">{sdg.name}</div><div className="w-full bg-slate-200 rounded-full h-1.5 mt-1"><div className="h-1.5 rounded-full" style={{ width: `${sdg.progress}%`, backgroundColor: SDG_COLORS[sdg.num] }}></div></div></div>
                    <span className="text-sm font-bold">{sdg.progress}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
        {activeLayer === 4 && (
          <div className="space-y-4">
            <div className="bg-gradient-to-br from-purple-600 to-violet-700 rounded-lg p-4 text-white">
              <h4 className="font-semibold mb-3">Carbon Credit Portfolio</h4>
              <div className="grid grid-cols-3 gap-4">
                <div><div className="text-purple-200 text-xs">Total Credits</div><div className="text-2xl font-bold">{sme.layer4.totalCredits.toLocaleString()}</div><div className="text-purple-200 text-xs">tCO2e</div></div>
                <div><div className="text-purple-200 text-xs">Economic Value</div><div className="text-2xl font-bold">{fmt(sme.layer4.economicValue)}</div></div>
                <div><div className="text-purple-200 text-xs">Status</div><div className="text-lg font-semibold">{sme.layer4.status}</div><div className="text-purple-200 text-xs">{sme.layer4.registry}</div></div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  // Enhanced Due Diligence Component
  const DueDiligence = () => (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-bold">Due Diligence & Risk Assessment</h2>
        <div className="flex gap-2">
          {['overview', 'dataroom', 'needs', 'tiers'].map(v => (
            <button key={v} onClick={() => setDdView(v)} className={`px-3 py-1 rounded text-xs font-medium ${ddView === v ? 'bg-red-600 text-white' : 'bg-slate-100'}`}>
              {v === 'overview' ? 'Overview' : v === 'dataroom' ? 'Data Room' : v === 'needs' ? 'Needs Assessment' : 'DD Tiers'}
            </button>
          ))}
        </div>
      </div>

      {ddView === 'overview' && (
        <>
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2"><Check className="w-6 h-6 text-green-600" /><div><h3 className="font-bold">{sme.name}</h3><p className="text-sm text-slate-600">{sme.sector}</p></div></div>
              <div className="text-right"><div className="text-3xl font-bold text-green-600">{sme.riskAssessment.totalScore}/100</div><span className="inline-block mt-1 px-3 py-0.5 rounded-full text-sm font-medium bg-green-200 text-green-800">{sme.riskAssessment.overallStatus}</span></div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {[{ name: 'Financial Risk', score: sme.riskAssessment.financial.score, status: sme.riskAssessment.financial.status }, { name: 'Operational Risk', score: sme.riskAssessment.operational.score, status: sme.riskAssessment.operational.status }, { name: 'Reputational Risk', score: sme.riskAssessment.reputational.score, status: sme.riskAssessment.reputational.status }].map((r, i) => (
              <div key={i} className="bg-white border rounded-lg p-4">
                <div className="flex justify-between items-start mb-3"><h4 className="font-semibold text-sm">{r.name}</h4><span className="px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-700">{r.status}</span></div>
                <div className="flex justify-between text-sm mb-1"><span>Score</span><span className="font-bold">{r.score}/100</span></div>
                <div className="w-full bg-slate-200 rounded-full h-2"><div className="h-2 rounded-full bg-green-500" style={{ width: `${r.score}%` }}></div></div>
              </div>
            ))}
          </div>
        </>
      )}

      {ddView === 'dataroom' && (
        <div className="space-y-3">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <div className="flex items-center gap-2"><FileText className="w-5 h-5 text-blue-600" /><div><h4 className="font-semibold text-sm">Data Room Checklist</h4><p className="text-xs text-slate-600">Based on investment DD inquiry template</p></div></div>
          </div>
          {sampleData.ddCategories.dataRoom.map(cat => (
            <div key={cat.id} className="bg-white border rounded-lg overflow-hidden">
              <button onClick={() => setExpandedCategory(expandedCategory === cat.id ? null : cat.id)} className="w-full p-3 flex items-center justify-between hover:bg-slate-50">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 bg-slate-200 rounded flex items-center justify-center text-xs font-bold">{cat.id}</span>
                  <span className="font-medium text-sm">{cat.name}</span>
                  <span className="text-xs text-slate-500">({cat.items.length} items)</span>
                </div>
                {expandedCategory === cat.id ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              </button>
              {expandedCategory === cat.id && (
                <div className="border-t divide-y">
                  {cat.items.map(item => (
                    <div key={item.id} className="p-3 flex items-center gap-3 hover:bg-slate-50">
                      <button onClick={() => toggleChecklist(item.id)} className={`w-5 h-5 rounded border-2 flex items-center justify-center ${checklistStatus[item.id] ? 'bg-green-500 border-green-500 text-white' : 'border-slate-300'}`}>
                        {checklistStatus[item.id] && <Check className="w-3 h-3" />}
                      </button>
                      <div className="flex-1">
                        <div className="text-sm">{item.item}</div>
                      </div>
                      <span className={`px-2 py-0.5 rounded text-xs ${item.priority === 'Mandatory' ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-600'}`}>{item.priority}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {ddView === 'needs' && (
        <div className="space-y-3">
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
            <div className="flex items-center gap-2"><Users className="w-5 h-5 text-amber-600" /><div><h4 className="font-semibold text-sm">Investor Needs Assessment</h4><p className="text-xs text-slate-600">12 questions to understand SME investment preferences</p></div></div>
          </div>
          <div className="bg-white border rounded-lg divide-y">
            {sampleData.ddCategories.needsAssessment.map((q, i) => (
              <div key={q.id} className="p-3">
                <div className="flex gap-3">
                  <span className="w-6 h-6 bg-amber-100 text-amber-700 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">{i + 1}</span>
                  <div className="flex-1">
                    <p className="text-sm font-medium mb-2">{q.question}</p>
                    <textarea className="w-full p-2 border rounded text-sm bg-slate-50 h-16" placeholder="Enter response..."></textarea>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {ddView === 'tiers' && (
        <div className="space-y-4">
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
            <div className="flex items-center gap-2"><Shield className="w-5 h-5 text-purple-600" /><div><h4 className="font-semibold text-sm">Due Diligence Tiers</h4><p className="text-xs text-slate-600">Assessment depth based on funding amount</p></div></div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {sampleData.ddCategories.kemTiers.map(tier => (
              <div key={tier.tier} className={`border rounded-lg overflow-hidden ${tier.tier === sme.riskAssessment.ddTier ? 'ring-2 ring-purple-500' : ''}`}>
                <div className={`p-3 text-white ${tier.tier === 1 ? 'bg-green-600' : tier.tier === 2 ? 'bg-amber-600' : 'bg-red-600'}`}>
                  <div className="text-xs font-medium">Tier {tier.tier}</div>
                  <div className="font-bold">{tier.name}</div>
                  <div className="text-xs opacity-80">{tier.range}</div>
                </div>
                <div className="p-3 bg-white">
                  <ul className="space-y-1">
                    {tier.areas.map((area, i) => (
                      <li key={i} className="text-xs flex items-center gap-1"><Check className="w-3 h-3 text-green-500" />{area}</li>
                    ))}
                  </ul>
                  {tier.tier === sme.riskAssessment.ddTier && (
                    <div className="mt-3 p-2 bg-purple-50 rounded text-xs text-purple-700 font-medium text-center">Current Assessment Level</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  // Approvals Component
  const Approvals = () => (
    <div className="space-y-4">
      <h2 className="text-lg font-bold">Approval Workflow</h2>
      <div className="bg-white border rounded-lg overflow-hidden">
        <div className="p-3 border-b bg-slate-50"><h3 className="font-semibold text-sm">Tasks Queue</h3></div>
        <div className="divide-y">
          {sampleData.approvalQueue.map(t => (
            <div key={t.id} className="p-3 flex items-center justify-between hover:bg-slate-50">
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded flex items-center justify-center ${t.type.includes('Business') ? 'bg-cyan-100 text-cyan-700' : t.type.includes('Risk') ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                  {t.type.includes('Business') ? <Building className="w-4 h-4" /> : t.type.includes('Risk') ? <Shield className="w-4 h-4" /> : <DollarSign className="w-4 h-4" />}
                </div>
                <div><div className="font-medium text-sm">{t.entity}</div><div className="text-xs text-slate-500">{t.type}</div></div>
              </div>
              <div className="flex items-center gap-3">
                {t.amount && <div className="text-right"><div className="font-bold text-sm">{fmt(t.amount)}</div></div>}
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${t.priority === 'High' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'}`}>{t.priority}</span>
                <div className="flex gap-1"><button className="p-1.5 bg-green-100 text-green-700 rounded hover:bg-green-200"><Check className="w-3 h-3" /></button><button className="p-1.5 bg-red-100 text-red-700 rounded hover:bg-red-200"><X className="w-3 h-3" /></button></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // Investors Component
  const Investors = () => {
    const statusColors = { Prospect: 'bg-slate-100 text-slate-700', 'In Discussion': 'bg-blue-100 text-blue-700', 'Due Diligence': 'bg-amber-100 text-amber-700', Committed: 'bg-green-100 text-green-700', Declined: 'bg-red-100 text-red-700' };
    return (
      <div className="space-y-4">
        <div className="flex justify-between items-center"><h2 className="text-lg font-bold">Investor Pipeline</h2><button onClick={() => setShowAddInvestor(true)} className="flex items-center gap-1 px-3 py-1.5 bg-teal-600 text-white rounded text-sm hover:bg-teal-700"><Plus className="w-3 h-3" /> Add Investor</button></div>
        {showAddInvestor && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-4 w-full max-w-sm">
              <div className="flex justify-between items-center mb-3"><h3 className="font-semibold">Add Investor</h3><button onClick={() => setShowAddInvestor(false)}><X className="w-4 h-4" /></button></div>
              <div className="space-y-3">
                <input type="text" placeholder="Investor Name" value={newInvestor.name} onChange={e => setNewInvestor({ ...newInvestor, name: e.target.value })} className="w-full px-3 py-2 border rounded text-sm" />
                <select value={newInvestor.type} onChange={e => setNewInvestor({ ...newInvestor, type: e.target.value })} className="w-full px-3 py-2 border rounded text-sm">{['DFI', 'Family Office', 'Foundation', 'Corporate', 'HNWI'].map(t => <option key={t} value={t}>{t}</option>)}</select>
                <input type="number" placeholder="Commitment (USD)" value={newInvestor.commitment} onChange={e => setNewInvestor({ ...newInvestor, commitment: e.target.value })} className="w-full px-3 py-2 border rounded text-sm" />
                <select value={newInvestor.status} onChange={e => setNewInvestor({ ...newInvestor, status: e.target.value })} className="w-full px-3 py-2 border rounded text-sm">{['Prospect', 'In Discussion', 'Due Diligence', 'Committed', 'Declined'].map(s => <option key={s} value={s}>{s}</option>)}</select>
                <button onClick={addInvestor} className="w-full py-2 bg-teal-600 text-white rounded text-sm hover:bg-teal-700">Add Investor</button>
              </div>
            </div>
          </div>
        )}
        <div className="bg-white border rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-slate-50"><tr><th className="text-left p-3">Investor</th><th className="text-left p-3">Type</th><th className="text-right p-3">Commitment</th><th className="text-center p-3">Status</th><th className="p-3"></th></tr></thead>
            <tbody>
              {investors.length === 0 ? (<tr><td colSpan={5} className="p-6 text-center text-slate-500"><Users className="w-6 h-6 mx-auto mb-1 opacity-50" /><p className="text-sm">No investors yet</p></td></tr>
              ) : investors.map(inv => (
                <tr key={inv.id} className="border-t hover:bg-slate-50">
                  <td className="p-3 font-medium">{inv.name}</td>
                  <td className="p-3 text-slate-600">{inv.type}</td>
                  <td className="p-3 text-right font-semibold">{fmt(inv.commitment)}</td>
                  <td className="p-3 text-center"><span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[inv.status]}`}>{inv.status}</span></td>
                  <td className="p-3 text-center"><button onClick={() => setInvestors(investors.filter(i => i.id !== inv.id))} className="text-red-500 hover:text-red-700"><X className="w-3 h-3" /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  // Enhanced Packages Component with Detail Modal
  const Packages = () => (
    <div className="space-y-4">
      <div className="flex justify-between items-center"><h2 className="text-lg font-bold">Investment Packages</h2><button className="flex items-center gap-1 px-3 py-1.5 bg-violet-600 text-white rounded text-sm hover:bg-violet-700"><Plus className="w-3 h-3" /> Create Package</button></div>
      <div className="grid grid-cols-2 gap-4">
        {sampleData.investmentPackages.map(pkg => (
          <div key={pkg.id} className="bg-white border rounded-lg overflow-hidden">
            <div className="bg-gradient-to-r from-violet-600 to-purple-600 p-3 text-white">
              <div className="flex justify-between items-start"><h3 className="font-bold text-sm">{pkg.name}</h3><span className={`px-2 py-0.5 rounded text-xs font-medium ${pkg.status === 'Active' ? 'bg-green-400/20' : 'bg-white/20'}`}>{pkg.status}</span></div>
            </div>
            <div className="p-3">
              <p className="text-xs text-slate-600 mb-3 line-clamp-2">{pkg.description}</p>
              <div className="grid grid-cols-2 gap-3 mb-3">
                <div><div className="text-xs text-slate-500">Total Value</div><div className="font-bold">{fmt(pkg.totalValue)}</div></div>
                <div><div className="text-xs text-slate-500">Target Return</div><div className="font-bold">{pkg.targetReturn}</div></div>
              </div>
              <div className="flex gap-2 mb-3">
                {pkg.impactMetrics.sdgs.map(s => (
                  <span key={s} className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ backgroundColor: SDG_COLORS[s] || '#666' }}>{s}</span>
                ))}
              </div>
              <button onClick={() => setSelectedPackage(pkg)} className="w-full py-1.5 bg-violet-100 hover:bg-violet-200 text-violet-700 rounded text-xs font-medium flex items-center justify-center gap-1">View Details <ChevronRight className="w-3 h-3" /></button>
            </div>
          </div>
        ))}
      </div>

      {/* Package Detail Modal */}
      {selectedPackage && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl w-full max-w-2xl max-h-[90vh] overflow-auto">
            <div className="bg-gradient-to-r from-violet-600 to-purple-600 p-4 text-white sticky top-0">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-xl font-bold">{selectedPackage.name}</h2>
                  <p className="text-violet-200 text-sm">{selectedPackage.description}</p>
                </div>
                <button onClick={() => setSelectedPackage(null)} className="p-1 hover:bg-white/20 rounded"><X className="w-5 h-5" /></button>
              </div>
            </div>
            <div className="p-4 space-y-4">
              {/* Key Metrics */}
              <div className="grid grid-cols-4 gap-3">
                <div className="bg-slate-50 rounded-lg p-3 text-center">
                  <div className="text-xs text-slate-500">Total Value</div>
                  <div className="text-lg font-bold text-violet-600">{fmt(selectedPackage.totalValue)}</div>
                </div>
                <div className="bg-slate-50 rounded-lg p-3 text-center">
                  <div className="text-xs text-slate-500">Target Return</div>
                  <div className="text-lg font-bold">{selectedPackage.targetReturn}</div>
                </div>
                <div className="bg-slate-50 rounded-lg p-3 text-center">
                  <div className="text-xs text-slate-500">Min Ticket</div>
                  <div className="text-lg font-bold">{fmt(selectedPackage.minTicket)}</div>
                </div>
                <div className="bg-slate-50 rounded-lg p-3 text-center">
                  <div className="text-xs text-slate-500">Risk Rating</div>
                  <div className={`text-lg font-bold ${selectedPackage.riskRating === 'Medium' ? 'text-amber-600' : 'text-red-600'}`}>{selectedPackage.riskRating}</div>
                </div>
              </div>

              {/* Portfolio Companies */}
              <div className="border rounded-lg p-4">
                <h3 className="font-semibold text-sm mb-3 flex items-center gap-2"><Building className="w-4 h-4" /> Portfolio Businesses</h3>
                <div className="space-y-2">
                  {selectedPackage.businesses.map((b, i) => (
                    <div key={i} className="flex items-center justify-between p-2 bg-slate-50 rounded">
                      <div>
                        <div className="font-medium text-sm">{b.name}</div>
                        <div className="text-xs text-slate-500">{b.type}</div>
                      </div>
                      <div className="font-bold text-sm">{fmt(b.allocation)}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Impact Metrics */}
              <div className="border rounded-lg p-4">
                <h3 className="font-semibold text-sm mb-3 flex items-center gap-2"><Leaf className="w-4 h-4" /> Impact Metrics</h3>
                <div className="grid grid-cols-4 gap-3">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-emerald-600">{selectedPackage.impactMetrics.farmers}</div>
                    <div className="text-xs text-slate-500">Farmers Reached</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-pink-600">{selectedPackage.impactMetrics.women}%</div>
                    <div className="text-xs text-slate-500">Women Beneficiaries</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">{selectedPackage.impactMetrics.carbonCredits.toLocaleString()}</div>
                    <div className="text-xs text-slate-500">Carbon Credits (tCO2e)</div>
                  </div>
                  <div className="text-center">
                    <div className="flex justify-center gap-1">
                      {selectedPackage.impactMetrics.sdgs.map(s => (
                        <span key={s} className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ backgroundColor: SDG_COLORS[s] || '#666' }}>{s}</span>
                      ))}
                    </div>
                    <div className="text-xs text-slate-500 mt-1">SDG Alignment</div>
                  </div>
                </div>
              </div>

              {/* Timeline */}
              <div className="border rounded-lg p-4">
                <h3 className="font-semibold text-sm mb-3 flex items-center gap-2"><Target className="w-4 h-4" /> Investment Timeline</h3>
                <div className="flex items-center justify-between">
                  <div className="text-center flex-1">
                    <div className="w-10 h-10 bg-violet-100 rounded-full flex items-center justify-center mx-auto mb-1"><span className="text-violet-600 font-bold text-sm">1</span></div>
                    <div className="text-xs font-medium">Start</div>
                    <div className="text-xs text-slate-500">{selectedPackage.timeline.start}</div>
                  </div>
                  <div className="flex-1 h-0.5 bg-violet-200"></div>
                  <div className="text-center flex-1">
                    <div className="w-10 h-10 bg-violet-100 rounded-full flex items-center justify-center mx-auto mb-1"><span className="text-violet-600 font-bold text-sm">2</span></div>
                    <div className="text-xs font-medium">Deployment</div>
                    <div className="text-xs text-slate-500">{selectedPackage.timeline.deployment}</div>
                  </div>
                  <div className="flex-1 h-0.5 bg-violet-200"></div>
                  <div className="text-center flex-1">
                    <div className="w-10 h-10 bg-violet-100 rounded-full flex items-center justify-center mx-auto mb-1"><span className="text-violet-600 font-bold text-sm">3</span></div>
                    <div className="text-xs font-medium">Exit Horizon</div>
                    <div className="text-xs text-slate-500">{selectedPackage.timeline.exit}</div>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <button className="flex-1 py-2 bg-violet-600 text-white rounded-lg text-sm font-medium hover:bg-violet-700">Express Interest</button>
                <button className="flex-1 py-2 border border-violet-600 text-violet-600 rounded-lg text-sm font-medium hover:bg-violet-50">Download Teaser</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  // Integrations Component
  const Integrations = () => (
    <div className="space-y-4">
      <h2 className="text-lg font-bold">API & Integrations</h2>
      {[{ title: 'Carbon Registries', items: [{ name: 'Verra VCS', status: 'Connected' }, { name: 'Gold Standard', status: 'Available' }] }, { title: 'Payment Gateways', items: [{ name: 'BCA', status: 'Connected' }, { name: 'SWIFT', status: 'Connected' }, { name: 'Xendit', status: 'Available' }] }, { title: 'Document Verification', items: [{ name: 'OCR Engine', status: 'Active' }, { name: 'NIB Verification', status: 'Connected' }] }, { title: 'ESG Data', items: [{ name: 'IRIS+ Catalog', status: 'Connected' }, { name: 'SDG Standards', status: 'Connected' }] }].map((cat, i) => (
        <div key={i} className="bg-white border rounded-lg p-3">
          <h3 className="font-semibold text-sm mb-2">{cat.title}</h3>
          <div className="grid grid-cols-3 gap-2">
            {cat.items.map((item, j) => (
              <div key={j} className="p-2 bg-slate-50 rounded flex items-center justify-between">
                <span className="text-sm font-medium">{item.name}</span>
                <span className={`px-1.5 py-0.5 rounded text-xs font-medium ${item.status === 'Connected' || item.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-600'}`}>{item.status}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );

  const renderSection = () => {
    switch (activeSection) {
      case 'dashboard': return <Dashboard />;
      case 'layers': return <LayerView />;
      case 'duediligence': return <DueDiligence />;
      case 'approvals': return <Approvals />;
      case 'investors': return <Investors />;
      case 'packages': return <Packages />;
      case 'integrations': return <Integrations />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex">
      <div className="w-40 bg-slate-900 text-white p-3 flex flex-col">
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-1"><div className="w-6 h-6 bg-gradient-to-br from-cyan-400 to-emerald-400 rounded flex items-center justify-center"><Layers className="w-4 h-4" /></div><h1 className="font-bold text-sm">SEDES</h1></div>
          <p className="text-slate-400 text-xs">Digital Venture Builder</p>
        </div>
        <div className="mb-3 p-2 bg-slate-800 rounded">
          <div className="flex items-center gap-2"><div className="w-5 h-5 bg-cyan-600 rounded-full flex items-center justify-center text-xs font-bold">A</div><div><div className="text-xs font-medium">Admin</div></div></div>
        </div>
        <nav className="flex-1 space-y-1">
          {nav.map(item => (
            <button key={item.id} onClick={() => setActiveSection(item.id)} className={`w-full flex items-center gap-2 px-2 py-1.5 rounded transition text-xs ${activeSection === item.id ? `${item.color} text-white` : 'text-slate-300 hover:bg-slate-800'}`}>
              <item.icon className="w-3 h-3" />{item.name}
            </button>
          ))}
        </nav>
        <div className="pt-3 border-t border-slate-700 text-xs text-slate-500">v2.1 Enhanced</div>
      </div>
      <div className="flex-1 p-4 overflow-auto">{renderSection()}</div>
    </div>
  );
}
