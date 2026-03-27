import React, { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { useNavigate, useLocation } from 'react-router-dom'
import DailyTimeline from '@/components/DailyTimeline'
import { apiClient } from '@/lib/apiClient'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Calendar, 
  BrainCircuit, 
  Heart, 
  Clock, 
  Settings, 
  LogOut,
  User,
  BarChart3,
  Target,
  TrendingUp
} from 'lucide-react'
import { FloatingParticles } from '@/components/FloatingParticles'
import { useToast } from '@/hooks/use-toast'

const DashboardPage = () => {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const { toast } = useToast()
  const [userSchedule, setUserSchedule] = useState(null)
  const [stressLevel, setStressLevel] = useState<'low' | 'moderate' | 'high'>('moderate')
  const [userStats, setUserStats] = useState({
    completedActivities: 0,
    totalRecommendations: 0,
    helpfulFeedback: 0,
    streakDays: 1
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) {
      navigate('/auth')
      return
    }

    // Force reload whenever we navigate to dashboard
    setLoading(true)
    loadDashboardData()

    // Reload data when window/tab becomes visible
    const handleVisibilityChange = () => {
      if (!document.hidden) {
        loadDashboardData()
      }
    }

    // Reload data when window gains focus
    const handleFocus = () => {
      loadDashboardData()
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)
    window.addEventListener('focus', handleFocus)

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      window.removeEventListener('focus', handleFocus)
    }
  }, [user, navigate, location.pathname, location.key])

  const loadDashboardData = async () => {
    if (!user) return

    try {
      // Load user schedule
      try {
        const scheduleResponse = await apiClient.schedules.get()
        if (scheduleResponse && scheduleResponse.schedule) {
          setUserSchedule(scheduleResponse.schedule)
        } else {
          console.log('No schedule found for user')
          setUserSchedule(null)
        }
      } catch (error) {
        console.error('Error loading schedule:', error)
        setUserSchedule(null)
      }

      // Load latest stress assessment
      try {
        const assessmentResponse = await apiClient.assessments.getAll()
        const assessments = assessmentResponse.assessments || []
        
        if (assessments.length > 0) {
          setStressLevel(assessments[0].stress_level as 'low' | 'moderate' | 'high')
        }
      } catch (error) {
        console.error('Error loading assessment:', error)
      }

      // Load user stats (mock data for now)
      setUserStats({
        completedActivities: Math.floor(Math.random() * 20) + 5,
        totalRecommendations: Math.floor(Math.random() * 50) + 20,
        helpfulFeedback: Math.floor(Math.random() * 15) + 8,
        streakDays: Math.floor(Math.random() * 10) + 1
      })

    } catch (error) {
      console.error('Error loading dashboard data:', error)
      toast({
        title: "Error",
        description: "Failed to load dashboard data. Please refresh the page.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleSignOut = async () => {
    try {
      await signOut()
      navigate('/')
    } catch (error) {
      console.error('Error signing out:', error)
      toast({
        title: "Error",
        description: "Failed to sign out. Please try again.",
        variant: "destructive",
      })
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

  const getWelcomeMessage = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good morning'
    if (hour < 17) return 'Good afternoon'
    return 'Good evening'
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-hero relative overflow-hidden flex items-center justify-center">
        <FloatingParticles />
        <div className="text-center">
          <div className="w-16 h-16 bg-animated rounded-full flex items-center justify-center animate-pulse-soft mx-auto mb-4">
            <Heart className="w-8 h-8 text-white" />
          </div>
          <p className="text-xl text-gradient">Loading your wellness dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-hero relative overflow-hidden">
      <FloatingParticles />
      
      {/* Header */}
      <header className="bg-card/80 backdrop-blur-xl border-b border-border/30 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-animated rounded-full flex items-center justify-center animate-pulse-soft">
              <Heart className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gradient">MindEase</h1>
              <p className="text-sm text-muted-foreground">Dashboard</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <Badge variant="outline" className="border-primary/20 text-primary">
              {getWelcomeMessage()}, {user?.user_metadata?.full_name || 'User'}!
            </Badge>
            <Button variant="ghost" size="sm" onClick={() => navigate('/onboarding')}>
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </Button>
            <Button variant="ghost" size="sm" onClick={handleSignOut}>
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-6">
          <Card className="backdrop-glass border-border/30 shadow-glow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Current Stress Level</p>
                  <p className="text-2xl font-bold text-gradient capitalize">{stressLevel}</p>
                </div>
                <div className={`w-12 h-12 ${getStressLevelColor(stressLevel)} rounded-full flex items-center justify-center`}>
                  <BrainCircuit className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="backdrop-glass border-border/30 shadow-glow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Completed Today</p>
                  <p className="text-2xl font-bold text-gradient">{userStats.completedActivities}</p>
                </div>
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                  <Target className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="backdrop-glass border-border/30 shadow-glow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Helpful Rating</p>
                  <p className="text-2xl font-bold text-gradient">{Math.round((userStats.helpfulFeedback / userStats.totalRecommendations) * 100)}%</p>
                </div>
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                  <BarChart3 className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="backdrop-glass border-border/30 shadow-glow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Daily Streak</p>
                  <p className="text-2xl font-bold text-gradient">{userStats.streakDays} days</p>
                </div>
                <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="backdrop-glass border-border/30 shadow-glow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              Quick Actions
            </CardTitle>
            <CardDescription>
              Manage your wellness routine and preferences
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <Button 
                onClick={() => navigate('/schedule')} 
                variant="outline"
                className="border-primary/20 hover:bg-primary/10"
              >
                <Calendar className="w-4 h-4 mr-2" />
                Update Schedule
              </Button>
              <Button 
                onClick={() => navigate('/assignment-test')} 
                variant="outline"
                className="border-primary/20 hover:bg-primary/10"
              >
                <BrainCircuit className="w-4 h-4 mr-2" />
                Retake Assessment
              </Button>
              <Button 
                onClick={() => navigate('/chat')} 
                variant="outline"
                className="border-primary/20 hover:bg-primary/10"
              >
                <Heart className="w-4 h-4 mr-2" />
                AI Chat
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Daily Timeline */}
        <DailyTimeline schedule={userSchedule} stressLevel={stressLevel} />
      </div>
    </div>
  )
}

export default DashboardPage