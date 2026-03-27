import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Clock, Heart, Star, TrendingUp } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'

interface WelcomeMessageProps {
  stressLevel?: 'low' | 'moderate' | 'high'
  completedToday?: number
}

const WelcomeMessage: React.FC<WelcomeMessageProps> = ({ stressLevel = 'moderate', completedToday = 0 }) => {
  const { user } = useAuth()

  const getWelcomeMessage = () => {
    const hour = new Date().getHours()
    const name = (user as any)?.user_metadata?.full_name?.split(' ')?.[0] || 'there'
    
    if (hour < 12) {
      return `Good morning, ${name}! ☀️`
    } else if (hour < 17) {
      return `Good afternoon, ${name}! 🌤️`
    } else {
      return `Good evening, ${name}! 🌙`
    }
  }

  const getMotivationalMessage = () => {
    if (completedToday === 0) {
      return "Ready to start your wellness journey today?"
    } else if (completedToday < 3) {
      return "Great start! Keep building those healthy habits!"
    } else if (completedToday < 6) {
      return "You're doing amazing! Your consistency is inspiring!"
    } else {
      return "Wow! You're a wellness champion today! 🏆"
    }
  }

  const getStressLevelMessage = () => {
    switch (stressLevel) {
      case 'low':
        return "Your stress levels are looking great! Let's maintain this positive energy."
      case 'moderate':
        return "Your stress is at manageable levels. Here are some activities to keep you balanced."
      case 'high':
        return "I notice you might be feeling stressed. Let's focus on calming activities today."
      default:
        return "Let's create a personalized wellness plan for you today."
    }
  }

  const getStressLevelColor = (level: string) => {
    switch (level) {
      case 'low': return 'bg-green-500'
      case 'moderate': return 'bg-yellow-500'
      case 'high': return 'bg-red-500'
      default: return 'bg-gray-500'
    }
  }

  return (
    <Card className="backdrop-glass border-border/30 shadow-glow mb-6">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-2xl font-bold text-gradient mb-2">
              {getWelcomeMessage()}
            </CardTitle>
            <CardDescription className="text-lg">
              {getMotivationalMessage()}
            </CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="border-primary/20 text-primary">
              <Heart className="w-4 h-4 mr-1" />
              MindEase
            </Badge>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="flex items-center gap-3 p-3 rounded-lg bg-card/50 border border-border/30">
            <div className={`w-10 h-10 ${getStressLevelColor(stressLevel)} rounded-full flex items-center justify-center`}>
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Current Stress</p>
              <p className="font-semibold capitalize">{stressLevel}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-lg bg-card/50 border border-border/30">
            <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
              <Star className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Completed Today</p>
              <p className="font-semibold">{completedToday} activities</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-lg bg-card/50 border border-border/30">
            <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center">
              <Clock className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Next Activity</p>
              <p className="font-semibold">Coming up</p>
            </div>
          </div>
        </div>

        <div className="mt-4 p-4 rounded-lg bg-primary/5 border border-primary/20">
          <p className="text-sm text-muted-foreground mb-1">Wellness Insight</p>
          <p className="font-medium">{getStressLevelMessage()}</p>
        </div>
      </CardContent>
    </Card>
  )
}

export default WelcomeMessage