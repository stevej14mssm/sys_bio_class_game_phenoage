import React from 'react';
import { motion } from 'framer-motion';
import { cn } from "@/lib/utils";

const iconColors = {
  blood: "from-red-400 to-rose-500",
  kidney: "from-amber-400 to-orange-500",
  liver: "from-emerald-400 to-green-500",
  immune: "from-purple-400 to-violet-500",
  metabolic: "from-blue-400 to-cyan-500"
};

export default function BiomarkerCard({ biomarker, index, isExpanded, onClick }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -4 }}
      onClick={onClick}
      className={cn(
        "cursor-pointer rounded-2xl border-2 transition-all duration-300 overflow-hidden",
        isExpanded 
          ? "border-teal-400 bg-white shadow-xl shadow-teal-100" 
          : "border-gray-100 bg-white hover:border-teal-200 hover:shadow-lg"
      )}
    >
      <div className="p-5">
        <div className="flex items-start gap-4">
          <div className={cn(
            "w-12 h-12 rounded-xl bg-gradient-to-br flex items-center justify-center text-white text-xl shrink-0",
            iconColors[biomarker.category]
          )}>
            {biomarker.icon}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 text-lg">{biomarker.name}</h3>
            <p className="text-sm text-gray-500">{biomarker.abbreviation}</p>
          </div>
        </div>
        
        <motion.div
          initial={false}
          animate={{ height: isExpanded ? 'auto' : 0, opacity: isExpanded ? 1 : 0 }}
          className="overflow-hidden"
        >
          <div className="pt-4 mt-4 border-t border-gray-100">
            <p className="text-gray-600 text-sm leading-relaxed mb-3">
              {biomarker.description}
            </p>
            <div className="flex items-center gap-2">
              <span className="text-xs px-2 py-1 bg-teal-50 text-teal-700 rounded-full font-medium">
                {biomarker.unit}
              </span>
              <span className="text-xs text-gray-400">
                Normal: {biomarker.normalRange}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}