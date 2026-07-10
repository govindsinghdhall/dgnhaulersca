import { motion, useScroll, useSpring } from 'framer-motion';
import {
    BarChart3,
    Box,
    ChevronRight,
    CircleCheckBig,
    ClipboardList,
    Clock3,
    Compass,
    ContactRound,
    Facebook,
    Gauge,
    Globe2,
    Instagram,
    Linkedin,
    MapPinned,
    Menu,
    ShieldCheck,
    Truck,
    Twitter,
    X,
} from 'lucide-react';
import { useEffect, useState } from 'react';

const navItems = ['Home', 'About', 'Services', 'Fleet', 'Safety', 'Careers', 'Contact'];

const stats = [
    { value: '10+', label: 'Years Experience' },
    { value: '5000+', label: 'Deliveries' },
    { value: '24/7', label: 'Coverage' },
    { value: '99%', label: 'On-Time Delivery' },
];

const trustedBy = ['FedEx', 'Amazon', 'Walmart', 'Costco', 'Canadian Tire', 'Loblaw'];

const features = [
    { icon: Truck, title: 'Reliable Delivery', text: 'On-time freight movement with precise scheduling and proactive communication.' },
    { icon: ShieldCheck, title: 'Experienced Drivers', text: 'Certified professionals with years of cross-border and long-haul expertise.' },
    { icon: Gauge, title: 'Modern Fleet', text: 'Well-maintained tractors and trailers designed for performance and comfort.' },
    { icon: Clock3, title: '24/7 Dispatch', text: 'Always-on support for urgent shipments and real-time route adjustments.' },
    { icon: Compass, title: 'Cross-Border Transportation', text: 'Seamless freight movement between Canada and the United States.' },
    { icon: BarChart3, title: 'GPS Tracking', text: 'Real-time visibility and shipment updates from pickup to delivery.' },
    { icon: CircleCheckBig, title: 'Competitive Pricing', text: 'Reliable transportation at cost-efficient rates for growing businesses.' },
    { icon: ClipboardList, title: 'Customer Satisfaction', text: 'A service-first approach focused on partnership, clarity, and results.' },
];

const services = [
    { icon: Box, title: 'Full Truckload (FTL)', text: 'Dedicated capacity for high-volume shipments across long-haul networks.' },
    { icon: Globe2, title: 'Less Than Truckload (LTL)', text: 'Flexible consolidation solutions for smaller freight loads and regional routes.' },
    { icon: MapPinned, title: 'Cross Border Freight', text: 'Efficient customs-aware transport between Canada and the USA.' },
    { icon: Truck, title: 'Dry Van Transportation', text: 'Secure and reliable dry van service for general freight and palletized loads.' },
    { icon: ShieldCheck, title: 'Dedicated Fleet', text: 'Customized fleet solutions designed for recurring, high-priority transportation.' },
    { icon: Clock3, title: 'Expedited Shipping', text: 'Rapid delivery options for urgent freight and time-sensitive shipments.' },
    { icon: Compass, title: 'Long Haul Trucking', text: 'Dependable national coverage for extended transport and regional distribution.' },
    { icon: ContactRound, title: 'Regional Distribution', text: 'Precision delivery programs that keep local and metro operations flowing.' },
];

const processSteps = ['Request Quote', 'Shipment Planning', 'Pickup', 'Real-Time Transportation', 'Safe Delivery'];

const testimonials = [
    { name: 'Jordan P.', role: 'Operations Lead', quote: 'Their communication, professionalism, and on-time performance make them a true logistics partner.' },
    { name: 'Mina S.', role: 'Supply Chain Manager', quote: 'Every shipment is handled with care and precision, and the visibility is excellent.' },
    { name: 'Derek H.', role: 'Founder', quote: 'A premium experience from quote to delivery, with no surprises and no delays.' },
];

const faqs = [
    { question: 'Do you transport across the USA?', answer: 'Yes. DGN HAULERS provides dependable service across Canada and the United States with experienced cross-border operations.' },
    { question: 'What freight types do you handle?', answer: 'We handle FTL, LTL, dry van, expedited, and dedicated fleet freight for a wide variety of industries.' },
    { question: 'How do I request a quote?', answer: 'You can contact our team through the form on this page or by phone, and we will respond promptly with pricing options.' },
    { question: 'Is shipment tracking available?', answer: 'Yes. We provide real-time tracking and proactive communication throughout the transit lifecycle.' },
];

