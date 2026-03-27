import React, { useState, useEffect } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Bell, X, Clock, Apple, Music, Film, Dumbbell } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'
import { useAuth } from '@/contexts/AuthContext'

interface Notification {
  id: string
  time: string
  title: string
  message: string
  category: 'food' | 'music' | 'movie' | 'exercise' | 'routine'
  isActive: boolean
}

interface NotificationSystemProps {
  schedule?: any
  stressLevel?: 'low' | 'moderate' | 'high'
}

const NotificationSystem: React.FC<NotificationSystemProps> = ({ schedule, stressLevel = 'moderate' }) => {
  const { user } = useAuth()
  const { toast } = useToast()
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [currentNotification, setCurrentNotification] = useState<Notification | null>(null)
  const [isEnabled, setIsEnabled] = useState(true)

  useEffect(() => {
    if (schedule && isEnabled) {
      generateNotifications()
      checkForActiveNotifications()
      
      // Check every minute for new notifications
      const interval = setInterval(checkForActiveNotifications, 60000)
      return () => clearInterval(interval)
    }
  }, [schedule, isEnabled])

  const generateNotifications = () => {
    if (!schedule) return

    const notifs: Notification[] = [
      {
        id: 'morning-meditation',
        time: schedule.wake_up_time,
        title: '🌅 Morning Meditation Time',
        message: stressLevel === 'high' 
          ? 'Start your day with calming deep breathing exercises' 
          : 'Begin with energizing morning meditation',
        category: 'exercise',
        isActive: false
      },
      {
        id: 'breakfast',
        time: schedule.breakfast_time,
        title: '🍎 Healthy Breakfast',
        message: "Time for a nutritious breakfast! Try an apple with oats for natural energy.",
        category: 'food',
        isActive: false
      },
      {
        id: 'focus-music',
        time: schedule.work_start,
        title: '🎵 Focus Time',
        message: stressLevel === 'high' 
          ? 'Play calming ambient music to enhance concentration' 
          : 'Put on some upbeat focus music to boost productivity',
        category: 'music',
        isActive: false
      },
      {
        id: 'lunch-break',
        time: schedule.lunch_time,
        title: '🥗 Lunch Break',
        message: "Time for lunch! Watch a quick comedy clip to boost your mood while eating.",
        category: 'movie',
        isActive: false
      },
      {
        id: 'afternoon-snack',
        time: addMinutesToTime(schedule.lunch_time, 180),
        title: '🥜 Brain Food Time',
        message: "Snack time! Have some almonds for sustained brain power.",
        category: 'food',
        isActive: false
      },
      {
        id: 'workout',
        time: schedule.exercise_time,
        title: '💪 Workout Session',
        message: stressLevel === 'high' 
          ? "Time for gentle yoga to release tension and stress" 
          : "Let's get moving! Time for your energizing workout",
        category: 'exercise',
        isActive: false
      },
      {
        id: 'smoothie',
        time: addMinutesToTime(schedule.exercise_time, 45),
        title: '🥤 Recovery Smoothie',
        message: "Post-workout fuel! Time for a protein-packed recovery smoothie.",
        category: 'food',
        isActive: false
      },
      {
        id: 'wind-down-movie',
        time: addMinutesToTime(schedule.sleep_time, -60),
        title: '🎬 Wind Down Time',
        message: "Start winding down with some peaceful, relaxing content.",
        category: 'movie',
        isActive: false
      },
      {
        id: 'bedtime-tea',
        time: addMinutesToTime(schedule.sleep_time, -30),
        title: '🌙 Bedtime Ritual',
        message: "Prepare for sleep with chamomile tea for better rest.",
        category: 'food',
        isActive: false
      }
    ]

    setNotifications(notifs)
  }

  const addMinutesToTime = (time: string, minutes: number): string => {
    const [hours, mins] = time.split(':').map(Number)
    const totalMinutes = hours * 60 + mins + minutes
    const newHours = Math.floor(totalMinutes / 60) % 24
    const newMins = totalMinutes % 60
    return `${newHours.toString().padStart(2, '0')}:${newMins.toString().padStart(2, '0')}`
  }

  const checkForActiveNotifications = () => {
    const now = new Date()
    const currentTimeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`
    
    notifications.forEach(notif => {
      if (notif.time === currentTimeStr && !notif.isActive) {
        showNotification(notif)
      }
    })
  }

  const showNotification = (notification: Notification) => {
    setCurrentNotification(notification)
    setNotifications(prev => prev.map(n => 
      n.id === notification.id ? { ...n, isActive: true } : n
    ))

    // Show toast notification
    toast({
      title: notification.title,
      description: notification.message,
      duration: 5000,
    })

    // Request browser notification if supported and permitted
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(notification.title, {
        body: notification.message,
        icon: '/favicon.ico',
        tag: notification.id
      })
    }
  }

  const dismissNotification = () => {
    setCurrentNotification(null)
  }

  const requestNotificationPermission = async () => {
    if ('Notification' in window && Notification.permission === 'default') {
      const permission = await Notification.requestPermission()
      if (permission === 'granted') {
        toast({
          title: "Notifications Enabled! 🔔",
          description: "You'll now receive wellness reminders throughout your day.",
          duration: 3000,
        })
      }
    }
  }

  const getIconForCategory = (category: string) => {
    switch (category) {
      case 'food': return <Apple className="w-4 h-4" />
      case 'music': return <Music className="w-4 h-4" />
      case 'movie': return <Film className="w-4 h-4" />
      case 'exercise': return <Dumbbell className="w-4 h-4" />
      default: return <Clock className="w-4 h-4" />
    }
  }

  return (
    <>
      {/* Notification Settings Card */}
      <Card className="backdrop-glass border-border/30 shadow-glow mb-6">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Bell className="w-5 h-5 text-primary" />
              <div>
                <h3 className="font-semibold">Smart Reminders</h3>
                <p className="text-sm text-muted-foreground">Get notified at the perfect times</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {!isEnabled && (
                <Button 
                  onClick={requestNotificationPermission}
                  size="sm"
                  variant="outline"
                  className="border-primary/20 hover:bg-primary/10"
                >
                  Enable Browser Notifications
                </Button>
              )}
              <Button 
                onClick={() => setIsEnabled(!isEnabled)}
                size="sm"
                variant={isEnabled ? "default" : "outline"}
              >
                {isEnabled ? 'Enabled' : 'Disabled'}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Active Notification Popup */}
      {currentNotification && (
        <div className="fixed top-4 right-4 z-50 max-w-md">
          <Card className="backdrop-glass border-border/30 shadow-glow animate-in slide-in-from-right">
            <CardContent className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 flex-1">
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white">
                    {getIconForCategory(currentNotification.category)}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gradient mb-1">{currentNotification.title}</h4>
                    <p className="text-sm text-muted-foreground">{currentNotification.message}</p>
                    <Badge variant="secondary" className="mt-2">
                      {currentNotification.time}
                    </Badge>
                  </div>
                </div>
                <Button 
                  onClick={dismissNotification}
                  size="sm"
                  variant="ghost"
                  className="p-1 h-8 w-8 flex-shrink-0"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </>
  )
}

export default NotificationSystem