import { useMemo, useState } from "react";
import { useForm, ValidationError } from "@formspree/react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Car,
  Home,
  HeartPulse,
  HeartHandshake,
  Phone,
  Mail,
  MapPin,
  CheckCircle2,
  ArrowRight,
  Menu,
  X,
  Star,
  Clock,
  FileText,
  Users,
  LockKeyhole,
  SearchCheck,
  BadgeDollarSign,
  Building2,
  ClipboardCheck,
  Handshake,
  MessageCircle,
  Umbrella,
  Landmark,
  ChevronRight,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const phone = "516-778-2242";
const phoneHref = "tel:+15167782242";
const email = "allmarketcoverageinsurance@gmail.com";
const emailHref = `mailto:${email}`;

type CoverageOption = "Auto Insurance" | "Home Insurance" | "Health Insurance" | "Life Insurance" | "Policy Review";

type Question = {
  name: string;
  label: string;
  placeholder: string;
};

type FormState = {
  name: string;
  email: string;
  phone: string;
  coverage: CoverageOption;
  message: string;
  details: Record<string, string>;
};

const coverageOptions = [
  {
    title: "Auto Insurance",
    short: "Auto",
    icon: Car,
    description:
      "Coverage for your vehicle, your passengers, and your financial protection on the road.",
    pageCopy:
      "Whether you are buying your first car, adding a family vehicle, moving states, or reviewing your current policy, AllMarketCoverage Insurance helps you compare coverage options and understand what you are actually paying for.",
    bullets: ["Liability coverage", "Collision & comprehensive", "Uninsured / underinsured motorist", "Roadside and rental reimbursement options"],
    bestFor: ["Daily drivers", "Families with multiple cars", "New drivers", "People looking to review current premiums"],
  },
  {
    title: "Home Insurance",
    short: "Home",
    icon: Home,
    description:
      "Protection for homeowners, renters, condos, and property owners who want clear coverage guidance.",
    pageCopy:
      "Your home is usually one of your biggest assets. We help you review dwelling coverage, personal property, liability, deductibles, and add-on protections so your policy fits your real situation.",
    bullets: ["Homeowners insurance", "Renters insurance", "Condo coverage", "Personal property and liability protection"],
    bestFor: ["Homeowners", "Renters", "Condo owners", "Landlords and property investors"],
  },
  {
    title: "Health Insurance",
    short: "Health",
    icon: HeartPulse,
    description:
      "Health plan support for individuals, families, self-employed people, and small businesses.",
    pageCopy:
      "Health insurance can be confusing because monthly premium is only one part of the decision. We help you think through networks, deductibles, copays, prescription needs, and family coverage.",
    bullets: ["Individual health plans", "Family coverage", "Dental and vision options", "Small business plan guidance"],
    bestFor: ["Individuals", "Families", "Self-employed professionals", "Small businesses"],
  },
  {
    title: "Life Insurance",
    short: "Life",
    icon: HeartHandshake,
    description:
      "Life insurance guidance for people who want to protect income, family, debt, and future plans.",
    pageCopy:
      "Life insurance is about protecting the people who depend on you. We help you understand term life, whole life, final expense, and how much coverage may make sense based on your responsibilities.",
    bullets: ["Term life insurance", "Whole life options", "Final expense coverage", "Family protection planning"],
    bestFor: ["Parents", "Homeowners", "Married couples", "Anyone with dependents or debt"],
  },
];

const brandPillars = [
  {
    title: "Simple Guidance",
    icon: MessageCircle,
    description: "We explain coverage in plain English so you know what you are buying and why it matters.",
  },
  {
    title: "Market Comparison",
    icon: SearchCheck,
    description: "As a broker, the goal is to help you review options instead of forcing a one-size-fits-all answer.",
  },
  {
    title: "Relationship First",
    icon: Handshake,
    description: "Insurance changes as life changes. We want to be the place you come back to when your needs shift.",
  },
  {
    title: "Protection Mindset",
    icon: Umbrella,
    description: "Cheap coverage is not always good coverage. We help balance price, protection, and peace of mind.",
  },
];

