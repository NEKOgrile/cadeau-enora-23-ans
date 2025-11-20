import React, { useState } from 'react';
import { generateRomanticMessage } from '../services/geminiService';
import { Sparkles, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

export const PoemGenerator: React.FC = () => {
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    const msg = await generateRomanticMessage();
    setMessage(msg);
    setLoading(false);
  };

  return (
    <div className="mt-8 w-full max-w-md mx-auto">
      {!message && (
        <motion.button
          onClick={handleGenerate}
          disabled={loading}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-full py-3 px-6 bg-gradient-to-r from-rose-400 to-pink-500 text-white rounded-full font-sans font-bold shadow-lg flex items-center justify-center gap-2 disabled:opacity-70"
        >
          {loading ? (
            <Sparkles className="animate-spin" size={20} />
          ) : (
            <Sparkles size={20} />
          )}
          {loading ? "L'IA écrit pour toi..." : "Message Spécial IA"}
        </motion.button>
      )}

      {message && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/60 backdrop-blur-md p-6 rounded-2xl border border-rose-200 shadow-inner mt-4 relative"
        >
          <Heart className="absolute -top-3 -right-3 text-rose-500 fill-rose-500 animate-bounce" size={24} />
          <p className="font-script text-xl sm:text-2xl text-rose-800 leading-relaxed text-center">
            "{message}"
          </p>
          <button 
            onClick={handleGenerate} 
            className="text-xs text-rose-400 mt-4 underline w-full text-center hover:text-rose-600"
          >
            Un autre message ?
          </button>
        </motion.div>
      )}
    </div>
  );
};