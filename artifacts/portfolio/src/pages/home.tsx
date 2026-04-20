import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Github, Linkedin, Instagram, Mail, Phone, Terminal, ChevronDown, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const yBackground = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  return (
    <div ref={containerRef} className="min-h-screen w-full relative overflow-hidden bg-background text-foreground">
      {/* Dynamic Background Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <motion.div 
          style={{ y: yBackground }}
          className="absolute inset-0 opacity-30"
        >
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-secondary/30 blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-primary/20 blur-[150px]" />
          <div className="absolute top-[40%] right-[10%] w-[30%] h-[30%] rounded-full bg-secondary/20 blur-[100px]" />
        </motion.div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-panel border-b-0 border-x-0 border-t-0 rounded-none py-4 px-6 md:px-12 flex justify-between items-center">
        <div className="font-bold text-xl tracking-tighter text-primary">A.C</div>
        <div className="hidden md:flex gap-8 text-sm font-medium">
          <a href="#about" className="hover:text-primary transition-colors">About</a>
          <a href="#experience" className="hover:text-primary transition-colors">Experience</a>
          <a href="#skills" className="hover:text-primary transition-colors">Skills</a>
          <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
        </div>
        <Button variant="outline" className="border-primary/50 text-primary hover:bg-primary/10 rounded-full px-6">
          Resume
        </Button>
      </nav>

      <main className="relative z-10 flex flex-col">
        {/* HERO SECTION */}
        <section id="hero" className="min-h-screen flex flex-col justify-center items-center px-6 relative pt-20">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-center text-center max-w-4xl"
          >
            <div className="relative mb-8 group">
              <div className="absolute inset-0 rounded-full bg-primary/20 blur-xl group-hover:bg-primary/40 transition-all duration-500"></div>
              <img 
                src="/profile.png" 
                alt="Alex Chen" 
                className="w-40 h-40 md:w-48 md:h-48 rounded-full object-cover border-2 border-primary/50 p-1 relative z-10 glass-panel"
              />
            </div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel mb-6 text-sm text-primary"
            >
              <Terminal size={14} />
              <span>Hello, World.</span>
            </motion.div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 tracking-tight text-glow">
              ALEX CHEN
            </h1>
            <p className="text-lg md:text-2xl text-muted-foreground max-w-2xl mb-12 font-light">
              Computer Science Student & Aspiring Developer bridging the gap between elegant design and complex logic.
            </p>

            <div className="flex flex-wrap gap-4 justify-center">
              <Button size="lg" className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold px-8 box-glow">
                View Work
              </Button>
              <Button size="lg" variant="outline" className="rounded-full glass-panel glass-panel-hover px-8">
                Contact Me
              </Button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="absolute bottom-10 animate-bounce"
          >
            <ChevronDown className="text-primary/50 w-8 h-8" />
          </motion.div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="py-24 px-6 md:px-12 max-w-6xl mx-auto w-full">
          <SectionHeading title="About Me" subtitle="The human behind the code" />
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="glass-panel p-8 rounded-3xl relative overflow-hidden group box-glow-hover"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/20 rounded-full blur-3xl group-hover:bg-secondary/40 transition-all duration-700"></div>
              <h3 className="text-2xl font-bold mb-4 text-primary">My Journey</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                I'm a Computer Science student at a top-tier university, obsessed with building digital experiences that feel alive. My journey started with tweaking CSS on old forums and has evolved into deep-diving into distributed systems and reactive frontends.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                When I'm not writing code, you'll find me exploring generative art, participating in weekend hackathons, or trying to brew the perfect cup of pour-over coffee.
              </p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="grid grid-cols-2 gap-4"
            >
              <StatCard number="3+" label="Years Coding" />
              <StatCard number="15+" label="Projects Built" />
              <StatCard number="4" label="Hackathon Wins" />
              <StatCard number="10k+" label="Lines of Code" />
            </motion.div>
          </div>
        </section>

        {/* EXPERIENCE & EDUCATION SECTION */}
        <section id="experience" className="py-24 px-6 md:px-12 max-w-6xl mx-auto w-full">
          <SectionHeading title="Resume" subtitle="Where I've been and what I've learned" />
          
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                <span className="p-2 rounded-lg bg-primary/10 text-primary"><Terminal size={20} /></span>
                Experience
              </h3>
              <div className="space-y-8 border-l border-white/10 ml-3 pl-8 relative">
                <TimelineItem 
                  title="Software Engineering Intern" 
                  company="TechNova Solutions" 
                  date="Summer 2024" 
                  description="Built internal dashboard tools using React and TypeScript. Optimized database queries reducing load times by 40%."
                />
                <TimelineItem 
                  title="Lead Frontend Developer" 
                  company="University Hackathon Club" 
                  date="2023 - Present" 
                  description="Leading a team of 5 to build the registration and judging portal used by 500+ participants."
                />
                <TimelineItem 
                  title="Open Source Contributor" 
                  company="Various Projects" 
                  date="2022 - Present" 
                  description="Active contributor to several React ecosystem libraries, focusing on accessibility and documentation."
                />
              </div>
            </div>
            
            <div>
              <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                <span className="p-2 rounded-lg bg-secondary/10 text-secondary"><Terminal size={20} /></span>
                Education
              </h3>
              <div className="space-y-8 border-l border-white/10 ml-3 pl-8 relative">
                <TimelineItem 
                  title="B.S. Computer Science" 
                  company="State University" 
                  date="2021 - 2025 (Expected)" 
                  description="Dean's List all semesters. Coursework in Data Structures, Algorithms, Distributed Systems, and UI/UX Design."
                />
                <TimelineItem 
                  title="Web Development Bootcamp" 
                  company="CodeInstitute" 
                  date="Summer 2021" 
                  description="Intensive 12-week program focusing on full-stack modern JavaScript frameworks."
                />
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="py-24 px-6 md:px-12 max-w-6xl mx-auto w-full">
          <SectionHeading title="Technical Arsenal" subtitle="Tools I use to build the future" />
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            <SkillCard name="React" level={90} delay={0.1} />
            <SkillCard name="TypeScript" level={85} delay={0.2} />
            <SkillCard name="JavaScript" level={95} delay={0.3} />
            <SkillCard name="C++" level={75} delay={0.4} />
            <SkillCard name="Python" level={80} delay={0.5} />
            <SkillCard name="CSS / Tailwind" level={90} delay={0.6} />
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="py-24 px-6 md:px-12 max-w-4xl mx-auto w-full mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-panel rounded-3xl p-8 md:p-12 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-primary"></div>
            
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Let's Connect</h2>
              <p className="text-muted-foreground">Looking for a driven developer for your next project? Drop me a line.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-6">
                <ContactItem icon={<Mail className="w-5 h-5" />} title="Email" value="alex.chen@email.com" />
                <ContactItem icon={<Phone className="w-5 h-5" />} title="Phone" value="+1 (555) 123-4567" />
                
                <div className="pt-6">
                  <p className="text-sm text-muted-foreground mb-4 font-medium uppercase tracking-wider">Social Profiles</p>
                  <div className="flex gap-4">
                    <SocialButton icon={<Github className="w-5 h-5" />} href="#" />
                    <SocialButton icon={<Linkedin className="w-5 h-5" />} href="#" />
                    <SocialButton icon={<Instagram className="w-5 h-5" />} href="#" />
                  </div>
                </div>
              </div>

              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <Input placeholder="Your Name" className="bg-background/50 border-white/10 focus:border-primary/50" />
                </div>
                <div>
                  <Input placeholder="Your Email" type="email" className="bg-background/50 border-white/10 focus:border-primary/50" />
                </div>
                <div>
                  <Textarea placeholder="Your Message" className="bg-background/50 border-white/10 focus:border-primary/50 min-h-[120px] resize-none" />
                </div>
                <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 flex gap-2">
                  Send Message <Send size={16} />
                </Button>
              </form>
            </div>
          </motion.div>
        </section>

        {/* FOOTER */}
        <footer className="border-t border-white/10 py-8 text-center text-muted-foreground text-sm">
          <p>© {new Date().getFullYear()} Alex Chen. All rights reserved.</p>
          <p className="mt-1 opacity-50">Built with React, Framer Motion & Tailwind</p>
        </footer>
      </main>
    </div>
  );
}

