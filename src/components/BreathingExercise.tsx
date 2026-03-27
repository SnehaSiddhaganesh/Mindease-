import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Play, Pause, RotateCcw } from 'lucide-react';

export const BreathingExercise = () => {
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale');
  const [countdown, setCountdown] = useState(4);
  const [cycle, setCycle] = useState(0);

  const phases = {
    inhale: { duration: 4, text: 'Breathe in...' },
    hold: { duration: 4, text: 'Hold...' },
    exhale: { duration: 6, text: 'Breathe out...' },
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
              setCycle(c => c + 1);
              return phases.inhale.duration;
            }
          }
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isActive, phase]);

  const toggleBreathing = () => {
    setIsActive(!isActive);
  };

  const resetBreathing = () => {
    setIsActive(false);
    setPhase('inhale');
    setCountdown(4);
    setCycle(0);
  };

  const getCircleScale = () => {
    if (phase === 'inhale') return 'scale-150';
    if (phase === 'hold') return 'scale-150';
    return 'scale-100';
  };

  return (
    <div className="card-soft max-w-md mx-auto text-center">
      <h3 className="text-xl font-semibold text-gradient mb-2">Guided Breathing</h3>
      <p className="text-muted-foreground mb-8">Find your calm with 4-4-6 breathing</p>

      <div className="relative mb-8">
        <div className={`w-32 h-32 mx-auto rounded-full bg-primary-gradient ${getCircleScale()} transition-transform duration-1000 ease-in-out flex items-center justify-center animate-glow`}>
          <div className="text-white">
            <div className="text-3xl font-bold">{countdown}</div>
            <div className="text-sm opacity-90">{phases[phase].text}</div>
          </div>
        </div>
      </div>

      <div className="mb-6">
        <p className="text-sm text-muted-foreground">Cycle: {cycle}</p>
      </div>

      <div className="flex gap-3 justify-center">
        <Button
          onClick={toggleBreathing}
          className="btn-hero flex items-center gap-2"
        >
          {isActive ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          {isActive ? 'Pause' : 'Start'}
        </Button>
        
        <Button
          onClick={resetBreathing}
          variant="outline"
          className="btn-soft flex items-center gap-2"
        >
          <RotateCcw className="w-4 h-4" />
          Reset
        </Button>
      </div>
    </div>
  );
};