import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Heart, MessageCircle, Mail, Phone, Clock, HelpCircle, ArrowLeft, Send } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FloatingParticles } from '@/components/FloatingParticles';
import { toast } from '@/components/ui/use-toast';

const SupportPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    category: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "We'll get back to you within 24 hours.",
    });
    setFormData({ name: '', email: '', subject: '', category: '', message: '' });
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const supportOptions = [
    {
      icon: MessageCircle,
      title: 'Live Chat',
      description: 'Chat with our support team',
      action: 'Start Chat',
      gradient: 'from-blue-500 to-cyan-500',
      available: true
    },
    {
      icon: Mail,
      title: 'Email Support',
      description: 'Send us a detailed message',
      action: 'Send Email',
      gradient: 'from-purple-500 to-indigo-500',
      available: true
    },
    {
      icon: Phone,
      title: 'Phone Support',
      description: 'Call our wellness team',
      action: 'Call Now',
      gradient: 'from-green-500 to-teal-500',
      available: false
    }
  ];

  const faqItems = [
    {
      question: 'Is MindEase free to use?',
      answer: 'Yes! MindEase offers free basic features including AI conversations, mood tracking, and breathing exercises.'
    },
    {
      question: 'Is my data private and secure?',
      answer: 'Absolutely. We use end-to-end encryption and never share your personal information with third parties.'
    },
    {
      question: 'Can MindEase replace professional therapy?',
      answer: 'MindEase is designed to complement professional care, not replace it. For serious mental health concerns, please consult a healthcare professional.'
    },
    {
      question: 'How accurate is the stress analysis?',
      answer: 'Our AI provides insights based on facial analysis, but results should be used as guidance rather than medical diagnosis.'
    }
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
            <HelpCircle className="w-16 h-16 text-primary mx-auto mb-6 animate-float animate-glow" />
            <h2 className="text-5xl md:text-7xl font-bold text-gradient mb-8 leading-tight text-glow">
              How Can We Help?
            </h2>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed backdrop-glass rounded-2xl p-6">
              We're here to support you on your wellness journey. Get help, share feedback, or just say hello 💙
            </p>
          </div>
        </div>
      </section>

      {/* Support Options */}
      <section className="py-16 px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold text-gradient mb-4">Get In Touch</h3>
            <p className="text-xl text-muted-foreground">Choose your preferred way to reach us</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {supportOptions.map((option, index) => (
              <div 
                key={index}
                className={`card-interactive group ${!option.available ? 'opacity-60' : ''}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${option.gradient} rounded-3xl flex items-center justify-center mb-6 group-hover:scale-125 group-hover:rotate-12 transition-all duration-500 animate-glow`}>
                  <option.icon className="w-8 h-8 text-white animate-bounce-gentle" />
                </div>
                <h3 className="font-bold text-xl mb-3 text-gradient">{option.title}</h3>
                <p className="text-muted-foreground mb-6">{option.description}</p>
                <Button 
                  className={option.available ? "btn-soft w-full" : "btn-ghost w-full"} 
                  disabled={!option.available}
                >
                  {option.available ? option.action : 'Coming Soon'}
                </Button>
                {option.title === 'Live Chat' && (
                  <div className="flex items-center gap-2 mt-3 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>Available 24/7</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-16 px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <Card className="backdrop-glass border border-white/20 shadow-glow">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl text-gradient mb-4">Send Us a Message</CardTitle>
              <p className="text-muted-foreground">We typically respond within 24 hours</p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Select value={formData.category} onValueChange={(value) => handleInputChange('category', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="technical">Technical Issue</SelectItem>
                        <SelectItem value="feedback">Feedback</SelectItem>
                        <SelectItem value="feature">Feature Request</SelectItem>
                        <SelectItem value="billing">Billing</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject</Label>
                    <Input
                      id="subject"
                      placeholder="Brief description"
                      value={formData.subject}
                      onChange={(e) => handleInputChange('subject', e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    placeholder="Tell us how we can help you..."
                    rows={6}
                    value={formData.message}
                    onChange={(e) => handleInputChange('message', e.target.value)}
                    required
                  />
                </div>

                <div className="flex justify-center">
                  <Button type="submit" className="btn-hero hover-lift px-8">
                    <Send className="w-5 h-5 mr-2" />
                    Send Message
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold text-gradient mb-4">Frequently Asked Questions</h3>
            <p className="text-xl text-muted-foreground">Quick answers to common questions</p>
          </div>

          <div className="space-y-6">
            {faqItems.map((item, index) => (
              <Card key={index} className="backdrop-glass border border-white/20 shadow-glow">
                <CardContent className="p-6">
                  <h4 className="font-bold text-lg text-gradient mb-3">{item.question}</h4>
                  <p className="text-muted-foreground leading-relaxed">{item.answer}</p>
                </CardContent>
              </Card>
            ))}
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

export default SupportPage;