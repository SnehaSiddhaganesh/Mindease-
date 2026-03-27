import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Play, Star, Heart, Clock, Film, Sparkles } from 'lucide-react';

const MovieRecommendations = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Mindfulness', 'Comedy', 'Nature', 'Inspirational', 'Documentaries'];

  const movies = [
    {
      id: 1,
      title: 'Peaceful Minds',
      description: 'A journey through meditation practices around the world',
      category: 'Mindfulness',
      duration: '87 min',
      rating: 4.8,
      year: 2023,
      mood: 'Calming',
      image: '🧘‍♀️',
      gradient: 'from-blue-400 via-purple-500 to-indigo-600',
      benefits: ['Stress Relief', 'Mindfulness', 'Inner Peace'],
      youtubeUrl: 'https://www.youtube.com/watch?v=inpok4MKVLM'
    },
    {
      id: 2,
      title: 'The Happiness Project',
      description: 'Uplifting comedy about finding joy in everyday moments',
      category: 'Comedy',
      duration: '102 min',
      rating: 4.6,
      year: 2022,
      mood: 'Uplifting',
      image: '😊',
      gradient: 'from-yellow-400 via-orange-500 to-pink-500',
      benefits: ['Mood Boost', 'Laughter', 'Positivity'],
      youtubeUrl: 'https://www.youtube.com/watch?v=nOIVCItlE90'
    },
    {
      id: 3,
      title: 'Wild Spaces',
      description: 'Breathtaking nature documentary with soothing narration',
      category: 'Nature',
      duration: '95 min',
      rating: 4.9,
      year: 2023,
      mood: 'Peaceful',
      image: '🌲',
      gradient: 'from-green-400 via-teal-500 to-blue-600',
      benefits: ['Connection', 'Tranquility', 'Wonder'],
      youtubeUrl: 'https://www.youtube.com/watch?v=uj2dmQruJXs'
    },
    {
      id: 4,
      title: 'Rising Above',
      description: 'Inspirational stories of overcoming mental health challenges',
      category: 'Inspirational',
      duration: '110 min',
      rating: 4.7,
      year: 2023,
      mood: 'Motivating',
      image: '🌟',
      gradient: 'from-purple-500 via-pink-500 to-rose-500',
      benefits: ['Inspiration', 'Hope', 'Resilience'],
      youtubeUrl: 'https://www.youtube.com/watch?v=Lp7E973zozc'
    },
    {
      id: 5,
      title: 'The Science of Calm',
      description: 'Exploring the neuroscience behind relaxation and wellness',
      category: 'Documentaries',
      duration: '78 min',
      rating: 4.5,
      year: 2022,
      mood: 'Educational',
      image: '🧠',
      gradient: 'from-indigo-500 via-blue-500 to-cyan-500',
      benefits: ['Knowledge', 'Understanding', 'Insight'],
      youtubeUrl: 'https://www.youtube.com/watch?v=aAVPDYhW_nw'
    },
    {
      id: 6,
      title: 'Breathe Easy',
      description: 'Gentle comedy about a yoga instructor finding balance',
      category: 'Comedy',
      duration: '93 min',
      rating: 4.4,
      year: 2023,
      mood: 'Light-hearted',
      image: '🌸',
      gradient: 'from-pink-400 via-rose-500 to-purple-500',
      benefits: ['Relaxation', 'Humor', 'Self-Discovery'],
      youtubeUrl: 'https://www.youtube.com/watch?v=4xDzrJKXOOY'
    },
    {
      id: 7,
      title: 'Ocean Meditation',
      description: 'Immersive underwater journey for deep relaxation',
      category: 'Nature',
      duration: '60 min',
      rating: 4.8,
      year: 2023,
      mood: 'Meditative',
      image: '🌊',
      gradient: 'from-blue-500 via-cyan-500 to-teal-500',
      benefits: ['Deep Calm', 'Focus', 'Serenity'],
      youtubeUrl: 'https://www.youtube.com/watch?v=d1E3JOBZt0M'
    },
    {
      id: 8,
      title: 'Mind Over Matter',
      description: 'Documentary about the power of positive thinking',
      category: 'Documentaries',
      duration: '85 min',
      rating: 4.6,
      year: 2022,
      mood: 'Empowering',
      image: '💭',
      gradient: 'from-purple-600 via-indigo-500 to-blue-500',
      benefits: ['Empowerment', 'Mental Strength', 'Growth'],
      youtubeUrl: 'https://www.youtube.com/watch?v=Jyy0ra2WcQQ'
    }
  ];

  const filteredMovies = selectedCategory === 'All' 
    ? movies 
    : movies.filter(movie => movie.category === selectedCategory);

  const getMoodColor = (mood: string) => {
    switch (mood) {
      case 'Calming': return 'bg-blue-500';
      case 'Uplifting': return 'bg-yellow-500';
      case 'Peaceful': return 'bg-green-500';
      case 'Motivating': return 'bg-purple-500';
      case 'Educational': return 'bg-indigo-500';
      case 'Light-hearted': return 'bg-pink-500';
      case 'Meditative': return 'bg-cyan-500';
      case 'Empowering': return 'bg-orange-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full mb-6 animate-pulse-soft">
          <Film className="w-10 h-10 text-white" />
        </div>
        <h2 className="text-4xl font-bold text-gradient mb-4">Movie Recommendations</h2>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Curated films to support your mental wellness journey and boost your mood
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex justify-center">
        <div className="backdrop-glass rounded-full p-2 border border-white/20 shadow-glow">
          <div className="flex gap-2 flex-wrap justify-center">
            {categories.map((category) => (
              <Button
                key={category}
                onClick={() => setSelectedCategory(category)}
                variant={selectedCategory === category ? "default" : "ghost"}
                size="sm"
                className={`rounded-full transition-all duration-300 ${
                  selectedCategory === category 
                    ? 'bg-primary text-primary-foreground shadow-glow scale-105' 
                    : 'hover:bg-white/10 hover:scale-105'
                }`}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredMovies.map((movie, index) => (
          <Card 
            key={movie.id} 
            className="group hover:shadow-2xl transition-all duration-500 hover:scale-105 border-2 border-transparent hover:border-primary/20 overflow-hidden relative"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${movie.gradient} opacity-10 group-hover:opacity-20 transition-opacity duration-500`} />
            
            <CardHeader className="relative text-center">
              <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {movie.image}
              </div>
              
              <CardTitle className="text-lg font-bold group-hover:text-primary transition-colors duration-300 mb-2">
                {movie.title}
              </CardTitle>
              
              <div className="flex items-center justify-center gap-2 mb-3">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-500 fill-current" />
                  <span className="text-sm font-semibold">{movie.rating}</span>
                </div>
                <span className="text-muted-foreground text-sm">({movie.year})</span>
              </div>

              <p className="text-muted-foreground text-sm leading-relaxed">
                {movie.description}
              </p>
            </CardHeader>

            <CardContent className="relative space-y-4">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  {movie.duration}
                </div>
                <Badge 
                  className={`${getMoodColor(movie.mood)} text-white border-0`}
                >
                  {movie.mood}
                </Badge>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold text-sm">Wellness Benefits:</h4>
                <div className="flex flex-wrap gap-1">
                  {movie.benefits.map((benefit, idx) => (
                    <span key={idx} className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">
                      {benefit}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Button 
                  className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 shadow-lg hover:shadow-xl"
                  variant="outline"
                  onClick={() => window.open(movie.youtubeUrl, '_blank')}
                >
                  <Play className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform duration-300" />
                  Watch Now
                </Button>
                
                <Button 
                  variant="ghost" 
                  size="sm"
                  className="w-full text-muted-foreground hover:text-primary"
                >
                  <Heart className="w-4 h-4 mr-2" />
                  Add to Watchlist
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="text-center">
        <Button size="lg" className="btn-hero hover-lift">
          <Sparkles className="w-5 h-5 mr-2" />
          Get More Recommendations
        </Button>
      </div>
    </div>
  );
};

export default MovieRecommendations;