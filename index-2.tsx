import { createFileRoute } from "@tanstack/react-router";
import {
  FileText, Code2, RefreshCcw, Wallet, ShieldAlert, BadgeCheck, Receipt, UserCheck,
  Target, Workflow, MessagesSquare, Headset, SlidersHorizontal, Gauge, ArrowRight, Check,
} from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import { Header } from "@/components/site/Header";
import { ContactSection } from "@/components/site/ContactSection";
import { Logo } from "@/components/site/Logo";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { site, navLinks, whatsappLink, telLink, mailLink } from "@/config/site";

const TITLE = "VPrimeMedBillings | Medical Billing & Revenue Cycle Management";
const DESC =
  "Reliable medical billing, coding and revenue cycle management solutions that help healthcare providers simplify operations and improve billing efficiency.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const services = [
  { icon: FileText, title: "Medical Billing", desc: "Accurate claim preparation and timely submission to keep your reimbursements moving." },
  { icon: Code2, title: "Medical Coding", desc: "Careful CPT, ICD-10 and HCPCS coding aligned with current payer guidelines." },
  { icon: RefreshCcw, title: "Revenue Cycle Management", desc: "End-to-end oversight of your revenue cycle, from patient intake to final payment." },
  { icon: Wallet, title: "A/R Management", desc: "Systematic follow-up on outstanding claims to reduce aging accounts receivable." },
  { icon: ShieldAlert, title: "Denial Management", desc: "Root-cause analysis, corrections and appeals to recover denied claims." },
  { icon: BadgeCheck, title: "Eligibility Verification", desc: "Insurance coverage and benefits confirmed before the patient visit." },
  { icon: Receipt, title: "Payment Posting", desc: "Precise posting of ERA and EOB payments with clear reconciliation." },
  { icon: UserCheck, title: "Provider Credentialing", desc: "Support with payer enrollment and credentialing applications and renewals." },
];

const reasons = [
  { icon: Target, title: "Accuracy & Attention to Detail", desc: "Every claim is reviewed with care to minimize errors and rework." },
  { icon: Workflow, title: "Efficient Billing Processes", desc: "Structured workflows that keep claims moving without delays." },
  { icon: MessagesSquare, title: "Transparent Communication", desc: "Clear, regular updates so you always know where things stand." },
  { icon: Headset, title: "Dedicated Client Support", desc: "A responsive team that is available when you need answers." },
  { icon: SlidersHorizontal, title: "Customized Solutions", desc: "Services tailored to your specialty, size and existing systems." },
  { icon: Gauge, title: "Operational Efficiency", desc: "Less administrative burden, so your staff can focus on patients." },
];

const steps = [
  { title: "Initial Consultation", desc: "We learn about your practice, goals and current challenges." },
  { title: "Practice Assessment", desc: "We review your existing billing workflows and identify gaps." },
  { title: "Workflow Setup", desc: "We configure processes and integrate with your systems." },
  { title: "Billing & Claims Management", desc: "We manage coding, claims, follow-up and payment posting." },
  { title: "Reporting & Support", desc: "Regular reports and ongoing support to keep improving." },
];

// Client reviews supplied by VPrimeMedBillings for publication.
const testimonials = [
  { quote: "Since working with this billing team, our claim processing has become much smoother. Their attention to detail and consistent communication have made a real difference.", name: "Dr. Michael Bennett", role: "Family Medicine", initials: "MB" },
  { quote: "Professional, responsive, and knowledgeable. They understand the complexities of medical billing and help keep our revenue cycle organized.", name: "Dr. Sarah Mitchell", role: "Internal Medicine", initials: "SM" },
  { quote: "The team has been excellent with claim follow-ups and denial management. We appreciate their reliability and commitment.", name: "Dr. James Carter", role: "Cardiology", initials: "JC" },
  { quote: "Working with this team has reduced the administrative burden on our practice. Their billing support has been dependable.", name: "Dr. Emily Parker", role: "Pediatrics", initials: "EP" },
  { quote: "Clear communication, timely updates, and a professional approach. Exactly what we needed from a medical billing partner.", name: "Dr. Daniel Wilson", role: "Family Medicine", initials: "DW" },
  { quote: "They have helped streamline our billing workflow and made claim tracking considerably easier. A reliable team to work with.", name: "Dr. Rebecca Adams", role: "Dermatology", initials: "RA" },
  { quote: "What stands out most is their responsiveness. Whenever we have a billing concern, the team takes the time to address it.", name: "Dr. Christopher Hall", role: "Orthopedics", initials: "CH" },
  { quote: "Their understanding of medical billing processes and attention to claim details have made collaboration straightforward.", name: "Dr. Jennifer Brooks", role: "Psychiatry", initials: "JB" },
  { quote: "A dependable billing partner with a strong focus on accuracy, transparency, and timely follow-ups.", name: "Dr. Matthew Collins", role: "Neurology", initials: "MC" },
  { quote: "Excellent communication and organized billing support. Their team has made managing our revenue cycle much easier.", name: "Dr. Laura Thompson", role: "Internal Medicine", initials: "LT" },
];

