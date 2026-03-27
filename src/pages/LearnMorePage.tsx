import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Heart, Brain, Wind, Shield, Zap, Users, Star, CheckCircle, ArrowLeft, Play, BookOpen, Target } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FloatingParticles } from '@/components/FloatingParticles';

const LearnMorePage = () => {
  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Conversations',
      description: 'Advanced natural language processing that understands context and emotions',
      benefits: ['24/7 Availability', 'Personalized Responses', 'Emotional Intelligence', 'Learning Capability'],
      gradient: 'from-purple-500 to-indigo-500',
    },
    {
      icon: Heart,
      title: 'Mood Tracking & Analytics',
      description: 'Comprehensive mood monitoring with insights and trend analysis',
      benefits: ['Daily Mood Logs', 'Visual Analytics', 'Pattern Recognition', 'Progress Tracking'],
      gradient: 'from-pink-500 to-rose-500',
    },
    {
      icon: Wind,
      title: 'Guided Breathing Exercises',
      description: 'Science-based breathing techniques for stress relief and relaxation',
      benefits: ['Multiple Techniques', 'Customizable Timing', 'Visual Guidance', 'Progress Tracking'],
      gradient: 'from-teal-500 to-green-500',
    },
    {
      icon: Shield,
      title: 'Privacy & Security',
      description: 'Your conversations and data are protected with enterprise-grade security',
      benefits: ['End-to-End Encryption', 'No Data Sharing', 'GDPR Compliant', 'Anonymous Usage'],
      gradient: 'from-orange-500 to-red-500',
    },
  ];

  const howItWorks = [
    {
      step: '1',
      title: 'Start Your Journey',
      description: 'Begin with a simple conversation or stress analysis',
      icon: Play,
    },
    {
      step: '2',
      title: 'Get Personalized Support',
      description: 'Receive tailored recommendations based on your needs',
      icon: Target,
    },
    {
      step: '3',
      title: 'Track Your Progress',
      description: 'Monitor your wellness journey with analytics and insights',
      icon: BookOpen,
    },
  ];

  const testimonials = [
    {
      name: 'Sarah M.',
      role: 'Working Professional',
      content: 'MindEase has been a game-changer for managing my work stress. The AI companion really understands me.',
      rating: 5,
    },
    {
      name: 'David L.',
      role: 'Student',
      content: 'The breathing exercises helped me through exam anxiety. Having 24/7 support is incredible.',
      rating: 5,
    },
    {
      name: 'Maria C.',
      role: 'Parent',
      content: 'As a busy mom, MindEase gives me the mental health support I need whenever I need it.',
      rating: 5,
    },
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
            <Brain className="w-16 h-16 text-primary mx-auto mb-6 animate-float animate-glow" />
            <h2 className="text-5xl md:text-7xl font-bold text-gradient mb-8 leading-tight text-glow">
              Learn More About
              <br />
              <span className="text-gradient-secondary animate-pulse-soft">MindEase</span>
            </h2>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed backdrop-glass rounded-2xl p-6">
              Discover how our AI-powered platform can transform your mental wellness journey 🌟
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
            <Link to="/" className="btn-hero hover-lift">
              Try MindEase Free 💙
            </Link>
            <Link to="/about" className="btn-soft hover-glow">
              About Our Mission 🌟
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-4xl md:text-5xl font-bold text-gradient mb-6 text-glow">How MindEase Works</h3>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Simple steps to start your wellness journey
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {howItWorks.map((step, index) => (
              <div 
                key={index}
                className="text-center card-interactive group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary-glow rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-all duration-500 animate-glow">
                  <step.icon className="w-10 h-10 text-white" />
                </div>
                <div className="text-6xl font-bold text-gradient mb-4 opacity-30">{step.step}</div>
                <h3 className="font-bold text-xl mb-3 text-gradient">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Deep Dive */}
      <section className="py-16 px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-4xl md:text-5xl font-bold text-gradient mb-6 text-glow">Powerful Features</h3>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Everything you need for comprehensive mental wellness support
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {features.map((feature, index) => (
              <Card 
                key={index}
                className="backdrop-glass border border-white/20 shadow-glow hover:shadow-xl transition-all duration-500 group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader>
                  <div className={`w-16 h-16 bg-gradient-to-br ${feature.gradient} rounded-3xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 animate-glow`}>
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-2xl text-gradient">{feature.title}</CardTitle>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {feature.benefits.map((benefit, benefitIndex) => (
                      <div key={benefitIndex} className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                        <span className="text-muted-foreground">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <Users className="w-16 h-16 text-primary mx-auto mb-6 animate-float" />
            <h3 className="text-4xl md:text-5xl font-bold text-gradient mb-6 text-glow">What Users Say</h3>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Real stories from people who found support with MindEase
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card 
                key={index}
                className="backdrop-glass border border-white/20 shadow-glow hover:shadow-xl transition-all duration-500"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-500 fill-current" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-6 leading-relaxed">"{testimonial.content}"</p>
                  <div>
                    <div className="font-semibold text-gradient">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 text-center relative z-10">
        <div className="max-w-4xl mx-auto backdrop-glass rounded-3xl p-12 border border-white/20 shadow-glow">
          <Zap className="w-16 h-16 text-primary mx-auto mb-6 animate-float" />
          <h3 className="text-4xl font-bold text-gradient mb-6">Ready to Transform Your Wellness?</h3>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands who have discovered peace and support with MindEase. Your mental wellness journey starts now.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link to="/" className="btn-hero hover-lift">
              Start Free Today 💙
            </Link>
            <Link to="/support" className="btn-soft hover-glow">
              Questions? Contact Us 🌟
            </Link>
          </div>
          <div className="mt-8 flex justify-center gap-4 flex-wrap">
            <Badge variant="secondary" className="text-sm">✨ 100% Free to Start</Badge>
            <Badge variant="secondary" className="text-sm">🔒 Privacy Protected</Badge>
            <Badge variant="secondary" className="text-sm">⚡ Instant Access</Badge>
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

export default LearnMorePage;