// Subcomponents

function SectionHeading({ title, subtitle }: { title: string, subtitle: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      className="mb-16 md:mb-20"
    >
      <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">{title}</h2>
      <p className="text-xl text-primary font-light">{subtitle}</p>
      <div className="w-20 h-1 bg-gradient-to-r from-primary to-transparent mt-6 rounded-full"></div>
    </motion.div>
  );
}

function StatCard({ number, label }: { number: string, label: string }) {
  return (
    <div className="glass-panel p-6 rounded-2xl text-center glass-panel-hover box-glow-hover">
      <div className="text-3xl md:text-4xl font-black text-primary mb-2">{number}</div>
      <div className="text-sm text-muted-foreground font-medium">{label}</div>
    </div>
  );
}

function TimelineItem({ title, company, date, description }: { title: string, company: string, date: string, description: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="relative"
    >
      <div className="absolute -left-[41px] top-1.5 w-4 h-4 rounded-full bg-background border-2 border-primary z-10"></div>
      <div className="mb-1 text-sm text-primary font-medium">{date}</div>
      <h4 className="text-xl font-bold text-foreground">{title}</h4>
      <div className="text-secondary font-medium mb-3">{company}</div>
      <p className="text-muted-foreground leading-relaxed text-sm">{description}</p>
    </motion.div>
  );
}

function SkillCard({ name, level, delay }: { name: string, level: number, delay: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      className="glass-panel p-6 rounded-2xl flex flex-col items-center justify-center gap-4 glass-panel-hover group"
    >
      <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center bg-background/50 group-hover:border-primary/50 group-hover:text-primary transition-colors">
        {/* Placeholder for icon, using name initial */}
        <span className="font-bold text-xl">{name.charAt(0)}</span>
      </div>
      <div className="text-center w-full">
        <div className="font-medium mb-2">{name}</div>
        <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: `${level}%` }}
            viewport={{ once: true }}
            transition={{ delay: delay + 0.3, duration: 1, ease: "easeOut" }}
            className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
          />
        </div>
      </div>
    </motion.div>
  );
}

function ContactItem({ icon, title, value }: { icon: React.ReactNode, title: string, value: string }) {
  return (
    <div className="flex items-center gap-4 group">
      <div className="w-12 h-12 rounded-full glass-panel flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
        {icon}
      </div>
      <div>
        <div className="text-sm text-muted-foreground font-medium">{title}</div>
        <div className="font-medium text-foreground">{value}</div>
      </div>
    </div>
  );
}

function SocialButton({ icon, href }: { icon: React.ReactNode, href: string }) {
  return (
    <a 
      href={href}
      className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 hover:shadow-[0_0_15px_hsl(var(--primary)/0.3)] transition-all duration-300"
    >
      {icon}
    </a>
  );
}
