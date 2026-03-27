import React, { useEffect, useRef, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Music, Play, Pause, Heart, Clock, Star } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

const MusicRecommendations = () => {
  const [selectedGenre, setSelectedGenre] = useState('all');

  const genres = [
    { id: 'all', name: 'All Genres' },
    { id: 'meditation', name: 'Meditation' },
    { id: 'nature', name: 'Nature Sounds' },
    { id: 'ambient', name: 'Ambient' },
    { id: 'classical', name: 'Classical' },
    { id: 'binaural', name: 'Binaural Beats' },
  ];

  const musicTracks = [
    {
      id: 1,
      title: 'Ocean Waves Serenity',
      artist: 'Nature Sounds Collective',
      duration: '30:00',
      genre: 'nature',
      mood: 'Calming',
      rating: 4.8,
      benefits: ['Reduces anxiety', 'Improves sleep', 'Enhances focus'],
      description: 'Gentle ocean waves recorded at dawn, perfect for meditation and relaxation.',
      youtubeUrl: 'https://www.youtube.com/watch?v=0EqSXDwTq6U',
    },
    {
      id: 2,
      title: 'Forest Rain Meditation',
      artist: 'Peaceful Moments',
      duration: '45:00',
      genre: 'meditation',
      mood: 'Peaceful',
      rating: 4.9,
      benefits: ['Stress relief', 'Mental clarity', 'Deep relaxation'],
      description: 'Soft rainfall in a lush forest, ideal for mindfulness practice.',
      youtubeUrl: 'https://www.youtube.com/watch?v=nDq6TstdEi8',
    },
    {
      id: 3,
      title: 'Tibetan Singing Bowls',
      artist: 'Sacred Sound Healers',
      duration: '25:00',
      genre: 'meditation',
      mood: 'Spiritual',
      rating: 4.7,
      benefits: ['Chakra alignment', 'Energy cleansing', 'Inner peace'],
      description: 'Traditional Tibetan singing bowls for deep meditation and healing.',
      youtubeUrl: 'https://www.youtube.com/watch?v=3eYGOJwwGJ8',
    },
    {
      id: 4,
      title: 'Alpha Wave Focus',
      artist: 'Brainwave Research',
      duration: '60:00',
      genre: 'binaural',
      mood: 'Focused',
      rating: 4.6,
      benefits: ['Enhanced concentration', 'Mental clarity', 'Productivity boost'],
      description: 'Scientifically designed alpha waves to improve cognitive performance.',
      youtubeUrl: 'https://www.youtube.com/watch?v=WPni755-Krg',
    },
    {
      id: 5,
      title: 'Moonlight Sonata (Peaceful Mix)',
      artist: 'Beethoven Reimagined',
      duration: '15:00',
      genre: 'classical',
      mood: 'Contemplative',
      rating: 4.8,
      benefits: ['Emotional healing', 'Artistic inspiration', 'Inner reflection'],
      description: 'A gentle, modern interpretation of the classical masterpiece.',
      youtubeUrl: 'https://www.youtube.com/watch?v=4Tr0otuiQuU',
    },
    {
      id: 6,
      title: 'Crystal Cave Ambience',
      artist: 'Ethereal Soundscapes',
      duration: '40:00',
      genre: 'ambient',
      mood: 'Mystical',
      rating: 4.5,
      benefits: ['Imagination boost', 'Creative flow', 'Spiritual connection'],
      description: 'Immersive crystal cave sounds with subtle harmonic resonance.',
      youtubeUrl: 'https://www.youtube.com/watch?v=1ZYbU82GVz4',
    },
  ];
  const trackSrcMap: Record<number, string> = {
    1: '/audio/track1.mp3',
    2: '/audio/track2.mp3',
    3: '/audio/track3.mp3',
    4: '/audio/track4.mp3',
    5: '/audio/track5.mp3',
    6: '/audio/track6.mp3',
  };

  const [favorites, setFavorites] = useState<number[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('likedTracks') || '[]');
    } catch {
      return [];
    }
  });
  useEffect(() => {
    localStorage.setItem('likedTracks', JSON.stringify(favorites));
  }, [favorites]);

  const [currentId, setCurrentId] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const favoriteTracks = musicTracks.filter((t) => favorites.includes(t.id));

  const filteredTracks = selectedGenre === 'all' 
    ? musicTracks 
    : musicTracks.filter(track => track.genre === selectedGenre);

  const togglePlay = (id: number) => {
    if (currentId !== id) {
      setCurrentId(id);
      setIsPlaying(true);
      return;
    }
    if (isPlaying) {
      audioRef.current?.pause();
      setIsPlaying(false);
    } else {
      audioRef.current?.play().catch(() => setIsPlaying(false));
      setIsPlaying(true);
    }
  };

  useEffect(() => {
    if (!audioRef.current) return;
    if (currentId == null) {
      audioRef.current.pause();
      setIsPlaying(false);
      return;
    }
    const src = trackSrcMap[currentId];
    if (!src) return;
    const absolute = new URL(src, window.location.origin).toString();
    if (audioRef.current.src !== absolute) {
      audioRef.current.src = src;
    }
    if (isPlaying) {
      audioRef.current.play().catch(() => setIsPlaying(false));
    }
  }, [currentId, isPlaying]);

  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    const onEnded = () => setIsPlaying(false);
    a.addEventListener('ended', onEnded);
    return () => a.removeEventListener('ended', onEnded);
  }, []);

  const toggleFavorite = (id: number) => {
    setFavorites((prev) => {
      if (prev.includes(id)) {
        toast({ description: 'Removed from favorites' });
        return prev.filter((x) => x !== id);
      }
      toast({ description: 'Added to favorites' });
      return [...prev, id];
    });
  };

  const isFavorite = (id: number) => favorites.includes(id);

  const getMoodColor = (mood: string) => {
    const colors = {
      'Calming': 'bg-blue-100 text-blue-800',
      'Peaceful': 'bg-green-100 text-green-800',
      'Spiritual': 'bg-purple-100 text-purple-800',
      'Focused': 'bg-orange-100 text-orange-800',
      'Contemplative': 'bg-indigo-100 text-indigo-800',
      'Mystical': 'bg-pink-100 text-pink-800',
    };
    return colors[mood as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-3">
          <Music className="h-8 w-8 text-primary" />
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            Music Therapy
          </h1>
        </div>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Discover healing sounds and therapeutic music designed to enhance your mental wellbeing
        </p>
      </div>

      {/* Genre Filter */}
      <div className="flex flex-wrap gap-2 justify-center">
        {genres.map((genre) => (
          <Button
            key={genre.id}
            variant={selectedGenre === genre.id ? 'default' : 'outline'}
            onClick={() => setSelectedGenre(genre.id)}
            className="transition-all duration-200"
          >
            {genre.name}
          </Button>
        ))}
      </div>

      {/* Music Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTracks.map((track) => (
          <Card key={track.id} className="group hover:shadow-lg transition-all duration-300 border-0 bg-card/50 backdrop-blur-sm">
            <CardHeader className="space-y-3">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <CardTitle className="text-lg group-hover:text-primary transition-colors">
                    {track.title}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">{track.artist}</p>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-medium">{track.rating}</span>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getMoodColor(track.mood)}`}>
                  {track.mood}
                </span>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  {track.duration}
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">{track.description}</p>
              
              <div className="space-y-2">
                <h4 className="text-sm font-medium">Benefits:</h4>
                <div className="flex flex-wrap gap-1">
                  {track.benefits.map((benefit, index) => (
                    <span 
                      key={index}
                      className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full"
                    >
                      {benefit}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <Button 
                  className="flex-1"
                  onClick={() => window.open(track.youtubeUrl, '_blank')}
                >
                  <Play className="h-4 w-4 mr-2" />
                  Play Now
                </Button>
                <Button 
                  variant="outline" 
                  size="icon"
                  onClick={() => toggleFavorite(track.id)}
                  className={isFavorite(track.id) ? 'text-red-500' : ''}
                >
                  <Heart className={`h-4 w-4 ${isFavorite(track.id) ? 'fill-current' : ''}`} />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Get Personalized Playlist Button */}
      <div className="text-center pt-8">
        <Button size="lg" className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70">
          <Music className="h-5 w-5 mr-2" />
          Create Personalized Playlist
        </Button>
      </div>
    </div>
  );
};

export default MusicRecommendations;