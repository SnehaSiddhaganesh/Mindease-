import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Heart, Brain, Music, Film, Dumbbell, ArrowRight, CheckCircle, Home } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { FloatingParticles } from '@/components/FloatingParticles';
import { useToast } from '@/hooks/use-toast';

interface Question {
  id: string;
  question: string;
  options: { value: string; label: string; points: number }[];
}

interface Recommendation {
  category: 'movie' | 'music' | 'exercise';
  title: string;
  reason: string;
  youtube_url: string;
  cta_label: string;
  icon: React.ReactNode;
}

const questions: Question[] = [
  {
    id: 'feeling',
    question: 'How are you feeling right now?',
    options: [
      { value: 'happy', label: 'Happy and energetic', points: 1 },
      { value: 'calm', label: 'Calm and peaceful', points: 2 },
      { value: 'anxious', label: 'Anxious or worried', points: 4 },
      { value: 'sad', label: 'Sad or down', points: 3 },
      { value: 'angry', label: 'Angry or frustrated', points: 5 }
    ]
  },
  {
    id: 'sleep',
    question: 'How many hours do you usually sleep per night?',
    options: [
      { value: 'less-5', label: 'Less than 5 hours', points: 4 },
      { value: '5-6', label: '5-6 hours', points: 3 },
      { value: '7-8', label: '7-8 hours', points: 1 },
      { value: '9-plus', label: '9+ hours', points: 2 }
    ]
  },
  {
    id: 'stress',
    question: 'What is your current stress level?',
    options: [
      { value: 'very-low', label: 'Very low', points: 1 },
      { value: 'low', label: 'Low', points: 2 },
      { value: 'moderate', label: 'Moderate', points: 3 },
      { value: 'high', label: 'High', points: 4 },
      { value: 'very-high', label: 'Very high', points: 5 }
    ]
  },
  {
    id: 'physical-activity',
    question: 'How often do you engage in physical activity?',
    options: [
      { value: 'daily', label: 'Daily', points: 1 },
      { value: 'few-times', label: '3-4 times per week', points: 2 },
      { value: 'weekly', label: 'Once a week', points: 3 },
      { value: 'rarely', label: 'Rarely', points: 4 },
      { value: 'never', label: 'Never', points: 5 }
    ]
  },
  {
    id: 'energy-level',
    question: 'How would you describe your energy levels?',
    options: [
      { value: 'high', label: 'High energy throughout the day', points: 1 },
      { value: 'moderate', label: 'Moderate energy', points: 2 },
      { value: 'low', label: 'Low energy most of the time', points: 4 },
      { value: 'exhausted', label: 'Constantly exhausted', points: 5 }
    ]
  },
  {
    id: 'concentration',
    question: 'How is your ability to concentrate?',
    options: [
      { value: 'excellent', label: 'Excellent focus', points: 1 },
      { value: 'good', label: 'Good concentration', points: 2 },
      { value: 'fair', label: 'Sometimes distracted', points: 3 },
      { value: 'poor', label: 'Difficulty focusing', points: 4 },
      { value: 'very-poor', label: 'Cannot concentrate at all', points: 5 }
    ]
  },
  {
    id: 'social-connection',
    question: 'How connected do you feel to others?',
    options: [
      { value: 'very-connected', label: 'Very connected and supported', points: 1 },
      { value: 'connected', label: 'Generally connected', points: 2 },
      { value: 'somewhat', label: 'Somewhat isolated', points: 3 },
      { value: 'lonely', label: 'Often feel lonely', points: 4 },
      { value: 'very-lonely', label: 'Very isolated', points: 5 }
    ]
  },
  {
    id: 'appetite',
    question: 'How has your appetite been lately?',
    options: [
      { value: 'normal', label: 'Normal and healthy', points: 1 },
      { value: 'increased', label: 'Eating more than usual', points: 3 },
      { value: 'decreased', label: 'Eating less than usual', points: 4 },
      { value: 'irregular', label: 'Very irregular eating patterns', points: 5 }
    ]
  },
  {
    id: 'headaches',
    question: 'How often do you experience headaches or tension?',
    options: [
      { value: 'never', label: 'Never or very rarely', points: 1 },
      { value: 'monthly', label: 'Once a month', points: 2 },
      { value: 'weekly', label: 'Once a week', points: 3 },
      { value: 'several-weekly', label: 'Several times a week', points: 4 },
      { value: 'daily', label: 'Daily', points: 5 }
    ]
  },
  {
    id: 'overwhelm',
    question: 'How often do you feel overwhelmed by daily tasks?',
    options: [
      { value: 'never', label: 'Never', points: 1 },
      { value: 'rarely', label: 'Rarely', points: 2 },
      { value: 'sometimes', label: 'Sometimes', points: 3 },
      { value: 'often', label: 'Often', points: 4 },
      { value: 'always', label: 'Almost always', points: 5 }
    ]
  }
];

