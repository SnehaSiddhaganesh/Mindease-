import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ChatInterface } from '@/components/ChatInterface';
import { MoodTracker } from '@/components/MoodTracker';
import { AdvancedBreathing } from '@/components/AdvancedBreathing';
import { DailyQuote } from '@/components/DailyQuote';
import { MoodAnalytics } from '@/components/MoodAnalytics';
import { FloatingParticles } from '@/components/FloatingParticles';
import ExerciseRecommendations from '@/components/ExerciseRecommendations';
import MovieRecommendations from '@/components/MovieRecommendations';
import StressAnalyzer from '@/components/StressAnalyzer';
import { MessageCircle, Heart, Wind, Brain, Sparkles, Menu, BarChart3, Quote, Dumbbell, Film, Music, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import heroImage from '@/assets/hero-meditation.jpg';

const Index = () => {
  const [activeTab, setActiveTab] = useState<'mood' | 'breathing' | 'analytics' | 'quote'>('quote');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const features = [
    {
      icon: MessageCircle,
      title: 'AI Companion',
      description: 'Chat with an empathetic AI that truly listens',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Heart,
      title: 'Mood Tracking',
      description: 'Monitor your emotional journey with love',
      gradient: 'from-pink-500 to-rose-500',
    },
    {
      icon: Wind,
      title: 'Breathing Exercises',
      description: 'Find calm through guided breathing',
      gradient: 'from-teal-500 to-green-500',
    },
    {
      icon: Brain,
      title: 'Mindfulness Tools',
      description: 'Develop mental wellness habits',
      gradient: 'from-purple-500 to-indigo-500',
    },
  ];

  return (
    <div className="min-h-screen bg-hero relative overflow-hidden">
      {/* Floating Particles */}
      <FloatingParticles />
      
      {/* Navigation */}
      <nav className="bg-card/80 backdrop-blur-xl border-b border-border/30 sticky top-0 z-50 relative">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-animated rounded-full flex items-center justify-center animate-pulse-soft">
              <Heart className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gradient text-glow">MindEase</h1>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <Link to="/exercise" className="btn-hero-small">Exercise</Link>
            <Link to="/music" className="btn-hero-small">Music</Link>
            <Link to="/movies" className="btn-hero-small">Movies</Link>
            <Link to="/about" className="btn-hero-small">About</Link>
            <Link to="/support" className="btn-hero-small">Support</Link>
            <Link to="/auth" className="btn-soft">Get Started</Link>
          </div>
          <div className="md:hidden flex items-center gap-2">
            <Link to="/auth" className="px-3 py-1.5 text-xs font-medium rounded-lg bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-colors">
              Login
            </Link>
            <Link to="/auth" className="px-3 py-1.5 text-xs font-medium rounded-lg bg-secondary text-secondary-foreground border border-border/30 hover:bg-secondary/80 transition-colors">
              Sign Up
            </Link>
            <Button 
              variant="ghost" 
              className="relative z-50 ml-1" 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden">
          <div className="absolute top-16 right-4 bg-card/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-border/30 p-6 min-w-[280px] animate-scale-in">
            <div className="space-y-4">
              <div className="text-center mb-6">
                <h3 className="text-xl font-bold text-gradient">Wellness Menu</h3>
                <p className="text-sm text-muted-foreground">Explore all features</p>
              </div>
              
              <div className="grid gap-3">
                <Link 
                  to="/exercise"
                  className="flex items-center gap-3 p-4 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-lg transition-all duration-300 hover:scale-105"
                >
                  <Dumbbell className="w-5 h-5" />
                  <span className="font-medium">Exercise Hub</span>
                </Link>
                
                <Link 
                  to="/music"
                  className="flex items-center gap-3 p-4 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 text-white hover:shadow-lg transition-all duration-300 hover:scale-105"
                >
                  <Music className="w-5 h-5" />
                  <span className="font-medium">Music Therapy</span>
                </Link>
                
                <Link 
                  to="/movies"
                  className="flex items-center gap-3 p-4 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white hover:shadow-lg transition-all duration-300 hover:scale-105"
                >
                  <Film className="w-5 h-5" />
                  <span className="font-medium">Movie Therapy</span>
                </Link>
                
                <Link 
                  to="/chat"
                  className="flex items-center gap-3 p-4 rounded-xl bg-gradient-to-r from-green-500 to-teal-500 text-white hover:shadow-lg transition-all duration-300 hover:scale-105"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span className="font-medium">AI Companion</span>
                </Link>
                  
                <button
                  onClick={() => {
                    setActiveTab('mood');
                    setIsMenuOpen(false);
                  }}
                  className="flex items-center gap-3 p-4 rounded-xl bg-gradient-to-r from-rose-500 to-pink-500 text-white hover:shadow-lg transition-all duration-300 hover:scale-105"
                >
                  <Heart className="w-5 h-5" />
                  <span className="font-medium">Mood Tracker</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative py-20 px-4 text-center overflow-hidden z-10">
        <div className="absolute inset-0 opacity-30">
          <img 
            src={heroImage} 
            alt="Peaceful meditation scene" 
            className="w-full h-full object-cover animate-scale-breath"
          />
        </div>
        <div className="relative max-w-4xl mx-auto z-10">
          <div className="mb-8">
            <Sparkles className="w-16 h-16 text-primary mx-auto mb-6 animate-float animate-glow" />
            <h2 className="text-6xl md:text-8xl font-bold text-gradient mb-8 leading-tight text-glow">
              Your AI Mental
              <br />
              <span className="text-gradient-secondary animate-pulse-soft">Wellness Companion</span>
            </h2>
            <p className="text-xl md:text-3xl text-muted-foreground max-w-3xl mx-auto leading-relaxed backdrop-glass rounded-2xl p-6">
              Find peace, reduce stress, and feel supported through safe, empathetic conversations with MindEase AI ✨
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
            <button 
              className="btn-hero hover-lift"
              onClick={() => document.getElementById('stress-analyzer')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Start Your Journey 💙
            </button>
            <Link to="/learn-more" className="btn-soft hover-glow">
              Learn More 🌟
            </Link>
          </div>

          {/* Stress Analysis Section - Auto Camera */}
          <div id="stress-analyzer" className="mb-16">
            <StressAnalyzer />
          </div>

          {/* Feature Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="card-interactive group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${feature.gradient} rounded-3xl flex items-center justify-center mb-6 group-hover:scale-125 group-hover:rotate-12 transition-all duration-500 animate-glow`}>
                  <feature.icon className="w-8 h-8 text-white animate-bounce-gentle" />
                </div>
                <h3 className="font-bold text-lg mb-3 text-gradient">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Tools Section */}
      <section className="py-20 px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <Brain className="w-16 h-16 text-primary mx-auto mb-6 animate-rotate-slow" />
            <h3 className="text-4xl md:text-5xl font-bold text-gradient mb-6 text-glow">Experience Wellness Tools</h3>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Discover the calm and support you deserve with our interactive wellness suite
            </p>
          </div>

          {/* Tab Navigation */}
          <div className="flex justify-center mb-12 overflow-x-auto">
           <div className="backdrop-glass rounded-full p-3 flex gap-2 border border-white/20 shadow-glow min-w-max">
              <button
                onClick={() => setActiveTab('quote')}
                className={`px-6 py-3 rounded-full transition-all duration-500 flex items-center gap-2 font-medium text-sm ${
                  activeTab === 'quote' 
                    ? 'bg-primary text-primary-foreground shadow-glow scale-110' 
                    : 'text-muted-foreground hover:text-foreground hover:bg-white/10 hover:scale-105'
                }`}
              >
                <Quote className="w-4 h-4" />
                Quote
              </button>
              
              
              
              <Link 
                to="/chat"
                className="px-6 py-3 rounded-full transition-all duration-500 flex items-center gap-2 font-medium text-sm text-muted-foreground hover:text-foreground hover:bg-white/10 hover:scale-105"
              >
                <MessageCircle className="w-4 h-4" />
                AI Chat
              </Link>
              
              <button
                onClick={() => setActiveTab('mood')}
                className={`px-6 py-3 rounded-full transition-all duration-500 flex items-center gap-2 font-medium text-sm ${
                  activeTab === 'mood' 
                    ? 'bg-primary text-primary-foreground shadow-glow scale-110' 
                    : 'text-muted-foreground hover:text-foreground hover:bg-white/10 hover:scale-105'
                }`}
              >
                <Heart className="w-4 h-4" />
                Mood
              </button>
              <button
                onClick={() => setActiveTab('breathing')}
                className={`px-6 py-3 rounded-full transition-all duration-500 flex items-center gap-2 font-medium text-sm ${
                  activeTab === 'breathing' 
                    ? 'bg-primary text-primary-foreground shadow-glow scale-110' 
                    : 'text-muted-foreground hover:text-foreground hover:bg-white/10 hover:scale-105'
                }`}
              >
                <Wind className="w-4 h-4" />
                Breathing
              </button>
              <button
                onClick={() => setActiveTab('analytics')}
                className={`px-6 py-3 rounded-full transition-all duration-500 flex items-center gap-2 font-medium text-sm ${
                  activeTab === 'analytics' 
                    ? 'bg-primary text-primary-foreground shadow-glow scale-110' 
                    : 'text-muted-foreground hover:text-foreground hover:bg-white/10 hover:scale-105'
                }`}
              >
                <BarChart3 className="w-4 h-4" />
                Analytics
              </button>
            </div>
          </div>

          {/* Tab Content */}
          <div className="animate-fade-in">
            {activeTab === 'quote' && <DailyQuote />}
            {activeTab === 'mood' && <MoodTracker />}
            {activeTab === 'breathing' && <AdvancedBreathing />}
            {activeTab === 'analytics' && <MoodAnalytics />}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card/80 backdrop-blur-xl border-t border-border/30 py-16 px-4 relative z-10">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-12 h-12 bg-animated rounded-full flex items-center justify-center animate-glow">
              <Heart className="w-6 h-6 text-white animate-bounce-gentle" />
            </div>
            <span className="text-3xl font-bold text-gradient text-glow">MindEase</span>
          </div>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Your mental wellness matters. You're not alone on this journey. 💙✨
          </p>
          <div className="flex justify-center gap-8 text-muted-foreground mb-8">
            <a href="#" className="hover:text-primary transition-all duration-300 hover:scale-110 hover-glow font-medium">Privacy</a>
            <a href="#" className="hover:text-primary transition-all duration-300 hover:scale-110 hover-glow font-medium">Terms</a>
            <a href="#" className="hover:text-primary transition-all duration-300 hover:scale-110 hover-glow font-medium">Support</a>
          </div>
          <div className="text-sm text-muted-foreground/70">
            Made with 💙 for your mental wellness journey
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
