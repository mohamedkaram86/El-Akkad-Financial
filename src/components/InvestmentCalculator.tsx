import React, { useState, useId, useMemo } from 'react';
import { Language } from '../types';
import { DICTIONARY } from '../data/translations';
import { Calculator, ArrowRight, ArrowLeft, PieChart, BarChart3 } from 'lucide-react';

interface InvestmentCalculatorProps {
  lang: Language;
  onSelectPlan: (capital: number, years: number, strategy: string) => void;
}

export const InvestmentCalculator: React.FC<InvestmentCalculatorProps> = ({ lang, onSelectPlan }) => {
  const t = DICTIONARY[lang];
  const capitalInputId = useId();
  const horizonInputId = useId();
  const capexInputId = useId();
  const cashflowInputId = useId();
  const waccInputId = useId();
  const projectYearsId = useId();

  // Tool mode: 'portfolio' | 'feasibility'
  const [activeTool, setActiveTool] = useState<'portfolio' | 'feasibility'>('portfolio');

  // Mode 1: Portfolio Modeler State
  const [capital, setCapital] = useState<number>(1000000);
  const [currency, setCurrency] = useState<'SAR' | 'USD' | 'EGP'>('SAR');
  const [horizon, setHorizon] = useState<number>(5);
  const [selectedStrategyId, setSelectedStrategyId] = useState<string>('growth');

  // Mode 2: Feasibility NPV / WACC Estimator State
  const [initialCapex, setInitialCapex] = useState<number>(2000000);
  const [annualCashFlow, setAnnualCashFlow] = useState<number>(620000);
  const [waccRate, setWaccRate] = useState<number>(11.5);
  const [projectYears, setProjectYears] = useState<number>(5);

  const strategyRates: Record<string, number> = {
    balanced: 0.154,
    growth: 0.242,
    preservation: 0.118,
  };

  const currentRate = strategyRates[selectedStrategyId] || 0.154;
  const futureValue = capital * Math.pow(1 + currentRate, horizon);
  const totalProfit = futureValue - capital;
  const annualDividend =
    capital *
    (selectedStrategyId === 'balanced' ? 0.11 : selectedStrategyId === 'preservation' ? 0.095 : 0.06);

  const allocations: Record<string, { credit: number; pe: number; equity: number; hedge: number }> = {
    balanced: { credit: 45, pe: 25, equity: 20, hedge: 10 },
    growth: { credit: 20, pe: 55, equity: 20, hedge: 5 },
    preservation: { credit: 55, pe: 10, equity: 20, hedge: 15 },
  };
  const currentAlloc = allocations[selectedStrategyId];

  // Mode 2 Calculations (NPV, Profitability Index, Payback Period, Approximate IRR)
  const feasibilityMetrics = useMemo(() => {
    const r = waccRate / 100;
    let pvSum = 0;
    const yearlyBreakdown: { year: number; cashFlow: number; pv: number; cumulativePv: number }[] = [];
    for (let yr = 1; yr <= projectYears; yr++) {
      const pv = annualCashFlow / Math.pow(1 + r, yr);
      pvSum += pv;
      yearlyBreakdown.push({
        year: yr,
        cashFlow: annualCashFlow,
        pv,
        cumulativePv: pvSum - initialCapex,
      });
    }
    const npv = pvSum - initialCapex;
    const profitabilityIndex = initialCapex > 0 ? pvSum / initialCapex : 0;
    const simplePayback = annualCashFlow > 0 ? initialCapex / annualCashFlow : 0;

    // Bisection for approximate IRR over [0%, 150%]
    let low = -0.5;
    let high = 1.5;
    for (let i = 0; i < 40; i++) {
      const mid = (low + high) / 2;
      let trialPv = 0;
      for (let yr = 1; yr <= projectYears; yr++) {
        trialPv += annualCashFlow / Math.pow(1 + mid, yr);
      }
      if (trialPv > initialCapex) {
        low = mid;
      } else {
        high = mid;
      }
    }
    const approxIrr = ((low + high) / 2) * 100;

    return {
      npv,
      pvSum,
      profitabilityIndex,
      simplePayback,
      approxIrr,
      yearlyBreakdown,
    };
  }, [initialCapex, annualCashFlow, waccRate, projectYears]);

  const formatMoney = (amount: number) => {
    return new Intl.NumberFormat(lang === 'ar' ? 'ar-SA' : 'en-US', {
      maximumFractionDigits: 0,
    }).format(Math.round(amount));
  };

  const presetAmounts = [
    { label: '500K', value: 500000 },
    { label: '1M', value: 1000000 },
    { label: '2.5M', value: 2500000 },
    { label: '5M', value: 5000000 },
    { label: '10M', value: 10000000 },
  ];

  return (
    <section id="calculator" className="py-24 bg-neutral-900/50 border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-amber-400 uppercase mb-2">
            <Calculator className="w-4 h-4 text-amber-400" />
            <span>{lang === 'ar' ? 'الأدوات التحليلية والنمذجة المالية' : 'Interactive Financial Tools & Modeling'}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            {t.calculator.title}
          </h2>
          <p className="mt-3 text-neutral-400 text-sm sm:text-base">
            {t.calculator.subtitle}
          </p>
        </div>

        {/* Tool Switcher Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1.5 bg-neutral-950 border border-neutral-800 rounded-xl gap-1">
            <button
              onClick={() => setActiveTool('portfolio')}
              className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-bold rounded-lg transition-all cursor-pointer ${
                activeTool === 'portfolio'
                  ? 'bg-amber-400 text-neutral-950 shadow-sm'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <PieChart className="w-4 h-4" />
              <span>{lang === 'ar' ? 'حاسبة المحفظة والعائد التراكمي' : 'Portfolio Yield Modeler'}</span>
            </button>
            <button
              onClick={() => setActiveTool('feasibility')}
              className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-bold rounded-lg transition-all cursor-pointer ${
                activeTool === 'feasibility'
                  ? 'bg-amber-400 text-neutral-950 shadow-sm'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              <span>{lang === 'ar' ? 'حاسبة جدوى المشروع (NPV & WACC)' : 'Project NPV & WACC Estimator'}</span>
            </button>
          </div>
        </div>

        {activeTool === 'portfolio' ? (
          /* Calculator Mode 1: Portfolio Modeler */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Controls Column (7 cols) */}
            <div className="lg:col-span-7 bg-neutral-950 p-6 sm:p-8 rounded-2xl border border-neutral-800 space-y-8">
              {/* Currency Selector */}
              <div className="flex items-center justify-between pb-4 border-b border-neutral-800/80">
                <span className="text-xs font-semibold text-neutral-300">
                  {lang === 'ar' ? 'عملة التقدير الاستثماري:' : 'Base Currency:'}
                </span>
                <div className="flex items-center gap-1 p-1 bg-neutral-900 rounded-lg border border-neutral-800">
                  {(['SAR', 'USD', 'EGP'] as const).map((curr) => (
                    <button
                      key={curr}
                      onClick={() => setCurrency(curr)}
                      className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                        currency === curr
                          ? 'bg-amber-400 text-neutral-950 shadow-sm'
                          : 'text-neutral-400 hover:text-white'
                      }`}
                    >
                      {curr}
                    </button>
                  ))}
                </div>
              </div>

              {/* Capital Input & Slider */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label htmlFor={capitalInputId} className="text-sm font-semibold text-white">
                    {t.calculator.capitalLabel}
                  </label>
                  <div className="flex items-baseline gap-1 text-lg font-bold text-amber-400 font-mono tabular-nums">
                    <span>{formatMoney(capital)}</span>
                    <span className="text-xs text-neutral-400">{currency}</span>
                  </div>
                </div>

                <input
                  id={capitalInputId}
                  aria-label={t.calculator.capitalLabel}
                  type="range"
                  min={200000}
                  max={20000000}
                  step={100000}
                  value={capital}
                  onChange={(e) => setCapital(Number(e.target.value))}
                  className="w-full h-2 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
                />

                <div className="flex flex-wrap gap-2 mt-3">
                  {presetAmounts.map((p) => (
                    <button
                      key={p.label}
                      onClick={() => setCapital(p.value)}
                      className={`px-2.5 py-1 text-xs font-medium rounded border transition-colors cursor-pointer ${
                        capital === p.value
                          ? 'bg-neutral-800 border-amber-400 text-amber-400'
                          : 'bg-neutral-900/60 border-neutral-800 text-neutral-400 hover:text-neutral-200'
                      }`}
                    >
                      {p.label} {currency}
                    </button>
                  ))}
                </div>
              </div>

              {/* Horizon Input & Slider */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label htmlFor={horizonInputId} className="text-sm font-semibold text-white">
                    {t.calculator.horizonLabel}
                  </label>
                  <span className="text-lg font-bold text-amber-400 font-mono tabular-nums">
                    {horizon} {t.calculator.years}
                  </span>
                </div>

                <input
                  id={horizonInputId}
                  aria-label={t.calculator.horizonLabel}
                  type="range"
                  min={1}
                  max={10}
                  step={1}
                  value={horizon}
                  onChange={(e) => setHorizon(Number(e.target.value))}
                  className="w-full h-2 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
                />
                <div className="flex justify-between text-xs text-neutral-500 mt-1 font-mono">
                  <span>1 {t.calculator.years}</span>
                  <span>5 {t.calculator.years}</span>
                  <span>10 {t.calculator.years}</span>
                </div>
              </div>

              {/* Strategy Selection Cards */}
              <div>
                <span className="block text-sm font-semibold text-white mb-3">
                  {t.calculator.strategyLabel}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {t.calculator.strategies.map((strat) => (
                    <button
                      key={strat.id}
                      onClick={() => setSelectedStrategyId(strat.id)}
                      className={`p-4 rounded-xl border text-start transition-all cursor-pointer flex flex-col justify-between ${
                        selectedStrategyId === strat.id
                          ? 'bg-amber-950/20 border-amber-400/80 ring-1 ring-amber-400/40'
                          : 'bg-neutral-900/70 border-neutral-800 hover:border-neutral-700'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-bold text-white leading-tight">
                            {strat.name}
                          </span>
                        </div>
                        <p className="text-[11px] text-neutral-400 leading-snug line-clamp-2 mt-1">
                          {strat.desc}
                        </p>
                      </div>
                      <div className="mt-3 pt-2 border-t border-neutral-800 flex items-center justify-between">
                        <span className="text-[10px] text-neutral-400">
                          {lang === 'ar' ? 'العائد المستهدف' : 'Target IRR'}
                        </span>
                        <span className="text-xs font-mono font-bold text-amber-400">{strat.rate}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Results Summary Column (5 cols) */}
            <div className="lg:col-span-5 bg-gradient-to-b from-neutral-900 to-neutral-950 p-6 sm:p-8 rounded-2xl border border-amber-500/30 flex flex-col justify-between shadow-2xl shadow-neutral-950/80">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-neutral-800">
                  <span className="text-xs font-mono font-semibold tracking-wider text-amber-400 uppercase">
                    {t.calculator.resultsTitle}
                  </span>
                  <span className="text-xs text-neutral-400 font-mono">
                    {horizon} {t.calculator.years} @ {(currentRate * 100).toFixed(1)}% IRR
                  </span>
                </div>

                <div className="my-6 p-5 rounded-xl bg-neutral-950/80 border border-neutral-800">
                  <span className="text-xs text-neutral-400 block mb-1">
                    {t.calculator.projectedValue}
                  </span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl sm:text-4xl font-extrabold text-white font-mono tabular-nums tracking-tight">
                      {formatMoney(futureValue)}
                    </span>
                    <span className="text-sm font-bold text-amber-400">{currency}</span>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-neutral-950/50 border border-neutral-800/60">
                    <span className="text-xs text-neutral-300">{t.calculator.netProfit}</span>
                    <span className="text-sm font-bold text-emerald-400 font-mono tabular-nums">
                      +{formatMoney(totalProfit)} {currency}
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-lg bg-neutral-950/50 border border-neutral-800/60">
                    <span className="text-xs text-neutral-300">{t.calculator.annualDistribution}</span>
                    <span className="text-sm font-bold text-amber-400 font-mono tabular-nums">
                      ~{formatMoney(annualDividend)} {currency} / {lang === 'ar' ? 'سنة' : 'yr'}
                    </span>
                  </div>
                </div>

                {/* Asset Allocation Breakdown Visualization */}
                <div className="mb-6 pt-4 border-t border-neutral-800">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-neutral-300 flex items-center gap-1.5">
                      <PieChart className="w-3.5 h-3.5 text-amber-400" />
                      <span>{t.calculator.assetAllocation}</span>
                    </span>
                  </div>

                  <div className="w-full h-3 bg-neutral-800 rounded-full overflow-hidden flex mb-3">
                    <div style={{ width: `${currentAlloc.credit}%` }} className="bg-amber-400" title="Sukuk & Private Credit" />
                    <div style={{ width: `${currentAlloc.pe}%` }} className="bg-blue-500" title="Private Equity" />
                    <div style={{ width: `${currentAlloc.equity}%` }} className="bg-emerald-500" title="Equities & Funds" />
                    <div style={{ width: `${currentAlloc.hedge}%` }} className="bg-neutral-500" title="Macro Hedging" />
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-[11px] text-neutral-300">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-amber-400" />
                      <span>{t.calculator.reAlloc} ({currentAlloc.credit}%)</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-blue-500" />
                      <span>{t.calculator.peAlloc} ({currentAlloc.pe}%)</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      <span>{t.calculator.infraAlloc} ({currentAlloc.equity}%)</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-neutral-500" />
                      <span>{t.calculator.cashAlloc} ({currentAlloc.hedge}%)</span>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <button
                  onClick={() => onSelectPlan(capital, horizon, selectedStrategyId)}
                  className="w-full py-4 px-6 text-xs sm:text-sm font-bold text-neutral-950 bg-amber-400 hover:bg-amber-300 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>{t.calculator.submitPlan}</span>
                  {lang === 'ar' ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                </button>

                <p className="mt-3 text-[10px] text-neutral-500 text-center leading-normal">
                  {t.calculator.disclaimer}
                </p>
              </div>
            </div>
          </div>
        ) : (
          /* Calculator Mode 2: Project Feasibility NPV & WACC Estimator */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 bg-neutral-950 p-6 sm:p-8 rounded-2xl border border-neutral-800 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-neutral-800">
                <span className="text-xs font-semibold text-neutral-300">
                  {lang === 'ar' ? 'مدخلات دراسة الجدوى المالية (DCF)' : 'Project Feasibility Parameters (DCF)'}
                </span>
                <div className="flex items-center gap-1 p-1 bg-neutral-900 rounded-lg border border-neutral-800">
                  {(['SAR', 'USD', 'EGP'] as const).map((curr) => (
                    <button
                      key={curr}
                      onClick={() => setCurrency(curr)}
                      className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                        currency === curr
                          ? 'bg-amber-400 text-neutral-950 shadow-sm'
                          : 'text-neutral-400 hover:text-white'
                      }`}
                    >
                      {curr}
                    </button>
                  ))}
                </div>
              </div>

              {/* CAPEX Slider */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label htmlFor={capexInputId} className="text-xs sm:text-sm font-semibold text-white">
                    {lang === 'ar' ? 'التكلفة الاستثمارية الأولية (CAPEX)' : 'Initial Capital Expenditure (CAPEX)'}
                  </label>
                  <span className="text-base font-bold text-amber-400 font-mono tabular-nums">
                    {formatMoney(initialCapex)} {currency}
                  </span>
                </div>
                <input
                  id={capexInputId}
                  type="range"
                  min={250000}
                  max={25000000}
                  step={250000}
                  value={initialCapex}
                  onChange={(e) => setInitialCapex(Number(e.target.value))}
                  className="w-full h-2 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
                />
              </div>

              {/* Annual Net Cash Flow */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label htmlFor={cashflowInputId} className="text-xs sm:text-sm font-semibold text-white">
                    {lang === 'ar' ? 'متوسط التدفق النقدي الصافي السنوي' : 'Expected Annual Net Cash Flow'}
                  </label>
                  <span className="text-base font-bold text-emerald-400 font-mono tabular-nums">
                    {formatMoney(annualCashFlow)} {currency}
                  </span>
                </div>
                <input
                  id={cashflowInputId}
                  type="range"
                  min={50000}
                  max={8000000}
                  step={50000}
                  value={annualCashFlow}
                  onChange={(e) => setAnnualCashFlow(Number(e.target.value))}
                  className="w-full h-2 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
                />
              </div>

              {/* WACC Discount Rate */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label htmlFor={waccInputId} className="text-xs sm:text-sm font-semibold text-white">
                    {lang === 'ar' ? 'معدل الخصم / تكلفة رأس المال (WACC)' : 'Discount Rate / Cost of Capital (WACC)'}
                  </label>
                  <span className="text-base font-bold text-amber-400 font-mono tabular-nums">
                    {waccRate.toFixed(1)}%
                  </span>
                </div>
                <input
                  id={waccInputId}
                  type="range"
                  min={5}
                  max={25}
                  step={0.5}
                  value={waccRate}
                  onChange={(e) => setWaccRate(Number(e.target.value))}
                  className="w-full h-2 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
                />
              </div>

              {/* Operating Horizon */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label htmlFor={projectYearsId} className="text-xs sm:text-sm font-semibold text-white">
                    {lang === 'ar' ? 'العمر التقديري للتدفقات النقدية' : 'Cash Flow Evaluation Horizon'}
                  </label>
                  <span className="text-base font-bold text-amber-400 font-mono tabular-nums">
                    {projectYears} {t.calculator.years}
                  </span>
                </div>
                <input
                  id={projectYearsId}
                  type="range"
                  min={2}
                  max={10}
                  step={1}
                  value={projectYears}
                  onChange={(e) => setProjectYears(Number(e.target.value))}
                  className="w-full h-2 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
                />
              </div>
            </div>

            {/* NPV & DCF Output Panel (6 cols) */}
            <div className="lg:col-span-6 bg-gradient-to-b from-neutral-900 to-neutral-950 p-6 sm:p-8 rounded-2xl border border-amber-500/30 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-neutral-800">
                <span className="text-xs font-mono font-semibold tracking-wider text-amber-400 uppercase">
                  {lang === 'ar' ? 'مؤشرات الجدوى الاقتصادية (NPV / IRR)' : 'Feasibility Decision Metrics'}
                </span>
                <span
                  className={`text-xs font-bold ${
                    feasibilityMetrics.npv >= 0 ? 'text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  {feasibilityMetrics.npv >= 0
                    ? lang === 'ar'
                      ? 'مجدٍ اقتصادياً (NPV > 0)'
                      : 'Economically Viable (NPV > 0)'
                    : lang === 'ar'
                    ? 'غير مجدٍ عند معدل الخصم الحالي'
                    : 'Negative NPV at Current WACC'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-neutral-950/80 border border-neutral-800">
                  <span className="text-xs text-neutral-400 block mb-1">
                    {lang === 'ar' ? 'صافي القيمة الحالية (NPV)' : 'Net Present Value (NPV)'}
                  </span>
                  <span
                    className={`text-2xl font-extrabold font-mono tabular-nums ${
                      feasibilityMetrics.npv >= 0 ? 'text-emerald-400' : 'text-rose-400'
                    }`}
                  >
                    {feasibilityMetrics.npv >= 0 ? '+' : ''}
                    {formatMoney(feasibilityMetrics.npv)} {currency}
                  </span>
                </div>

                <div className="p-4 rounded-xl bg-neutral-950/80 border border-neutral-800">
                  <span className="text-xs text-neutral-400 block mb-1">
                    {lang === 'ar' ? 'معدل العائد الداخلي التقريبي (IRR)' : 'Estimated Project IRR'}
                  </span>
                  <span className="text-2xl font-extrabold text-amber-400 font-mono tabular-nums">
                    {feasibilityMetrics.approxIrr.toFixed(1)}%
                  </span>
                </div>

                <div className="p-4 rounded-xl bg-neutral-950/50 border border-neutral-800/80">
                  <span className="text-xs text-neutral-400 block mb-1">
                    {lang === 'ar' ? 'مؤشر الربحية (PI)' : 'Profitability Index (PI)'}
                  </span>
                  <span className="text-lg font-bold text-white font-mono tabular-nums">
                    {feasibilityMetrics.profitabilityIndex.toFixed(2)}x
                  </span>
                </div>

                <div className="p-4 rounded-xl bg-neutral-950/50 border border-neutral-800/80">
                  <span className="text-xs text-neutral-400 block mb-1">
                    {lang === 'ar' ? 'فترة الاسترداد البسيطة' : 'Simple Payback Period'}
                  </span>
                  <span className="text-lg font-bold text-white font-mono tabular-nums">
                    {feasibilityMetrics.simplePayback.toFixed(1)} {t.calculator.years}
                  </span>
                </div>
              </div>

              {/* Discounted Cash Flow Schedule Table */}
              <div className="overflow-x-auto rounded-xl border border-neutral-800 bg-neutral-950/60">
                <table className="w-full text-xs text-start">
                  <thead className="bg-neutral-900 text-neutral-400 border-b border-neutral-800">
                    <tr>
                      <th className="py-2.5 px-3 text-start font-semibold">{lang === 'ar' ? 'السنة' : 'Year'}</th>
                      <th className="py-2.5 px-3 text-end font-semibold">{lang === 'ar' ? 'التدفق الاسمي' : 'Cash Flow'}</th>
                      <th className="py-2.5 px-3 text-end font-semibold">{lang === 'ar' ? 'القيمة الحالية (PV)' : 'Present Value'}</th>
                      <th className="py-2.5 px-3 text-end font-semibold">{lang === 'ar' ? 'التراكمي المخصوم' : 'Cumul. NPV'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-800/60 font-mono tabular-nums">
                    {feasibilityMetrics.yearlyBreakdown.slice(0, 6).map((row) => (
                      <tr key={row.year} className="text-neutral-300">
                        <td className="py-2 px-3">{lang === 'ar' ? `س${row.year}` : `Y${row.year}`}</td>
                        <td className="py-2 px-3 text-end">{formatMoney(row.cashFlow)}</td>
                        <td className="py-2 px-3 text-end text-amber-300">{formatMoney(row.pv)}</td>
                        <td
                          className={`py-2 px-3 text-end font-semibold ${
                            row.cumulativePv >= 0 ? 'text-emerald-400' : 'text-neutral-400'
                          }`}
                        >
                          {formatMoney(row.cumulativePv)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <button
                onClick={() => onSelectPlan(initialCapex, projectYears, 'advisory')}
                className="w-full py-3.5 px-6 text-xs sm:text-sm font-bold text-neutral-950 bg-amber-400 hover:bg-amber-300 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{lang === 'ar' ? 'طلب إعداد دراسة جدوى معتمدة لهذا المشروع' : 'Request Certified Feasibility Study'}</span>
                {lang === 'ar' ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
