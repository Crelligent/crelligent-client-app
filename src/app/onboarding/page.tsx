'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
    ArrowRight,
    Building,
    CheckCircle2,
    ClipboardList,
    Download,
    FileSpreadsheet,
    LayoutDashboard,
    UploadCloud,
} from 'lucide-react'
import { useRouter } from 'next/navigation'
import { trackEvent } from '@/lib/mixpanel'

const TEMPLATE_URL = '/templates/ESRE-OS-Client-Onboarding-Pack.xlsx'

export default function OnboardingWizard() {
    const router = useRouter()
    const [mode, setMode] = useState<'form' | 'excel'>('form')
    const [step, setStep] = useState(1)
    const [companyName, setCompanyName] = useState('')
    const [mission, setMission] = useState('')
    const [vision, setVision] = useState('')
    const [goalsObjectives, setGoalsObjectives] = useState('')
    const [l1Design, setL1Design] = useState('')
    const [l3Systems, setL3Systems] = useState('')
    const [l4l5Notes, setL4l5Notes] = useState('')
    const [excelFileName, setExcelFileName] = useState('')

    const steps = [
        { num: 1, title: 'Company Profile' },
        { num: 2, title: 'L1 & L2 Core' },
        { num: 3, title: 'L3–L5 Baseline' },
        { num: 4, title: 'OS Initialization' },
    ]

    const finishOnboarding = (method: 'form' | 'excel') => {
        trackEvent('client_onboarding_completed', {
            has_company_name: Boolean(companyName.trim()),
            steps_completed: method === 'excel' ? 1 : 4,
            onboarding_method: method,
        })
        router.push('/dashboard')
    }

    const handleNext = () => {
        if (step < 4) {
            setStep(step + 1)
        } else {
            finishOnboarding('form')
        }
    }

    return (
        <div className="min-h-screen bg-[#050505] text-white flex flex-col justify-center px-6 py-12 relative overflow-hidden">
            {/* Ambient Glow */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-bl from-[var(--color-teal)]/10 to-transparent blur-[120px] rounded-full pointer-events-none" />

            <div className="max-w-2xl mx-auto w-full relative z-10">
                {/* Dual-Mode Toggle */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                    <button
                        type="button"
                        onClick={() => {
                            setMode('form')
                            setStep(1)
                        }}
                        className={`p-4 rounded-2xl border text-left transition-all flex items-center gap-3 ${
                            mode === 'form'
                                ? 'bg-[var(--color-lime)]/10 border-[var(--color-lime)] text-white'
                                : 'bg-white/5 border-white/10 text-white/50 hover:border-white/25'
                        }`}
                    >
                        <ClipboardList className="w-5 h-5 shrink-0 text-[var(--color-lime)]" />
                        <div>
                            <div className="text-sm font-medium text-white">Fill Guided Form</div>
                            <div className="text-xs text-white/50">Enter L1–L5 directly online</div>
                        </div>
                    </button>

                    <button
                        type="button"
                        onClick={() => setMode('excel')}
                        className={`p-4 rounded-2xl border text-left transition-all flex items-center gap-3 ${
                            mode === 'excel'
                                ? 'bg-[var(--color-lime)]/10 border-[var(--color-lime)] text-white'
                                : 'bg-white/5 border-white/10 text-white/50 hover:border-white/25'
                        }`}
                    >
                        <FileSpreadsheet className="w-5 h-5 shrink-0 text-[var(--color-lime)]" />
                        <div>
                            <div className="text-sm font-medium text-white">Use Excel Template (.xlsx)</div>
                            <div className="text-xs text-white/50">Download 5-tab pack &amp; upload</div>
                        </div>
                    </button>
                </div>

                {/* Progress Bar (Form Mode) */}
                {mode === 'form' && (
                    <div className="mb-16">
                        <div className="flex justify-between mb-4 relative">
                            <div className="absolute top-1/2 left-0 w-full h-[2px] bg-white/10 -z-10 -translate-y-1/2" />
                            <div
                                className="absolute top-1/2 left-0 h-[2px] bg-[var(--color-lime)] shadow-[0_0_10px_rgba(0,201,133,0.8)] -z-10 -translate-y-1/2 transition-all duration-500"
                                style={{ width: `${((step - 1) / 3) * 100}%` }}
                            />
                            {steps.map((s) => (
                                <div key={s.num} className="flex flex-col items-center">
                                    <div
                                        className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-300 ${
                                            step >= s.num
                                                ? 'bg-[var(--color-lime)] text-[#050505] shadow-[0_0_15px_rgba(0,201,133,0.5)]'
                                                : 'bg-[#050505] border-2 border-white/10 text-white/40'
                                        }`}
                                    >
                                        {step > s.num ? <CheckCircle2 className="w-5 h-5" /> : s.num}
                                    </div>
                                    <span
                                        className={`absolute mt-14 text-xs font-mono uppercase tracking-widest whitespace-nowrap ${
                                            step >= s.num ? 'text-white/90' : 'text-white/30'
                                        }`}
                                    >
                                        {s.title}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Main Card */}
                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 md:p-10 shadow-2xl mt-8 min-h-[430px] flex flex-col relative overflow-hidden">
                    {mode === 'excel' ? (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-1 flex flex-col justify-between gap-6">
                            <div>
                                <h2 className="text-2xl font-display font-medium mb-2 text-white">
                                    ESRE OS Onboarding Workbook (.xlsx)
                                </h2>
                                <p className="text-sm text-white/50 mb-6 font-light">
                                    Download our guided 5-tab Excel workbook (L1 Business Design through L5 Governance &amp; Risk), fill it with your leadership team, and upload it below.
                                </p>

                                <div className="rounded-2xl border border-[var(--color-lime)]/30 bg-[var(--color-lime)]/5 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                                    <div>
                                        <div className="text-xs font-mono uppercase tracking-widest text-[var(--color-lime)]">
                                            Step 1 · Guided Template
                                        </div>
                                        <div className="text-sm font-medium text-white mt-1">
                                            ESRE-OS-Client-Onboarding-Pack.xlsx
                                        </div>
                                    </div>
                                    <a
                                        href={TEMPLATE_URL}
                                        download="ESRE-OS-Client-Onboarding-Pack.xlsx"
                                        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--color-lime)] text-[#050505] font-medium text-sm hover:opacity-90 transition shrink-0"
                                    >
                                        <Download className="w-4 h-4" />
                                        Download .xlsx
                                    </a>
                                </div>

                                <div className="mb-5">
                                    <label className="block text-[10px] font-mono tracking-widest text-white/50 uppercase mb-2">
                                        Enterprise Legal Name
                                    </label>
                                    <input
                                        type="text"
                                        value={companyName}
                                        onChange={(e) => setCompanyName(e.target.value)}
                                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[var(--color-teal)] text-white placeholder:text-white/25 text-sm"
                                        placeholder="e.g. Meridian Logistics Ltd"
                                    />
                                </div>

                                <label className="border border-white/15 border-dashed rounded-2xl p-6 bg-black/30 flex flex-col items-center justify-center text-center hover:border-[var(--color-lime)]/50 transition cursor-pointer">
                                    <input
                                        type="file"
                                        accept=".xlsx,.xls,.csv,.pdf"
                                        className="hidden"
                                        onChange={(e) => {
                                            const f = e.target.files?.[0]
                                            if (f) setExcelFileName(f.name)
                                        }}
                                    />
                                    {excelFileName ? (
                                        <>
                                            <CheckCircle2 className="w-7 h-7 text-[var(--color-lime)] mb-2" />
                                            <div className="text-sm font-medium text-white">{excelFileName}</div>
                                            <div className="text-xs text-white/45 mt-1">Workbook attached — click to replace</div>
                                        </>
                                    ) : (
                                        <>
                                            <UploadCloud className="w-7 h-7 text-white/40 mb-2" />
                                            <div className="text-sm font-medium text-white">
                                                Step 2 · Upload Completed Workbook (.xlsx)
                                            </div>
                                            <div className="text-xs text-white/40 mt-1">Supports .xlsx, .xls, .csv, or .pdf</div>
                                        </>
                                    )}
                                </label>
                            </div>

                            <div className="pt-6 border-t border-white/10 flex justify-end">
                                <button
                                    type="button"
                                    onClick={() => finishOnboarding('excel')}
                                    className="px-8 py-3.5 rounded-xl font-medium bg-[var(--color-lime)] text-[#050505] hover:bg-opacity-90 shadow-[0_0_20px_rgba(0,201,133,0.4)] transition-all flex items-center gap-2"
                                >
                                    Initialize OS Dashboard <ArrowRight className="w-4 h-4" />
                                </button>
                            </div>
                        </motion.div>
                    ) : (
                        <>
                            {step === 1 && (
                                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-1">
                                    <h2 className="text-3xl font-display font-medium mb-3 text-white">Welcome to ESRE OS</h2>
                                    <p className="text-white/50 mb-8 font-light">
                                        Configure your enterprise operating system parameters, or switch to Excel mode above anytime.
                                    </p>

                                    <div className="space-y-6">
                                        <div>
                                            <label className="block text-[10px] font-mono tracking-widest text-white/50 uppercase mb-3">
                                                Enterprise Legal Name
                                            </label>
                                            <div className="relative">
                                                <Building className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
                                                <input
                                                    type="text"
                                                    value={companyName}
                                                    onChange={(e) => setCompanyName(e.target.value)}
                                                    className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[var(--color-teal)] focus:ring-1 focus:ring-[var(--color-teal)] text-white placeholder:text-white/20 transition-all"
                                                    placeholder="e.g. Meridian Logistics Ltd"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            )}

                            {step === 2 && (
                                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-1 space-y-4">
                                    <div>
                                        <h2 className="text-2xl font-display font-medium mb-1 text-white">Mission, Vision, Goals &amp; L1–L2 Core</h2>
                                        <p className="text-sm text-white/50 font-light">Define your strategic intent, goals, and core operating workflows.</p>
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                        <div>
                                            <label className="block text-[10px] font-mono tracking-widest text-white/50 uppercase mb-1.5">
                                                Mission Statement
                                            </label>
                                            <textarea
                                                value={mission}
                                                onChange={(e) => setMission(e.target.value)}
                                                className="w-full h-20 p-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[var(--color-teal)] text-white placeholder:text-white/20 text-xs resize-none"
                                                placeholder="Why does your enterprise exist?"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-[10px] font-mono tracking-widest text-white/50 uppercase mb-1.5">
                                                Vision Statement
                                            </label>
                                            <textarea
                                                value={vision}
                                                onChange={(e) => setVision(e.target.value)}
                                                className="w-full h-20 p-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[var(--color-teal)] text-white placeholder:text-white/20 text-xs resize-none"
                                                placeholder="Where are you headed in 5–10 years?"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-mono tracking-widest text-white/50 uppercase mb-1.5">
                                            Core Values, Goals &amp; 1–3 Year Objectives
                                        </label>
                                        <textarea
                                            value={goalsObjectives}
                                            onChange={(e) => setGoalsObjectives(e.target.value)}
                                            className="w-full h-20 p-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[var(--color-teal)] text-white placeholder:text-white/20 text-xs resize-none"
                                            placeholder="Top measurable goals, core values, and strategic objectives..."
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-mono tracking-widest text-white/50 uppercase mb-1.5">
                                            L1 &amp; L2 · Revenue Model &amp; Top Core Processes
                                        </label>
                                        <textarea
                                            value={l1Design}
                                            onChange={(e) => setL1Design(e.target.value)}
                                            className="w-full h-20 p-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[var(--color-teal)] text-white placeholder:text-white/20 text-xs resize-none"
                                            placeholder="Core products/pricing + top workflows (e.g. Fulfillment, Procurement, Onboarding)..."
                                        />
                                    </div>
                                </motion.div>
                            )}

                            {step === 3 && (
                                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-1 space-y-5">
                                    <div>
                                        <h2 className="text-2xl font-display font-medium mb-1 text-white">L3 Tech, L4 Metrics &amp; L5 Governance</h2>
                                        <p className="text-sm text-white/50 font-light">Give your Systems Architect a clean starting baseline.</p>
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-mono tracking-widest text-white/50 uppercase mb-2">
                                            L3 · Software Tools, ERPs, CRMs &amp; Physical Sites
                                        </label>
                                        <input
                                            type="text"
                                            value={l3Systems}
                                            onChange={(e) => setL3Systems(e.target.value)}
                                            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[var(--color-teal)] text-white placeholder:text-white/20 text-sm"
                                            placeholder="e.g. QuickBooks, Paystack, HubSpot, 2 Depots, 8 Generators"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-mono tracking-widest text-white/50 uppercase mb-2">
                                            L4 &amp; L5 · Key Monthly Metrics, Approval Bottlenecks &amp; Top Risks
                                        </label>
                                        <textarea
                                            value={l4l5Notes}
                                            onChange={(e) => setL4l5Notes(e.target.value)}
                                            className="w-full h-28 p-4 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[var(--color-teal)] text-white placeholder:text-white/20 text-sm resize-none"
                                            placeholder="Approx. monthly revenue/burn, energy costs, approval delays, or top operational risks..."
                                        />
                                    </div>
                                </motion.div>
                            )}

                            {step === 4 && (
                                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-1 flex flex-col items-center justify-center text-center">
                                    <div className="w-24 h-24 bg-[var(--color-teal)]/10 border border-[var(--color-teal)]/20 text-[var(--color-teal)] rounded-2xl flex items-center justify-center mb-8 shadow-[0_0_40px_rgba(26,107,138,0.3)]">
                                        <LayoutDashboard className="w-12 h-12" />
                                    </div>
                                    <h2 className="text-3xl font-display font-medium mb-4 text-white">Initializing OS Data</h2>
                                    <p className="text-white/50 max-w-sm font-light leading-relaxed">
                                        The ESRE AI Engine is calculating your baseline OS Performance Score based on your L1–L5 structural inputs.
                                    </p>
                                </motion.div>
                            )}

                            <div className="mt-8 pt-6 border-t border-white/10 flex justify-between items-center">
                                {step > 1 ? (
                                    <button
                                        type="button"
                                        onClick={() => setStep(step - 1)}
                                        className="px-6 py-3 text-white/40 hover:text-white font-medium transition-colors"
                                    >
                                        Back
                                    </button>
                                ) : (
                                    <div />
                                )}

                                <button
                                    type="button"
                                    onClick={handleNext}
                                    className={`px-8 py-3.5 rounded-xl font-medium transition-all flex items-center gap-3 ${
                                        step === 4
                                            ? 'bg-[var(--color-lime)] text-[#050505] hover:bg-opacity-90 shadow-[0_0_20px_rgba(0,201,133,0.4)]'
                                            : 'bg-white text-[#050505] hover:bg-white/90 shadow-[0_0_20px_rgba(255,255,255,0.2)]'
                                    }`}
                                >
                                    {step === 4 ? 'Enter OS Dashboard' : 'Continue'}
                                    {step < 4 && <ArrowRight className="w-4 h-4" />}
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    )
}