function App() {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [openFaq, setOpenFaq] = useState(0);
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

    useEffect(() => {
        const handleScroll = () => {
            const hero = document.getElementById('hero');
            if (hero) {
                hero.style.setProperty('--scroll', `${window.scrollY / 600}`);
            }
        };

        handleScroll();
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className="min-h-screen bg-white text-slate-900">
            <motion.div className="fixed inset-x-0 top-0 z-[100] h-1 origin-left bg-secondary" style={{ scaleX }} />
            <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
                <a href="#contact" className="rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#092f70]">Get Quote</a>
                <a href="tel:+15551234567" className="rounded-full border border-slate-300 bg-white/90 px-5 py-3 text-sm font-semibold text-slate-900 backdrop-blur transition hover:-translate-y-1">Call Now</a>
            </div>

            <header className="sticky top-0 z-50 border-b border-white/10 bg-white/80 backdrop-blur-xl">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
                    <a href="#home" className="text-xl font-semibold tracking-[0.3em] text-primary">DGN HAULERS</a>
                    <nav className="hidden items-center gap-6 text-sm font-medium text-slate-700 lg:flex">
                        {navItems.map((item) => (
                            <a key={item} href={`#${item.toLowerCase()}`} className="transition hover:text-primary">
                                {item}
                            </a>
                        ))}
                        <a href="#contact" className="rounded-full bg-primary px-5 py-2.5 text-white transition hover:-translate-y-0.5 hover:bg-[#092f70]">Get Quote</a>
                    </nav>
                    <button className="rounded-full border border-slate-300 p-2 lg:hidden" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
                        {mobileOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
                {mobileOpen && (
                    <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
                        <div className="flex flex-col gap-3 text-sm font-medium text-slate-700">
                            {navItems.map((item) => (
                                <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMobileOpen(false)}>
                                    {item}
                                </a>
                            ))}
                        </div>
                    </div>
                )}
            </header>

            <main id="home">
                <section id="hero" className="relative overflow-hidden bg-slate-950 text-white">
                    <img src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1600&q=80" alt="Semi truck on a highway at sunrise" className="absolute inset-0 h-full w-full object-cover opacity-40" />
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/70 to-slate-950/40" />
                    <div className="relative mx-auto grid min-h-[90vh] max-w-7xl items-center gap-10 px-4 py-24 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-32">
                        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-3xl">
                            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium backdrop-blur">
                                <ShieldCheck className="h-4 w-4 text-secondary" /> Serving Canada & USA 24/7
                            </div>
                            <h1 className="text-4xl font-black leading-tight sm:text-5xl lg:text-7xl">Reliable Trucking Across Canada & The United States</h1>
                            <p className="mt-6 max-w-2xl text-lg text-slate-300 sm:text-xl">Delivering freight safely, efficiently, and on time with a commitment to excellence, reliability, and customer satisfaction.</p>
                            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                                <a href="#contact" className="rounded-full bg-secondary px-6 py-3.5 text-center font-semibold text-white transition hover:-translate-y-1 hover:bg-orange-600">Get a Quote</a>
                                <a href="#services" className="rounded-full border border-white/30 px-6 py-3.5 text-center font-semibold text-white transition hover:-translate-y-1 hover:bg-white/10">Our Services</a>
                            </div>
                            <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                                {stats.map((stat, index) => (
                                    <motion.div key={stat.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 * index, duration: 0.5 }} className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-md">
                                        <div className="text-2xl font-bold text-white">{stat.value}</div>
                                        <div className="mt-1 text-sm text-slate-300">{stat.label}</div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                        <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.2 }} className="rounded-[2rem] border border-white/15 bg-white/10 p-6 shadow-premium backdrop-blur-xl">
                            <div className="rounded-[1.5rem] bg-slate-950/70 p-6">
                                <div className="flex items-center justify-between text-sm text-slate-300">
                                    <span>Live Shipment Coverage</span>
                                    <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-emerald-300">24/7 Active</span>
                                </div>
                                <div className="mt-6 flex items-center gap-3 rounded-2xl bg-white/10 p-4">
                                    <div className="rounded-full bg-secondary/20 p-3 text-secondary"><Truck size={24} /></div>
                                    <div>
                                        <div className="font-semibold">Serving Canada & USA</div>
                                        <div className="text-sm text-slate-400">Premium freight transportation with full visibility.</div>
                                    </div>
                                </div>
                                <div className="mt-6 space-y-3 text-sm text-slate-300">
                                    {['Regina, Saskatchewan HQ', 'Cross-border expertise', 'Modern fleet', 'Safety-first operations'].map((item) => (
                                        <div key={item} className="flex items-center gap-3">
                                            <CircleCheckBig className="h-4 w-4 text-secondary" />
                                            <span>{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </section>

                <section className="border-b border-slate-200 bg-white py-8">
                    <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-6 px-4 sm:px-6 lg:px-8">
                        {trustedBy.map((logo) => (
                            <div key={logo} className="rounded-full border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-semibold uppercase tracking-[0.28em] text-slate-500">{logo}</div>
                        ))}
                    </div>
                </section>

                <section id="about" className="bg-lightbg py-24">
                    <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
                        <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} className="overflow-hidden rounded-[2rem]">
                            <img src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80" alt="Professional trucking fleet" className="h-full w-full object-cover" />
                        </motion.div>
                        <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} className="flex flex-col justify-center">
                            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-secondary">About DGN HAULERS</p>
                            <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">Trusted trucking professionals serving North America with precision and pride.</h2>
                            <p className="mt-6 text-lg leading-8 text-slate-600">DGN HAULERS is headquartered in Regina, Saskatchewan and proudly serves businesses across Canada and the United States. Our experienced drivers, modern fleet, and commitment to safety ensure every shipment reaches its destination securely and on schedule.</p>
                            <div className="mt-8 grid gap-4 sm:grid-cols-3">
                                {[
                                    { title: 'Mission', text: 'Deliver freight with consistency, care, and complete accountability.' },
                                    { title: 'Vision', text: 'Set the benchmark for premium transportation partnerships across North America.' },
                                    { title: 'Values', text: 'Safety, reliability, transparency, and customer-first service.' },
                                ].map((card) => (
                                    <div key={card.title} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                                        <h3 className="font-semibold text-slate-900">{card.title}</h3>
                                        <p className="mt-2 text-sm leading-6 text-slate-600">{card.text}</p>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </section>

                <section id="services" className="bg-white py-24">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="max-w-2xl">
                            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-secondary">Services</p>
                            <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">Premium logistics support built around trust, speed, and performance.</h2>
                        </div>
                        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                            {services.map((service, index) => {
                                const Icon = service.icon;
                                return (
                                    <motion.div key={service.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: index * 0.05 }} whileHover={{ y: -8, scale: 1.02 }} className="rounded-[1.75rem] border border-slate-200 bg-lightbg p-6 shadow-sm">
                                        <div className="inline-flex rounded-2xl bg-primary/10 p-3 text-primary"><Icon size={24} /></div>
                                        <h3 className="mt-5 text-xl font-semibold text-slate-900">{service.title}</h3>
                                        <p className="mt-3 text-sm leading-7 text-slate-600">{service.text}</p>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>
                </section>

                <section className="bg-lightbg py-24">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="max-w-2xl">
                            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-secondary">Why Choose Us</p>
                            <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">Built for dependable freight movement and premium customer care.</h2>
                        </div>
                        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                            {features.map((feature, index) => {
                                const Icon = feature.icon;
                                return (
                                    <motion.div key={feature.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: index * 0.05 }} whileHover={{ y: -8, scale: 1.02 }} className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
                                        <div className="inline-flex rounded-2xl bg-primary/10 p-3 text-primary"><Icon size={24} /></div>
                                        <h3 className="mt-5 text-xl font-semibold text-slate-900">{feature.title}</h3>
                                        <p className="mt-3 text-sm leading-7 text-slate-600">{feature.text}</p>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>
                </section>

                <section id="fleet" className="bg-slate-950 py-24 text-white">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                            <div className="max-w-2xl">
                                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-secondary">Fleet</p>
                                <h2 className="mt-4 text-3xl font-bold sm:text-4xl">A modern fleet engineered for dependable freight movement.</h2>
                            </div>
                            <div className="flex flex-wrap gap-3 text-sm text-slate-300">
                                {['Modern Equipment', 'Regular Maintenance', 'GPS Enabled', 'Fuel Efficient'].map((item) => (
                                    <span key={item} className="rounded-full border border-white/10 bg-white/10 px-4 py-2">{item}</span>
                                ))}
                            </div>
                        </div>
                        <div className="mt-12 grid gap-6 lg:grid-cols-3">
                            {[
                                { title: 'Volvo', image: 'https://images.unsplash.com/photo-1558980664-2506fca6bfc2?auto=format&fit=crop&w=1200&q=80' },
                                { title: 'Freightliner', image: 'https://images.unsplash.com/photo-1570125909517-53cb21c89ff2?auto=format&fit=crop&w=1200&q=80' },
                                { title: 'Peterbilt', image: 'https://images.unsplash.com/photo-1615906655593-ad0386982a0f?auto=format&fit=crop&w=1200&q=80' },
                            ].map((truck) => (
                                <motion.div key={truck.title} whileHover={{ y: -6, scale: 1.01 }} className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/10">
                                    <img src={truck.image} alt={truck.title} className="h-64 w-full object-cover" />
                                    <div className="p-6">
                                        <div className="text-lg font-semibold">{truck.title}</div>
                                        <div className="mt-2 text-sm text-slate-400">Premium equipment built for long-haul reliability.</div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="bg-lightbg py-24">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm lg:p-12">
                            <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
                                <div className="max-w-2xl">
                                    <p className="text-sm font-semibold uppercase tracking-[0.35em] text-secondary">Coverage</p>
                                    <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">Strategic service across North America with dependable interstate reach.</h2>
                                </div>
                                <div className="rounded-full bg-primary/10 px-5 py-3 text-sm font-semibold text-primary">Regina • Calgary • Edmonton • Winnipeg • Toronto • Vancouver • Seattle • Chicago • Dallas • New York • Los Angeles</div>
                            </div>
                            <div className="mt-12 rounded-[2rem] border border-slate-200 bg-[radial-gradient(circle_at_top_left,_rgba(11,61,145,0.08),_transparent_45%)] p-6 lg:p-10">
                                <div className="relative h-96 overflow-hidden rounded-[1.5rem] border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-slate-100">
                                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center opacity-20" />
                                    <svg viewBox="0 0 800 480" className="absolute inset-0 h-full w-full">
                                        <path d="M120 360 C 220 290, 260 260, 330 250 S 460 240, 540 180 S 650 120, 690 90" stroke="#F97316" strokeWidth="4" fill="none" strokeDasharray="8 8" className="animate-pulse" />
                                        <path d="M120 360 C 200 330, 290 305, 360 300 S 500 300, 570 250 S 650 200, 690 90" stroke="#0B3D91" strokeWidth="3" fill="none" opacity="0.7" />
                                        <circle cx="120" cy="360" r="8" fill="#0B3D91" />
                                        <circle cx="330" cy="250" r="7" fill="#0B3D91" />
                                        <circle cx="540" cy="180" r="7" fill="#0B3D91" />
                                        <circle cx="690" cy="90" r="8" fill="#F97316" />
                                    </svg>
                                    <div className="absolute left-6 top-6 rounded-full bg-white/80 px-4 py-2 text-sm font-semibold text-slate-900 shadow">Canada & USA</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section id="safety" className="bg-white py-24">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="max-w-2xl">
                            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-secondary">Safety</p>
                            <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">Safety-first operations designed to protect cargo, drivers, and customers.</h2>
                        </div>
                        <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
                            <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} className="rounded-[2rem] bg-slate-950 p-8 text-white">
                                <div className="inline-flex rounded-full bg-secondary/20 p-3 text-secondary"><ShieldCheck size={24} /></div>
                                <h3 className="mt-6 text-2xl font-semibold">Safety First</h3>
                                <p className="mt-4 text-slate-300">Every route is managed with compliance, preventive care, and disciplined execution at all times.</p>
                                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                                    {['Licensed Drivers', 'Fully Insured', 'DOT Compliant', 'Hours of Service Compliance'].map((pill) => (
                                        <div key={pill} className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-sm">{pill}</div>
                                    ))}
                                </div>
                            </motion.div>
                            <div className="space-y-5">
                                {['Preventive Maintenance', 'Accident Prevention', 'Cargo Security', 'Real-Time Monitoring'].map((item, index) => (
                                    <motion.div key={item} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: index * 0.05 }} className="rounded-[1.5rem] border border-slate-200 bg-lightbg p-6">
                                        <div className="flex items-center gap-4">
                                            <div className="rounded-full bg-primary/10 p-3 text-primary"><CircleCheckBig size={20} /></div>
                                            <div>
                                                <h3 className="font-semibold text-slate-900">{item}</h3>
                                                <p className="mt-1 text-sm text-slate-600">Operational standards that support safe movement from pickup to delivery.</p>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                <section className="bg-lightbg py-24">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="max-w-2xl">
                            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-secondary">Our Process</p>
                            <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">A streamlined process from first quote to final handoff.</h2>
                        </div>
                        <div className="mt-12 grid gap-4 md:grid-cols-5">
                            {processSteps.map((step, index) => (
                                <motion.div key={step} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: index * 0.05 }} className="rounded-[1.5rem] border border-slate-200 bg-white p-6 text-center shadow-sm">
                                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary text-lg font-semibold text-white">{index + 1}</div>
                                    <h3 className="mt-4 font-semibold text-slate-900">{step}</h3>
                                    {index < processSteps.length - 1 && <div className="mt-6 hidden text-slate-400 md:block">↓</div>}
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                <section id="careers" className="bg-white py-24">
                    <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_0.8fr] lg:px-8">
                        <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} className="rounded-[2rem] border border-slate-200 bg-lightbg p-8 lg:p-10">
                            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-secondary">Careers</p>
                            <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">Join our team and grow with a modern transportation company.</h2>
                            <p className="mt-6 text-lg text-slate-600">We welcome professional drivers and logistics talent looking for stability, support, and strong earning potential.</p>
                            <div className="mt-8 flex flex-wrap gap-3">
                                {['Competitive Pay', 'Modern Equipment', 'Flexible Routes', 'Supportive Team'].map((benefit) => (
                                    <span key={benefit} className="rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm">{benefit}</span>
                                ))}
                            </div>
                            <a href="#contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-white transition hover:-translate-y-1 hover:bg-[#092f70]">Apply Now <ChevronRight size={18} /></a>
                        </motion.div>
                        <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} className="overflow-hidden rounded-[2rem]">
                            <img src="https://images.unsplash.com/photo-1529074963764-98f45c47344b?auto=format&fit=crop&w=1200&q=80" alt="Professional driver" className="h-full w-full object-cover" />
                        </motion.div>
                    </div>
                </section>

                <section className="bg-slate-950 py-24 text-white">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="max-w-2xl">
                            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-secondary">Testimonials</p>
                            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">What our customers say about working with DGN HAULERS.</h2>
                        </div>
                        <div className="mt-12 grid gap-6 lg:grid-cols-3">
                            {testimonials.map((testimonial) => (
                                <div key={testimonial.name} className="rounded-[1.75rem] border border-white/10 bg-white/10 p-7 backdrop-blur">
                                    <div className="text-secondary">★★★★★</div>
                                    <p className="mt-4 text-lg leading-8 text-slate-300">“{testimonial.quote}”</p>
                                    <div className="mt-6">
                                        <div className="font-semibold text-white">{testimonial.name}</div>
                                        <div className="text-sm text-slate-400">{testimonial.role}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="bg-white py-24">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="max-w-2xl">
                            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-secondary">FAQ</p>
                            <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">Common questions about our freight services.</h2>
                        </div>
                        <div className="mt-12 space-y-4">
                            {faqs.map((faq, index) => (
                                <div key={faq.question} className="rounded-[1.25rem] border border-slate-200 bg-lightbg p-6">
                                    <button className="flex w-full items-center justify-between text-left" onClick={() => setOpenFaq(openFaq === index ? -1 : index)}>
                                        <span className="text-lg font-semibold text-slate-900">{faq.question}</span>
                                        <span className="text-2xl text-primary">{openFaq === index ? '−' : '+'}</span>
                                    </button>
                                    {openFaq === index && <p className="mt-4 text-slate-600">{faq.answer}</p>}
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section id="contact" className="bg-lightbg py-24">
                    <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
                        <div className="rounded-[2rem] bg-slate-950 p-8 text-white shadow-premium lg:p-10">
                            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-secondary">Contact</p>
                            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Let’s move your freight with confidence.</h2>
                            <div className="mt-8 space-y-4 text-slate-300">
                                <div><div className="font-semibold text-white">DGN HAULERS</div><div>Regina, Saskatchewan</div><div>Canada</div></div>
                                <div><div className="font-semibold text-white">Serving</div><div>Canada & USA</div></div>
                                <div><div className="font-semibold text-white">Email</div><a href="mailto:dispatch@dgnhaulers.ca" className="hover:text-secondary">dispatch@dgnhaulers.ca</a></div>
                                <div><div className="font-semibold text-white">Phone</div><a href="tel:+15551234567" className="hover:text-secondary">+1 (306) 527-7814</a></div>
                            </div>
                        </div>
                        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm lg:p-10">
                            <form className="space-y-5">
                                <div className="grid gap-5 sm:grid-cols-2">
                                    <input className="rounded-2xl border border-slate-200 bg-lightbg px-4 py-3 outline-none ring-0" placeholder="Name" />
                                    <input className="rounded-2xl border border-slate-200 bg-lightbg px-4 py-3 outline-none ring-0" placeholder="Company" />
                                </div>
                                <div className="grid gap-5 sm:grid-cols-2">
                                    <input className="rounded-2xl border border-slate-200 bg-lightbg px-4 py-3 outline-none ring-0" placeholder="Email" />
                                    <input className="rounded-2xl border border-slate-200 bg-lightbg px-4 py-3 outline-none ring-0" placeholder="Phone" />
                                </div>
                                <textarea className="min-h-36 w-full rounded-2xl border border-slate-200 bg-lightbg px-4 py-3 outline-none ring-0" placeholder="Message" />
                                <button type="button" className="rounded-full bg-secondary px-6 py-3 font-semibold text-white transition hover:-translate-y-1 hover:bg-orange-600">Send Request</button>
                            </form>
                        </div>
                    </div>
                </section>
            </main>

            <footer className="bg-slate-950 py-16 text-slate-300">
                <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.8fr_0.8fr_0.7fr] lg:px-8">
                    <div>
                        <div className="text-xl font-semibold tracking-[0.3em] text-white">DGN HAULERS</div>
                        <p className="mt-4 max-w-md text-sm leading-7 text-slate-400">Trusted freight transportation across Canada and the United States with premium service, modern equipment, and a safety-first approach.</p>
                    </div>
                    <div>
                        <h3 className="font-semibold text-white">Quick Links</h3>
                        <ul className="mt-4 space-y-3 text-sm">
                            {['Home', 'About', 'Services', 'Fleet'].map((item) => <li key={item}><a href={`#${item.toLowerCase()}`} className="hover:text-secondary">{item}</a></li>)}
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-semibold text-white">Services</h3>
                        <ul className="mt-4 space-y-3 text-sm">
                            {['FTL', 'LTL', 'Cross Border', 'Expedited'].map((item) => <li key={item}><a href="#services" className="hover:text-secondary">{item}</a></li>)}
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-semibold text-white">Connect</h3>
                        <div className="mt-4 flex gap-3">
                            {[Facebook, Instagram, Linkedin, Twitter].map((Icon, index) => (
                                <a key={index} href="#" className="rounded-full border border-white/10 p-3 transition hover:-translate-y-1 hover:border-secondary hover:text-secondary"><Icon size={18} /></a>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="mx-auto mt-12 flex max-w-7xl flex-col gap-3 border-t border-white/10 px-4 pt-6 text-sm text-slate-500 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
                    <span>© 2026 DGN HAULERS. All Rights Reserved.</span>
                    <span>Premium Logistics • Safety • Reliability</span>
                </div>
            </footer>
        </div>
    );
}

export default App;
