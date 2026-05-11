import { motion } from "motion/react";
import { 
  Terminal, 
  Layers, 
  RotateCcw, 
  CheckCircle2, 
  LayoutGrid, 
  Zap, 
  ShieldCheck, 
  Activity,
  ChevronRight,
  Menu,
  X
} from "lucide-react";
import { useState } from "react";

// Lucide icon wrappers for Material-like appearance where needed
const IconWrapper = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
  <div className={`p-3 rounded-lg bg-secondary/10 text-secondary border border-secondary/20 ${className}`}>
    {children}
  </div>
);

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-on-surface">
      {/* Top Navigation */}
      <nav className="sticky top-0 z-50 border-b border-outline-variant/20 bg-surface/60 backdrop-blur-xl">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-16 flex items-center justify-between h-20">
          <div className="flex items-center gap-12">
            <div className="text-3xl font-bold tracking-tighter text-primary">CARCOSA</div>
            <div className="hidden lg:flex items-center gap-8 text-sm font-medium tracking-wide">
              <a href="#" className="text-secondary border-b-2 border-secondary pb-1">Solutions</a>
              <a href="#" className="text-on-surface-variant hover:text-primary transition-colors">Platform</a>
              <a href="#" className="text-on-surface-variant hover:text-primary transition-colors">Enterprise</a>
              <a href="#" className="text-on-surface-variant hover:text-primary transition-colors">Investors</a>
              <a href="#" className="text-on-surface-variant hover:text-primary transition-colors">About</a>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <button className="hidden sm:block text-xs font-bold uppercase tracking-widest text-on-surface-variant hover:text-secondary transition-colors">Contact Sales</button>
            <button className="bg-secondary text-on-secondary px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest hover:shadow-[0_0_15px_rgba(233,195,73,0.5)] transition-all">Get Started</button>
            <button className="lg:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-24 pb-32 px-6 lg:px-16 max-w-[1440px] mx-auto overflow-hidden mesh-bg">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-secondary/5 rounded-full blur-[120px] -z-10" />
        
        <div className="text-center max-w-4xl mx-auto mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl lg:text-[64px] font-bold leading-tight mb-6 text-white text-glow"
          >
            Enterprise AI That Adapts to the Way You Work
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg lg:text-xl text-on-surface-variant mb-10 max-w-2xl mx-auto"
          >
            Move beyond rigid chatbots. Carcosa orchestrates adaptive operational systems that evolve with your team’s unique technical and creative workflows.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row justify-center gap-6"
          >
            <button className="bg-secondary text-on-secondary px-8 py-4 rounded-lg text-lg font-medium hover:shadow-[0_0_20px_rgba(233,195,73,0.4)] transition-all">Explore the Vision</button>
            <button className="border border-outline-variant text-white px-8 py-4 rounded-lg text-lg font-medium hover:bg-white/5 transition-all">Request Investor Brief</button>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="relative max-w-6xl mx-auto"
        >
          <div className="glass-panel rounded-xl p-4 glow-accent">
            <img 
              referrerPolicy="no-referrer"
              alt="Adaptive Interface Mockup" 
              className="w-full h-auto rounded-lg shadow-2xl" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDtHBcVdhDa2gaXzbt9POJPT7ywefrIBKXZKKIDncZmsud1Ry9y01svQq5jd9Kic8nqObn80Pk8RrB2XOKxEcG2HreTXAycLrtMbZDlhStuaT-wy9Vd1y25oaNOpJTpobsftoLfq4j-J9WB00GAKB50aV-n0dm39Nq0wgJpoYWz3UoOKWyfjzinYw8SbVQgRzYKqRFU1sTbcmsZwmNPLsAtXcf4uRRHtwpk_0yawzFirnLfikd3Am-TOljXH4kWXe4cpXdISsU0" 
            />
          </div>
        </motion.div>
      </header>

      {/* Friction Points */}
      <section className="py-24 px-6 lg:px-16 max-w-[1440px] mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl font-semibold text-white mb-6">Why Enterprise AI Still Feels Difficult</h2>
          <p className="text-on-surface-variant text-lg lg:max-w-xl">Current solutions demand that experts become prompt engineers. We believe the system should learn the expert, not the other way around.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: <Terminal className="w-6 h-6" />,
              title: "Prompt Dependency",
              desc: "Experts shouldn't have to master linguistics to get high-fidelity results. Carcosa translates intent, not just commands."
            },
            {
              icon: <Layers className="w-6 h-6" />,
              title: "Complex Onboarding",
              desc: "Weeks of training for a \"efficiency\" tool is a failure. Our AI maps to your existing SOPs from day one."
            },
            {
              icon: <RotateCcw className="w-6 h-6" />,
              title: "Inflexible Frameworks",
              desc: "Generic models lack the nuance of specific industries. We build bespoke intelligence layers for your domain."
            }
          ].map((item, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -5 }}
              className="glass-panel p-8 rounded-xl hover:bg-surface-bright/20 transition-all border-l-2 border-l-transparent hover:border-l-secondary"
            >
              <IconWrapper className="mb-6 w-fit">{item.icon}</IconWrapper>
              <h3 className="text-xl font-medium text-white mb-4">{item.title}</h3>
              <p className="text-on-surface-variant leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Specialized Workflows */}
      <section className="py-24 bg-surface-container-low/50">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
          <div className="text-center mb-20 space-y-4">
            <span className="inline-block bg-secondary/20 text-secondary border border-secondary/30 px-4 py-1 rounded-full text-xs font-bold tracking-[0.2em] uppercase animate-pulse">
              1,000+ Specialized Workflows
            </span>
            <h2 className="text-5xl font-bold text-white max-w-3xl mx-auto">Infinite Adaptability for Every Operational Niche</h2>
            <p className="text-on-surface-variant text-lg max-w-2xl mx-auto">
              Carcosa doesn't just provide templates. Our platform dynamically generates custom interfaces for any specific task across enterprise, government, and technical sectors.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Machinist */}
            <div className="lg:col-span-7 glass-panel rounded-2xl overflow-hidden flex flex-col md:flex-row">
              <div className="p-8 md:w-1/2 flex flex-col justify-center">
                <span className="text-on-surface-variant/40 text-[10px] uppercase tracking-[0.2em] mb-1 block">Example Workflow 01</span>
                <span className="text-secondary text-xs uppercase tracking-widest font-bold mb-4">Precision Manufacturing</span>
                <h3 className="text-3xl font-bold text-white mb-4">The Machinist</h3>
                <p className="text-on-surface-variant mb-6 leading-relaxed">Real-time telemetry integration with AI-driven predictive maintenance and tool-path optimization.</p>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-sm text-on-surface-variant leading-none">
                    <CheckCircle2 className="w-4 h-4 text-secondary" /> CAD/CAM Logic Overlay
                  </li>
                  <li className="flex items-center gap-3 text-sm text-on-surface-variant leading-none">
                    <CheckCircle2 className="w-4 h-4 text-secondary" /> Hardware Telemetry Monitoring
                  </li>
                </ul>
              </div>
              <div className="md:w-1/2 min-h-[300px]">
                <img 
                  referrerPolicy="no-referrer"
                  alt="Machinist Workspace" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBoNVIXpyOGs8ONtxucqdurrSQgxZgvcAl6dAe2ndDgQ7bvPchChACZpYz5LyMiaazf0hH21WRarB4eeFnbrVlt0Ic_mglQATCs7LsH3qtogkuorZJTKp2krT_KsRWVyF7LjUAx6OW2VbkchDwHHZcvXfdipLNwELc0kfaB6h53qPdo9od3D8jQWdjVEaA5STmMaBnKL1LZklWEpzHmjUPz9VoSn5vo1lhuwkd_gVSFYI-7QqjFe9owq13b1hbH4EkAoRkKPfa6" 
                />
              </div>
            </div>

            {/* Logistics */}
            <div className="lg:col-span-5 glass-panel rounded-2xl overflow-hidden flex flex-col">
              <div className="h-64 overflow-hidden">
                <img 
                  referrerPolicy="no-referrer"
                  alt="Logistics Interface" 
                  className="w-full h-full object-cover scale-105 hover:scale-100 transition-transform duration-1000" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDu3pk7kk1sxdu3C_bFo3i3sSE2_w7UjhRXxNX_n5qCflMoDZbBqj6CHVKrJUEJKTLJ1-36NFKBtmb8AZgYd8Idd6zU1T1WLz2CBx2HcgAUMzD2Xeu6ViEOssehFT-EuASoLX07Z4TkbmufPam9tn-PUJEPQQTRzdJnPdsou8IGPzPNVNijIoLmQ_7OmV9UXzRxJ32pt07g3bl2NBNW0onUhullCsfeH4jIiuYH3SyzFsO_-tbGeOxD35nwSiD6aWjEzvpFz6my" 
                />
              </div>
              <div className="p-8 flex-1 flex flex-col justify-center">
                <span className="text-on-surface-variant/40 text-[10px] uppercase tracking-[0.2em] mb-1 block">Example Workflow 02</span>
                <span className="text-secondary text-xs uppercase tracking-widest font-bold mb-4">Supply Chain</span>
                <h3 className="text-2xl font-bold text-white mb-2">The Logistics Architect</h3>
                <p className="text-on-surface-variant leading-relaxed">Autonomous route deviation management and global stock visibility layers.</p>
              </div>
            </div>

            {/* Creative */}
            <div className="lg:col-span-12 glass-panel rounded-2xl overflow-hidden flex flex-col md:flex-row-reverse">
              <div className="p-8 md:w-2/5 flex flex-col justify-center">
                <span className="text-on-surface-variant/40 text-[10px] uppercase tracking-[0.2em] mb-1 block">Example Workflow 03</span>
                <span className="text-secondary text-xs uppercase tracking-widest font-bold mb-4">Design & Narrative</span>
                <h3 className="text-4xl font-bold text-white mb-4">The Creative Director</h3>
                <p className="text-on-surface-variant mb-6 leading-relaxed">A non-linear workspace where AI acts as a semantic collaborator, managing assets and brand-voice consistency across massive campaigns.</p>
                <button className="flex items-center gap-2 self-start px-6 py-2.5 border border-secondary text-secondary rounded-lg hover:bg-secondary/10 transition-all text-xs font-bold uppercase tracking-widest">
                  View Creative Workflow <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              <div className="md:w-3/5 min-h-[400px]">
                <img 
                  referrerPolicy="no-referrer"
                  alt="Creative Studio" 
                  className="w-full h-full object-cover" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCd58iYMZ-zXWJKIRRM-DOfD5CBJClA5yfBeP-WiRPcZq78WvprIX7btHSGvQ8gXFr87yiJU207ZV0k5IGHnys_bYE5EsTOcLUhLx4t9PM68gDvKehgzHHe4YLKLFqL80RkNqMGRIF1Qag819Cjo_p3RD4tCLX-yJGfJ3pfdbSLqI4q3tIg9QXGyv0BuGan8l5X-H8KA7TabtOv4w5xhqq2od0FQN6zdASt5tq3P3oe7TM1peMQA532s0EWpuGexGBUinArmG9A" 
                />
              </div>
            </div>
          </div>

          <div className="mt-12 flex justify-center">
            <div className="inline-flex flex-col sm:flex-row items-center gap-8 glass-panel px-8 py-6 rounded-2xl border-secondary/20 w-full sm:w-auto">
              <div className="text-left">
                <h4 className="text-white text-lg font-semibold mb-1">And 997+ More...</h4>
                <p className="text-on-surface-variant text-sm">From deep-sea telemetry to orbital logistics, Carcosa adapts to your specific operational reality.</p>
              </div>
              <button className="whitespace-nowrap bg-white text-background px-8 py-3.5 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-secondary transition-colors w-full sm:w-auto">
                Explore the Library
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Human Usability */}
      <section className="py-32 px-6 lg:px-16 max-w-[1440px] mx-auto">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          <div className="lg:w-1/2">
            <h2 className="text-5xl font-bold text-white leading-tight mb-8">Built Around Human Usability</h2>
            <div className="space-y-12">
              <div className="flex gap-6">
                <div className="shrink-0 w-14 h-14 rounded-full border border-secondary/30 flex items-center justify-center text-secondary bg-secondary/5">
                  <LayoutGrid className="w-7 h-7" />
                </div>
                <div>
                  <h4 className="text-2xl text-white font-medium mb-3">Adaptive Dashboards</h4>
                  <p className="text-on-surface-variant text-lg leading-relaxed">The UI reconfigures itself based on the task at hand. When you're debugging code, the system prioritizes terminals and logs; when you're presenting, it shifts to high-level visual summaries.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="shrink-0 w-14 h-14 rounded-full border border-secondary/30 flex items-center justify-center text-secondary bg-secondary/5">
                  <Zap className="w-7 h-7" />
                </div>
                <div>
                  <h4 className="text-2xl text-white font-medium mb-3">Contextual Assistance</h4>
                  <p className="text-on-surface-variant text-lg leading-relaxed">Instead of a sidebar chat, Carcosa injects intelligence directly into your tools. Insights appear as subtle highlights exactly where your eyes are already focused.</p>
                </div>
              </div>
            </div>
          </div>
          <motion.div 
            whileInView={{ opacity: 1, x: 0 }}
            initial={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 relative"
          >
            <div className="absolute -inset-10 bg-secondary/10 blur-[100px] rounded-full" />
            <div className="glass-panel p-2 rounded-2xl relative overflow-hidden border-secondary/20">
              <img 
                referrerPolicy="no-referrer"
                alt="Contextual UI" 
                className="w-full rounded-xl shadow-2xl" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAbeADaGBwuVqhcx3Ut0lh01p5Bxzien3usMtLCZoRSGnQDunyBLJaVNCYXBvYN0AYePKUcYTOjGiNCb0IlNciAQ2Of6sPro2GxkaUs6Id4I_LcjDO-8po9ja2eYIrxzOmoogRdUa_NbOZmtbryh2L4D8FOu8iGXEHtc_Mr999fcb_vmuceOzVuwY0Bcy4ZI19JpKOycnHXDFZltTX_oWobaqFnRbGLGktTpsBbBYRhkCaviP1y79eB8tGHdvKIgBHAOEAIavjA" 
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-24 bg-surface-container-lowest">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
          <h2 className="text-4xl font-bold text-white text-center mb-16">The Paradigm Shift</h2>
          <div className="overflow-x-auto rounded-2xl glass-panel">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-outline-variant/30">
                  <th className="py-8 px-8 text-left text-xs font-bold uppercase tracking-widest text-on-surface-variant">Capability</th>
                  <th className="py-8 px-8 text-left text-lg font-medium text-white/50">Traditional Enterprise AI</th>
                  <th className="py-8 px-8 text-left text-lg font-medium text-secondary">Carcosa Adaptive</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/10">
                {[
                  { cap: "Interaction Model", trad: "Isolated Chat Sidebar", car: "Deep OS Integration" },
                  { cap: "User Onboarding", trad: "Manual Prompt Training", car: "Automatic Persona Mapping" },
                  { cap: "Data Connectivity", trad: "Manual File Uploads", car: "Live System Telemetry" },
                  { cap: "Scaling Logic", trad: "Per-User License", car: "Outcome-Based Intelligence" }
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-white/5 transition-colors">
                    <td className="py-8 px-8 text-xs font-bold uppercase tracking-widest text-white">{row.cap}</td>
                    <td className="py-8 px-8 text-on-surface-variant">{row.trad}</td>
                    <td className="py-8 px-8 text-white font-medium">{row.car}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Feature Bento Grid */}
      <section className="py-24 px-6 lg:px-16 max-w-[1440px] mx-auto">
        <h2 className="text-4xl font-bold text-white mb-12">The Adaptive Intelligence Stack</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-6 h-auto md:h-[600px]">
          <div className="md:col-span-2 glass-panel p-10 rounded-2xl border-l-4 border-l-secondary flex flex-col justify-end relative overflow-hidden">
            <div className="absolute top-8 right-8 opacity-5">
              <Activity className="w-48 h-48" />
            </div>
            <h4 className="text-2xl font-bold text-white mb-3">Neural Orchestration</h4>
            <p className="text-on-surface-variant leading-relaxed">Dynamic load balancing across proprietary and open-source models for optimal cost/performance ratios.</p>
          </div>
          
          <div className="glass-panel p-8 rounded-2xl flex flex-col justify-center items-center text-center group cursor-pointer hover:bg-secondary/5 transition-colors">
            <ShieldCheck className="w-12 h-12 text-secondary mb-4 group-hover:scale-110 transition-transform" />
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">Zero-Trust Privacy</h4>
          </div>
          
          <div className="glass-panel p-8 rounded-2xl flex flex-col justify-center items-center text-center group cursor-pointer hover:bg-secondary/5 transition-colors">
            <Activity className="w-12 h-12 text-secondary mb-4 group-hover:scale-110 transition-transform" />
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">Sub-100ms Latency</h4>
          </div>
          
          <div className="glass-panel p-8 rounded-2xl flex flex-col justify-end border-t-2 border-t-transparent hover:border-t-secondary transition-all">
            <h4 className="text-xl font-bold text-white mb-2">SOP Learning</h4>
            <p className="text-sm text-on-surface-variant leading-relaxed">Observes expert workflows to build internal knowledge graphs.</p>
          </div>
          
          <div className="md:col-span-2 glass-panel p-10 rounded-2xl flex flex-col justify-end bg-gradient-to-br from-surface-container to-surface-container-high group overflow-hidden">
            <motion.div 
              animate={{ opacity: [0.1, 0.2, 0.1] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--color-secondary)_0%,_transparent_50%)] opacity-10" 
            />
            <h4 className="text-2xl font-bold text-white mb-3 relative">Cross-Platform Sync</h4>
            <p className="text-on-surface-variant leading-relaxed relative">Maintain your adaptive context from the mobile field-kit to the executive command center.</p>
          </div>
          
          <div className="glass-panel p-8 rounded-2xl flex flex-col justify-end border-t-2 border-t-transparent hover:border-t-secondary transition-all">
            <h4 className="text-xl font-bold text-white mb-2">API Mesh</h4>
            <p className="text-sm text-on-surface-variant leading-relaxed">Connects instantly to ERP, CRM, and bespoke hardware systems.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 text-center bg-gradient-to-t from-secondary/10 to-transparent relative overflow-hidden">
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.05, 0.1, 0.05] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-secondary rounded-full blur-[150px] -z-10" 
        />
        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl lg:text-[64px] font-bold text-white text-glow mb-8 leading-tight">The Future of Enterprise AI Is Human-Centered.</h2>
          <p className="text-xl text-on-surface-variant mb-12 max-w-2xl mx-auto">Join the elite organizations redefining their operational velocity with Carcosa.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <button className="bg-secondary text-on-secondary px-12 py-5 rounded-lg text-lg font-bold shadow-[0_0_30px_rgba(233,195,73,0.3)] hover:scale-105 transition-transform">Request Access</button>
            <button className="bg-white/5 border border-white/10 text-white px-12 py-5 rounded-lg text-lg font-bold hover:bg-white/10 transition-all">Download Thesis</button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-surface-container-lowest py-20 border-t border-outline-variant/10">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-16 flex flex-col lg:flex-row justify-between items-center gap-12">
          <div className="text-3xl font-bold tracking-tighter text-primary">CARCOSA</div>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 text-xs font-bold uppercase tracking-widest text-on-surface-variant">
            <a href="#" className="hover:text-secondary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-secondary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-secondary transition-colors">Security Architecture</a>
            <a href="#" className="hover:text-secondary transition-colors">Contact</a>
            <a href="#" className="hover:text-secondary transition-colors">Compliance</a>
          </div>
          <div className="text-secondary text-[10px] font-bold uppercase tracking-[0.2em] opacity-60">
            © 2024 CARCOSA ADAPTIVE INTELLIGENCE. ALL RIGHTS RESERVED.
          </div>
        </div>
      </footer>
    </div>
  );
}

