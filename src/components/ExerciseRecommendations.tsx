import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Play, Clock, Zap, Heart, Brain, Dumbbell } from 'lucide-react';
import ExercisePlayer from '@/components/ExercisePlayer';

const ExerciseRecommendations = () => {
  const exercises = [
    {
      id: 1,
      title: 'Morning Yoga Flow',
      description: 'Gentle stretches to start your day with positive energy',
      duration: '15 min',
      difficulty: 'Beginner',
      category: 'Yoga',
      icon: Heart,
      gradient: 'from-pink-500 via-rose-400 to-orange-400',
      benefits: ['Flexibility', 'Mindfulness', 'Energy Boost'],
      youtubeUrl: 'https://www.youtube.com/watch?v=v7AYKMP6rOE'
    },
    {
      id: 2,
      title: 'Stress Relief Cardio',
      description: 'High-energy workout to release tension and boost endorphins',
      duration: '20 min',
      difficulty: 'Intermediate',
      category: 'Cardio',
      icon: Zap,
      gradient: 'from-yellow-400 via-orange-500 to-red-500',
      benefits: ['Stress Relief', 'Endorphins', 'Cardiovascular Health'],
      youtubeUrl: 'https://www.youtube.com/watch?v=ml6cT4AZdqI'
    },
    {
      id: 3,
      title: 'Mindful Strength',
      description: 'Bodyweight exercises with focus on mind-muscle connection',
      duration: '25 min',
      difficulty: 'Intermediate',
      category: 'Strength',
      icon: Dumbbell,
      gradient: 'from-purple-500 via-blue-500 to-teal-500',
      benefits: ['Strength', 'Focus', 'Confidence'],
      youtubeUrl: 'https://www.youtube.com/watch?v=YCMDMaRa548'
    },
    {
      id: 4,
      title: 'Evening Meditation Walk',
      description: 'Slow-paced walking meditation for mental clarity',
      duration: '30 min',
      difficulty: 'Beginner',
      category: 'Meditation',
      icon: Brain,
      gradient: 'from-indigo-500 via-purple-500 to-pink-500',
      benefits: ['Clarity', 'Peace', 'Grounding'],
      youtubeUrl: 'https://www.youtube.com/watch?v=VaoV1PrYft4'
    },
    {
      id: 5,
      title: 'Power Breathing HIIT',
      description: 'High-intensity interval training combined with breathing techniques',
      duration: '12 min',
      difficulty: 'Advanced',
      category: 'HIIT',
      icon: Zap,
      gradient: 'from-red-500 via-pink-500 to-purple-600',
      benefits: ['Intensity', 'Breathing', 'Mental Toughness'],
      youtubeUrl: 'https://www.youtube.com/watch?v=xBBHFN6vEWs'
    },
    {
      id: 6,
      title: 'Gentle Recovery Flow',
      description: 'Restorative movements for recovery and self-care',
      duration: '18 min',
      difficulty: 'Beginner',
      category: 'Recovery',
      icon: Heart,
      gradient: 'from-green-400 via-teal-500 to-blue-500',
      benefits: ['Recovery', 'Self-Care', 'Relaxation'],
      youtubeUrl: 'https://www.youtube.com/watch?v=g_tea8ZNk5A'
    }
  ];

  const [activeExercise, setActiveExercise] = React.useState<typeof exercises[number] | null>(null);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-500';
      case 'Intermediate': return 'bg-yellow-500';
      case 'Advanced': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full mb-6 animate-bounce-gentle">
          <Dumbbell className="w-10 h-10 text-white" />
        </div>
        <h2 className="text-4xl font-bold text-gradient mb-4">Exercise Recommendations</h2>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Personalized workouts designed to boost your mental and physical wellness
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {exercises.map((exercise, index) => (
          <Card 
            key={exercise.id} 
            className="group hover:shadow-2xl transition-all duration-500 hover:scale-105 border-2 border-transparent hover:border-primary/20 overflow-hidden relative"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${exercise.gradient} opacity-5 group-hover:opacity-10 transition-opacity duration-500`} />
            
            <CardHeader className="relative">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 bg-gradient-to-br ${exercise.gradient} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <exercise.icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center gap-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${getDifficultyColor(exercise.difficulty)}`}>
                    {exercise.difficulty}
                  </span>
                </div>
              </div>
              
              <CardTitle className="text-xl font-bold group-hover:text-primary transition-colors duration-300">
                {exercise.title}
              </CardTitle>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {exercise.description}
              </p>
            </CardHeader>

            <CardContent className="relative space-y-4">
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {exercise.duration}
                </div>
                <span className="px-2 py-1 bg-muted rounded-full text-xs font-medium">
                  {exercise.category}
                </span>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold text-sm">Benefits:</h4>
                <div className="flex flex-wrap gap-2">
                  {exercise.benefits.map((benefit, idx) => (
                    <span key={idx} className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">
                      {benefit}
                    </span>
                  ))}
                </div>
              </div>

              <Button 
                className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 shadow-lg hover:shadow-xl"
                variant="outline"
                onClick={() => window.open(exercise.youtubeUrl, '_blank')}
              >
                <Play className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform duration-300" />
                Start Exercise
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="text-center">
        <Button size="lg" className="btn-hero hover-lift">
          <Zap className="w-5 h-5 mr-2" />
          Get Personalized Plan
        </Button>
      </div>

      <ExercisePlayer
        exercise={activeExercise}
        open={!!activeExercise}
        onOpenChange={(open) => {
          if (!open) setActiveExercise(null);
        }}
      />
    </div>
  );
};

export default ExerciseRecommendations;