function SectionHeading({ eyebrow, title, intro, center = true }: { eyebrow: string; title: string; intro?: string; center?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="text-sm font-semibold uppercase tracking-[0.14em] text-secondary">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-bold sm:text-4xl">{title}</h2>
      {intro && <p className="mt-4 text-base leading-relaxed text-muted-foreground">{intro}</p>}
    </div>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero */}
        <section id="home" className="relative overflow-hidden">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-border bg-muted px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-secondary">
                <span className="h-1.5 w-1.5 rounded-full bg-secondary" />Medical Billing & RCM Services
              </p>
              <h1 className="mt-6 text-4xl font-bold leading-[1.1] sm:text-5xl lg:text-[3.4rem]">
                Smarter Medical Billing. <span className="text-secondary">Better Revenue Management.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
                Reliable medical billing and revenue cycle management solutions designed to help healthcare providers
                simplify operations, improve billing efficiency and focus on patient care.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a href="#contact" className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
                  Get a Free Consultation <ArrowRight className="h-4 w-4" />
                </a>
                <a href={telLink} className="inline-flex items-center justify-center rounded-md border border-primary/25 px-6 py-3.5 text-sm font-semibold text-heading transition-colors hover:border-primary hover:bg-muted">
                  Contact Our Team
                </a>
              </div>
              <ul className="mt-10 grid gap-3 text-sm text-foreground sm:grid-cols-3">
                {["Accurate claim workflows", "Transparent reporting", "Dedicated support"].map((t) => (
                  <li key={t} className="flex items-center gap-2"><Check className="h-4 w-4 shrink-0 text-secondary" />{t}</li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <div className="absolute -right-6 -top-6 hidden h-40 w-40 rounded-xl bg-accent lg:block" aria-hidden="true" />
              <img src={heroImg} alt="Medical billing workspace with claim documents, a revenue dashboard and a stethoscope" width={1152} height={1440}
                fetchPriority="high" className="relative aspect-[4/5] w-full rounded-xl object-cover shadow-soft sm:aspect-[5/4] lg:aspect-[4/5]" />
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="bg-muted py-20 lg:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2 lg:gap-20 lg:px-8">
            <SectionHeading center={false} eyebrow="About Us" title="A dependable partner for your practice's revenue cycle" />
            <div className="space-y-5 text-base leading-relaxed text-foreground">
              <p>
                VPrimeMedBillings is a medical billing and revenue cycle management company dedicated to helping healthcare
                providers manage the financial side of their practice with confidence.
              </p>
              <p>
                We focus on accurate billing workflows, consistent follow-up and reliable communication. By taking care of
                claims, coding and collections, we help practices reduce administrative workload and maintain a steady,
                predictable cash flow.
              </p>
              <p>
                Our approach is client-focused: we take time to understand each practice's specialty, systems and goals,
                then build a process that fits how you already work.
              </p>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <SectionHeading eyebrow="Our Services" title="Comprehensive billing and RCM services"
              intro="Practical, well-managed services covering each stage of the revenue cycle." />
            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {services.map(({ icon: Icon, title, desc }) => (
                <article key={title} className="group rounded-xl border border-border bg-card p-6 transition-all hover:-translate-y-0.5 hover:border-secondary/40 hover:shadow-soft">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent text-secondary transition-colors group-hover:bg-secondary group-hover:text-secondary-foreground">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-base font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Why choose us */}
        <section id="why-us" className="bg-primary py-20 text-primary-foreground lg:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-20 lg:px-8">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-secondary">Why Choose Us</p>
              <h2 className="mt-3 text-3xl font-bold text-primary-foreground sm:text-4xl">Why choose VPrimeMedBillings?</h2>
              <p className="mt-5 leading-relaxed text-primary-foreground/75">
                We combine careful attention to detail with straightforward communication, so you can rely on your billing
                being handled properly.
              </p>
              <a href="#contact" className="mt-8 inline-flex items-center gap-2 rounded-md bg-secondary px-6 py-3 text-sm font-semibold text-secondary-foreground transition-colors hover:bg-secondary/90">
                Speak With Our Team <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <div className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
              {reasons.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-primary-foreground/15 text-secondary"><Icon className="h-5 w-5" /></span>
                  <div className="min-w-0">
                    <h3 className="text-base font-semibold text-primary-foreground">{title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-primary-foreground/70">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section id="process" className="py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <SectionHeading eyebrow="How We Work" title="A clear, structured process" intro="Five straightforward steps from first conversation to ongoing support." />
            <ol className="relative mt-14 grid gap-8 lg:grid-cols-5 lg:gap-6">
              <div className="absolute left-5 top-5 bottom-5 w-px bg-border lg:left-[10%] lg:right-[10%] lg:top-5 lg:bottom-auto lg:h-px lg:w-auto" aria-hidden="true" />
              {steps.map((s, i) => (
                <li key={s.title} className="relative flex gap-5 lg:flex-col lg:items-center lg:text-center">
                  <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground ring-8 ring-background">{i + 1}</span>
                  <div className="min-w-0 lg:mt-5">
                    <h3 className="text-base font-semibold">{s.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Testimonials */}
        <section id="testimonials" className="border-t border-border bg-muted py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <SectionHeading eyebrow="Testimonials" title="What our clients say"
              intro="Reviews from healthcare providers who work with VPrimeMedBillings on billing, coding and revenue cycle management." />
            <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {testimonials.map((t) => (
                <figure key={t.name} className="flex flex-col rounded-xl border border-border bg-card p-6 shadow-sm">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-semibold text-heading" aria-hidden="true">{t.initials}</span>
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold text-heading">{t.name}</span>
                      <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground">{t.role}</span>
                    </span>
                  </div>
                  <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-foreground">"{t.quote}"</blockquote>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* CTA band */}
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="grid items-center gap-6 rounded-2xl border border-border p-8 sm:p-12 md:grid-cols-[minmax(0,1fr)_auto]">
              <div className="min-w-0">
                <h2 className="text-2xl font-bold sm:text-3xl">Ready to simplify your billing?</h2>
                <p className="mt-2 text-muted-foreground">Book a free consultation and see how we can support your practice.</p>
              </div>
              <a href="#contact" className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
                Get a Free Consultation <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>

        <ContactSection />
      </main>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.4fr)_1fr_1fr_1.2fr] lg:px-8">
          <div>
            <Logo inverted />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-primary-foreground/70">
              Medical billing and revenue cycle management services that help healthcare providers operate efficiently and focus on patient care.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-primary-foreground">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navLinks.map((l) => <li key={l.href}><a href={l.href} className="text-primary-foreground/70 hover:text-primary-foreground">{l.label}</a></li>)}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-primary-foreground">Services</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {services.slice(0, 6).map((s) => <li key={s.title}><a href="#services" className="text-primary-foreground/70 hover:text-primary-foreground">{s.title}</a></li>)}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-primary-foreground">Get in Touch</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><a href={telLink} className="text-primary-foreground/70 hover:text-primary-foreground">Tel: {site.contact.phoneDisplay}</a></li>
              <li><a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="text-primary-foreground/70 hover:text-primary-foreground">WhatsApp: {site.contact.phoneDisplay}</a></li>
              <li><a href={mailLink()} className="break-all text-primary-foreground/70 hover:text-primary-foreground">{site.contact.email}</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-primary-foreground/10">
          <p className="mx-auto max-w-7xl px-5 py-6 text-xs text-primary-foreground/60 lg:px-8">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp"
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-soft transition-transform hover:scale-105">
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </div>
  );
}
