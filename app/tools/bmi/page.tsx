"use client";

import * as React from "react";
import Link from "next/link";
import { 
  Heart, 
  ChevronLeft, 
  Info, 
  HelpCircle, 
  CheckCircle, 
  ShieldCheck, 
  Sparkles, 
  Smartphone, 
  Award,
  Calendar,
  Activity,
  ArrowRight
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function BMIPage() {
  // Inputs
  const [unitSystem, setUnitSystem] = React.useState<'metric' | 'imperial'>('metric');
  const [weight, setWeight] = React.useState<number>(70);
  const [height, setHeight] = React.useState<number>(170);
  const [hasCalculated, setHasCalculated] = React.useState<boolean>(false);
  const [isCalculating, setIsCalculating] = React.useState<boolean>(false);

  const handleUnitToggle = (system: 'metric' | 'imperial') => {
    if (system === unitSystem) return;
    if (system === 'imperial') {
      setWeight(Math.round(weight * 2.20462));
      setHeight(Math.round(height / 2.54));
    } else {
      setWeight(Math.round(weight / 2.20462));
      setHeight(Math.round(height * 2.54));
    }
    setUnitSystem(system);
  };

  const weightInputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    weightInputRef.current?.focus();
  }, []);

  const [faqOpen, setFaqOpen] = React.useState<Record<number, boolean>>({
    0: true, // open first by default
  });

  const toggleFaq = (index: number) => {
    setFaqOpen(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  // Derived BMI values computed dynamically on render to keep effect dependencies clean
  const bmiResults = React.useMemo(() => {
    if (!height || !weight || height <= 0 || weight <= 0) {
      return {
        bmi: 0,
        status: "",
        statusColor: "",
        statusBg: "",
        description: "",
        healthTip: "",
        scoreClass: "text-slate-300"
      };
    }
    let calculatedBmi = 0;
    if (unitSystem === 'metric') {
      const hMeters = height / 100;
      calculatedBmi = weight / (hMeters * hMeters);
    } else {
      calculatedBmi = (weight / (height * height)) * 703;
    }
    const roundedBmi = parseFloat(calculatedBmi.toFixed(1));

    let bmiStatus = "";
    let color = "";
    let bg = "";
    let desc = "";
    let tip = "";
    let scoreClass = "";

    if (roundedBmi < 18.5) {
      bmiStatus = "Underweight";
      color = "text-amber-600 border-amber-200 bg-amber-50";
      bg = "bg-amber-50 border-amber-100";
      desc = "Your weight is lower than recommended for a healthy body of your height.";
      tip = "Consider consulting a nutritionist or healthcare provider about nutritional plans to build muscle and gain weight safely.";
      scoreClass = "text-amber-500";
    } else if (roundedBmi < 25) {
      bmiStatus = "Normal Weight";
      color = "text-emerald-600 border-emerald-200 bg-emerald-50";
      bg = "bg-emerald-50 border-emerald-100";
      desc = "Fantastic! Your weight falls within the ideal healthy range for your stature.";
      tip = "Keep doing what you are doing! Maintain a balanced diet, regular physical workouts, and consistent sleep hygiene.";
      scoreClass = "text-emerald-500";
    } else if (roundedBmi < 30) {
      bmiStatus = "Overweight";
      color = "text-orange-600 border-orange-200 bg-orange-50";
      bg = "bg-orange-50 border-orange-100";
      desc = "You carry a bit more weight than is medically recommended for your height range.";
      tip = "Focus on increasing daily activity levels, consuming wholesome nutrient-dense food types, and managing sugar intake.";
      scoreClass = "text-orange-500";
    } else {
      bmiStatus = "Obese";
      color = "text-rose-600 border-rose-200 bg-rose-50";
      bg = "bg-rose-50 border-rose-100";
      desc = "Your weight is significantly higher than recommended, which can elevate certain metabolic health risks.";
      tip = "We recommend consulting with a certified personal trainer, physician, or metabolic specialist to design a custom wellness roadmap.";
      scoreClass = "text-rose-500";
    }

    return {
      bmi: roundedBmi,
      status: bmiStatus,
      statusColor: color,
      statusBg: bg,
      description: desc,
      healthTip: tip,
      scoreClass
    };
  }, [weight, height, unitSystem]);

  const { bmi, status, statusColor, description, healthTip, scoreClass } = bmiResults;

  // Perform BMI calculation
  const handleCalculate = () => {
    setIsCalculating(true);
    
    // Simulate a brief calculation time for nice UX feel
    setTimeout(() => {
      setHasCalculated(true);
      setIsCalculating(false);
    }, 300);
  };

  // Gauge pointer percentage positioning helper (BMI maps from 15 to 35)
  const getGaugePercentage = () => {
    if (!bmi) return 0;
    const minBmi = 15;
    const maxBmi = 35;
    const percentage = ((bmi - minBmi) / (maxBmi - minBmi)) * 100;
    return Math.min(Math.max(percentage, 0), 100);
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 font-sans text-slate-800">
      <Header />

      <main className="flex-grow py-8 px-4 max-w-7xl mx-auto w-full space-y-10">
        
        {/* Navigation & Title Section */}
        <div className="space-y-4">
          <Link 
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-indigo-600 transition-colors"
            id="back-dashboard"
          >
            <ChevronLeft className="h-4 w-4" />
            Back to Utility Dashboard
          </Link>

          <div className="border-b border-slate-200 pb-6">
            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight" id="main-heading">
              BMI Calculator <span className="text-indigo-600 font-medium text-lg sm:text-xl block sm:inline sm:ml-2">— Check Your Body Health</span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 max-w-2xl mt-2 leading-relaxed">
              Calculate Body Mass Index (BMI) online for free. Instantly evaluate if you are in the underweight, normal, or overweight category. Fully mobile-optimized, offline-secure, and private.
            </p>
          </div>
        </div>

        {/* Content Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Interactive Calculator & Guides */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* The Dynamic Tool Box Calculator */}
            <section className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6" id="bmi-calculator-box">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center font-bold">
                    <Heart className="h-4 w-4" />
                  </div>
                  <div>
                    <h2 className="text-sm font-black text-slate-900 uppercase tracking-wide">Body Mass Index Tool</h2>
                    <p className="text-[10px] text-slate-400 font-semibold uppercase">Accurate World Health Organization (WHO) Formula</p>
                  </div>
                </div>
                <div className="flex bg-slate-100 p-1 rounded-xl">
                  <button 
                    onClick={() => handleUnitToggle('metric')}
                    className={`px-3 py-1 text-xs font-bold rounded-lg transition-colors ${unitSystem === 'metric' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                  >
                    Metric
                  </button>
                  <button 
                    onClick={() => handleUnitToggle('imperial')}
                    className={`px-3 py-1 text-xs font-bold rounded-lg transition-colors ${unitSystem === 'imperial' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                  >
                    Imperial
                  </button>
                </div>
              </div>

              {/* Slider / Form Section */}
              <div className="space-y-6">
                
                {/* Weight Input Range Slider */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Your Weight
                    </label>
                    <div className="flex items-baseline gap-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-1">
                      <input 
                        ref={weightInputRef}
                        type="number"
                        value={weight || ""}
                        onChange={(e) => setWeight(Math.max(0, parseFloat(e.target.value) || 0))}
                        className="w-16 bg-transparent text-right font-mono font-bold text-sm text-slate-800 focus:outline-none"
                        id="weight"
                        placeholder={unitSystem === 'metric' ? "KG" : "LBS"}
                      />
                      <span className="text-xs text-slate-400 font-bold">{unitSystem === 'metric' ? 'KG' : 'LBS'}</span>
                    </div>
                  </div>
                  <input 
                    type="range"
                    min={unitSystem === 'metric' ? "30" : "66"}
                    max={unitSystem === 'metric' ? "180" : "396"}
                    step="0.5"
                    value={weight}
                    onChange={(e) => setWeight(parseFloat(e.target.value))}
                    className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                  />
                  <div className="flex justify-between text-[10px] font-bold text-slate-400">
                    <span>{unitSystem === 'metric' ? '30 KG' : '66 LBS'}</span>
                    <span>{unitSystem === 'metric' ? '105 KG' : '231 LBS'}</span>
                    <span>{unitSystem === 'metric' ? '180 KG' : '396 LBS'}</span>
                  </div>
                </div>

                {/* Height Input Range Slider */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Your Height
                    </label>
                    <div className="flex items-baseline gap-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-1">
                      <input 
                        type="number"
                        value={height || ""}
                        onChange={(e) => setHeight(Math.max(0, parseFloat(e.target.value) || 0))}
                        className="w-16 bg-transparent text-right font-mono font-bold text-sm text-slate-800 focus:outline-none"
                        id="height"
                        placeholder={unitSystem === 'metric' ? "CM" : "IN"}
                      />
                      <span className="text-xs text-slate-400 font-bold">{unitSystem === 'metric' ? 'CM' : 'IN'}</span>
                    </div>
                  </div>
                  <input 
                    type="range"
                    min={unitSystem === 'metric' ? "100" : "40"}
                    max={unitSystem === 'metric' ? "220" : "86"}
                    value={height}
                    onChange={(e) => setHeight(parseInt(e.target.value))}
                    className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                  />
                  <div className="flex justify-between text-[10px] font-bold text-slate-400">
                    <span>{unitSystem === 'metric' ? '100 CM' : '40 IN'}</span>
                    <span>{unitSystem === 'metric' ? '160 CM' : '63 IN'}</span>
                    <span>{unitSystem === 'metric' ? '220 CM' : '86 IN'}</span>
                  </div>
                </div>

                {/* Calculate Trigger Button */}
                <button
                  onClick={handleCalculate}
                  disabled={isCalculating}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs tracking-wider uppercase py-4 px-6 rounded-2xl shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 active:translate-y-0 disabled:bg-slate-300 disabled:transform-none cursor-pointer flex justify-center items-center gap-2"
                  id="calculate-bmi-btn"
                >
                  {isCalculating ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Evaluating Metrics...
                    </>
                  ) : (
                    "Calculate BMI Health Status"
                  )}
                </button>
              </div>

              {/* Dynamic Results Display */}
              {hasCalculated && (
                <div 
                  className="p-6 rounded-2xl border border-slate-200/80 bg-slate-50 space-y-4 text-left animate-in fade-in slide-in-from-bottom-3 duration-300"
                  id="bmi-result-panel"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                      Your Body Mass Index (BMI)
                    </span>
                    <span className={`text-xs font-extrabold uppercase tracking-wider px-2.5 py-1 border rounded-lg ${statusColor}`}>
                      {status}
                    </span>
                  </div>

                  {/* BMI Number display */}
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight font-mono">
                      {bmi}
                    </span>
                    <span className="text-xs font-bold text-slate-400">kg/m²</span>
                  </div>

                  {/* Multi-spectrum Colored Indicator Gauge */}
                  <div className="space-y-1.5 pt-2">
                    <div className="relative w-full h-3.5 bg-slate-200 rounded-full overflow-visible flex">
                      <div className="w-[17.5%] h-full bg-amber-400 rounded-l-full" title="Underweight (< 18.5)" />
                      <div className="w-[32%] h-full bg-emerald-500" title="Normal Weight (18.5 - 24.9)" />
                      <div className="w-[25%] h-full bg-orange-400" title="Overweight (25 - 29.9)" />
                      <div className="w-[25.5%] h-full bg-rose-500 rounded-r-full" title="Obesity (>= 30)" />

                      {/* Moving Marker Pin */}
                      <div 
                        className="absolute top-1/2 -translate-y-1/2 -ml-2.5 w-5 h-5 bg-white border-4 border-slate-900 rounded-full shadow-md transition-all duration-300"
                        style={{ left: `${getGaugePercentage()}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-[9px] font-bold text-slate-400 uppercase tracking-wide px-1">
                      <span>Underweight</span>
                      <span>Normal</span>
                      <span>Overweight</span>
                      <span>Obese</span>
                    </div>
                  </div>

                  {/* Summary & Personalized Tips */}
                  <div className="pt-4 border-t border-slate-200/60 space-y-2 text-xs leading-relaxed text-slate-600">
                    <p>
                      <strong className="text-slate-800">Interpretation:</strong> {description}
                    </p>
                    <p className="bg-white/80 border border-slate-100 rounded-xl p-3 text-slate-500">
                      <strong className="text-indigo-600 block mb-0.5">💡 Wellness Advisory Tip:</strong>
                      {healthTip}
                    </p>
                  </div>
                </div>
              )}
            </section>

            {/* How to Use Section */}
            <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-4 text-left">
              <h2 className="text-lg font-black text-slate-900 tracking-tight flex items-center gap-2">
                <span className="text-indigo-600">01.</span> How to Use BMI Calculator
              </h2>
              <p className="text-xs text-slate-500">
                Evaluating your physical health index is extremely simple. Follow these three streamlined, secure steps:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/50 space-y-1.5">
                  <div className="text-xs font-black text-indigo-600 font-mono">STEP 01</div>
                  <h3 className="text-xs font-bold text-slate-900">Enter Weight</h3>
                  <p className="text-[11px] text-slate-500 leading-relaxed">Provide your current weight in {unitSystem === 'metric' ? 'Kilograms (KG)' : 'Pounds (LBS)'} using the input box or interactive slider.</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/50 space-y-1.5">
                  <div className="text-xs font-black text-indigo-600 font-mono">STEP 02</div>
                  <h3 className="text-xs font-bold text-slate-900">Enter Height</h3>
                  <p className="text-[11px] text-slate-500 leading-relaxed">Input your full height in {unitSystem === 'metric' ? 'Centimeters (CM)' : 'Inches (IN)'}.</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/50 space-y-1.5">
                  <div className="text-xs font-black text-indigo-600 font-mono">STEP 03</div>
                  <h3 className="text-xs font-bold text-slate-900">Get Instant Range</h3>
                  <p className="text-[11px] text-slate-500 leading-relaxed">Click the calculate button to compute your ratio and map it securely onto the official diagnostic scale.</p>
                </div>
              </div>
            </section>

            {/* Creator Story: "Why I Built This" */}
            <section className="bg-indigo-900 text-white rounded-3xl p-6 sm:p-8 space-y-4 text-left shadow-lg shadow-indigo-950/20 relative overflow-hidden">
              <div className="absolute right-0 bottom-0 translate-x-12 translate-y-12 opacity-5 pointer-events-none">
                <Award className="h-64 w-64" />
              </div>

              <div className="flex items-center gap-2 text-indigo-200">
                <Award className="h-4 w-4 text-indigo-300" />
                <span className="text-[10px] font-black uppercase tracking-wider">A Personal Wellness Journey</span>
              </div>
              <h2 className="text-lg font-black tracking-tight text-white">Why I Built This Free BMI Tool</h2>
              
              <blockquote className="text-xs text-indigo-100 italic leading-relaxed border-l-4 border-indigo-400 pl-4 py-1">
                &ldquo;Last month my doctor said &apos;Your BMI is high&apos;. I had absolutely no idea what BMI even stood for. I went online, searched Google, and was immediately hit with 10 different paid apps requiring premium credit cards or forced sign-ups just to see a single number. 
                <br /><br />
                To be honest, calculating the index uses a simple public formula. It shouldn&apos;t be behind a paywall. So I sat down, coded this 100% free tool, and calculated my results in under 10 seconds. Now I check it every month to stay accountable, and I wanted to make sure everyone has access to the same simplicity.&rdquo;
              </blockquote>
              
              <div className="pt-2 flex items-center justify-between text-[11px] text-indigo-200 font-semibold border-t border-indigo-800/60">
                <span>— Developer & Creator of OmniPortal</span>
                <span className="bg-indigo-800 px-2 py-0.5 rounded-lg border border-indigo-700 font-mono">Updated for 2026</span>
              </div>
            </section>

          </div>

          {/* Right Column: Informative Content, Key Features, FAQs, Example Graphic */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* What is BMI Section */}
            <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-4 text-left">
              <h2 className="text-lg font-black text-slate-900 tracking-tight flex items-center gap-2">
                <span className="text-indigo-600">02.</span> What is Body Mass Index (BMI)?
              </h2>
              <div className="space-y-3.5 text-xs text-slate-600 leading-relaxed">
                <p>
                  <strong className="text-slate-800">BMI</strong> stands for <strong className="text-indigo-600">Body Mass Index</strong>. It is a straightforward mathematical ratio used by global healthcare professionals and scientists to estimate whether an individual carries a healthy amount of body fat relative to their overall height.
                </p>
                <div className="bg-slate-50 border border-slate-150 rounded-2xl p-4 space-y-2 font-mono text-[11px]">
                  <span className="font-bold text-slate-700 block text-xs uppercase tracking-wider">Formula Used ({unitSystem}):</span>
                  <div className="text-indigo-600 font-bold text-sm">
                    {unitSystem === 'metric' ? 'BMI = Weight (kg) / Height² (m²)' : 'BMI = (Weight (lbs) / Height² (in²)) × 703'}
                  </div>
                  <div className="text-slate-400 text-[10px]">
                    {unitSystem === 'metric' 
                      ? <>Example: If you weigh 70kg and are 170cm (1.70m) tall:<br />70 / (1.70 * 1.70) = 24.22 (Normal)</>
                      : <>Example: If you weigh 154lbs and are 67in tall:<br />(154 / (67 * 67)) × 703 = 24.1 (Normal)</>
                    }
                  </div>
                </div>
                <p>
                  In rapidly expanding modern areas like <strong className="text-slate-800">Bangladesh</strong>, metabolic health checks are often overlooked. Yet, doctors increasingly emphasize checking BMI routinely as an early warning system for cardiovascular stress, diabetes risks, and general metabolic fitness. Tracking your index before embarking on a new gym routine, fitness regimen, or dieting plan offers vital objective data.
                </p>
              </div>
            </section>

            {/* Key Features Grid */}
            <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-4 text-left">
              <h2 className="text-lg font-black text-slate-900 tracking-tight">
                Key Features of Our Tool
              </h2>
              <div className="grid grid-cols-2 gap-3">
                <div className="flex gap-2.5 p-3 rounded-2xl bg-slate-50 border border-slate-200/50">
                  <CheckCircle className="h-5 w-5 text-indigo-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">100% Free</h4>
                    <p className="text-[10px] text-slate-400 mt-0.5">No forced ads or hidden limit paywalls.</p>
                  </div>
                </div>
                <div className="flex gap-2.5 p-3 rounded-2xl bg-slate-50 border border-slate-200/50">
                  <ShieldCheck className="h-5 w-5 text-indigo-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">No Signup</h4>
                    <p className="text-[10px] text-slate-400 mt-0.5">Use immediately without logging details.</p>
                  </div>
                </div>
                <div className="flex gap-2.5 p-3 rounded-2xl bg-slate-50 border border-slate-200/50">
                  <Sparkles className="h-5 w-5 text-indigo-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">Instant Sync</h4>
                    <p className="text-[10px] text-slate-400 mt-0.5">Real-time reactive calculation results.</p>
                  </div>
                </div>
                <div className="flex gap-2.5 p-3 rounded-2xl bg-slate-50 border border-slate-200/50">
                  <Smartphone className="h-5 w-5 text-indigo-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">Private Data</h4>
                    <p className="text-[10px] text-slate-400 mt-0.5">All calculations computed locally.</p>
                  </div>
                </div>
              </div>
            </section>

            {/* FAQs Accordion Section */}
            <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-4 text-left">
              <h2 className="text-lg font-black text-slate-900 tracking-tight flex items-center gap-2">
                <HelpCircle className="h-5 w-5 text-indigo-600" />
                Frequently Asked Questions
              </h2>
              
              <div className="space-y-3">
                {[
                  {
                    q: "What is a normal, healthy BMI range?",
                    a: "A normal, healthy BMI index is universally defined by the WHO as being between 18.5 and 24.9. Any value below 18.5 is categorized as Underweight, whereas any score from 25.0 to 29.9 indicates Overweight. Anything above 30.0 marks Obesity."
                  },
                  {
                    q: "Is this calculation medical-grade accurate?",
                    a: "Yes, this uses the exact metric formula adopted by the World Health Organization (WHO) and professional diagnostic clinics. However, since BMI only factors overall weight and height, it does not distinguish muscle mass from body fat. For specialized clinical diagnosis, consult your doctor."
                  },
                  {
                    q: "Does this work perfectly on mobile browsers?",
                    a: "Absolutely! Our tool is fully responsive and optimized for mobile screens, working flawlessly on Android, iOS, tablets, and lightweight in-app browser portals without requiring setup."
                  }
                ].map((faq, idx) => (
                  <div key={idx} className="border border-slate-100 rounded-2xl overflow-hidden">
                    <button
                      onClick={() => toggleFaq(idx)}
                      className="w-full flex items-center justify-between p-4 text-left font-bold text-xs text-slate-800 bg-slate-50 hover:bg-slate-100/70 transition-colors"
                    >
                      <span>{faq.q}</span>
                      <span className="text-indigo-600 text-lg leading-none font-mono">
                        {faqOpen[idx] ? "−" : "+"}
                      </span>
                    </button>
                    
                    {faqOpen[idx] && (
                      <div className="bg-white">
                        <div className="p-4 text-xs leading-relaxed text-slate-500 border-t border-slate-100 animate-in fade-in duration-200">
                          {faq.a}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Dynamic CSS Visual representation - zero compile risks */}
            <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-4 text-left overflow-hidden">
              <h2 className="text-sm font-black text-slate-400 uppercase tracking-widest">
                Wellness Gauge Model
              </h2>
              
              {/* Dynamic Health Representation */}
              <div className="p-6 bg-slate-900 rounded-2xl flex flex-col justify-between aspect-video relative group overflow-hidden border border-slate-800 shadow-md">
                <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
                  <Activity className="h-32 w-32 text-indigo-500" />
                </div>
                
                <div className="space-y-1">
                  <span className="text-[10px] font-bold uppercase text-indigo-400 tracking-widest">Diagnostic Visualizer</span>
                  <h3 className="text-lg font-black text-white tracking-tight">Active Metrical Alignment</h3>
                </div>

                <div className="flex items-center gap-6 pt-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-indigo-600/10 border border-indigo-500/30">
                    <Heart className="h-6 w-6 text-indigo-400 animate-pulse" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-indigo-300 tracking-wider uppercase">Current Index Mapping</div>
                    <div className="text-xl font-mono font-black text-white">
                      {bmi} <span className="text-xs text-slate-400 font-normal">kg/m²</span>
                    </div>
                    <div className={`text-[11px] font-bold ${scoreClass}`}>
                      {status || "Healthy Spectrum"}
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-center text-[10px] text-slate-500 pt-4 border-t border-slate-800">
                  <span>WHO Standard Metrical Ratio</span>
                  <span>Interactive Playground</span>
                </div>
              </div>

              <div className="bg-slate-50 p-3 rounded-xl border border-slate-150 space-y-1">
                <span className="text-[9px] font-black uppercase text-indigo-600 block">AI Image Prompt Idea:</span>
                <p className="text-[10px] text-slate-500 leading-relaxed italic">
                  &ldquo;Clean BMI calculator interface on laptop screen, weight and height input, health chart background, 4k, white theme&rdquo;
                </p>
              </div>
            </section>

            {/* Final Thoughts & Cross Links */}
            <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 text-center space-y-4">
              <h3 className="text-base font-black text-slate-900 tracking-tight">Final Health Reminder</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
                Checking your BMI every 3 months is an easy, proactive habit that supports your fitness goals. Test your values, save your records, and stay active!
              </p>
              <div className="pt-2 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-center gap-3">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wide">Explore Dashboard:</span>
                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 text-xs font-extrabold text-indigo-600 hover:text-indigo-700 bg-indigo-50 border border-indigo-100 px-4 py-2 rounded-xl hover:bg-indigo-100/85 transition-all cursor-pointer"
                >
                  <Calendar className="h-3.5 w-3.5" />
                  <span>Main Utilities Tab</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </section>

          </div>

        </div>

      </main>

      <Footer />
    </div>
  );
}
