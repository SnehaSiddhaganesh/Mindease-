import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'
import ScheduleInput from '@/components/ScheduleInput'
import { FloatingParticles } from '@/components/FloatingParticles'

const SchedulePage = () => {
  const navigate = useNavigate()

  const handleScheduleComplete = () => {
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen bg-hero relative overflow-hidden">
      <FloatingParticles />
      
      {/* Back to Dashboard Button */}
      <Button 
        onClick={() => navigate('/dashboard')}
        variant="ghost"
        className="absolute top-4 left-4 z-50"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Dashboard
      </Button>
      
      <ScheduleInput onComplete={handleScheduleComplete} />
    </div>
  )
}

export default SchedulePage