const steps = [
  {
    title: "Send Your Current Policy or Request a Quote",
    description: "Share what you have now, or tell us what type of coverage you need. We start by understanding your situation.",
    icon: FileText,
  },
  {
    title: "We Review Coverage and Options",
    description: "We look for gaps, overpaying, missing discounts, and coverage choices that may fit your needs better.",
    icon: SearchCheck,
  },
  {
    title: "You Choose With Confidence",
    description: "We explain the tradeoffs clearly so you can choose the policy that makes sense for your life and budget.",
    icon: ClipboardCheck,
  },
];

const testimonials = [
  {
    name: "Local Driver",
    quote: "AllMarketCoverage made it easier to understand what I actually needed instead of just chasing the cheapest price.",
  },
  {
    name: "New Homeowner",
    quote: "The process was simple, clear, and fast. I felt like someone was actually looking out for me.",
  },
  {
    name: "Young Family",
    quote: "They helped us think through health and life coverage in a way that finally made sense.",
  },
];

const quoteQuestions: Record<CoverageOption, Question[]> = {
  "Auto Insurance": [
    { name: "vehicles", label: "Vehicle year, make, and model", placeholder: "Example: 2022 Toyota Camry" },
    { name: "drivers", label: "Number of drivers", placeholder: "Example: 2 drivers" },
    { name: "currentCarrier", label: "Current insurance carrier", placeholder: "Example: GEICO, State Farm, Progressive" },
    { name: "desiredCoverage", label: "Coverage wanted", placeholder: "Liability only, full coverage, unsure" },
  ],
  "Home Insurance": [
    { name: "propertyType", label: "Property type", placeholder: "Home, condo, apartment, rental property" },
    { name: "propertyAddress", label: "Property location", placeholder: "City and state, or full address if comfortable" },
    { name: "homeDetails", label: "Home details", placeholder: "Year built, square footage, roof age if known" },
    { name: "currentCarrier", label: "Current insurance carrier", placeholder: "Current carrier or none" },
  ],
  "Health Insurance": [
    { name: "household", label: "Who needs coverage?", placeholder: "Just me, spouse, family, employees" },
    { name: "ages", label: "Ages of people needing coverage", placeholder: "Example: 26, 29, child age 3" },
    { name: "doctors", label: "Preferred doctors or prescriptions", placeholder: "List any must-have doctors, hospitals, or medications" },
    { name: "currentPlan", label: "Current health plan", placeholder: "Employer plan, marketplace plan, none, etc." },
  ],
  "Life Insurance": [
    { name: "coverageAmount", label: "Desired coverage amount", placeholder: "Example: $250k, $500k, $1M, unsure" },
    { name: "termLength", label: "Term length or policy type", placeholder: "10, 20, 30 years, whole life, unsure" },
    { name: "beneficiaries", label: "Who are you protecting?", placeholder: "Spouse, children, mortgage, business, family" },
    { name: "healthBasics", label: "Basic health/lifestyle notes", placeholder: "Non-smoker/smoker, general health, major conditions if comfortable" },
  ],
  "Policy Review": [
    { name: "policyType", label: "Policy type to review", placeholder: "Auto, home, health, life, or multiple" },
    { name: "currentCarrier", label: "Current carrier", placeholder: "Insurance company name" },
    { name: "renewalDate", label: "Renewal date", placeholder: "Approximate renewal date" },
    { name: "mainConcern", label: "Main concern", placeholder: "Lower price, better coverage, new life change, not sure" },
  ],
};

const heroImages = [
  {
    title: "Auto Coverage",
    url: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Home Protection",
    url: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Family Planning",
    url: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=900&q=80",
  },
];

const faqs = [
  {
    question: "What does an insurance broker do?",
    answer:
      "An insurance broker helps clients review coverage options and compare policies. Instead of only showing one company, a broker can help you think through different choices based on your needs.",
  },
  {
    question: "Can you review my current policy?",
    answer:
      "Yes. The best starting point is to send your current policy. We can review it and see if you may be overpaying or missing important coverage.",
  },
  {
    question: "Do you only help with one type of insurance?",
    answer:
      "No. AllMarketCoverage Insurance focuses on Auto, Home, Health, and Life insurance, so clients can handle multiple coverage needs in one place.",
  },
  {
    question: "Where do you serve clients?",
    answer:
      "AllMarketCoverage Insurance is located in the USA and is built to help clients locally and online, subject to licensing, carrier availability, and state requirements.",
  },
];

const summaryHighlights: Array<[LucideIcon, string]> = [
  [Clock, "Fast quote help"],
  [Users, "Personal support"],
  [LockKeyhole, "Private & secure"],
];

