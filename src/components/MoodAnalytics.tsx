import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { TrendingUp, Calendar, Target, Award } from 'lucide-react';

interface MoodEntry {
  date: string;
  mood: number;
  note?: string;
}

export const MoodAnalytics = () => {
  const [moodHistory, setMoodHistory] = useState<MoodEntry[]>([
    { date: '2024-01-01', mood: 4, note: 'Great start to the year!' },
    { date: '2024-01-02', mood: 3, note: 'Feeling okay' },
    { date: '2024-01-03', mood: 5, note: 'Amazing day!' },
    { date: '2024-01-04', mood: 2, note: 'Tough day' },
    { date: '2024-01-05', mood: 4, note: 'Better today' },
    { date: '2024-01-06', mood: 3, note: 'Steady' },
    { date: '2024-01-07', mood: 4, note: 'Good vibes' },
  ]);

  const [currentStreak, setCurrentStreak] = useState(7);
  const [averageMood, setAverageMood] = useState(3.6);
  const [improvement, setImprovement] = useState(12);

  const getMoodColor = (mood: number) => {
    const colors = [
      'bg-red-400', 'bg-orange-400', 'bg-yellow-400', 'bg-blue-400', 'bg-green-400'
    ];
    return colors[mood - 1] || 'bg-gray-400';
  };

  const getMoodEmoji = (mood: number) => {
    const emojis = ['😢', '😟', '😐', '🙂', '😊'];
    return emojis[mood - 1] || '😐';
  };

  return (
    <div className="card-glow max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-gradient mb-2">Your Wellness Journey</h3>
        <p className="text-muted-foreground">Track your progress and celebrate your growth</p>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="card-soft text-center hover-lift">
          <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-3 animate-bounce-gentle">
            <Calendar className="w-6 h-6 text-white" />
          </div>
          <div className="text-2xl font-bold text-gradient mb-1">{currentStreak}</div>
          <div className="text-sm text-muted-foreground">Day Streak</div>
        </div>

        <div className="card-soft text-center hover-lift">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-3 animate-pulse-soft">
            <Target className="w-6 h-6 text-white" />
          </div>
          <div className="text-2xl font-bold text-gradient mb-1">{averageMood.toFixed(1)}</div>
          <div className="text-sm text-muted-foreground">Average Mood</div>
        </div>

        <div className="card-soft text-center hover-lift">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-3 animate-glow">
            <TrendingUp className="w-6 h-6 text-white" />
          </div>
          <div className="text-2xl font-bold text-gradient mb-1">+{improvement}%</div>
          <div className="text-sm text-muted-foreground">This Week</div>
        </div>
      </div>

      {/* Mood Chart */}
      <div className="card-soft mb-6">
        <h4 className="font-semibold mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-primary" />
          Weekly Mood Trend
        </h4>
        
        <div className="space-y-3">
          {moodHistory.slice(-7).map((entry, index) => (
            <div 
              key={entry.date} 
              className="flex items-center gap-4 p-3 rounded-xl hover:bg-muted/30 transition-all duration-300 hover-tilt"
            >
              <div className="text-2xl animate-float" style={{ animationDelay: `${index * 0.1}s` }}>
                {getMoodEmoji(entry.mood)}
              </div>
              
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1">
                  <span className="text-sm text-muted-foreground">
                    {new Date(entry.date).toLocaleDateString('en-US', { 
                      weekday: 'short', 
                      month: 'short', 
                      day: 'numeric' 
                    })}
                  </span>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <div
                        key={star}
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${
                          star <= entry.mood 
                            ? getMoodColor(entry.mood) + ' scale-110' 
                            : 'bg-muted-foreground/20'
                        }`}
                      />
                    ))}
                  </div>
                </div>
                {entry.note && (
                  <p className="text-sm text-muted-foreground italic">{entry.note}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Achievement Badge */}
      <div className="text-center">
        <div className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-yellow-400/20 to-orange-400/20 rounded-full border border-yellow-400/30 animate-glow">
          <Award className="w-5 h-5 text-yellow-600 animate-bounce-gentle" />
          <span className="text-sm font-medium">7-Day Consistency Champion! 🎉</span>
        </div>
      </div>
    </div>
  );
};