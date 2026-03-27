import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Play, Pause, RotateCcw, Settings, Volume2 } from 'lucide-react';

const breathingPatterns = [
  { name: '4-7-8 Relaxation', inhale: 4, hold: 7, exhale: 8, cycles: 4 },
  { name: '4-4-6 Balance', inhale: 4, hold: 4, exhale: 6, cycles: 6 },
  { name: '6-2-6 Energy', inhale: 6, hold: 2, exhale: 6, cycles: 5 },
  { name: '3-3-3 Quick Calm', inhale: 3, hold: 3, exhale: 3, cycles: 8 },
];

export const AdvancedBreathing = () => {
  const [selectedPattern, setSelectedPattern] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale');
  const [countdown, setCountdown] = useState(4);
  const [cycle, setCycle] = useState(0);
  const [showSettings, setShowSettings] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const currentPattern = breathingPatterns[selectedPattern];

  const phases = {
    inhale: { duration: currentPattern.inhale, text: 'Breathe in slowly...', instruction: 'Fill your lungs completely' },
    hold: { duration: currentPattern.hold, text: 'Hold gently...', instruction: 'Keep your breath steady' },
    exhale: { duration: currentPattern.exhale, text: 'Breathe out slowly...', instruction: 'Release all tension' },
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isActive) {
      interval = setInterval(() => {
        setCountdown((prev) => {
          if (prev > 1) {
            return prev - 1;
          } else {
            // Move to next phase
            if (phase === 'inhale') {
              setPhase('hold');
              return phases.hold.duration;
            } else if (phase === 'hold') {
              setPhase('exhale');
              return phases.exhale.duration;
            } else {
              setPhase('inhale');
              setCycle(c => {
                const newCycle = c + 1;
                if (newCycle >= currentPattern.cycles) {
                  setIsActive(false);
                  return 0;
                }
                return newCycle;
              });
              return phases.inhale.duration;
            }
          }
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isActive, phase, currentPattern]);

  const toggleBreathing = () => {
    setIsActive(!isActive);
  };

  const resetBreathing = () => {
    setIsActive(false);
    setPhase('inhale');
    setCountdown(currentPattern.inhale);
    setCycle(0);
  };

  const changePattern = (patternIndex: number) => {
    setSelectedPattern(patternIndex);
    resetBreathing();
    setCountdown(breathingPatterns[patternIndex].inhale);
  };

  const getCircleScale = () => {
    const baseScale = 'scale-100';
    if (phase === 'inhale') return 'scale-150';
    if (phase === 'hold') return 'scale-150';
    return baseScale;
  };

  const getPhaseColor = () => {
    switch (phase) {
      case 'inhale': return 'from-blue-500 to-cyan-500';
      case 'hold': return 'from-purple-500 to-indigo-500';
      case 'exhale': return 'from-green-500 to-teal-500';
      default: return 'from-blue-500 to-cyan-500';
    }
  };

  return (
    <div className="card-glow max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-gradient mb-2">Advanced Breathing Studio</h3>
        <p className="text-muted-foreground">Personalized breathing patterns for every mood</p>
      </div>

      {/* Pattern Selection */}
      {!isActive && (
        <div className="mb-8 animate-fade-in">
          <h4 className="font-semibold mb-4 text-center">Choose Your Breathing Pattern</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {breathingPatterns.map((pattern, index) => (
              <button
                key={index}
                onClick={() => changePattern(index)}
                className={`p-4 rounded-2xl text-left transition-all duration-300 border-2 hover-tilt ${
                  selectedPattern === index
                    ? 'border-primary bg-primary/10 shadow-glow'
                    : 'border-border/30 bg-muted/30 hover:border-primary/50'
                }`}
              >
                <div className="font-medium text-sm mb-1">{pattern.name}</div>
                <div className="text-xs text-muted-foreground">
                  {pattern.inhale}-{pattern.hold}-{pattern.exhale} • {pattern.cycles} cycles
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Breathing Circle */}
      <div className="relative mb-8">
        <div className="flex justify-center">
          <div className={`breathing-circle-large bg-gradient-to-r ${getPhaseColor()} ${getCircleScale()} transition-all duration-1000 ease-in-out flex items-center justify-center relative overflow-hidden`}>
            {/* Animated ring */}
            <div className="absolute inset-4 border-4 border-white/30 rounded-full animate-pulse-soft"></div>
            
            <div className="text-white text-center z-10">
              <div className="text-4xl font-bold mb-2">{countdown}</div>
              <div className="text-sm opacity-90 mb-1">{phases[phase].text}</div>
              <div className="text-xs opacity-70">{phases[phase].instruction}</div>
            </div>
          </div>
        </div>

        {/* Phase Indicator */}
        <div className="flex justify-center mt-6 gap-4">
          {(['inhale', 'hold', 'exhale'] as const).map((phaseType) => (
            <div
              key={phaseType}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-300 ${
                phase === phaseType
                  ? 'bg-primary text-primary-foreground shadow-glow scale-110'
                  : 'bg-muted/50 text-muted-foreground'
              }`}
            >
              {phaseType.charAt(0).toUpperCase() + phaseType.slice(1)}
            </div>
          ))}
        </div>
      </div>

      {/* Progress */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-muted-foreground">Progress</span>
          <span className="text-sm font-medium">
            {cycle}/{currentPattern.cycles} cycles
          </span>
        </div>
        <div className="w-full bg-muted/50 rounded-full h-2 overflow-hidden">
          <div 
            className="h-full bg-primary-gradient transition-all duration-300 animate-glow"
            style={{ width: `${(cycle / currentPattern.cycles) * 100}%` }}
          />
        </div>
      </div>

      {/* Controls */}
      <div className="flex gap-4 justify-center items-center">
        <Button
          onClick={toggleBreathing}
          className="btn-hero flex items-center gap-2"
          disabled={cycle >= currentPattern.cycles}
        >
          {isActive ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
          {isActive ? 'Pause' : 'Start Session'}
        </Button>
        
        <Button
          onClick={resetBreathing}
          variant="outline"
          className="btn-soft flex items-center gap-2"
        >
          <RotateCcw className="w-4 h-4" />
          Reset
        </Button>

        <Button
          onClick={() => setSoundEnabled(!soundEnabled)}
          variant="ghost"
          className={`btn-ghost flex items-center gap-2 ${soundEnabled ? 'text-primary' : 'text-muted-foreground'}`}
        >
          <Volume2 className="w-4 h-4" />
        </Button>
      </div>

      {/* Completion Message */}
      {cycle >= currentPattern.cycles && !isActive && (
        <div className="mt-6 text-center animate-fade-in">
          <div className="p-6 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-2xl border border-green-500/30">
            <h4 className="font-semibold text-gradient mb-2">Session Complete! 🌟</h4>
            <p className="text-sm text-muted-foreground">
              You've completed {currentPattern.cycles} cycles of {currentPattern.name}. 
              Take a moment to notice how you feel.
            </p>
            <Button 
              onClick={resetBreathing}
              className="btn-soft mt-3"
            >
              Start New Session
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};