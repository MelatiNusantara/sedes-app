import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, BarChart, Bar, LineChart, Line } from 'recharts';

// Icons
const Briefcase = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>;
const TrendingUp = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>;
const Globe = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const Leaf = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>;
const FileText = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>;
const Download = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>;
const Eye = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>;
const DollarSign = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const Users = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>;
const Building = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>;
const ChevronRight = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>;
const ChevronDown = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>;
const X = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>;
const Home = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>;
const PieChartIcon = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" /></svg>;
const Clock = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const Check = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>;
const Star = ({ className }) => <svg className={className} fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>;
const MapPin = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;
const Calendar = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>;
const Shield = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>;

const COLORS = ['#0ea5e9', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444', '#ec4899'];
const SDG_COLORS = { 1: '#e5243b', 8: '#a21942', 12: '#bf8b2e', 13: '#3f7e44', 15: '#56c02b', 17: '#19486a' };

// Investor Data
const investorData = {
  profile: {
    id: "INV-001",
    name: "Green Horizon Foundation",
    type: "Foundation",
    contact: { name: "Sarah Mitchell", role: "Program Director", email: "sarah@greenhorizon.org" },
    aum: 150000000,
    impactFocus: ["Climate", "Sustainable Agriculture", "Gender Equity"]
  },
  commitment: {
    totalCommitted: 5000000,
    deployed: 3200000,
    reserved: 1800000,
    fund: "CNY Impact Fund I",
    commitmentDate: "2025-03-15",
    vintage: 2025
  },
  portfolio: {
    navHistory: [
      { quarter: "Q1 25", nav: 3000000 }, { quarter: "Q2 25", nav: 3100000 },
      { quarter: "Q3 25", nav: 3250000 }, { quarter: "Q4 25", nav: 3420000 }
    ],
    currentNAV: 3420000,
    irr: 14.2,
    tvpi: 1.07,
    dpi: 0.0,
    companies: [
      { id: "SME-001", name: "NusaFibre Indonesia", sector: "Natural Fibres", invested: 750000, currentValue: 825000, ownership: 18.5, status: "Active" },
      { id: "SME-002", name: "BioPeat Solutions", sector: "Peatland Restoration", invested: 500000, currentValue: 545000, ownership: 15, status: "Active" },
      { id: "SME-003", name: "CocoCarbon Sumatra", sector: "Biochar/Carbon", invested: 650000, currentValue: 702000, ownership: 20, status: "Active" },
      { id: "SME-004", name: "AquaSmart Fisheries", sector: "Sustainable Aquaculture", invested: 400000, currentValue: 420000, ownership: 12, status: "Active" },
      { id: "SME-005", name: "EcoTextile Java", sector: "Circular Fashion", invested: 350000, currentValue: 371000, ownership: 10, status: "Active" },
      { id: "SME-006", name: "MangroveBlue", sector: "Blue Carbon", invested: 550000, currentValue: 557000, ownership: 16, status: "Pipeline" }
    ]
  },
  impact: {
    summary: {
      totalBeneficiaries: 2850,
      jobsCreated: 312,
      womenEmpowered: 1680,
      carbonAvoided: 18500,
      landRestored: 2400
    },
    byCompany: [
      { name: "NusaFibre", households: 500, jobs: 45, carbon: 5200 },
      { name: "BioPeat", households: 320, jobs: 28, carbon: 4800 },
      { name: "CocoCarbon", households: 450, jobs: 52, carbon: 3200 },
      { name: "AquaSmart", households: 280, jobs: 35, carbon: 2100 },
      { name: "EcoTextile", households: 180, jobs: 62, carbon: 1500 },
      { name: "MangroveBlue", households: 420, jobs: 38, carbon: 1700 }
    ],
    sdgContribution: [
      { sdg: 1, name: "No Poverty", progress: 72 },
      { sdg: 8, name: "Decent Work", progress: 85 },
      { sdg: 12, name: "Responsible Consumption", progress: 78 },
      { sdg: 13, name: "Climate Action", progress: 82 },
      { sdg: 15, name: "Life on Land", progress: 68 },
      { sdg: 17, name: "Partnerships", progress: 75 }
    ]
  },
  availablePackages: [
    { 
      id: "PKG-003", name: "Mangrove Blue Carbon Fund", 
      size: 3000000, minTicket: 250000, targetIRR: "10-14%", 
      sector: "Blue Carbon", location: "Sumatra & Kalimantan",
      status: "Open", deployed: 45, sdgs: [13, 14, 15],
      description: "Investing in mangrove restoration and sustainable coastal livelihoods across Indonesian archipelago.",
      companies: 4, timeline: "Q2 2026 - Q4 2031"
    },
    { 
      id: "PKG-004", name: "Circular Agri-Tech Fund", 
      size: 4000000, minTicket: 200000, targetIRR: "15-18%", 
      sector: "AgriTech", location: "Java & Sulawesi",
      status: "Open", deployed: 30, sdgs: [2, 12, 13],
      description: "Technology-enabled circular agriculture solutions reducing waste and emissions.",
      companies: 6, timeline: "Q1 2026 - Q2 2030"
    },
    { 
      id: "PKG-005", name: "Women-Led Enterprise Fund", 
      size: 2500000, minTicket: 150000, targetIRR: "12-15%", 
      sector: "Gender Lens", location: "Pan-Indonesia",
      status: "Coming Soon", deployed: 0, sdgs: [5, 8, 10],
      description: "Supporting women-led and women-benefiting enterprises across sectors.",
      companies: 8, timeline: "Q3 2026 - Q1 2031"
    }
  ],
  documents: [
    { id: "DOC-001", name: "Q4 2025 Quarterly Report", type: "Report", date: "2026-01-05", size: "2.4 MB" },
    { id: "DOC-002", name: "CNY Impact Fund I - LPA", type: "Legal", date: "2025-03-15", size: "1.8 MB" },
    { id: "DOC-003", name: "ESG Policy & Framework", type: "Policy", date: "2025-02-20", size: "0.9 MB" },
    { id: "DOC-004", name: "Annual Impact Report 2025", type: "Report", date: "2025-12-31", size: "5.2 MB" },
    { id: "DOC-005", name: "Capital Call Notice #3", type: "Notice", date: "2025-11-01", size: "0.3 MB" }
  ],
  capitalActivity: [
    { date: "2025-03-15", type: "Commitment", amount: 5000000, description: "Initial LP commitment" },
    { date: "2025-04-01", type: "Capital Call", amount: -1500000, description: "Capital Call #1 (30%)" },
    { date: "2025-07-15", type: "Capital Call", amount: -1000000, description: "Capital Call #2 (20%)" },
    { date: "2025-11-01", type: "Capital Call", amount: -700000, description: "Capital Call #3 (14%)" }
  ]
};

export default function SEDESInvestorView() {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [showInterestModal, setShowInterestModal] = useState(false);

  const fmt = (n) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);
  const fmtM = (n) => `$${(n / 1000000).toFixed(1)}M`;
  const investor = investorData;

  const nav = [
    { id: 'dashboard', name: 'Dashboard', icon: Home },
    { id: 'portfolio', name: 'My Portfolio', icon: PieChartIcon },
    { id: 'impact', name: 'Impact Report', icon: Leaf },
    { id: 'opportunities', name: 'Opportunities', icon: Briefcase },
    { id: 'documents', name: 'Documents', icon: FileText },
    { id: 'capital', name: 'Capital Activity', icon: DollarSign }
  ];

  // Dashboard
  const Dashboard = () => (
    <div className="space-y-4">
      {/* Investor Header */}
      <div className="bg-gradient-to-br from-indigo-700 via-purple-700 to-violet-800 rounded-xl p-4 text-white">
        <div className="flex justify-between items-start">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                <Globe className="w-7 h-7" />
              </div>
              <div>
                <h1 className="text-xl font-bold">{investor.profile.name}</h1>
                <p className="text-indigo-200 text-sm">{investor.profile.type} • Impact Investor</p>
              </div>
            </div>
            <div className="flex gap-2 mt-2">
              {investor.profile.impactFocus.map((focus, i) => (
                <span key={i} className="px-2 py-0.5 bg-white/20 rounded text-xs">{focus}</span>
              ))}
            </div>
          </div>
          <div className="text-right">
            <div className="text-xs text-indigo-200">Total Commitment</div>
            <div className="text-2xl font-bold">{fmtM(investor.commitment.totalCommitted)}</div>
            <div className="text-xs text-indigo-200 mt-1">{investor.commitment.fund}</div>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-5 gap-3">
        {[
          { label: 'Current NAV', value: fmtM(investor.portfolio.currentNAV), sub: 'Portfolio value', color: 'bg-blue-50 border-blue-200 text-blue-700' },
          { label: 'Net IRR', value: `${investor.portfolio.irr}%`, sub: 'Since inception', color: 'bg-emerald-50 border-emerald-200 text-emerald-700' },
          { label: 'TVPI', value: `${investor.portfolio.tvpi}x`, sub: 'Total value/paid-in', color: 'bg-purple-50 border-purple-200 text-purple-700' },
          { label: 'Deployed', value: fmtM(investor.commitment.deployed), sub: `of ${fmtM(investor.commitment.totalCommitted)}`, color: 'bg-amber-50 border-amber-200 text-amber-700' },
          { label: 'Companies', value: investor.portfolio.companies.filter(c => c.status === 'Active').length, sub: 'Active investments', color: 'bg-slate-50 border-slate-200 text-slate-700' }
        ].map((m, i) => (
          <div key={i} className={`${m.color} border rounded-lg p-3`}>
            <div className="text-xl font-bold">{m.value}</div>
            <div className="text-xs font-medium">{m.label}</div>
            <div className="text-xs opacity-60">{m.sub}</div>
          </div>
        ))}
      </div>

      {/* NAV Chart & Impact Summary */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white border rounded-lg p-4">
          <h3 className="font-semibold text-sm mb-3">NAV Performance</h3>
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={investor.portfolio.navHistory}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="quarter" tick={{ fontSize: 11 }} />
                <YAxis tickFormatter={v => `$${v/1000000}M`} tick={{ fontSize: 11 }} />
                <Tooltip formatter={v => fmtM(v)} />
                <Area type="monotone" dataKey="nav" stroke="#6366f1" fill="#6366f130" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white border rounded-lg p-4">
          <h3 className="font-semibold text-sm mb-3">Impact at a Glance</h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Beneficiaries Reached', value: investor.impact.summary.totalBeneficiaries.toLocaleString(), icon: Users },
              { label: 'Jobs Created', value: investor.impact.summary.jobsCreated, icon: Briefcase },
              { label: 'Women Empowered', value: investor.impact.summary.womenEmpowered.toLocaleString(), icon: Star },
              { label: 'Carbon Avoided (t)', value: investor.impact.summary.carbonAvoided.toLocaleString(), icon: Leaf }
            ].map((m, i) => (
              <div key={i} className="flex items-center gap-2 p-2 bg-slate-50 rounded">
                <m.icon className="w-5 h-5 text-indigo-500" />
                <div>
                  <div className="text-lg font-bold text-slate-800">{m.value}</div>
                  <div className="text-xs text-slate-500">{m.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Portfolio Companies Quick View */}
      <div className="bg-white border rounded-lg p-4">
        <div className="flex justify-between items-center mb-3">
          <h3 className="font-semibold text-sm">Portfolio Companies</h3>
          <button onClick={() => setActiveSection('portfolio')} className="text-xs text-indigo-600 hover:underline">View All →</button>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {investor.portfolio.companies.slice(0, 3).map(company => (
            <div key={company.id} className="p-3 bg-slate-50 rounded-lg border hover:border-indigo-300 cursor-pointer" onClick={() => setSelectedCompany(company)}>
              <div className="flex justify-between items-start mb-2">
                <div className="font-medium text-sm">{company.name}</div>
                <span className={`px-1.5 py-0.5 text-xs rounded ${company.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>{company.status}</span>
              </div>
              <div className="text-xs text-slate-500 mb-2">{company.sector}</div>
              <div className="flex justify-between text-xs">
                <span>Invested: {fmt(company.invested)}</span>
                <span className="text-emerald-600 font-medium">+{(((company.currentValue - company.invested) / company.invested) * 100).toFixed(1)}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* New Opportunities */}
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-lg p-4">
        <div className="flex justify-between items-center mb-3">
          <h3 className="font-semibold text-sm text-indigo-800">New Investment Opportunities</h3>
          <button onClick={() => setActiveSection('opportunities')} className="text-xs text-indigo-600 hover:underline">View All →</button>
        </div>
        <div className="flex gap-3">
          {investor.availablePackages.slice(0, 2).map(pkg => (
            <div key={pkg.id} className="flex-1 p-3 bg-white rounded-lg border hover:border-indigo-400 cursor-pointer" onClick={() => setSelectedPackage(pkg)}>
              <div className="flex justify-between items-start mb-1">
                <div className="font-medium text-sm">{pkg.name}</div>
                <span className={`px-1.5 py-0.5 text-xs rounded ${pkg.status === 'Open' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-600'}`}>{pkg.status}</span>
              </div>
              <div className="text-xs text-slate-500 mb-2">{pkg.sector} • {pkg.location}</div>
              <div className="flex justify-between text-xs">
                <span>Size: {fmtM(pkg.size)}</span>
                <span className="text-indigo-600 font-medium">Target: {pkg.targetIRR}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // Portfolio Section
  const Portfolio = () => {
    const sectorData = investor.portfolio.companies.reduce((acc, c) => {
      const existing = acc.find(s => s.name === c.sector);
      if (existing) existing.value += c.currentValue;
      else acc.push({ name: c.sector, value: c.currentValue });
      return acc;
    }, []);

    return (
      <div className="space-y-4">
        <h2 className="text-lg font-bold">My Portfolio</h2>

        {/* Portfolio Summary */}
        <div className="grid grid-cols-4 gap-3">
          {[
            { label: 'Total Invested', value: fmtM(investor.portfolio.companies.reduce((sum, c) => sum + c.invested, 0)) },
            { label: 'Current Value', value: fmtM(investor.portfolio.currentNAV) },
            { label: 'Unrealized Gain', value: fmtM(investor.portfolio.currentNAV - investor.portfolio.companies.reduce((sum, c) => sum + c.invested, 0)) },
            { label: 'Active Companies', value: investor.portfolio.companies.filter(c => c.status === 'Active').length }
          ].map((m, i) => (
            <div key={i} className="bg-white border rounded-lg p-3 text-center">
              <div className="text-xl font-bold text-indigo-700">{m.value}</div>
              <div className="text-xs text-slate-500">{m.label}</div>
            </div>
          ))}
        </div>

        {/* Sector Allocation */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white border rounded-lg p-4">
            <h3 className="font-semibold text-sm mb-3">Sector Allocation</h3>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={sectorData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={70} label={({ name, percent }) => `${name.split(' ')[0]} ${(percent * 100).toFixed(0)}%`} labelLine={false}>
                    {sectorData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Tooltip formatter={v => fmtM(v)} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white border rounded-lg p-4">
            <h3 className="font-semibold text-sm mb-3">Value Progression</h3>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={investor.portfolio.navHistory}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="quarter" tick={{ fontSize: 11 }} />
                  <YAxis tickFormatter={v => `$${v/1000000}M`} tick={{ fontSize: 11 }} />
                  <Tooltip formatter={v => fmtM(v)} />
                  <Line type="monotone" dataKey="nav" stroke="#6366f1" strokeWidth={2} dot={{ fill: '#6366f1' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Company List */}
        <div className="bg-white border rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="text-left p-3">Company</th>
                <th className="text-left p-3">Sector</th>
                <th className="text-right p-3">Invested</th>
                <th className="text-right p-3">Current Value</th>
                <th className="text-right p-3">Gain/Loss</th>
                <th className="text-center p-3">Ownership</th>
                <th className="text-center p-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {investor.portfolio.companies.map(c => {
                const gain = c.currentValue - c.invested;
                const gainPct = (gain / c.invested) * 100;
                return (
                  <tr key={c.id} className="border-t hover:bg-slate-50 cursor-pointer" onClick={() => setSelectedCompany(c)}>
                    <td className="p-3 font-medium">{c.name}</td>
                    <td className="p-3 text-slate-600">{c.sector}</td>
                    <td className="p-3 text-right">{fmt(c.invested)}</td>
                    <td className="p-3 text-right font-semibold">{fmt(c.currentValue)}</td>
                    <td className={`p-3 text-right ${gain >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                      {gain >= 0 ? '+' : ''}{fmt(gain)} ({gainPct.toFixed(1)}%)
                    </td>
                    <td className="p-3 text-center">{c.ownership}%</td>
                    <td className="p-3 text-center">
                      <span className={`px-2 py-0.5 rounded-full text-xs ${c.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>{c.status}</span>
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

  // Impact Report Section
  const ImpactReport = () => (
    <div className="space-y-4">
      <h2 className="text-lg font-bold">Impact Report</h2>

      {/* Impact Highlights */}
      <div className="grid grid-cols-5 gap-3">
        {[
          { label: 'Total Beneficiaries', value: investor.impact.summary.totalBeneficiaries.toLocaleString(), icon: Users, color: 'text-blue-600' },
          { label: 'Jobs Created', value: investor.impact.summary.jobsCreated, icon: Briefcase, color: 'text-emerald-600' },
          { label: 'Women Empowered', value: investor.impact.summary.womenEmpowered.toLocaleString(), icon: Star, color: 'text-pink-600' },
          { label: 'Carbon Avoided (t)', value: investor.impact.summary.carbonAvoided.toLocaleString(), icon: Leaf, color: 'text-green-600' },
          { label: 'Land Restored (ha)', value: investor.impact.summary.landRestored.toLocaleString(), icon: Globe, color: 'text-amber-600' }
        ].map((m, i) => (
          <div key={i} className="bg-white border rounded-lg p-3 text-center">
            <m.icon className={`w-6 h-6 ${m.color} mx-auto mb-1`} />
            <div className="text-2xl font-bold text-slate-800">{m.value}</div>
            <div className="text-xs text-slate-500">{m.label}</div>
          </div>
        ))}
      </div>

      {/* Impact by Company */}
      <div className="bg-white border rounded-lg p-4">
        <h3 className="font-semibold text-sm mb-3">Impact by Portfolio Company</h3>
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={investor.impact.byCompany} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" tick={{ fontSize: 11 }} />
              <YAxis type="category" dataKey="name" width={80} tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="households" fill="#6366f1" name="Households" />
              <Bar dataKey="jobs" fill="#10b981" name="Jobs" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* SDG Contribution */}
      <div className="bg-white border rounded-lg p-4">
        <h3 className="font-semibold text-sm mb-4">SDG Contribution</h3>
        <div className="grid grid-cols-3 gap-4">
          {investor.impact.sdgContribution.map(sdg => (
            <div key={sdg.sdg} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded flex items-center justify-center text-white font-bold text-sm" style={{ backgroundColor: SDG_COLORS[sdg.sdg] || '#666' }}>
                {sdg.sdg}
              </div>
              <div className="flex-1">
                <div className="flex justify-between mb-1">
                  <span className="text-xs font-medium">{sdg.name}</span>
                  <span className="text-xs font-bold">{sdg.progress}%</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-1.5">
                  <div className="h-1.5 rounded-full" style={{ width: `${sdg.progress}%`, backgroundColor: SDG_COLORS[sdg.sdg] || '#666' }}></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-end">
        <button className="px-4 py-2 bg-indigo-600 text-white rounded text-sm hover:bg-indigo-700 flex items-center gap-2">
          <Download className="w-4 h-4" /> Download Full Impact Report
        </button>
      </div>
    </div>
  );

  // Investment Opportunities Section
  const Opportunities = () => (
    <div className="space-y-4">
      <h2 className="text-lg font-bold">Investment Opportunities</h2>

      <div className="grid grid-cols-1 gap-4">
        {investor.availablePackages.map(pkg => (
          <div key={pkg.id} className="bg-white border rounded-lg p-4 hover:border-indigo-300 transition">
            <div className="flex justify-between items-start mb-3">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-lg">{pkg.name}</h3>
                  <span className={`px-2 py-0.5 text-xs rounded-full font-medium ${pkg.status === 'Open' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-600'}`}>{pkg.status}</span>
                </div>
                <p className="text-slate-600 text-sm mt-1">{pkg.description}</p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-indigo-700">{fmtM(pkg.size)}</div>
                <div className="text-xs text-slate-500">Fund Size</div>
              </div>
            </div>

            <div className="grid grid-cols-5 gap-3 mb-3">
              <div className="text-center p-2 bg-slate-50 rounded">
                <div className="font-semibold">{pkg.targetIRR}</div>
                <div className="text-xs text-slate-500">Target IRR</div>
              </div>
              <div className="text-center p-2 bg-slate-50 rounded">
                <div className="font-semibold">{fmt(pkg.minTicket)}</div>
                <div className="text-xs text-slate-500">Min Ticket</div>
              </div>
              <div className="text-center p-2 bg-slate-50 rounded">
                <div className="font-semibold">{pkg.companies}</div>
                <div className="text-xs text-slate-500">Target Co's</div>
              </div>
              <div className="text-center p-2 bg-slate-50 rounded">
                <div className="font-semibold">{pkg.deployed}%</div>
                <div className="text-xs text-slate-500">Deployed</div>
              </div>
              <div className="text-center p-2 bg-slate-50 rounded">
                <div className="font-semibold text-xs">{pkg.timeline}</div>
                <div className="text-xs text-slate-500">Timeline</div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-xs text-slate-500 flex items-center gap-1"><MapPin className="w-3 h-3" /> {pkg.location}</span>
                <div className="flex gap-1">
                  {pkg.sdgs.map(s => (
                    <span key={s} className="w-5 h-5 rounded text-white text-xs flex items-center justify-center" style={{ backgroundColor: SDG_COLORS[s] || '#666' }}>{s}</span>
                  ))}
                </div>
              </div>
              <div className="flex gap-2">
                <button onClick={() => setSelectedPackage(pkg)} className="px-3 py-1.5 border border-indigo-300 text-indigo-600 rounded text-sm hover:bg-indigo-50 flex items-center gap-1">
                  <Eye className="w-4 h-4" /> View Details
                </button>
                {pkg.status === 'Open' && (
                  <button onClick={() => { setSelectedPackage(pkg); setShowInterestModal(true); }} className="px-3 py-1.5 bg-indigo-600 text-white rounded text-sm hover:bg-indigo-700">
                    Express Interest
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // Documents Section
  const Documents = () => (
    <div className="space-y-4">
      <h2 className="text-lg font-bold">Documents</h2>

      <div className="bg-white border rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="text-left p-3">Document Name</th>
              <th className="text-left p-3">Type</th>
              <th className="text-left p-3">Date</th>
              <th className="text-left p-3">Size</th>
              <th className="text-center p-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {investor.documents.map(doc => (
              <tr key={doc.id} className="border-t hover:bg-slate-50">
                <td className="p-3">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-indigo-500" />
                    <span className="font-medium">{doc.name}</span>
                  </div>
                </td>
                <td className="p-3">
                  <span className={`px-2 py-0.5 rounded text-xs ${
                    doc.type === 'Report' ? 'bg-blue-100 text-blue-700' :
                    doc.type === 'Legal' ? 'bg-purple-100 text-purple-700' :
                    doc.type === 'Notice' ? 'bg-amber-100 text-amber-700' :
                    'bg-slate-100 text-slate-700'
                  }`}>{doc.type}</span>
                </td>
                <td className="p-3 text-slate-600">{doc.date}</td>
                <td className="p-3 text-slate-500">{doc.size}</td>
                <td className="p-3 text-center">
                  <button className="px-3 py-1 bg-slate-100 hover:bg-slate-200 rounded text-xs flex items-center gap-1 mx-auto">
                    <Download className="w-3 h-3" /> Download
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  // Capital Activity Section
  const CapitalActivity = () => (
    <div className="space-y-4">
      <h2 className="text-lg font-bold">Capital Activity</h2>

      {/* Summary */}
      <div className="grid grid-cols-4 gap-3">
        <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-3">
          <div className="text-xs text-indigo-600 font-medium">Total Commitment</div>
          <div className="text-xl font-bold text-indigo-700">{fmtM(investor.commitment.totalCommitted)}</div>
        </div>
        <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3">
          <div className="text-xs text-emerald-600 font-medium">Capital Called</div>
          <div className="text-xl font-bold text-emerald-700">{fmtM(investor.commitment.deployed)}</div>
          <div className="text-xs text-slate-500">{((investor.commitment.deployed / investor.commitment.totalCommitted) * 100).toFixed(0)}% of commitment</div>
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
          <div className="text-xs text-amber-600 font-medium">Unfunded</div>
          <div className="text-xl font-bold text-amber-700">{fmtM(investor.commitment.reserved)}</div>
        </div>
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
          <div className="text-xs text-slate-600 font-medium">Distributions</div>
          <div className="text-xl font-bold text-slate-700">$0</div>
          <div className="text-xs text-slate-500">No distributions yet</div>
        </div>
      </div>

      {/* Activity Timeline */}
      <div className="bg-white border rounded-lg p-4">
        <h3 className="font-semibold text-sm mb-4">Activity History</h3>
        <div className="space-y-3">
          {investor.capitalActivity.map((activity, i) => (
            <div key={i} className="flex items-center gap-4 p-3 bg-slate-50 rounded">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                activity.type === 'Commitment' ? 'bg-indigo-100 text-indigo-600' :
                activity.type === 'Capital Call' ? 'bg-amber-100 text-amber-600' :
                'bg-emerald-100 text-emerald-600'
              }`}>
                {activity.type === 'Commitment' ? <Check className="w-5 h-5" /> :
                 activity.type === 'Capital Call' ? <DollarSign className="w-5 h-5" /> :
                 <TrendingUp className="w-5 h-5" />}
              </div>
              <div className="flex-1">
                <div className="font-medium text-sm">{activity.description}</div>
                <div className="text-xs text-slate-500">{activity.date}</div>
              </div>
              <div className={`text-lg font-bold ${activity.amount > 0 ? 'text-emerald-600' : 'text-slate-800'}`}>
                {activity.amount > 0 ? '+' : ''}{fmt(Math.abs(activity.amount))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderSection = () => {
    switch (activeSection) {
      case 'dashboard': return <Dashboard />;
      case 'portfolio': return <Portfolio />;
      case 'impact': return <ImpactReport />;
      case 'opportunities': return <Opportunities />;
      case 'documents': return <Documents />;
      case 'capital': return <CapitalActivity />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex">
      {/* Sidebar */}
      <div className="w-44 bg-slate-900 text-white p-3 flex flex-col">
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-7 h-7 bg-gradient-to-br from-indigo-400 to-purple-400 rounded flex items-center justify-center">
              <Globe className="w-4 h-4" />
            </div>
            <div>
              <h1 className="font-bold text-sm">SEDES</h1>
              <p className="text-slate-400 text-xs">Investor Portal</p>
            </div>
          </div>
        </div>

        <div className="mb-3 p-2 bg-indigo-900/50 rounded border border-indigo-700/50">
          <div className="text-xs font-medium truncate">{investor.profile.name}</div>
          <div className="text-indigo-400 text-xs">{investor.profile.type}</div>
        </div>

        <nav className="flex-1 space-y-1">
          {nav.map(item => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`w-full flex items-center gap-2 px-2 py-1.5 rounded transition text-xs ${
                activeSection === item.id ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              <item.icon className="w-3.5 h-3.5" />
              {item.name}
            </button>
          ))}
        </nav>

        <div className="pt-3 border-t border-slate-700">
          <div className="text-xs text-slate-500">Logged in as</div>
          <div className="text-xs font-medium">{investor.profile.contact.name}</div>
          <div className="text-xs text-slate-400">{investor.profile.contact.role}</div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-4 overflow-auto">
        {renderSection()}
      </div>

      {/* Company Detail Modal */}
      {selectedCompany && !selectedPackage && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-4 w-full max-w-lg max-h-[80vh] overflow-auto">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-bold text-lg">{selectedCompany.name}</h3>
                <p className="text-slate-500 text-sm">{selectedCompany.sector}</p>
              </div>
              <button onClick={() => setSelectedCompany(null)} className="p-1 hover:bg-slate-100 rounded"><X className="w-5 h-5" /></button>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="p-3 bg-slate-50 rounded">
                <div className="text-xs text-slate-500">Amount Invested</div>
                <div className="text-xl font-bold">{fmt(selectedCompany.invested)}</div>
              </div>
              <div className="p-3 bg-emerald-50 rounded">
                <div className="text-xs text-slate-500">Current Value</div>
                <div className="text-xl font-bold text-emerald-600">{fmt(selectedCompany.currentValue)}</div>
              </div>
              <div className="p-3 bg-slate-50 rounded">
                <div className="text-xs text-slate-500">Ownership Stake</div>
                <div className="text-xl font-bold">{selectedCompany.ownership}%</div>
              </div>
              <div className="p-3 bg-slate-50 rounded">
                <div className="text-xs text-slate-500">Unrealized Gain</div>
                <div className="text-xl font-bold text-emerald-600">+{fmt(selectedCompany.currentValue - selectedCompany.invested)}</div>
              </div>
            </div>

            <div className="border-t pt-3">
              <h4 className="font-semibold text-sm mb-2">Impact Contribution</h4>
              {investor.impact.byCompany.filter(c => c.name === selectedCompany.name.split(' ')[0]).map(impact => (
                <div key={impact.name} className="grid grid-cols-3 gap-2 text-center">
                  <div className="p-2 bg-blue-50 rounded">
                    <div className="font-bold text-blue-700">{impact.households}</div>
                    <div className="text-xs text-slate-500">Households</div>
                  </div>
                  <div className="p-2 bg-emerald-50 rounded">
                    <div className="font-bold text-emerald-700">{impact.jobs}</div>
                    <div className="text-xs text-slate-500">Jobs</div>
                  </div>
                  <div className="p-2 bg-green-50 rounded">
                    <div className="font-bold text-green-700">{impact.carbon.toLocaleString()}</div>
                    <div className="text-xs text-slate-500">Carbon (t)</div>
                  </div>
                </div>
              ))}
            </div>

            <button onClick={() => setSelectedCompany(null)} className="w-full mt-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 text-sm">Close</button>
          </div>
        </div>
      )}

      {/* Package Detail Modal */}
      {selectedPackage && !showInterestModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-4 w-full max-w-2xl max-h-[85vh] overflow-auto">
            <div className="flex justify-between items-start mb-4">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-xl">{selectedPackage.name}</h3>
                  <span className={`px-2 py-0.5 text-xs rounded-full ${selectedPackage.status === 'Open' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-600'}`}>{selectedPackage.status}</span>
                </div>
                <p className="text-slate-500 text-sm">{selectedPackage.sector} • {selectedPackage.location}</p>
              </div>
              <button onClick={() => setSelectedPackage(null)} className="p-1 hover:bg-slate-100 rounded"><X className="w-5 h-5" /></button>
            </div>

            <p className="text-slate-600 mb-4">{selectedPackage.description}</p>

            <div className="grid grid-cols-4 gap-3 mb-4">
              <div className="text-center p-3 bg-indigo-50 rounded">
                <div className="text-xl font-bold text-indigo-700">{fmtM(selectedPackage.size)}</div>
                <div className="text-xs text-slate-500">Fund Size</div>
              </div>
              <div className="text-center p-3 bg-emerald-50 rounded">
                <div className="text-xl font-bold text-emerald-700">{selectedPackage.targetIRR}</div>
                <div className="text-xs text-slate-500">Target IRR</div>
              </div>
              <div className="text-center p-3 bg-slate-50 rounded">
                <div className="text-xl font-bold">{fmt(selectedPackage.minTicket)}</div>
                <div className="text-xs text-slate-500">Min Ticket</div>
              </div>
              <div className="text-center p-3 bg-slate-50 rounded">
                <div className="text-xl font-bold">{selectedPackage.companies}</div>
                <div className="text-xs text-slate-500">Target Companies</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="p-3 bg-slate-50 rounded">
                <h4 className="font-semibold text-sm mb-2">Investment Timeline</h4>
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="w-4 h-4 text-slate-400" />
                  <span>{selectedPackage.timeline}</span>
                </div>
              </div>
              <div className="p-3 bg-slate-50 rounded">
                <h4 className="font-semibold text-sm mb-2">Deployment Status</h4>
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-slate-200 rounded-full h-2">
                    <div className="h-2 rounded-full bg-indigo-500" style={{ width: `${selectedPackage.deployed}%` }}></div>
                  </div>
                  <span className="text-sm font-medium">{selectedPackage.deployed}%</span>
                </div>
              </div>
            </div>

            <div className="p-3 bg-slate-50 rounded mb-4">
              <h4 className="font-semibold text-sm mb-2">SDG Alignment</h4>
              <div className="flex gap-2">
                {selectedPackage.sdgs.map(s => (
                  <div key={s} className="w-8 h-8 rounded flex items-center justify-center text-white font-bold text-sm" style={{ backgroundColor: SDG_COLORS[s] || '#666' }}>{s}</div>
                ))}
              </div>
            </div>

            <div className="flex gap-2">
              <button onClick={() => setSelectedPackage(null)} className="flex-1 py-2 border rounded text-sm">Close</button>
              <button className="flex-1 py-2 border border-indigo-300 text-indigo-600 rounded text-sm flex items-center justify-center gap-1">
                <Download className="w-4 h-4" /> Download Teaser
              </button>
              {selectedPackage.status === 'Open' && (
                <button onClick={() => setShowInterestModal(true)} className="flex-1 py-2 bg-indigo-600 text-white rounded text-sm hover:bg-indigo-700">Express Interest</button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Express Interest Modal */}
      {showInterestModal && selectedPackage && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-4 w-full max-w-md">
            <h3 className="font-bold text-lg mb-1">Express Interest</h3>
            <p className="text-slate-500 text-sm mb-4">{selectedPackage.name}</p>

            <div className="space-y-3">
              <div>
                <label className="text-sm text-slate-600">Indicative Amount (USD)</label>
                <input type="number" placeholder={`Min: ${fmt(selectedPackage.minTicket)}`} className="w-full px-3 py-2 border rounded text-sm" />
              </div>
              <div>
                <label className="text-sm text-slate-600">Investment Horizon Preference</label>
                <select className="w-full px-3 py-2 border rounded text-sm">
                  <option>Full term (5-7 years)</option>
                  <option>Early exit if available</option>
                  <option>Flexible</option>
                </select>
              </div>
              <div>
                <label className="text-sm text-slate-600">Additional Notes</label>
                <textarea placeholder="Any questions or specific requirements..." className="w-full px-3 py-2 border rounded text-sm h-20"></textarea>
              </div>
              <div className="flex gap-2">
                <button onClick={() => { setShowInterestModal(false); setSelectedPackage(null); }} className="flex-1 py-2 border rounded text-sm">Cancel</button>
                <button onClick={() => { setShowInterestModal(false); setSelectedPackage(null); }} className="flex-1 py-2 bg-indigo-600 text-white rounded text-sm hover:bg-indigo-700">Submit Interest</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
