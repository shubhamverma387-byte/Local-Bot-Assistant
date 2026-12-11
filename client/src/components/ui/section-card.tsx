import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface SectionCardProps {
  title: string;
  children: React.ReactNode;
  delay?: number;
  className?: string;
  icon?: React.ReactNode;
}

export function SectionCard({ title, children, delay = 0, className, icon }: SectionCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className={cn(
        "bg-white rounded-2xl p-6 md:p-8 shadow-lg shadow-black/5 border border-border/50 h-full flex flex-col",
        "hover:shadow-xl hover:border-border/80 transition-all duration-300 hover:-translate-y-1",
        className
      )}
    >
      <div className="flex items-center gap-3 mb-4">
        {icon && (
          <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
            {icon}
          </div>
        )}
        <h3 className="text-xl md:text-2xl font-bold text-foreground">{title}</h3>
      </div>
      <div className="text-muted-foreground leading-relaxed flex-grow">
        {children}
      </div>
    </motion.div>
  );
}
