import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Clock, Music, Film, Dumbbell, Apple, Heart, CheckCircle, X, ThumbsUp, ThumbsDown, RefreshCw } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'
import { apiClient } from '@/lib/apiClient'
import { useAuth } from '@/contexts/AuthContext'
import NotificationSystem from './NotificationSystem'
import WelcomeMessage from './WelcomeMessage'

interface TimelineItem {
  id: string
  time: string
  title: string
  category: 'food' | 'music' | 'movie' | 'exercise' | 'routine'
  description: string
  icon: React.ReactNode
  color: string
  youtube_url?: string
  image_url?: string
  is_completed: boolean
  feedback?: 'helpful' | 'not_helpful' | null
}

interface DailyTimelineProps {
  schedule?: any
  stressLevel?: 'low' | 'moderate' | 'high'
}

const DailyTimeline: React.FC<DailyTimelineProps> = ({ schedule, stressLevel = 'moderate' }) => {
  const { user } = useAuth()
  const { toast } = useToast()
  const [timeline, setTimeline] = useState<TimelineItem[]>([])
  const [currentTime, setCurrentTime] = useState(new Date())
  const [completedCount, setCompletedCount] = useState(0)
  const [isRefreshing, setIsRefreshing] = useState(false)

  useEffect(() => {
    if (schedule) {
      generatePersonalizedTimeline()
    }
    
    // Update current time every minute
    const interval = setInterval(() => {
      setCurrentTime(new Date())
    }, 60000)

    return () => clearInterval(interval)
  }, [schedule, stressLevel])

  useEffect(() => {
    // Count completed activities
    const completed = timeline.filter(item => item.is_completed).length
    setCompletedCount(completed)
  }, [timeline])

  const generatePersonalizedTimeline = async () => {
    if (!user || !schedule) return
    
    try {
      // Get all recommendations - the API will return today's recommendations
      const response = await apiClient.recommendations.getAll()
      const existingRecs = response.recommendations || []

      // If recommendations exist and are recent, load them
      if (existingRecs && existingRecs.length > 0) {
        // Remove duplicates based on time_slot and title
        const uniqueRecs = existingRecs.reduce((acc: any[], rec: any) => {
          const isDuplicate = acc.some(
            (r) => r.time_slot === rec.time_slot && r.title === rec.title
          )
          if (!isDuplicate) {
            acc.push(rec)
          }
          return acc
        }, [])

        const loadedTimeline: TimelineItem[] = uniqueRecs.map((rec: any) => ({
          id: rec.id,
          time: convertTo12Hour(rec.time_slot),
          title: rec.title,
          category: rec.category,
          description: rec.description,
          icon: getCategoryIcon(rec.category),
          color: getCategoryColor(rec.category),
          youtube_url: rec.youtube_url,
          image_url: rec.image_url,
          is_completed: rec.is_completed || false,
          feedback: rec.feedback
        }))
        setTimeline(loadedTimeline)
        console.log('Loaded existing recommendations for today:', uniqueRecs.length)
      } else {
        // No recommendations exist, generate new ones
        const recommendations = getPersonalizedRecommendations()
        setTimeline(recommendations)
        await saveRecommendationsToDatabase(recommendations)
        console.log('Generated new recommendations for today')
      }
    } catch (error) {
      console.error('Error in generatePersonalizedTimeline:', error)
      // Fallback to generating recommendations
      const recommendations = getPersonalizedRecommendations()
      setTimeline(recommendations)
    }
  }

  const getPersonalizedRecommendations = (): TimelineItem[] => {
    if (!schedule) return []

    // Image pools for variety - RELIABLE URLS
    const breakfastImages = [
      'https://images.pexels.com/photos/3026808/pexels-photo-3026808.jpeg',
      'https://images.pexels.com/photos/376464/pexels-photo-376464.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
    ]

    const lunchImages = [
      'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg',
      'https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
      'https://images.pexels.com/photos/5737452/pexels-photo-5737452.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
    ]

    const snackImages = [
       'https://images.pexels.com/photos/3026804/pexels-photo-3026804.jpeg',
      'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',

    ]

    const smoothieImages = [
       'https://images.pexels.com/photos/96974/pexels-photo-96974.jpeg',
      'https://images.pexels.com/photos/5737454/pexels-photo-5737454.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
    ]

    const dinnerImages = [
       'https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg',
       'https://images.pexels.com/photos/4551832/pexels-photo-4551832.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
    ]

    const teaImages = [
      'https://images.pexels.com/photos/230477/pexels-photo-230477.jpeg',
      'https://images.pexels.com/photos/1417945/pexels-photo-1417945.jpeg',
       'https://images.pexels.com/photos/374885/pexels-photo-374885.jpeg',
    ]

    // Helper to pick random image
    const pickImage = (images: string[]) => images[Math.floor(Math.random() * images.length)]

    const items: TimelineItem[] = [
      // Morning routine
      {
        id: '1',
        time: schedule.wake_up_time,
        title: 'Morning Meditation',
        category: 'exercise',
        description: stressLevel === 'high' ? 'Deep breathing to start your day calmly' : 'Energizing morning routine',
        icon: <Dumbbell className="w-4 h-4" />,
        color: 'bg-purple-500',
        youtube_url: stressLevel === 'high' ? 'https://www.youtube.com/watch?v=inpok4MKVLM' : 'https://www.youtube.com/watch?v=ml6cT4AZdqI',
        is_completed: false
      },
      {
        id: '2',
        time: schedule.breakfast_time,
        title: '🌅 Healthy Breakfast',
        category: 'food',
        description: 'Nutritious breakfast to fuel your morning - Perfect morning energy',
        icon: <Apple className="w-4 h-4" />,
        color: 'bg-green-500',
        image_url: pickImage(breakfastImages),
        is_completed: false
      },
      // Work/Study period
      {
        id: '3',
        time: schedule.work_start,
        title: 'Focus Music',
        category: 'music',
        description: stressLevel === 'high' ? 'Calming ambient sounds for concentration' : 'Upbeat focus music',
        icon: <Music className="w-4 h-4" />,
        color: 'bg-blue-500',
        youtube_url: stressLevel === 'high' ? 'https://www.youtube.com/watch?v=1ZYbU82GVz4' : 'https://www.youtube.com/watch?v=4xDzrJKXOOY',
        is_completed: false
      },
      // Lunch break
      {
        id: '4',
        time: schedule.lunch_time,
        title: '🥗 Nutritious Lunch',
        category: 'food',
        description: 'Balanced nutrition for sustained energy throughout the day',
        icon: <Apple className="w-4 h-4" />,
        color: 'bg-teal-500',
        image_url: pickImage(lunchImages),
        is_completed: false
      },
      {
        id: '5',
        time: addMinutesToTime(schedule.lunch_time, 20),
        title: '🎬 Light Entertainment',
        category: 'movie',
        description: 'Quick comedy clips to boost your mood during lunch break',
        icon: <Film className="w-4 h-4" />,
        color: 'bg-orange-500',
        youtube_url: 'https://www.youtube.com/watch?v=nOIVCItlE90',
        is_completed: false
      },
      {
        id: '6',
        time: addMinutesToTime(schedule.lunch_time, 180),
        title: '🥜 Afternoon Snack',
        category: 'food',
        description: 'Brain food for sustained energy - mixed nuts and dark chocolate',
        icon: <Apple className="w-4 h-4" />,
        color: 'bg-amber-500',
        image_url: pickImage(snackImages),
        is_completed: false
      },
      // Evening routine  
      {
        id: '7',
        time: schedule.exercise_time,
        title: '💪 Workout Session',
        category: 'exercise',
        description: stressLevel === 'high' ? 'Gentle yoga to release tension' : 'Energizing workout routine',
        icon: <Dumbbell className="w-4 h-4" />,
        color: 'bg-red-500',
        youtube_url: stressLevel === 'high' ? 'https://www.youtube.com/watch?v=VaoV1PrYft4' : 'https://www.youtube.com/watch?v=ml6cT4AZdqI',
        is_completed: false
      },
      {
        id: '8',
        time: addMinutesToTime(schedule.exercise_time, 45),
        title: '🥤 Post-Workout Smoothie',
        category: 'food',
        description: 'Recovery fuel - protein smoothie for muscle repair',
        icon: <Apple className="w-4 h-4" />,
        color: 'bg-pink-500',
        image_url: pickImage(smoothieImages),
        is_completed: false
      },
      // Dinner and evening
      {
        id: '9',
        time: schedule.dinner_time,
        title: '🍽️ Dinner Time',
        category: 'food',
        description: 'Complete balanced meal for evening nourishment',
        icon: <Apple className="w-4 h-4" />,
        color: 'bg-teal-600',
        image_url: pickImage(dinnerImages),
        is_completed: false
      },
      // Bedtime routine
      {
        id: '10',
        time: addMinutesToTime(schedule.sleep_time, -60),
        title: '🎬 Relaxing Movie',
        category: 'movie',
        description: 'Peaceful content to wind down before sleep',
        icon: <Film className="w-4 h-4" />,
        color: 'bg-indigo-500',
        youtube_url: 'https://www.youtube.com/watch?v=Jyy0ra2WcQQ',
        is_completed: false
      },
      {
        id: '11',
        time: addMinutesToTime(schedule.sleep_time, -30),
        title: '☕ Chamomile Tea',
        category: 'food',
        description: 'Calming herbal tea for better sleep quality',
        icon: <Apple className="w-4 h-4" />,
        color: 'bg-purple-600',
        image_url: pickImage(teaImages),
        is_completed: false
      }
    ]

    return items.sort((a, b) => a.time.localeCompare(b.time))
  }

  const convertTo12Hour = (time24: string): string => {
    if (!time24 || time24.includes('AM') || time24.includes('PM')) return time24 // Already 12-hour format
    
    const [hours, minutes] = time24.split(':').map(Number)
    const period = hours >= 12 ? 'PM' : 'AM'
    const hours12 = hours % 12 || 12
    return `${hours12.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')} ${period}`
  }

  const convertTo24Hour = (time12: string): string => {
    if (!time12.includes('AM') && !time12.includes('PM')) return time12 // Already 24-hour format
    
    const timeRegex = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i
    const match = time12.match(timeRegex)
    
    if (!match) return time12
    
    let [, hours, minutes, period] = match
    let hours24 = parseInt(hours)
    
    if (period.toUpperCase() === 'PM' && hours24 !== 12) {
      hours24 += 12
    } else if (period.toUpperCase() === 'AM' && hours24 === 12) {
      hours24 = 0
    }
    
    return `${hours24.toString().padStart(2, '0')}:${minutes}`
  }

  const addMinutesToTime = (time: string, minutes: number): string => {
    const time24 = convertTo24Hour(time)
    const [hours, mins] = time24.split(':').map(Number)
    const totalMinutes = hours * 60 + mins + minutes
    const newHours = Math.floor(totalMinutes / 60) % 24
    const newMins = totalMinutes % 60
    const newTime24 = `${newHours.toString().padStart(2, '0')}:${newMins.toString().padStart(2, '0')}`
    return convertTo12Hour(newTime24)
  }

  const isCurrentActivity = (time: string): boolean => {
    const time24 = convertTo24Hour(time)
    const [hours, minutes] = time24.split(':').map(Number)
    const activityTime = new Date()
    activityTime.setHours(hours, minutes, 0, 0)
    
    const now = currentTime
    const timeDiff = Math.abs(now.getTime() - activityTime.getTime())
    return timeDiff <= 30 * 60 * 1000 // Within 30 minutes
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'exercise': return <Dumbbell className="w-4 h-4" />
      case 'music': return <Music className="w-4 h-4" />
      case 'movie': return <Film className="w-4 h-4" />
      case 'food': return <Apple className="w-4 h-4" />
      default: return <Heart className="w-4 h-4" />
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'exercise': return 'bg-purple-500'
      case 'music': return 'bg-blue-500'
      case 'movie': return 'bg-orange-500'
      case 'food': return 'bg-green-500'
      default: return 'bg-gray-500'
    }
  }

  const saveRecommendationsToDatabase = async (recommendations: TimelineItem[]) => {
    if (!user) return

    try {
      for (const rec of recommendations) {
        await apiClient.recommendations.create(
          rec.category,
          rec.title,
          rec.description,
          convertTo24Hour(rec.time),
          rec.youtube_url,
          rec.image_url
        )
      }

      // Reload recommendations to get database IDs
      const response = await apiClient.recommendations.getAll()
      const savedRecs = response.recommendations || []

      const updatedTimeline = savedRecs.map((rec: any) => ({
        id: rec.id,
        time: convertTo12Hour(rec.time_slot),
        title: rec.title,
        category: rec.category,
        description: rec.description,
        icon: getCategoryIcon(rec.category),
        color: getCategoryColor(rec.category),
        youtube_url: rec.youtube_url,
        image_url: rec.image_url,
        is_completed: rec.is_completed || false,
        feedback: rec.feedback
      }))

      setTimeline(updatedTimeline)
    } catch (error) {
      console.error('Error saving recommendations:', error)
    }
  }

  const handleComplete = async (itemId: string) => {
    setTimeline(prev => prev.map(item => 
      item.id === itemId ? { ...item, is_completed: true } : item
    ))

    // Update in database
    if (user) {
      try {
        await apiClient.recommendations.update(itemId, { isCompleted: true })
      } catch (error) {
        console.error('Error updating recommendation:', error)
      }
    }

    toast({
      title: "Great job! 🎉",
      description: "Activity completed successfully!",
      duration: 2000,
    })
  }

  const handleFeedback = async (itemId: string, feedback: 'helpful' | 'not_helpful') => {
    setTimeline(prev => prev.map(item => 
      item.id === itemId ? { ...item, feedback: feedback === 'helpful' ? 'helpful' : 'not_helpful' } : item
    ))

    // Update recommendation in database
    if (user) {
      try {
        await apiClient.recommendations.update(itemId, { feedback: feedback === 'helpful' ? 'helpful' : 'not_helpful' })
      } catch (error) {
        console.error('Error saving feedback:', error)
      }
    }

    toast({
      title: feedback === 'helpful' ? "Thanks! 👍" : "Noted! 👎",
      description: feedback === 'helpful' ? "We'll suggest more like this!" : "We'll improve our recommendations.",
      duration: 2000,
    })
  }

  const openYouTubeLink = (url: string) => {
    window.open(url, '_blank')
  }

 const handleRegenerateTimeline = async () => {
  if (!user || !schedule) return

  setIsRefreshing(true)

  try {
    // ✅ STEP 1: Properly clear DB FIRST (wait for it)
    await apiClient.recommendations.clearToday()

    // ✅ STEP 2: Generate fresh data
    const recommendations = getPersonalizedRecommendations()

    // ❌ REMOVE this line (important)
    // setTimeline(recommendations)

    // ✅ STEP 3: Save to DB FIRST
    await saveRecommendationsToDatabase(recommendations)

    // ✅ STEP 4: Reload fresh data from DB (single source of truth)
    const response = await apiClient.recommendations.getAll()

    const freshTimeline = (response.recommendations || []).map((rec: any) => ({
      id: rec.id,
      time: convertTo12Hour(rec.time_slot),
      title: rec.title,
      category: rec.category,
      description: rec.description,
      icon: getCategoryIcon(rec.category),
      color: getCategoryColor(rec.category),
      youtube_url: rec.youtube_url,
      image_url: rec.image_url,
      is_completed: rec.is_completed || false,
      feedback: rec.feedback
    }))

    setTimeline(freshTimeline)

    toast({
      title: "Timeline Refreshed! ✨",
      description: "Fresh & clean recommendations loaded!",
      duration: 3000,
    })

  } catch (error) {
    console.error('Error regenerating timeline:', error)
    toast({
      title: "Error",
      description: "Failed to refresh timeline.",
      variant: "destructive",
    })
  } finally {
    setIsRefreshing(false)
  }
}

  // Sort timeline by time (morning to night) - handle 12-hour format properly
  const sortedTimeline = [...timeline].sort((a, b) => {
    const timeA = a.time.includes('AM') || a.time.includes('PM') ? convertTo24Hour(a.time) : a.time
    const timeB = b.time.includes('AM') || b.time.includes('PM') ? convertTo24Hour(b.time) : b.time
    return timeA.localeCompare(timeB)
  })

  // Get time period for color coding
  const getTimePeriod = (time: string): 'morning' | 'afternoon' | 'evening' | 'night' => {
    const time24 = time.includes('AM') || time.includes('PM') ? convertTo24Hour(time) : time
    const hour = parseInt(time24.split(':')[0])
    if (hour >= 5 && hour < 12) return 'morning'
    if (hour >= 12 && hour < 17) return 'afternoon'
    if (hour >= 17 && hour < 21) return 'evening'
    return 'night'
  }

  const getPeriodColor = (period: string) => {
    switch (period) {
      case 'morning': return 'bg-wellness-blue/10 border-wellness-blue/30'
      case 'afternoon': return 'bg-wellness-teal/10 border-wellness-teal/30'
      case 'evening': return 'bg-wellness-lavender/10 border-wellness-lavender/30'
      case 'night': return 'bg-accent/10 border-accent/30'
      default: return 'bg-muted/10 border-border/30'
    }
  }

  // Group timeline by period
  const groupedTimeline = sortedTimeline.reduce((acc, item) => {
    const period = getTimePeriod(item.time)
    if (!acc[period]) acc[period] = []
    acc[period].push(item)
    return acc
  }, {} as Record<string, TimelineItem[]>)

  const periodTitles = {
    morning: { title: '🌅 Morning Routine', emoji: '☀️' },
    afternoon: { title: '☀️ Afternoon Activities', emoji: '🌤️' },
    evening: { title: '🌆 Evening Wellness', emoji: '🌙' },
    night: { title: '🌙 Nighttime Ritual', emoji: '✨' }
  }

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      <WelcomeMessage stressLevel={stressLevel} completedToday={completedCount} />
      <NotificationSystem schedule={schedule} stressLevel={stressLevel} />
      
      <Card className="backdrop-glass border-border/30 shadow-glow">
        <CardHeader className="text-center">
          <div className="flex items-center justify-between mb-4">
            <div className="flex-1"></div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-animated rounded-full flex items-center justify-center animate-pulse-soft">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <CardTitle className="text-3xl font-bold text-gradient">Your Daily Timeline</CardTitle>
            </div>
            <div className="flex-1 flex justify-end">
              <Button
                onClick={handleRegenerateTimeline}
                disabled={isRefreshing}
                variant="outline"
                size="sm"
                className="border-primary/20 hover:bg-primary/10"
              >
                <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
                {isRefreshing ? 'Refreshing...' : 'Refresh'}
              </Button>
            </div>
          </div>
          <CardDescription className="text-lg">
            Personalized recommendations throughout your day based on your schedule and wellness needs
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="space-y-12">
            {(['morning', 'afternoon', 'evening', 'night'] as const).map((period) => {
              const items = groupedTimeline[period]
              if (!items || items.length === 0) return null
              
              return (
                <div key={period} className="space-y-6">
                  {/* Period Header with enhanced styling */}
                  <div className="flex items-center gap-4 mb-8">
                    <span className="text-5xl drop-shadow-lg">{periodTitles[period].emoji}</span>
                    <h3 className="text-3xl font-bold text-gradient">{periodTitles[period].title}</h3>
                    <div className="flex-1 h-1 bg-gradient-to-r from-primary/60 via-primary/30 to-transparent rounded-full"></div>
                  </div>
                  
                  {/* Timeline with vertical connector */}
                  <div className="relative">
                    {/* Vertical timeline line */}
                    <div className="absolute left-7 top-0 bottom-0 w-1 bg-gradient-to-b from-primary/40 via-primary/20 to-transparent rounded-full hidden md:block"></div>
                    
                    <div className="space-y-8">
                      {items.map((item, index) => {
              const isCurrent = isCurrentActivity(item.time)
              const period = getTimePeriod(item.time)
              const periodColor = getPeriodColor(period)
              const isMeal = item.category === 'food'
              
              return (
                <div 
                  key={item.id}
                  className="relative md:pl-20 animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* Timeline dot */}
                  <div className={`absolute left-3 top-6 w-8 h-8 rounded-full border-4 z-10 hidden md:flex items-center justify-center ${
                    isCurrent 
                      ? 'bg-primary border-primary shadow-glow animate-pulse' 
                      : item.is_completed 
                      ? 'bg-green-500 border-green-500' 
                      : 'bg-card border-primary/30'
                  }`}>
                    {item.is_completed && <CheckCircle className="w-4 h-4 text-white" />}
                  </div>
                  
                  <div 
                    className={`p-6 md:p-8 rounded-2xl border-2 transition-all duration-300 hover:shadow-xl ${
                      isMeal ? 'bg-gradient-to-br from-amber-50/50 via-card to-card dark:from-amber-950/20' : 'bg-card'
                    } ${periodColor} ${
                      isCurrent ? 'ring-4 ring-primary/50 shadow-glow scale-[1.01]' : ''
                    } ${item.is_completed ? 'opacity-75' : ''}`}
                  >
                    {/* Main content grid */}
                    <div className={`grid ${isMeal && item.image_url ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'} gap-6 items-start`}>
                      {/* Right side - Image for meals - ALWAYS VISIBLE */}
                      {isMeal && item.image_url && (
                        <div className="relative group w-full h-full min-h-80 order-first md:order-last">
                          <img 
                            src={item.image_url} 
                            alt={item.title}
                            loading="eager"
                            decoding="async"
                            className="w-full h-80 object-cover rounded-2xl shadow-2xl border-4 border-amber-500/30 group-hover:scale-105 transition-transform duration-500 block"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                            <p className="text-white font-bold text-base drop-shadow-lg">Delicious & Nutritious 🍽️</p>
                          </div>
                          <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 z-10">
                            <Badge className="bg-amber-500 text-white border-2 border-white dark:border-gray-800 shadow-lg text-xs px-4 py-1.5">
                              ⭐ Recommended
                            </Badge>
                          </div>
                        </div>
                      )}
                      
                      {/* Left side - Activity info */}
                      <div className="space-y-4">
                        {/* Time and status badges */}
                        <div className="flex items-center flex-wrap gap-3">
                          <span className={`text-lg font-bold px-5 py-2.5 rounded-full shadow-md ${
                            isCurrent 
                              ? 'bg-primary text-primary-foreground shadow-glow animate-pulse' 
                              : 'bg-gradient-to-r from-primary/20 to-primary/10 text-foreground'
                          }`}>
                            🕐 {item.time}
                          </span>
                          {isCurrent && (
                            <Badge className="bg-primary/30 text-primary border-primary/50 animate-pulse text-sm px-4 py-1.5">
                              ⚡ HAPPENING NOW
                            </Badge>
                          )}
                          {isMeal && (
                            <Badge className="bg-amber-500/20 text-amber-700 dark:text-amber-400 border-amber-500/30 text-sm">
                              🍽️ Meal Time
                            </Badge>
                          )}
                          {item.is_completed && (
                            <Badge className="bg-green-500/20 text-green-700 dark:text-green-400 border-green-500/30 text-sm">
                              ✅ Completed
                            </Badge>
                          )}
                        </div>

                        {/* Title and icon */}
                        <div className="flex items-center gap-4">
                          <div className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg ${
                            isCurrent ? 'bg-primary text-primary-foreground' : 'bg-gradient-to-br from-primary/20 to-primary/10 text-foreground'
                          }`}>
                            {item.icon}
                          </div>
                          <h3 className="text-2xl md:text-3xl font-bold text-foreground">
                            {item.title}
                          </h3>
                        </div>
                        
                        {/* Description */}
                        <p className="text-lg text-muted-foreground leading-relaxed">
                          {item.description}
                        </p>

                        {/* Action buttons */}
                        {!item.is_completed && (
                          <div className="flex flex-wrap gap-3 pt-2">
                            {item.youtube_url && (
                              <Button 
                                onClick={() => openYouTubeLink(item.youtube_url!)}
                                size="lg"
                                className="btn-hero-small hover-scale shadow-md"
                              >
                                {item.category === 'music' ? '🎵 Listen Now' : 
                                 item.category === 'movie' ? '🎬 Watch Now' : 
                                 item.category === 'exercise' ? '💪 Start Workout' : 
                                 '▶️ View'}
                              </Button>
                            )}
                            <Button 
                              onClick={() => handleComplete(item.id)}
                              variant="outline"
                              size="lg"
                              className="hover:bg-green-500 hover:text-white hover:border-green-500 shadow-md"
                            >
                              <CheckCircle className="w-5 h-5 mr-2" />
                              Mark Complete
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Feedback section */}
                    {!item.is_completed && (
                      <div className="mt-6 pt-6 border-t border-border/30">
                        <p className="text-sm text-muted-foreground mb-3 font-semibold">💭 How helpful is this recommendation?</p>
                        <div className="flex gap-3">
                          <Button
                            onClick={() => handleFeedback(item.id, 'helpful')}
                            variant={item.feedback === 'helpful' ? 'default' : 'outline'}
                            size="sm"
                            className="hover-scale"
                          >
                            <ThumbsUp className="w-4 h-4 mr-2" />
                            Helpful
                          </Button>
                          <Button
                            onClick={() => handleFeedback(item.id, 'not_helpful')}
                            variant={item.feedback === 'not_helpful' ? 'default' : 'outline'}
                            size="sm"
                            className="hover-scale"
                          >
                            <ThumbsDown className="w-4 h-4 mr-2" />
                            Not Helpful
                          </Button>
                        </div>
                      </div>
                    )}

                    {item.feedback && (
                      <div className="mt-4 bg-muted/60 px-4 py-3 rounded-lg border border-border/30 flex items-center gap-2">
                        {item.feedback === 'helpful' ? '👍' : '👎'}
                        <span className="text-sm font-medium">
                          Thanks for your feedback! {item.feedback === 'helpful' ? "We'll suggest more like this." : "We'll improve our recommendations."}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              )
                      })}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default DailyTimeline