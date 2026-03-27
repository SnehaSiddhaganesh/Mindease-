import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Clock, Calendar, CheckCircle } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'
import { apiClient } from '@/lib/apiClient'
import { useAuth } from '@/contexts/AuthContext'

interface ScheduleData {
  wake_up_time: string
  sleep_time: string
  work_start: string
  work_end: string
  breakfast_time: string
  lunch_time: string
  dinner_time: string
  exercise_time: string
}

interface ScheduleInputProps {
  onComplete: () => void
}

const ScheduleInput: React.FC<ScheduleInputProps> = ({ onComplete }) => {
  const { user } = useAuth()
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [schedule, setSchedule] = useState<ScheduleData>({
    wake_up_time: '07:00 AM',
    sleep_time: '10:30 PM',
    work_start: '09:00 AM',
    work_end: '05:00 PM',
    breakfast_time: '08:00 AM',
    lunch_time: '12:30 PM',
    dinner_time: '08:00 PM',
    exercise_time: '06:00 PM'
  })

  useEffect(() => {
    loadExistingSchedule()
  }, [user])

  const loadExistingSchedule = async () => {
    if (!user) return

    try {
      const response = await apiClient.schedules.get()
      
      if (response && response.schedule) {
        const data = response.schedule
        setSchedule({
          wake_up_time: convertTo12Hour(data.wake_up_time),
          sleep_time: convertTo12Hour(data.sleep_time),
          work_start: convertTo12Hour(data.work_start),
          work_end: convertTo12Hour(data.work_end),
          breakfast_time: convertTo12Hour(data.breakfast_time),
          lunch_time: convertTo12Hour(data.lunch_time),
          dinner_time: convertTo12Hour(data.dinner_time),
          exercise_time: convertTo12Hour(data.exercise_time)
        })
      }
    } catch (error) {
      console.error('Error loading schedule:', error)
    }
  }

  const handleTimeChange = (field: keyof ScheduleData, hour: string, minute: string, period: string) => {
    const time12Hour = `${hour.padStart(2, '0')}:${minute.padStart(2, '0')} ${period}`
    setSchedule(prev => ({ ...prev, [field]: time12Hour }))
  }

  const parseTime12Hour = (time: string) => {
    if (!time) return { hour: '8', minute: '00', period: 'AM' }
    const match = time.match(/(\d+):(\d+)\s*(AM|PM)/i)
    if (!match) return { hour: '8', minute: '00', period: 'AM' }
    return { hour: match[1], minute: match[2], period: match[3].toUpperCase() }
  }

  const convertTo12Hour = (time24: string): string => {
    const [hours, minutes] = time24.split(':').map(Number)
    const period = hours >= 12 ? 'PM' : 'AM'
    const hours12 = hours % 12 || 12
    return `${hours12.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')} ${period}`
  }

  const convertTo24Hour = (time12: string): string => {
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

  const handleSaveSchedule = async () => {
    if (!user) return

    setLoading(true)
    try {
      await apiClient.schedules.upsert(
        convertTo24Hour(schedule.wake_up_time),
        convertTo24Hour(schedule.sleep_time),
        convertTo24Hour(schedule.work_start),
        convertTo24Hour(schedule.work_end),
        convertTo24Hour(schedule.breakfast_time),
        convertTo24Hour(schedule.lunch_time),
        convertTo24Hour(schedule.dinner_time),
        convertTo24Hour(schedule.exercise_time)
      )

      toast({
        title: "Schedule Saved! 🎉",
        description: "Your daily routine has been saved successfully.",
        duration: 3000,
      })

      setTimeout(() => {
        onComplete()
      }, 1500)

    } catch (error) {
      console.error('Error saving schedule:', error)
      toast({
        title: "Error",
        description: "Failed to save your schedule. Please try again.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const timeSlots = [
    { key: 'wake_up_time' as keyof ScheduleData, label: 'Wake Up Time', icon: '🌅', description: 'When do you usually wake up?' },
    { key: 'breakfast_time' as keyof ScheduleData, label: 'Breakfast Time', icon: '🍳', description: 'Your morning meal time' },
    { key: 'work_start' as keyof ScheduleData, label: 'Work/Study Start', icon: '💼', description: 'When does your work or study begin?' },
    { key: 'lunch_time' as keyof ScheduleData, label: 'Lunch Time', icon: '🥗', description: 'Your midday meal time' },
    { key: 'work_end' as keyof ScheduleData, label: 'Work/Study End', icon: '✅', description: 'When does your work or study end?' },
    { key: 'exercise_time' as keyof ScheduleData, label: 'Exercise Time', icon: '🏋️', description: 'Your preferred workout time' },
    { key: 'dinner_time' as keyof ScheduleData, label: 'Dinner Time', icon: '🍽️', description: 'Your evening meal time' },
    { key: 'sleep_time' as keyof ScheduleData, label: 'Sleep Time', icon: '🌙', description: 'When do you usually go to bed?' }
  ]

  return (
    <div className="min-h-screen bg-hero relative overflow-hidden flex items-center justify-center p-4">
      <div className="max-w-4xl mx-auto w-full">
        <Card className="backdrop-glass border-border/30 shadow-glow">
          <CardHeader className="text-center pb-6">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-12 h-12 bg-animated rounded-full flex items-center justify-center animate-pulse-soft">
                <Calendar className="w-6 h-6 text-white" />
              </div>
              <CardTitle className="text-3xl font-bold text-gradient">Daily Schedule Setup</CardTitle>
            </div>
            <CardDescription className="text-lg">
              Tell us about your daily routine so we can provide personalized wellness recommendations at the perfect times
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {timeSlots.map((slot) => (
                <div key={slot.key} className="space-y-2">
                  <Label className="flex items-center gap-2 text-base font-medium">
                    <span className="text-xl">{slot.icon}</span>
                    {slot.label}
                  </Label>
                  <div className="flex gap-2">
                    <Select 
                      value={parseTime12Hour(schedule[slot.key]).hour}
                      onValueChange={(hour) => {
                        const { minute, period } = parseTime12Hour(schedule[slot.key])
                        handleTimeChange(slot.key, hour, minute, period)
                      }}
                    >
                      <SelectTrigger className="w-[100px]">
                        <SelectValue>{parseTime12Hour(schedule[slot.key]).hour}</SelectValue>
                      </SelectTrigger>
                      <SelectContent>
                        {Array.from({ length: 12 }, (_, i) => (i + 1).toString()).map(h => (
                          <SelectItem key={h} value={h}>{h}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Select 
                      value={parseTime12Hour(schedule[slot.key]).minute}
                      onValueChange={(minute) => {
                        const { hour, period } = parseTime12Hour(schedule[slot.key])
                        handleTimeChange(slot.key, hour, minute, period)
                      }}
                    >
                      <SelectTrigger className="w-[100px]">
                        <SelectValue>{parseTime12Hour(schedule[slot.key]).minute}</SelectValue>
                      </SelectTrigger>
                      <SelectContent>
                        {['00', '15', '30', '45'].map(m => (
                          <SelectItem key={m} value={m}>{m}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Select 
                      value={parseTime12Hour(schedule[slot.key]).period}
                      onValueChange={(period) => {
                        const { hour, minute } = parseTime12Hour(schedule[slot.key])
                        handleTimeChange(slot.key, hour, minute, period)
                      }}
                    >
                      <SelectTrigger className="w-[100px]">
                        <SelectValue>{parseTime12Hour(schedule[slot.key]).period}</SelectValue>
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="AM">AM</SelectItem>
                        <SelectItem value="PM">PM</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <p className="text-sm text-muted-foreground">{slot.description}</p>
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-border/30">
              <div className="text-center space-y-4">
                <p className="text-muted-foreground">
                  Your schedule will help us suggest the right activities at the perfect times throughout your day.
                </p>
                <Button 
                  onClick={handleSaveSchedule}
                  disabled={loading}
                  className="btn-hero px-8 py-3 text-lg"
                  size="lg"
                >
                  {loading ? (
                    <>
                      <Clock className="w-5 h-5 mr-2 animate-spin" />
                      Saving Schedule...
                    </>
                  ) : (
                    <>
                      <CheckCircle className="w-5 h-5 mr-2" />
                      Save My Schedule
                    </>
                  )}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default ScheduleInput