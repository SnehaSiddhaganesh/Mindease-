import React, { useState } from 'react';
import { Button } from '@/components/ui/button';

const moods = [
  { emoji: '😊', label: 'Great', color: 'bg-green-100 hover:bg-green-200' },
  { emoji: '🙂', label: 'Good', color: 'bg-blue-100 hover:bg-blue-200' },
  { emoji: '😐', label: 'Okay', color: 'bg-yellow-100 hover:bg-yellow-200' },
  { emoji: '😟', label: 'Low', color: 'bg-orange-100 hover:bg-orange-200' },
  { emoji: '😢', label: 'Down', color: 'bg-red-100 hover:bg-red-200' },
];

export const MoodTracker = () => {
  const [selectedMood, setSelectedMood] = useState<number | null>(null);
  const [note, setNote] = useState('');

  const saveMood = () => {
    if (selectedMood !== null) {
      // Save mood logic here
      alert(`Mood saved: ${moods[selectedMood].label} 💙`);
      setSelectedMood(null);
      setNote('');
    }
  };

  return (
    <div className="card-soft max-w-lg mx-auto">
      <div className="text-center mb-6">
        <h3 className="text-xl font-semibold text-gradient mb-2">How are you feeling?</h3>
        <p className="text-muted-foreground">Track your emotional journey</p>
      </div>

      <div className="grid grid-cols-5 gap-3 mb-6">
        {moods.map((mood, index) => (
          <button
            key={index}
            onClick={() => setSelectedMood(index)}
            className={`p-4 rounded-2xl transition-all duration-300 hover:scale-110 ${
              selectedMood === index 
                ? 'bg-primary/20 ring-2 ring-primary scale-110' 
                : 'bg-muted/30 hover:bg-muted/50'
            }`}
          >
            <div className="text-3xl mb-1">{mood.emoji}</div>
            <div className="text-xs font-medium text-muted-foreground">{mood.label}</div>
          </button>
        ))}
      </div>

      {selectedMood !== null && (
        <div className="space-y-4 animate-fade-in">
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="What's on your mind? (optional)"
            className="w-full p-4 rounded-2xl border border-border/50 bg-muted/30 focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
            rows={3}
          />
          <Button
            onClick={saveMood}
            className="btn-hero w-full"
          >
            Save Mood Entry 💙
          </Button>
        </div>
      )}
    </div>
  );
};