const AssignmentTestPage = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showIntro, setShowIntro] = useState(true);
  const [showAnalysis, setShowAnalysis] = useState(false);
  const [showRecommendations, setShowRecommendations] = useState(false);
  const [currentRecommendation, setCurrentRecommendation] = useState(0);
  const [stressLevel, setStressLevel] = useState<'low' | 'moderate' | 'high'>('low');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleStartTest = () => {
    setShowIntro(false);
  };

  const handleAnswer = (value: string) => {
    const newAnswers = { ...answers, [questions[currentQuestion].id]: value };
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setTimeout(() => setCurrentQuestion(currentQuestion + 1), 300);
    } else {
      analyzeResults(newAnswers);
    }
  };

  const analyzeResults = (allAnswers: Record<string, string>) => {
    setIsAnalyzing(true);
    
    // Calculate stress level based on points
    const totalPoints = Object.entries(allAnswers).reduce((total, [questionId, answer]) => {
      const question = questions.find(q => q.id === questionId);
      const option = question?.options.find(opt => opt.value === answer);
      return total + (option?.points || 0);
    }, 0);

    setTimeout(() => {
      let level: 'low' | 'moderate' | 'high';
      if (totalPoints <= 15) level = 'low';
      else if (totalPoints <= 30) level = 'moderate';
      else level = 'high';

      setStressLevel(level);
      setIsAnalyzing(false);
      setShowAnalysis(true);

      setTimeout(() => {
        setShowAnalysis(false);
        setShowRecommendations(true);
      }, 3000);
    }, 2000);
  };

  const getRecommendations = (): Recommendation[] => {
    const movieRec = {
      category: 'movie' as const,
      title: stressLevel === 'high' ? 'Planet Earth II - Peaceful Scenes' : 
             stressLevel === 'moderate' ? 'The Good Place - Comedy Series' : 'The Pursuit of Happyness',
      reason: stressLevel === 'high' ? 'Peaceful nature scenes help reduce anxiety and stress levels naturally.' :
              stressLevel === 'moderate' ? 'Light-hearted comedy content boosts mood and promotes relaxation.' :
              'Uplifting stories maintain positive energy and provide motivation.',
      youtube_url: stressLevel === 'high' ? 'https://www.youtube.com/watch?v=Jyy0ra2WcQQ' :
                   stressLevel === 'moderate' ? 'https://www.youtube.com/watch?v=nOIVCItlE90' :
                   'https://www.youtube.com/watch?v=wcVVXUV0YUE',
      cta_label: 'Watch now',
      icon: <Film className="w-6 h-6" />
    };

    const musicRec = {
      category: 'music' as const,
      title: stressLevel === 'high' ? 'Deep Sleep & Relaxation Music' :
             stressLevel === 'moderate' ? 'Peaceful Piano & Nature Sounds' : 'Uplifting Instrumental Music',
      reason: stressLevel === 'high' ? 'Binaural beats and meditation music promote deep relaxation and calm.' :
              stressLevel === 'moderate' ? 'Soothing ambient music helps calm your mind and reduce tension.' :
              'Energizing melodies boost positive mood and increase mental clarity.',
      youtube_url: stressLevel === 'high' ? 'https://www.youtube.com/watch?v=1ZYbU82GVz4' :
                   stressLevel === 'moderate' ? 'https://www.youtube.com/watch?v=36YnV9STBqc' :
                   'https://www.youtube.com/watch?v=4xDzrJKXOOY',
      cta_label: 'Watch now',
      icon: <Music className="w-6 h-6" />
    };

    const exerciseRec = {
      category: 'exercise' as const,
      title: stressLevel === 'high' ? '10-Minute Breathing Meditation' :
             stressLevel === 'moderate' ? 'Gentle Morning Yoga Flow' : '20-Minute HIIT Workout',
      reason: stressLevel === 'high' ? 'Deep breathing exercises calm your nervous system and reduce stress instantly.' :
              stressLevel === 'moderate' ? 'Gentle yoga stretches release physical tension and improve flexibility.' :
              'Active workouts boost endorphins and improve overall mood and energy.',
      youtube_url: stressLevel === 'high' ? 'https://www.youtube.com/watch?v=inpok4MKVLM' :
                   stressLevel === 'moderate' ? 'https://www.youtube.com/watch?v=VaoV1PrYft4' :
                   'https://www.youtube.com/watch?v=ml6cT4AZdqI',
      cta_label: 'Start now',
      icon: <Dumbbell className="w-6 h-6" />
    };

    // Always return all three recommendations in this order based on health assessment
    return [movieRec, musicRec, exerciseRec];
  };

  const handleNextRecommendation = () => {
    if (currentRecommendation < 2) {
      setCurrentRecommendation(currentRecommendation + 1);
    }
  };

  const handleFinishTest = () => {
    toast({
      title: "Assessment Complete! 🌸",
      description: "Your personalized wellness plan is ready. Explore your recommendations anytime.",
      duration: 3000,
    });
    setTimeout(() => navigate('/dashboard'), 1500);
  };

  const recommendations = getRecommendations();
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen bg-hero relative overflow-hidden flex items-center justify-center">
      <FloatingParticles />
      
      {/* Back to Home Button */}
      <Button 
        onClick={() => navigate('/')}
        variant="ghost"
        className="absolute top-4 left-4 z-50"
      >
        <Home className="w-4 h-4 mr-2" />
        Back to Home
      </Button>
      
      <div className="w-full max-w-2xl mx-auto p-6 relative z-10">
        
        {/* Introduction */}
        {showIntro && (
          <Card className="backdrop-glass border-border/30 shadow-glow text-center">
            <CardHeader className="pb-6">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="w-16 h-16 bg-animated rounded-full flex items-center justify-center animate-pulse-soft">
                  <Brain className="w-8 h-8 text-white" />
                </div>
                <h1 className="text-3xl font-bold text-gradient">MindEase Assessment</h1>
              </div>
              <CardDescription className="text-lg leading-relaxed">
                Welcome to MindEase! 🌸 Let's begin with a quick stress analysis test to understand your current mental state. Your answers will help us create personalized recommendations for movies, music, and exercises.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={handleStartTest} className="btn-hero" size="lg">
                Begin Assessment
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Questions */}
        {!showIntro && !showAnalysis && !showRecommendations && (
          <Card className="backdrop-glass border-border/30 shadow-glow">
            <CardHeader>
              <div className="flex items-center justify-between mb-4">
                <CardTitle className="text-gradient">Question {currentQuestion + 1} of {questions.length}</CardTitle>
                <div className="text-sm text-muted-foreground">
                  {Math.round(progress)}% Complete
                </div>
              </div>
              <Progress value={progress} className="mb-4" />
              <CardDescription className="text-xl font-medium">
                {questions[currentQuestion].question}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <RadioGroup onValueChange={handleAnswer} className="space-y-4">
                {questions[currentQuestion].options.map((option) => (
                  <div key={option.value} className="flex items-center space-x-2 p-4 rounded-lg border border-border/30 hover:border-primary/50 transition-colors cursor-pointer">
                    <RadioGroupItem value={option.value} id={option.value} />
                    <Label htmlFor={option.value} className="flex-1 cursor-pointer text-base">
                      {option.label}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </CardContent>
          </Card>
        )}

        {/* Analysis */}
        {showAnalysis && (
          <Card className="backdrop-glass border-border/30 shadow-glow text-center">
            <CardContent className="pt-12 pb-12">
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="w-16 h-16 bg-animated rounded-full flex items-center justify-center animate-pulse-soft">
                  <Brain className="w-8 h-8 text-white animate-pulse" />
                </div>
              </div>
              <h2 className="text-2xl font-bold text-gradient mb-4">Analyzing Your Responses...</h2>
              <p className="text-muted-foreground mb-6">
                We're creating your personalized wellness plan based on your current mental state.
              </p>
              <div className="flex justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Recommendations */}
        {showRecommendations && (
          <Card className="backdrop-glass border-border/30 shadow-glow">
            <CardHeader className="text-center">
              <CardTitle className="text-gradient text-xl">
                Your Stress Level: <span className="capitalize text-primary">{stressLevel}</span>
              </CardTitle>
              <CardDescription>
                Here are your personalized recommendations ({currentRecommendation + 1} of 3)
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <div className="mb-8">
                <div className="w-20 h-20 bg-animated rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse-soft">
                  {recommendations[currentRecommendation].icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{recommendations[currentRecommendation].title}</h3>
                <p className="text-muted-foreground mb-6">{recommendations[currentRecommendation].reason}</p>
                
                <div className="flex gap-4 justify-center">
                  <a href={recommendations[currentRecommendation].youtube_url} target="_blank" rel="noopener noreferrer">
                    <Button className="btn-hero">
                      {recommendations[currentRecommendation].cta_label}
                    </Button>
                  </a>
                  
                  {currentRecommendation < 2 ? (
                    <Button variant="outline" onClick={handleNextRecommendation}>
                      Next Recommendation
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  ) : (
                    <Button variant="outline" onClick={handleFinishTest}>
                      Complete Assessment
                      <CheckCircle className="w-4 h-4 ml-2" />
                    </Button>
                  )}
                </div>
              </div>

              {/* Progress indicators */}
              <div className="flex justify-center space-x-2">
                {[0, 1, 2].map((index) => (
                  <div
                    key={index}
                    className={`w-2 h-2 rounded-full ${
                      index <= currentRecommendation ? 'bg-primary' : 'bg-muted'
                    }`}
                  />
                ))}
              </div>

              {currentRecommendation === 2 && (
                <div className="mt-8 p-6 bg-primary/10 rounded-lg border border-primary/20">
                  <Heart className="w-8 h-8 text-primary mx-auto mb-3" />
                  <p className="text-foreground font-medium">
                    "Your well-being matters to us 💙 Come back anytime you feel stressed, and MindEase will always support you."
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default AssignmentTestPage;