const reviewHighlights: Array<[LucideIcon, string]> = [
  [BadgeDollarSign, "Check for overpaying"],
  [ShieldCheck, "Look for coverage gaps"],
  [Landmark, "Plan around life changes"],
];

export default function AllMarketCoverageInsurance() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState<FormState>({ name: "", email: "", phone: "", coverage: "Auto Insurance", message: "", details: {} });
  const [state, handleFormspreeSubmit] = useForm("mredkyjy");

  const quoteSummary = useMemo(() => {
    if (!form.name && !form.email && !form.phone) return "Start your quote request below.";
    return `${form.name || "Client"} is interested in ${form.coverage}.`;
  }, [form]);

  const activeQuestions = quoteQuestions[form.coverage] || quoteQuestions["Auto Insurance"];

  const updateDetail = (name: string, value: string) => {
    setForm({ ...form, details: { ...form.details, [name]: value } });
  };

  const navItems = ["Coverage", "Review", "Brand", "Process", "FAQ", "Contact"];

  return (
    <div className="min-h-screen bg-sky-50 text-slate-950">
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a href="#top" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-700 text-white shadow-sm">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <p className="text-lg font-bold leading-none">AllMarketCoverage</p>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">Insurance Broker</p>
            </div>
          </a>

          <nav className="hidden items-center gap-6 md:flex">
            {navItems.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-semibold text-slate-700 hover:text-slate-950">
                {item}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <a href={phoneHref} className="text-sm font-semibold text-slate-700 hover:text-slate-950">
              {phone}
            </a>
            <Button asChild className="rounded-2xl px-5">
              <a href="#quote">Get a Quote</a>
            </Button>
          </div>

          <button className="rounded-xl p-2 md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
            <div className="flex flex-col gap-3">
              {navItems.map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)} className="font-semibold text-slate-700">
                  {item}
                </a>
              ))}
              <a href={phoneHref} className="font-semibold text-slate-700">
                {phone}
              </a>
              <Button asChild className="mt-2 rounded-2xl">
                <a href="#quote" onClick={() => setMenuOpen(false)}>
                  Get a Quote
                </a>
              </Button>
            </div>
          </div>
        )}
      </header>

      <main id="top">
        <section className="relative overflow-hidden bg-sky-700 text-white">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute left-10 top-10 h-72 w-72 rounded-full bg-sky-200 blur-3xl" />
            <div className="absolute bottom-0 right-10 h-96 w-96 rounded-full bg-sky-300 blur-3xl" />
          </div>

          <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-28">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-slate-100">
                <ShieldCheck className="h-4 w-4" /> Compare smarter. Cover better.
              </div>
              <h1 className="max-w-3xl text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
                Auto. Home. Health. Life. Covered.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                AllMarketCoverage Insurance helps you compare coverage options across the market, understand your policy in plain English, and protect what matters most.
              </p>
              <div className="mt-7 rounded-[1.5rem] border border-white/15 bg-white/10 p-5 text-slate-100">
                <p className="text-lg font-bold">Send us your current policy.</p>
                <p className="mt-2 leading-7 text-slate-300">
                  We’ll review it and see if you may be overpaying or missing important coverage.
                </p>
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" className="rounded-2xl bg-white px-7 text-slate-950 hover:bg-slate-100">
                  <a href="#quote">
                    Start My Quote <ArrowRight className="ml-2 h-5 w-5" />
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg" className="rounded-2xl border-white/30 bg-transparent px-7 text-white hover:bg-white/10 hover:text-white">
                  <a href="#review">Review My Policy</a>
                </Button>
              </div>

              <div className="mt-10 grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-3">
                {summaryHighlights.map(([Icon, label]) => (
                  <div key={label} className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-4">
                    <Icon className="h-5 w-5 text-sky-100" />
                    <span className="text-sm font-semibold text-slate-100">{label}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.1 }}>
              <Card className="rounded-[2rem] border-white/10 bg-white text-slate-950 shadow-2xl">
                <CardContent className="p-6 sm:p-8">
                  <div className="mb-6 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-bold uppercase tracking-[0.2em] text-slate-500">Quote Request</p>
                      <h2 className="mt-2 text-2xl font-black">Get covered faster</h2>
                    </div>
                    <div className="rounded-2xl bg-slate-100 p-3">
                      <ShieldCheck className="h-6 w-6" />
                    </div>
                  </div>

                  <form id="quote" className="grid gap-4" onSubmit={handleFormspreeSubmit}>
                    <input
                      name="name"
                      className="rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-slate-950"
                      placeholder="Full name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                    <input
                      name="email"
                      type="email"
                      className="rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-slate-950"
                      placeholder="Email address"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      required
                    />
                    <ValidationError field="email" errors={state.errors} />
                    <input
                      name="phone"
                      className="rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-slate-950"
                      placeholder="Phone number"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    />
                    <select
                      name="coverage"
                      className="rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-slate-950"
                      value={form.coverage}
                      onChange={(e) => setForm({ ...form, coverage: e.target.value as CoverageOption, details: {} })}
                    >
                      {coverageOptions.map((option) => (
                        <option key={option.title}>{option.title}</option>
                      ))}
                      <option>Policy Review</option>
                    </select>
                    <div className="grid gap-3 rounded-2xl bg-sky-50 p-4">
                      <p className="text-sm font-black text-slate-700">Quote details needed for {form.coverage}</p>
                      {activeQuestions.map((question) => (
                        <label key={question.name} className="grid gap-2 text-sm font-bold text-slate-700">
                          {question.label}
                          <input
                            name={question.name}
                            className="rounded-2xl border border-slate-200 bg-white px-4 py-3 font-normal outline-none focus:border-sky-700"
                            placeholder={question.placeholder}
                            value={form.details[question.name] || ""}
                            onChange={(e) => updateDetail(question.name, e.target.value)}
                          />
                        </label>
                      ))}
                    </div>
                    <textarea
                      name="message"
                      className="min-h-[110px] rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-sky-700"
                      placeholder="Anything else we should know?"
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                    />
                    <ValidationError field="message" errors={state.errors} />
                    <Button type="submit" disabled={state.submitting} className="rounded-2xl bg-sky-700 py-6 text-base font-bold hover:bg-sky-800">
                      Send Quote Request
                    </Button>
                    {state.succeeded && (
                      <p className="rounded-2xl bg-green-50 p-4 text-sm font-bold text-green-700">
                        Thanks! Your quote request was sent successfully.
                      </p>
                    )}
                    <p className="rounded-2xl bg-slate-100 p-4 text-sm font-medium text-slate-600">{quoteSummary}</p>
                    <p className="text-center text-xs leading-5 text-slate-500">Or contact us directly at {phone} or {email}</p>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </section>

        <section className="bg-white py-10">
          <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
            {heroImages.map((image) => (
              <div key={image.title} className="group overflow-hidden rounded-[2rem] bg-slate-100 shadow-sm">
                <img src={image.url} alt={image.title} className="h-64 w-full object-cover transition duration-500 group-hover:scale-105" />
                <div className="p-5">
                  <p className="text-lg font-black text-slate-950">{image.title}</p>
                  <p className="mt-1 text-sm text-slate-600">Professional coverage guidance from AllMarketCoverage Insurance.</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="coverage" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-slate-500">Coverage Lines</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Insurance coverage built around your life</h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              Your needs are not one-size-fits-all. We help you understand your options and choose coverage that makes sense.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {coverageOptions.map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.title} className="rounded-[1.75rem] border-slate-200 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                  <CardContent className="p-6">
                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-700 text-white">
                      <Icon className="h-7 w-7" />
                    </div>
                    <h3 className="text-xl font-black">{item.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-slate-600">{item.description}</p>
                    <ul className="mt-5 space-y-3">
                      {item.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2 text-sm font-medium text-slate-700">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-slate-950" /> {bullet}
                        </li>
                      ))}
                    </ul>
                    <a href={`#${item.short.toLowerCase()}`} className="mt-5 inline-flex items-center text-sm font-black text-slate-950">
                      Learn more <ChevronRight className="ml-1 h-4 w-4" />
                    </a>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-slate-500">Service Pages</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Four major coverage areas. One trusted broker.</h2>
            </div>
            <div className="mt-12 grid gap-8">
              {coverageOptions.map((item, index) => {
                const Icon = item.icon;
                return (
                  <Card id={item.short.toLowerCase()} key={item.title} className="scroll-mt-28 rounded-[2rem] border-slate-200 shadow-sm">
                    <CardContent className="grid gap-8 p-6 md:grid-cols-[0.7fr_1.3fr] md:p-8 lg:p-10">
                      <div className="rounded-[1.5rem] bg-sky-700 p-7 text-white">
                        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-slate-950">
                          <Icon className="h-7 w-7" />
                        </div>
                        <p className="text-sm font-bold uppercase tracking-[0.2em] text-sky-100">{String(index + 1).padStart(2, "0")}</p>
                        <h3 className="mt-2 text-3xl font-black">{item.title}</h3>
                        <p className="mt-4 leading-7 text-slate-300">{item.description}</p>
                      </div>
                      <div>
                        <p className="text-lg leading-8 text-slate-600">{item.pageCopy}</p>
                        <div className="mt-7 grid gap-6 md:grid-cols-2">
                          <div>
                            <h4 className="font-black">Common coverage options</h4>
                            <ul className="mt-4 space-y-3">
                              {item.bullets.map((bullet) => (
                                <li key={bullet} className="flex gap-2 text-sm font-medium text-slate-700">
                                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" /> {bullet}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h4 className="font-black">Best for</h4>
                            <ul className="mt-4 space-y-3">
                              {item.bestFor.map((person) => (
                                <li key={person} className="flex gap-2 text-sm font-medium text-slate-700">
                                  <Users className="mt-0.5 h-4 w-4 shrink-0" /> {person}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                        <Button asChild className="mt-7 rounded-2xl">
                          <a href="#quote">Get a {item.short} Quote</a>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <section id="review" className="bg-slate-100 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-slate-500">Simple Pitch</p>
                <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Send us your current policy. We’ll review it.</h2>
                <p className="mt-5 text-lg leading-8 text-slate-600">
                  This is the easiest way to start. You do not need to know every insurance term. Send what you currently have, and AllMarketCoverage Insurance can help review whether you may be overpaying, missing coverage, or carrying protection that no longer fits your life.
                </p>
                <div className="mt-8 grid gap-4 sm:grid-cols-3">
                  {reviewHighlights.map(([Icon, label]) => (
                    <div key={label} className="rounded-2xl bg-white p-5 shadow-sm">
                      <Icon className="h-6 w-6" />
                      <p className="mt-3 font-bold">{label}</p>
                    </div>
                  ))}
                </div>
              </div>
              <Card className="rounded-[2rem] border-slate-200 bg-white shadow-xl">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-black">Policy Review Checklist</h3>
                  <div className="mt-6 space-y-4">
                    {[
                      "Current premium and deductible",
                      "Coverage limits and exclusions",
                      "Discount opportunities",
                      "Life changes since the policy started",
                      "Whether your coverage still matches your risk",
                    ].map((item) => (
                      <div key={item} className="flex items-start gap-3 rounded-2xl bg-slate-50 p-4">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
                        <span className="font-medium text-slate-700">{item}</span>
                      </div>
                    ))}
                  </div>
                  <Button asChild className="mt-7 w-full rounded-2xl py-6 text-base font-bold">
                    <a href={emailHref}>Email My Policy</a>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section id="brand" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-slate-500">Brand Foundation</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">A brand built on clarity, comparison, and coverage.</h2>
              <p className="mt-5 text-lg leading-8 text-slate-600">
                AllMarketCoverage means the client should not feel stuck with one option or confused by insurance language. The brand promise is simple: help people compare smarter and cover better.
              </p>
              <div className="mt-7 rounded-[1.5rem] bg-sky-700 p-6 text-white">
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-sky-100">Brand Message</p>
                <p className="mt-3 text-2xl font-black">One broker. Multiple coverage options. Clear guidance.</p>
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              {brandPillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <Card key={pillar.title} className="rounded-[1.75rem] border-slate-200 shadow-sm">
                    <CardContent className="p-6">
                      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100">
                        <Icon className="h-6 w-6" />
                      </div>
                      <h3 className="text-xl font-black">{pillar.title}</h3>
                      <p className="mt-3 leading-7 text-slate-600">{pillar.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <section id="process" className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-slate-500">Simple Process</p>
                <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">No confusion. No pressure. Just clear insurance help.</h2>
                <p className="mt-5 text-lg leading-8 text-slate-600">
                  Insurance can feel complicated. Our job is to explain your choices in plain English, help you compare options, and keep your coverage updated as life changes.
                </p>
              </div>
              <div className="grid gap-5">
                {steps.map((step, index) => {
                  const Icon = step.icon;
                  return (
                    <Card key={step.title} className="rounded-[1.75rem] border-slate-200 shadow-sm">
                      <CardContent className="flex gap-5 p-6">
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-slate-100">
                          <Icon className="h-6 w-6" />
                        </div>
                        <div>
                          <p className="text-sm font-black text-slate-400">Step {index + 1}</p>
                          <h3 className="mt-1 text-xl font-black">{step.title}</h3>
                          <p className="mt-2 leading-7 text-slate-600">{step.description}</p>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div className="rounded-[2rem] bg-sky-700 p-8 text-white shadow-xl sm:p-10">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-sky-100">Why AllMarketCoverage</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">A broker built to compare the market for you</h2>
              <p className="mt-5 text-lg leading-8 text-slate-300">
                AllMarketCoverage Insurance was created for people who want one trusted place to shop and understand multiple coverage needs. Whether you are buying your first car, protecting a home, choosing health coverage, or planning for your family, we help you move with confidence.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  "Independent guidance",
                  "Multiple coverage lines",
                  "Plain-English explanations",
                  "Long-term client support",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-2xl bg-white/10 p-4">
                    <CheckCircle2 className="h-5 w-5 text-sky-100" />
                    <span className="font-semibold">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-5">
              {testimonials.map((testimonial) => (
                <Card key={testimonial.name} className="rounded-[1.75rem] border-slate-200 shadow-sm">
                  <CardContent className="p-6">
                    <div className="mb-3 flex gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <p className="text-lg font-semibold leading-8 text-slate-800">“{testimonial.quote}”</p>
                    <p className="mt-4 text-sm font-bold text-slate-500">— {testimonial.name}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="bg-slate-100 py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-slate-500">FAQ</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Common questions</h2>
            </div>
            <div className="mt-10 grid gap-5">
              {faqs.map((faq) => (
                <Card key={faq.question} className="rounded-[1.5rem] border-slate-200 bg-white shadow-sm">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-black">{faq.question}</h3>
                    <p className="mt-3 leading-7 text-slate-600">{faq.answer}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="bg-sky-700 py-20 text-white">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:px-8 lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-sky-100">Contact</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Ready to build your coverage plan?</h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
                Reach out today and let AllMarketCoverage Insurance help you compare coverage for your car, home, health, life, and future.
              </p>
              <div className="mt-8 grid gap-4">
                <a href={phoneHref} className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-4 font-semibold">
                  <Phone className="h-5 w-5 text-sky-100" /> {phone}
                </a>
                <a href={emailHref} className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-4 font-semibold break-all">
                  <Mail className="h-5 w-5 shrink-0 text-sky-100" /> {email}
                </a>
                <div className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-4 font-semibold">
                  <MapPin className="h-5 w-5 text-sky-100" /> Located in the USA. Serving clients locally and online.
                </div>
              </div>
            </div>
            <Card className="rounded-[2rem] border-white/10 bg-white text-slate-950 shadow-2xl">
              <CardContent className="p-8">
                <h3 className="text-2xl font-black">Business Hours</h3>
                <div className="mt-5 space-y-4 text-slate-700">
                  <div className="flex justify-between border-b border-slate-100 pb-3"><span>Monday - Friday</span><strong>9:00 AM - 6:00 PM</strong></div>
                  <div className="flex justify-between border-b border-slate-100 pb-3"><span>Saturday</span><strong>By Appointment</strong></div>
                  <div className="flex justify-between"><span>Sunday</span><strong>Closed</strong></div>
                </div>
                <Button asChild className="mt-7 w-full rounded-2xl py-6 text-base font-bold">
                  <a href="#quote">Request a Quote</a>
                </Button>
                <p className="mt-4 text-xs leading-5 text-slate-500">
                  All content is for general informational purposes. Coverage availability, terms, and pricing depend on carrier underwriting, licensing, and state requirements.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <footer className="bg-white py-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 text-sm text-slate-500 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <p>© 2026 AllMarketCoverage Insurance. All rights reserved.</p>
          <div className="flex flex-wrap gap-5">
            <a href="#brand" className="hover:text-slate-950">Brand</a>
            <a href="#faq" className="hover:text-slate-950">FAQ</a>
            <a href="#quote" className="hover:text-slate-950">Get a Quote</a>
            <a href={emailHref} className="hover:text-slate-950">Email Us</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
