import React, { useState, useEffect } from 'react';
import { Sparkles, RefreshCw, TrendingUp } from 'lucide-react';

const inspirationalQuotes = [
  {
    text: "You are stronger than you think and more resilient than you know.",
    author: "Mental Health Wisdom"
  },
  {
    text: "Healing is not about changing yourself, but about accepting who you are.",
    author: "Mindfulness Guide"
  },
  {
    text: "Every small step forward is a victory worth celebrating.",
    author: "Recovery Journey"
  },
  {
    text: "Your mental health journey is unique and valid.",
    author: "Self-Care Reminder"
  },
  {
    text: "It's okay to not be okay. It's brave to ask for help.",
    author: "Wellness Wisdom"
  }
];

export const DailyQuote = () => {
  const [currentQuote, setCurrentQuote] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % inspirationalQuotes.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const nextQuote = () => {
    setCurrentQuote((prev) => (prev + 1) % inspirationalQuotes.length);
  };

  return (
    <div className={`card-interactive max-w-2xl mx-auto text-center transition-all duration-1000 ${
      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
    }`}>
      <div className="mb-6">
        <div className="w-16 h-16 bg-animated rounded-full flex items-center justify-center mx-auto mb-4 animate-rotate-slow">
          <Sparkles className="w-8 h-8 text-white" />
        </div>
        <h3 className="text-xl font-semibold text-gradient mb-2">Daily Inspiration</h3>
      </div>

      <div className="relative min-h-[120px] flex items-center justify-center">
        <div className="text-center animate-fade-in">
          <blockquote className="text-lg md:text-xl italic text-foreground/90 mb-4 leading-relaxed">
            "{inspirationalQuotes[currentQuote].text}"
          </blockquote>
          <cite className="text-muted-foreground font-medium">
            — {inspirationalQuotes[currentQuote].author}
          </cite>
        </div>
      </div>

      <div className="flex justify-center items-center gap-4 mt-6">
        <button
          onClick={nextQuote}
          className="btn-soft flex items-center gap-2 hover-glow"
        >
          <RefreshCw className="w-4 h-4" />
          New Quote
        </button>
        
        <div className="flex gap-2">
          {inspirationalQuotes.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentQuote 
                  ? 'bg-primary scale-125' 
                  : 'bg-muted-foreground/30'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};