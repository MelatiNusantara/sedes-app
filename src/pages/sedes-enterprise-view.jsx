import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, BarChart, Bar } from 'recharts';

// Icons
const Building = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>;
const DollarSign = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const TrendingUp = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>;
const Leaf = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>;
const Cloud = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" /></svg>;
const FileText = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>;
const Upload = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>;
const Calendar = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>;
const Bell = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>;
const Check = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>;
const Clock = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const AlertCircle = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const Send = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>;
const MessageSquare = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>;
const Target = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" strokeWidth={2}/><circle cx="12" cy="12" r="6" strokeWidth={2}/><circle cx="12" cy="12" r="2" strokeWidth={2}/></svg>;
const Users = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>;
const ChevronRight = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>;
const Home = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>;

const COLORS = ['#0ea5e9', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444'];
const SDG_COLORS = { 8: '#a21942', 12: '#bf8b2e', 13: '#3f7e44', 17: '#19486a' };

// Company Data (simulating logged-in company)
const companyData = {
  profile: {
    id: "SME-001",
    name: "NusaFibre Indonesia",
    legalName: "PT NusaFibre Indonesia",
    sector: "Natural Fibres - Circular Economy",
    location: "Semarang, Central Java",
    founded: 2021,
    employees: 45,
    womenPct: 62,
    nib: "1234567890123",
    npwp: "01.234.567.8-901.000",
    contact: { name: "Budi Santoso", role: "CEO", email: "budi@nusafibre.id", phone: "+62812345678" }
  },
  funding: {
    totalReceived: 950000,
    equity: { amount: 750000, investor: "CNY Impact Fund I", ownership: 18.5, date: "2025-07-01" },
    debt: { amount: 200000, lender: "BCA", outstanding: 150000, rate: 12, maturity: "2027-03-01" },
    tradeFinance: { limit: 350000, utilized: 205000, provider: "Trade Finance Partners" }
  },
  financials: {
    revenue: [
      { month: "Jul", amount: 65000 }, { month: "Aug", amount: 72000 }, { month: "Sep", amount: 85000 },
      { month: "Oct", amount: 95000 }, { month: "Nov", amount: 112000 }, { month: "Dec", amount: 128000 }
    ],
    currentMonth: { revenue: 128000, cogs: 76800, grossProfit: 51200, margin: 40 }
  },
  impact: {
    households: 500, farmers: 215, womenBeneficiaries: 62, youthPct: 35,
    landArea: 450, complianceRate: 100,
    sdgs: [
      { num: 8, name: "Decent Work", progress: 78 },
      { num: 12, name: "Responsible Consumption", progress: 85 },
      { num: 13, name: "Climate Action", progress: 72 },
      { num: 17, name: "Partnerships", progress: 65 }
    ]
  },
  carbon: {
    projectName: "NusaFibre Agricultural Residue",
    registry: "Verra VCS", projectId: "VCS-2025-1234",
    totalCredits: 5200, vintage: 2025, unitPrice: 24,
    economicValue: 124800, status: "Validated",
    emissions: { scope1: 45, scope2: 32, scope3: 48, total: 125 }
  },
  ddStatus: {
    tier: 2,
    overallScore: 87,
    categories: [
      { name: "A. Fundraising", items: 4, completed: 4, status: "Complete" },
      { name: "B. Market", items: 3, completed: 2, status: "In Progress" },
      { name: "C. Solution", items: 3, completed: 3, status: "Complete" },
      { name: "D. Competition", items: 2, completed: 1, status: "In Progress" },
      { name: "E. Team", items: 3, completed: 3, status: "Complete" },
      { name: "F. Finance", items: 3, completed: 2, status: "Delayed" },
      { name: "G. Legal", items: 3, completed: 3, status: "Complete" },
      { name: "H. Impact", items: 3, completed: 3, status: "Complete" },
      { name: "I. Capital", items: 2, completed: 2, status: "Complete" }
    ]
  },
  notifications: [
    { id: 1, type: "action", title: "Monthly Report Due", message: "December 2025 financial report due in 5 days", date: "2026-01-03", read: false },
    { id: 2, type: "info", title: "Carbon Credits Validated", message: "Your VCS project has been validated. 5,200 credits registered.", date: "2025-12-28", read: true },
    { id: 3, type: "action", title: "Document Request", message: "Please upload updated audit report for DD completion", date: "2025-12-20", read: false }
  ],
  fundingRequests: [
    { id: "FR-001", type: "Trade Finance", amount: 100000, purpose: "Q1 2026 PO fulfillment", status: "Pending", date: "2026-01-05" },
    { id: "FR-002", type: "Working Capital", amount: 50000, purpose: "Raw material procurement", status: "Approved", date: "2025-12-15" }
  ]
};

export default function SEDESEnterpriseView() {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [showReportModal, setShowReportModal] = useState(false);
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [monthlyReport, setMonthlyReport] = useState({ revenue: '', cogs: '', notes: '' });
  const [fundingRequest, setFundingRequest] = useState({ type: 'Trade Finance', amount: '', purpose: '' });

  const fmt = (n) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);
  const company = companyData;

  const nav = [
    { id: 'dashboard', name: 'Dashboard', icon: Home },
    { id: 'financials', name: 'My Financials', icon: DollarSign },
    { id: 'impact', name: 'Impact Data', icon: Leaf },
    { id: 'carbon', name: 'Carbon Portfolio', icon: Cloud },
    { id: 'documents', name: 'Documents & DD', icon: FileText },
    { id: 'requests', name: 'Funding Requests', icon: TrendingUp },
    { id: 'messages', name: 'Messages', icon: MessageSquare }
  ];

  const unreadCount = company.notifications.filter(n => !n.read).length;

  // Dashboard
  const Dashboard = () => (
    <div className="space-y-4">
      {/* Company Header */}
      <div className="bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-700 rounded-xl p-4 text-white">
        <div className="flex justify-between items-start">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center"><Building className="w-6 h-6" /></div>
              <div>
                <h1 className="text-xl font-bold">{company.profile.name}</h1>
                <p className="text-emerald-100 text-sm">{company.profile.sector}</p>
              </div>
            </div>
            <p className="text-emerald-200 text-xs mt-2">{company.profile.location} • Est. {company.profile.founded}</p>
          </div>
          <div className="text-right">
            <div className="text-xs text-emerald-200">Total Funding Received</div>
            <div className="text-2xl font-bold">{fmt(company.funding.totalReceived)}</div>
            <div className="flex items-center gap-1 mt-1">
              <span className="px-2 py-0.5 bg-white/20 rounded text-xs">DD Score: {company.ddStatus.overallScore}/100</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: 'Monthly Revenue', value: fmt(company.financials.currentMonth.revenue), icon: DollarSign, color: 'bg-blue-50 border-blue-200 text-blue-700' },
          { label: 'Trade Finance Avail.', value: fmt(company.funding.tradeFinance.limit - company.funding.tradeFinance.utilized), icon: TrendingUp, color: 'bg-emerald-50 border-emerald-200 text-emerald-700' },
          { label: 'Households Reached', value: company.impact.households, icon: Users, color: 'bg-amber-50 border-amber-200 text-amber-700' },
          { label: 'Carbon Credits', value: `${company.carbon.totalCredits.toLocaleString()} t`, icon: Cloud, color: 'bg-purple-50 border-purple-200 text-purple-700' }
        ].map((stat, i) => (
          <div key={i} className={`${stat.color} border rounded-lg p-3`}>
            <div className="flex items-center justify-between mb-1"><stat.icon className="w-4 h-4" /></div>
            <div className="text-lg font-bold">{stat.value}</div>
            <div className="text-xs opacity-70">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Notifications & Actions */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white border rounded-lg p-4">
          <h3 className="font-semibold text-sm mb-3 flex items-center gap-2">
            <Bell className="w-4 h-4" /> 
            Notifications
            {unreadCount > 0 && <span className="px-1.5 py-0.5 bg-red-500 text-white text-xs rounded-full">{unreadCount}</span>}
          </h3>
          <div className="space-y-2">
            {company.notifications.slice(0, 3).map(n => (
              <div key={n.id} className={`p-2 rounded border-l-4 ${n.type === 'action' ? 'bg-amber-50 border-amber-400' : 'bg-slate-50 border-slate-300'} ${!n.read ? 'font-medium' : ''}`}>
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-sm">{n.title}</div>
                    <div className="text-xs text-slate-500">{n.message}</div>
                  </div>
                  {n.type === 'action' && <AlertCircle className="w-4 h-4 text-amber-500 flex-shrink-0" />}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border rounded-lg p-4">
          <h3 className="font-semibold text-sm mb-3 flex items-center gap-2"><Target className="w-4 h-4" /> Quick Actions</h3>
          <div className="space-y-2">
            <button onClick={() => setShowReportModal(true)} className="w-full p-2 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded text-left flex items-center gap-2 text-sm">
              <Calendar className="w-4 h-4 text-emerald-600" />
              <span>Submit Monthly Report</span>
              <ChevronRight className="w-4 h-4 ml-auto" />
            </button>
            <button onClick={() => setShowRequestModal(true)} className="w-full p-2 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded text-left flex items-center gap-2 text-sm">
              <DollarSign className="w-4 h-4 text-blue-600" />
              <span>Request Funding</span>
              <ChevronRight className="w-4 h-4 ml-auto" />
            </button>
            <button onClick={() => setActiveSection('documents')} className="w-full p-2 bg-purple-50 hover:bg-purple-100 border border-purple-200 rounded text-left flex items-center gap-2 text-sm">
              <Upload className="w-4 h-4 text-purple-600" />
              <span>Upload Documents</span>
              <ChevronRight className="w-4 h-4 ml-auto" />
            </button>
          </div>
        </div>
      </div>

      {/* Revenue Trend */}
      <div className="bg-white border rounded-lg p-4">
        <h3 className="font-semibold text-sm mb-3">Revenue Trend (Last 6 Months)</h3>
        <div className="h-40">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={company.financials.revenue}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tickFormatter={v => `$${v/1000}k`} tick={{ fontSize: 12 }} />
              <Tooltip formatter={v => fmt(v)} />
              <Area type="monotone" dataKey="amount" stroke="#10b981" fill="#10b98130" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );

  // Financials Section
  const Financials = () => (
    <div className="space-y-4">
      <h2 className="text-lg font-bold">My Financial Overview</h2>
      
      {/* Funding Summary */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="text-xs text-blue-600 font-medium">Equity Investment</div>
          <div className="text-2xl font-bold text-blue-700 mt-1">{fmt(company.funding.equity.amount)}</div>
          <div className="text-xs text-slate-600 mt-2">
            <div>Investor: {company.funding.equity.investor}</div>
            <div>Ownership: {company.funding.equity.ownership}%</div>
          </div>
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
          <div className="text-xs text-amber-600 font-medium">Debt Facility</div>
          <div className="text-2xl font-bold text-amber-700 mt-1">{fmt(company.funding.debt.outstanding)}</div>
          <div className="text-xs text-slate-600 mt-2">
            <div>of {fmt(company.funding.debt.amount)} principal</div>
            <div>Rate: {company.funding.debt.rate}% • Due: {company.funding.debt.maturity}</div>
          </div>
        </div>
        <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
          <div className="text-xs text-emerald-600 font-medium">Trade Finance</div>
          <div className="text-2xl font-bold text-emerald-700 mt-1">{fmt(company.funding.tradeFinance.utilized)}</div>
          <div className="text-xs text-slate-600 mt-2">
            <div>of {fmt(company.funding.tradeFinance.limit)} limit</div>
            <div>Available: {fmt(company.funding.tradeFinance.limit - company.funding.tradeFinance.utilized)}</div>
          </div>
        </div>
      </div>

      {/* Current Month P&L */}
      <div className="bg-white border rounded-lg p-4">
        <h3 className="font-semibold text-sm mb-3">Current Month Performance (December 2025)</h3>
        <div className="grid grid-cols-4 gap-4">
          <div className="text-center p-3 bg-slate-50 rounded">
            <div className="text-xs text-slate-500">Revenue</div>
            <div className="text-xl font-bold text-slate-800">{fmt(company.financials.currentMonth.revenue)}</div>
          </div>
          <div className="text-center p-3 bg-slate-50 rounded">
            <div className="text-xs text-slate-500">COGS</div>
            <div className="text-xl font-bold text-red-600">({fmt(company.financials.currentMonth.cogs)})</div>
          </div>
          <div className="text-center p-3 bg-emerald-50 rounded">
            <div className="text-xs text-slate-500">Gross Profit</div>
            <div className="text-xl font-bold text-emerald-600">{fmt(company.financials.currentMonth.grossProfit)}</div>
          </div>
          <div className="text-center p-3 bg-blue-50 rounded">
            <div className="text-xs text-slate-500">Gross Margin</div>
            <div className="text-xl font-bold text-blue-600">{company.financials.currentMonth.margin}%</div>
          </div>
        </div>
      </div>

      {/* Revenue Chart */}
      <div className="bg-white border rounded-lg p-4">
        <h3 className="font-semibold text-sm mb-3">Revenue History</h3>
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={company.financials.revenue}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tickFormatter={v => `$${v/1000}k`} tick={{ fontSize: 12 }} />
              <Tooltip formatter={v => fmt(v)} />
              <Bar dataKey="amount" fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );

  // Impact Section
  const Impact = () => (
    <div className="space-y-4">
      <h2 className="text-lg font-bold">Impact Metrics Dashboard</h2>
      
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: 'Households Supported', value: company.impact.households, unit: 'families' },
          { label: 'Farmers Connected', value: company.impact.farmers, unit: 'farmers' },
          { label: 'Women Beneficiaries', value: `${company.impact.womenBeneficiaries}%`, unit: 'of total' },
          { label: 'Land Under Management', value: company.impact.landArea, unit: 'hectares' }
        ].map((m, i) => (
          <div key={i} className="bg-white border rounded-lg p-4 text-center">
            <div className="text-3xl font-bold text-emerald-600">{m.value}</div>
            <div className="text-xs text-slate-500">{m.unit}</div>
            <div className="text-sm font-medium mt-1">{m.label}</div>
          </div>
        ))}
      </div>

      <div className="bg-white border rounded-lg p-4">
        <h3 className="font-semibold text-sm mb-4">SDG Alignment Progress</h3>
        <div className="space-y-4">
          {company.impact.sdgs.map(sdg => (
            <div key={sdg.num} className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg flex items-center justify-center text-white font-bold" style={{ backgroundColor: SDG_COLORS[sdg.num] }}>
                {sdg.num}
              </div>
              <div className="flex-1">
                <div className="flex justify-between mb-1">
                  <span className="font-medium text-sm">{sdg.name}</span>
                  <span className="font-bold text-sm">{sdg.progress}%</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div className="h-2 rounded-full transition-all" style={{ width: `${sdg.progress}%`, backgroundColor: SDG_COLORS[sdg.num] }}></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
        <h3 className="font-semibold text-sm mb-2 text-emerald-800">Compliance Status</h3>
        <div className="flex items-center gap-2">
          <Check className="w-5 h-5 text-emerald-600" />
          <span className="text-emerald-700">{company.impact.complianceRate}% Environmental Compliance Rate</span>
        </div>
      </div>
    </div>
  );

  // Carbon Section
  const Carbon = () => (
    <div className="space-y-4">
      <h2 className="text-lg font-bold">Carbon Portfolio</h2>

      <div className="bg-gradient-to-br from-purple-600 to-violet-700 rounded-xl p-4 text-white">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-bold text-lg">{company.carbon.projectName}</h3>
            <p className="text-purple-200 text-sm">{company.carbon.registry} • {company.carbon.projectId}</p>
          </div>
          <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-medium">{company.carbon.status}</span>
        </div>
        <div className="grid grid-cols-4 gap-4 mt-4">
          <div>
            <div className="text-purple-200 text-xs">Total Credits</div>
            <div className="text-2xl font-bold">{company.carbon.totalCredits.toLocaleString()}</div>
            <div className="text-purple-200 text-xs">tCO2e</div>
          </div>
          <div>
            <div className="text-purple-200 text-xs">Vintage</div>
            <div className="text-2xl font-bold">{company.carbon.vintage}</div>
          </div>
          <div>
            <div className="text-purple-200 text-xs">Unit Price</div>
            <div className="text-2xl font-bold">${company.carbon.unitPrice}</div>
          </div>
          <div>
            <div className="text-purple-200 text-xs">Economic Value</div>
            <div className="text-2xl font-bold">{fmt(company.carbon.economicValue)}</div>
          </div>
        </div>
      </div>

      <div className="bg-white border rounded-lg p-4">
        <h3 className="font-semibold text-sm mb-3">Emissions Footprint (tCO2e/year)</h3>
        <div className="grid grid-cols-4 gap-3">
          {[
            { scope: 'Scope 1', value: company.carbon.emissions.scope1, desc: 'Direct emissions', color: 'bg-red-100 text-red-700' },
            { scope: 'Scope 2', value: company.carbon.emissions.scope2, desc: 'Electricity', color: 'bg-amber-100 text-amber-700' },
            { scope: 'Scope 3', value: company.carbon.emissions.scope3, desc: 'Value chain', color: 'bg-blue-100 text-blue-700' },
            { scope: 'Total', value: company.carbon.emissions.total, desc: 'All scopes', color: 'bg-slate-100 text-slate-700' }
          ].map((e, i) => (
            <div key={i} className={`${e.color} rounded-lg p-3 text-center`}>
              <div className="text-2xl font-bold">{e.value}</div>
              <div className="text-xs font-medium">{e.scope}</div>
              <div className="text-xs opacity-70">{e.desc}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white">
            <Leaf className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-semibold text-green-800">Net Carbon Position</h4>
            <p className="text-green-700">Your carbon credits exceed emissions by <span className="font-bold">{(company.carbon.totalCredits - company.carbon.emissions.total).toLocaleString()} tCO2e</span></p>
          </div>
        </div>
      </div>
    </div>
  );

  // Documents & DD Section
  const Documents = () => {
    const totalItems = company.ddStatus.categories.reduce((sum, c) => sum + c.items, 0);
    const completedItems = company.ddStatus.categories.reduce((sum, c) => sum + c.completed, 0);
    const progressPct = Math.round((completedItems / totalItems) * 100);

    return (
      <div className="space-y-4">
        <h2 className="text-lg font-bold">Documents & Due Diligence</h2>

        <div className="bg-white border rounded-lg p-4">
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-semibold text-sm">DD Data Room Progress</h3>
            <span className="text-sm font-bold text-emerald-600">{completedItems}/{totalItems} items ({progressPct}%)</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-3 mb-4">
            <div className="h-3 rounded-full bg-emerald-500" style={{ width: `${progressPct}%` }}></div>
          </div>
          <div className="space-y-2">
            {company.ddStatus.categories.map((cat, i) => (
              <div key={i} className="flex items-center justify-between p-2 bg-slate-50 rounded">
                <div className="flex items-center gap-2">
                  {cat.status === 'Complete' ? <Check className="w-4 h-4 text-green-500" /> : 
                   cat.status === 'Delayed' ? <AlertCircle className="w-4 h-4 text-red-500" /> :
                   <Clock className="w-4 h-4 text-amber-500" />}
                  <span className="text-sm font-medium">{cat.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-500">{cat.completed}/{cat.items}</span>
                  <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                    cat.status === 'Complete' ? 'bg-green-100 text-green-700' :
                    cat.status === 'Delayed' ? 'bg-red-100 text-red-700' :
                    'bg-amber-100 text-amber-700'
                  }`}>{cat.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border rounded-lg p-4">
          <h3 className="font-semibold text-sm mb-3">Upload Documents</h3>
          <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center">
            <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
            <p className="text-sm text-slate-600">Drag and drop files here, or click to browse</p>
            <p className="text-xs text-slate-400 mt-1">Supported: PDF, DOC, DOCX, XLS, XLSX (max 10MB)</p>
            <button className="mt-3 px-4 py-2 bg-emerald-600 text-white rounded text-sm hover:bg-emerald-700">Select Files</button>
          </div>
        </div>
      </div>
    );
  };

  // Funding Requests Section
  const Requests = () => (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-bold">Funding Requests</h2>
        <button onClick={() => setShowRequestModal(true)} className="px-3 py-1.5 bg-emerald-600 text-white rounded text-sm hover:bg-emerald-700">+ New Request</button>
      </div>

      <div className="bg-white border rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="text-left p-3">Request ID</th>
              <th className="text-left p-3">Type</th>
              <th className="text-right p-3">Amount</th>
              <th className="text-left p-3">Purpose</th>
              <th className="text-center p-3">Status</th>
              <th className="text-left p-3">Date</th>
            </tr>
          </thead>
          <tbody>
            {company.fundingRequests.map(req => (
              <tr key={req.id} className="border-t">
                <td className="p-3 font-medium">{req.id}</td>
                <td className="p-3">{req.type}</td>
                <td className="p-3 text-right font-semibold">{fmt(req.amount)}</td>
                <td className="p-3 text-slate-600">{req.purpose}</td>
                <td className="p-3 text-center">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                    req.status === 'Approved' ? 'bg-green-100 text-green-700' :
                    req.status === 'Pending' ? 'bg-amber-100 text-amber-700' :
                    'bg-red-100 text-red-700'
                  }`}>{req.status}</span>
                </td>
                <td className="p-3 text-slate-500">{req.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  // Messages Section
  const Messages = () => (
    <div className="space-y-4">
      <h2 className="text-lg font-bold">Messages</h2>
      <div className="bg-white border rounded-lg p-4">
        <div className="flex items-center gap-3 mb-4 pb-4 border-b">
          <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
            <span className="text-emerald-700 font-bold">PM</span>
          </div>
          <div>
            <div className="font-medium">CNY Impact Fund - Portfolio Team</div>
            <div className="text-xs text-slate-500">Your dedicated portfolio manager</div>
          </div>
        </div>
        <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
          <div className="flex gap-2">
            <div className="w-8 h-8 bg-slate-200 rounded-full flex-shrink-0"></div>
            <div className="bg-slate-100 rounded-lg p-2 max-w-xs">
              <p className="text-sm">Hi Budi, just a reminder that your December monthly report is due on Jan 10th. Let us know if you need any help!</p>
              <p className="text-xs text-slate-400 mt-1">Jan 3, 2026</p>
            </div>
          </div>
          <div className="flex gap-2 justify-end">
            <div className="bg-emerald-100 rounded-lg p-2 max-w-xs">
              <p className="text-sm">Thanks for the reminder! We're preparing the report now. Quick question - should we include the carbon credit validation update?</p>
              <p className="text-xs text-slate-400 mt-1">Jan 4, 2026</p>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <input type="text" placeholder="Type your message..." className="flex-1 px-3 py-2 border rounded text-sm" />
          <button className="px-4 py-2 bg-emerald-600 text-white rounded hover:bg-emerald-700">
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );

  const renderSection = () => {
    switch (activeSection) {
      case 'dashboard': return <Dashboard />;
      case 'financials': return <Financials />;
      case 'impact': return <Impact />;
      case 'carbon': return <Carbon />;
      case 'documents': return <Documents />;
      case 'requests': return <Requests />;
      case 'messages': return <Messages />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex">
      {/* Sidebar */}
      <div className="w-44 bg-slate-900 text-white p-3 flex flex-col">
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-7 h-7 bg-gradient-to-br from-emerald-400 to-teal-400 rounded flex items-center justify-center">
              <Building className="w-4 h-4" />
            </div>
            <div>
              <h1 className="font-bold text-sm">SEDES</h1>
              <p className="text-slate-400 text-xs">Enterprise Portal</p>
            </div>
          </div>
        </div>

        <div className="mb-3 p-2 bg-emerald-900/50 rounded border border-emerald-700/50">
          <div className="text-xs font-medium truncate">{company.profile.name}</div>
          <div className="text-emerald-400 text-xs">{company.profile.id}</div>
        </div>

        <nav className="flex-1 space-y-1">
          {nav.map(item => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`w-full flex items-center gap-2 px-2 py-1.5 rounded transition text-xs ${
                activeSection === item.id ? 'bg-emerald-600 text-white' : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              <item.icon className="w-3.5 h-3.5" />
              {item.name}
              {item.id === 'messages' && unreadCount > 0 && (
                <span className="ml-auto px-1.5 py-0.5 bg-red-500 text-white text-xs rounded-full">{unreadCount}</span>
              )}
            </button>
          ))}
        </nav>

        <div className="pt-3 border-t border-slate-700">
          <div className="text-xs text-slate-500">Logged in as</div>
          <div className="text-xs font-medium">{company.profile.contact.name}</div>
          <div className="text-xs text-slate-400">{company.profile.contact.role}</div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-4 overflow-auto">
        {renderSection()}
      </div>

      {/* Monthly Report Modal */}
      {showReportModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-4 w-full max-w-md">
            <h3 className="font-semibold mb-3">Submit Monthly Report</h3>
            <div className="space-y-3">
              <div>
                <label className="text-sm text-slate-600">Period</label>
                <input type="text" value="December 2025" disabled className="w-full px-3 py-2 border rounded bg-slate-50 text-sm" />
              </div>
              <div>
                <label className="text-sm text-slate-600">Revenue (USD)</label>
                <input type="number" value={monthlyReport.revenue} onChange={e => setMonthlyReport({...monthlyReport, revenue: e.target.value})} placeholder="Enter revenue" className="w-full px-3 py-2 border rounded text-sm" />
              </div>
              <div>
                <label className="text-sm text-slate-600">COGS (USD)</label>
                <input type="number" value={monthlyReport.cogs} onChange={e => setMonthlyReport({...monthlyReport, cogs: e.target.value})} placeholder="Enter COGS" className="w-full px-3 py-2 border rounded text-sm" />
              </div>
              <div>
                <label className="text-sm text-slate-600">Notes</label>
                <textarea value={monthlyReport.notes} onChange={e => setMonthlyReport({...monthlyReport, notes: e.target.value})} placeholder="Any additional notes..." className="w-full px-3 py-2 border rounded text-sm h-20"></textarea>
              </div>
              <div className="flex gap-2">
                <button onClick={() => setShowReportModal(false)} className="flex-1 py-2 border rounded text-sm">Cancel</button>
                <button onClick={() => setShowReportModal(false)} className="flex-1 py-2 bg-emerald-600 text-white rounded text-sm hover:bg-emerald-700">Submit Report</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Funding Request Modal */}
      {showRequestModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-4 w-full max-w-md">
            <h3 className="font-semibold mb-3">New Funding Request</h3>
            <div className="space-y-3">
              <div>
                <label className="text-sm text-slate-600">Funding Type</label>
                <select value={fundingRequest.type} onChange={e => setFundingRequest({...fundingRequest, type: e.target.value})} className="w-full px-3 py-2 border rounded text-sm">
                  <option>Trade Finance</option>
                  <option>Working Capital</option>
                  <option>Equipment Financing</option>
                  <option>Expansion Capital</option>
                </select>
              </div>
              <div>
                <label className="text-sm text-slate-600">Amount (USD)</label>
                <input type="number" value={fundingRequest.amount} onChange={e => setFundingRequest({...fundingRequest, amount: e.target.value})} placeholder="Enter amount" className="w-full px-3 py-2 border rounded text-sm" />
              </div>
              <div>
                <label className="text-sm text-slate-600">Purpose</label>
                <textarea value={fundingRequest.purpose} onChange={e => setFundingRequest({...fundingRequest, purpose: e.target.value})} placeholder="Describe the purpose of funding..." className="w-full px-3 py-2 border rounded text-sm h-20"></textarea>
              </div>
              <div className="flex gap-2">
                <button onClick={() => setShowRequestModal(false)} className="flex-1 py-2 border rounded text-sm">Cancel</button>
                <button onClick={() => setShowRequestModal(false)} className="flex-1 py-2 bg-emerald-600 text-white rounded text-sm hover:bg-emerald-700">Submit Request</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
