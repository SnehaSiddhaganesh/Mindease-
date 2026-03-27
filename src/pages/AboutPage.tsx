import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Heart, Brain, Wind, Users, Star, Award, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FloatingParticles } from '@/components/FloatingParticles';

const AboutPage = () => {
  const values = [
    {
      icon: Heart,
      title: 'Empathy First',
      description: 'We believe every conversation should be met with understanding and compassion.',
      gradient: 'from-pink-500 to-rose-500',
    },
    {
      icon: Brain,
      title: 'AI-Powered Care',
      description: 'Cutting-edge technology designed to provide personalized mental wellness support.',
      gradient: 'from-purple-500 to-indigo-500',
    },
    {
      icon: Wind,
      title: 'Mindful Approach',
      description: 'Every feature is crafted with mindfulness and mental wellness best practices.',
      gradient: 'from-teal-500 to-green-500',
    },
    {
      icon: Users,
      title: 'Community Focus',
      description: 'Building a supportive community where everyone feels heard and valued.',
      gradient: 'from-blue-500 to-cyan-500',
    },
  ];

  const stats = [
    { number: '50K+', label: 'Users Supported' },
    { number: '1M+', label: 'Conversations' },
    { number: '24/7', label: 'Availability' },
    { number: '95%', label: 'Satisfaction Rate' },
  ];

  return (
    <div className="min-h-screen bg-hero relative overflow-hidden">
      <FloatingParticles />
      
      {/* Navigation */}
      <nav className="bg-card/80 backdrop-blur-xl border-b border-border/30 sticky top-0 z-50 relative">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 hover-lift">
            <ArrowLeft className="w-5 h-5 text-muted-foreground" />
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-animated rounded-full flex items-center justify-center animate-pulse-soft">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-gradient text-glow">MindEase</h1>
            </div>
          </Link>
          <Link to="/" className="btn-soft">Back to Home</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-4 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <Heart className="w-16 h-16 text-primary mx-auto mb-6 animate-float animate-glow" />
            <h2 className="text-5xl md:text-7xl font-bold text-gradient mb-8 leading-tight text-glow">
              About MindEase
            </h2>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed backdrop-glass rounded-2xl p-6">
              Your trusted AI companion for mental wellness, designed with empathy and powered by cutting-edge technology 💙
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <Card className="backdrop-glass border border-white/20 shadow-glow mb-16">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl text-gradient mb-4">Our Mission</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-xl text-muted-foreground leading-relaxed max-w-4xl mx-auto">
                To make mental wellness support accessible, personalized, and available 24/7 for everyone. 
                We believe that technology can bridge the gap between needing help and receiving it, 
                providing a safe space where you can express yourself freely and receive compassionate guidance.
              </p>
            </CardContent>
          </Card>

          {/* Stats */}
          <div className="grid md:grid-cols-4 gap-8 mb-20">
            {stats.map((stat, index) => (
              <div 
                key={index}
                className="card-interactive text-center"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-4xl font-bold text-gradient mb-2">{stat.number}</div>
                <div className="text-muted-foreground font-medium">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Values */}
          <div className="text-center mb-16">
            <Brain className="w-16 h-16 text-primary mx-auto mb-6 animate-rotate-slow" />
            <h3 className="text-4xl md:text-5xl font-bold text-gradient mb-6 text-glow">Our Values</h3>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              The principles that guide everything we do at MindEase
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <div 
                key={index}
                className="card-interactive group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${value.gradient} rounded-3xl flex items-center justify-center mb-6 group-hover:scale-125 group-hover:rotate-12 transition-all duration-500 animate-glow`}>
                  <value.icon className="w-8 h-8 text-white animate-bounce-gentle" />
                </div>
                <h3 className="font-bold text-xl mb-3 text-gradient">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 text-center relative z-10">
        <div className="max-w-4xl mx-auto backdrop-glass rounded-3xl p-12 border border-white/20 shadow-glow">
          <Star className="w-16 h-16 text-primary mx-auto mb-6 animate-float" />
          <h3 className="text-4xl font-bold text-gradient mb-6">Ready to Start Your Wellness Journey?</h3>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands who have found peace and support with MindEase
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link to="/" className="btn-hero hover-lift">
              Get Started Today 💙
            </Link>
            <Link to="/support" className="btn-soft hover-glow">
              Contact Support 🌟
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card/80 backdrop-blur-xl border-t border-border/30 py-8 px-4 relative z-10">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-muted-foreground">
            Made with 💙 for your mental wellness journey
          </p>
        </div>
      </footer>
    </div>
  );
};

export default AboutPage;