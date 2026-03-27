import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import { apiClient } from '@/lib/apiClient'
import ScheduleInput from '@/components/ScheduleInput'
import AssignmentTestPage from './AssignmentTestPage'
import DailyTimeline from '@/components/DailyTimeline'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CheckCircle, ArrowRight, User, Calendar, BrainCircuit, Clock } from 'lucide-react'

type OnboardingStep = 'welcome' | 'schedule' | 'assessment' | 'timeline'

const OnboardingPage = () => {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [currentStep, setCurrentStep] = useState<OnboardingStep>('welcome')
  const [userSchedule, setUserSchedule] = useState(null)
  const [stressLevel, setStressLevel] = useState<'low' | 'moderate' | 'high'>('moderate')

  useEffect(() => {
    if (!user) {
      navigate('/auth')
      return
    }

    checkOnboardingStatus()
  }, [user, navigate])

  const checkOnboardingStatus = async () => {
    if (!user) return

    try {
      // Check if user has completed schedule
      const scheduleResponse = await apiClient.schedules.get()
      const schedule = scheduleResponse.schedule

      if (schedule) {
        setUserSchedule(schedule)
        
        // Check if user has completed assessment
        const assessmentResponse = await apiClient.assessments.getAll()
        const assessments = assessmentResponse.assessments
        
        if (assessments && assessments.length > 0) {
          const latestAssessment = assessments[0]
          setStressLevel(latestAssessment.stress_level as 'low' | 'moderate' | 'high')
          setCurrentStep('timeline')
        } else {
          setCurrentStep('assessment')
        }
      } else {
        setCurrentStep('schedule')
      }
    } catch (error) {
      console.error('Error checking onboarding status:', error)
      setCurrentStep('schedule')
    }
  }

  const handleStepComplete = (step: OnboardingStep, data?: any) => {
    switch (step) {
      case 'welcome':
        setCurrentStep('schedule')
        break
      case 'schedule':
        setUserSchedule(data)
        setCurrentStep('assessment')
        break
      case 'assessment':
        setStressLevel(data?.stress_level || 'moderate')
        setCurrentStep('timeline')
        break
      case 'timeline':
        navigate('/dashboard')
        break
    }
  }

  const steps = [
    { id: 'welcome', title: 'Welcome', icon: User, completed: currentStep !== 'welcome' },
    { id: 'schedule', title: 'Daily Schedule', icon: Calendar, completed: ['assessment', 'timeline'].includes(currentStep) },
    { id: 'assessment', title: 'Wellness Assessment', icon: BrainCircuit, completed: currentStep === 'timeline' },
    { id: 'timeline', title: 'Your Timeline', icon: Clock, completed: false }
  ]

  if (currentStep === 'welcome') {
    return (
      <div className="min-h-screen bg-hero relative overflow-hidden flex items-center justify-center p-4">
        <div className="max-w-2xl mx-auto text-center">
          <Card className="backdrop-glass border-border/30 shadow-glow">
            <CardHeader className="pb-6">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="w-16 h-16 bg-animated rounded-full flex items-center justify-center animate-pulse-soft">
                  <User className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-4xl font-bold text-gradient">Welcome to MindEase!</CardTitle>
              </div>
              <CardDescription className="text-xl leading-relaxed">
                Let's personalize your wellness experience in just a few steps
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-8">
              {/* Progress Steps */}
              <div className="flex justify-center">
                <div className="flex items-center gap-4">
                  {steps.map((step, index) => (
                    <div key={step.id} className="flex items-center">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                        step.completed 
                          ? 'bg-primary border-primary text-primary-foreground' 
                          : currentStep === step.id
                          ? 'border-primary text-primary bg-primary/10'
                          : 'border-border text-muted-foreground'
                      }`}>
                        {step.completed ? (
                          <CheckCircle className="w-6 h-6" />
                        ) : (
                          <step.icon className="w-6 h-6" />
                        )}
                      </div>
                      {index < steps.length - 1 && (
                        <div className={`w-8 h-0.5 mx-2 transition-colors duration-300 ${
                          step.completed ? 'bg-primary' : 'bg-border'
                        }`} />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                <div className="grid gap-4">
                  <div className="flex items-center gap-3 p-4 rounded-lg bg-card/50 border border-border/30">
                    <Calendar className="w-6 h-6 text-primary" />
                    <div>
                      <h3 className="font-semibold">1. Set Your Daily Schedule</h3>
                      <p className="text-sm text-muted-foreground">Tell us about your routine for personalized recommendations</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 p-4 rounded-lg bg-card/50 border border-border/30">
                    <BrainCircuit className="w-6 h-6 text-primary" />
                    <div>
                      <h3 className="font-semibold">2. Wellness Assessment</h3>
                      <p className="text-sm text-muted-foreground">Quick questions to understand your current wellbeing</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 p-4 rounded-lg bg-card/50 border border-border/30">
                    <Clock className="w-6 h-6 text-primary" />
                    <div>
                      <h3 className="font-semibold">3. Your Personalized Timeline</h3>
                      <p className="text-sm text-muted-foreground">Get custom recommendations throughout your day</p>
                    </div>
                  </div>
                </div>

                <Button 
                  onClick={() => handleStepComplete('welcome')}
                  className="btn-hero w-full py-6 text-lg"
                  size="lg"
                >
                  Let's Get Started
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </div>

              <p className="text-sm text-muted-foreground">
                This will only take 5 minutes and will greatly improve your experience 💙
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  if (currentStep === 'schedule') {
    return <ScheduleInput onComplete={() => handleStepComplete('schedule')} />
  }

  if (currentStep === 'assessment') {
    return <AssignmentTestPage />
  }

  if (currentStep === 'timeline') {
    return (
      <div className="min-h-screen bg-hero relative overflow-hidden py-8">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gradient mb-4">Your Personalized Timeline</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Here's your custom wellness schedule based on your routine and assessment results
            </p>
          </div>

          <DailyTimeline schedule={userSchedule} stressLevel={stressLevel} />

          <div className="text-center mt-8">
            <Button 
              onClick={() => handleStepComplete('timeline')}
              className="btn-hero px-8 py-3 text-lg"
              size="lg"
            >
              Complete Setup & Go to Dashboard
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return null
}

export default OnboardingPage