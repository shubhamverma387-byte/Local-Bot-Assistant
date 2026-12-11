import { ChatInterface } from "@/components/chat-interface";
import { SectionCard } from "@/components/ui/section-card";
import { Zap, ShieldCheck, MessagesSquare, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#eef2f3] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-50/50 via-transparent to-transparent">
      
      {/* Navigation / Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-border/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/30">
              <MessagesSquare size={18} strokeWidth={2.5} />
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-700 font-display">
              BizAI Assistant
            </h1>
          </div>
          <button className="text-sm font-semibold text-muted-foreground hover:text-primary transition-colors">
            Login
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-16">
        
        {/* Hero Section */}
        <div className="text-center space-y-6 max-w-3xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-blue-100 text-blue-700 text-xs font-bold tracking-wide uppercase mb-4 border border-blue-200 shadow-sm">
              New: Auto-Replies 2.0
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-slate-900 leading-tight">
              Never miss a customer question <span className="text-primary">again.</span>
            </h2>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed"
          >
            Instant, intelligent responses for your local business. Save time and boost customer satisfaction with our AI-powered assistant.
          </motion.p>
        </div>

        {/* Feature Grid: Problem & Solution */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10">
          <SectionCard 
            title="The Problem" 
            delay={0.3}
            icon={<Zap className="w-6 h-6" />}
            className="border-red-100 shadow-red-500/5 hover:border-red-200"
          >
            <p className="text-lg">
              Running a local business is <strong>hard work</strong>. You're busy managing operations, staff, and inventory. 
            </p>
            <div className="mt-6 p-4 bg-red-50 rounded-xl border border-red-100 text-red-800 text-sm font-medium">
              Result: 62% of customer inquiries go unanswered or are replied to too late, leading to lost sales.
            </div>
          </SectionCard>

          <SectionCard 
            title="Our Solution" 
            delay={0.4}
            icon={<ShieldCheck className="w-6 h-6" />}
            className="border-blue-100 shadow-blue-500/5 hover:border-blue-200"
          >
            <p className="text-lg">
              An always-on <strong>AI Assistant</strong> that learns your business and replies to customers instantly, 24/7.
            </p>
            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-2 text-sm text-slate-700">
                <div className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center"><ArrowRight size={12} strokeWidth={3} /></div>
                <span>Instant replies to common questions</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-700">
                <div className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center"><ArrowRight size={12} strokeWidth={3} /></div>
                <span>Seamless handover for complex queries</span>
              </div>
            </div>
          </SectionCard>
        </div>

        {/* Live Demo Section */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="grid lg:grid-cols-12 gap-8 items-start pt-10"
        >
          <div className="lg:col-span-5 space-y-6 sticky top-24">
            <h3 className="text-3xl font-display font-bold text-slate-900">
              Try it yourself
            </h3>
            <p className="text-slate-600 text-lg leading-relaxed">
              Experience the power of our AI chat right now. Ask it about store hours, services, or pricing as if you were a customer.
            </p>
            
            <div className="hidden lg:block p-6 bg-white rounded-2xl border border-border/60 shadow-lg mt-8">
              <h4 className="font-semibold text-foreground mb-3">Example queries to try:</h4>
              <ul className="space-y-3">
                {["What are your opening hours?", "Do you offer home delivery?", "Where is your store located?"].map((q, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-muted-foreground p-3 rounded-lg bg-slate-50 border border-slate-100">
                    <span className="w-6 h-6 rounded-full bg-white border border-border flex items-center justify-center text-xs font-bold text-primary shadow-sm">{i + 1}</span>
                    "{q}"
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative">
              {/* Decorative blob */}
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-purple-600 rounded-[20px] opacity-20 blur-xl"></div>
              <ChatInterface />
            </div>
          </div>
        </motion.div>

      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-border/60 mt-20 py-12">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-500 text-sm">
          <p>© 2024 Local Business AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
