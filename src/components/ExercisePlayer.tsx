import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Pause, Play, StopCircle, Clock } from 'lucide-react';

interface ExercisePlayerProps {
  exercise: {
    id: number;
    title: string;
    description: string;
    duration: string; // e.g., "15 min"
    category?: string;
  } | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const parseMinutes = (duration: string) => {
  const match = duration.match(/(\d+)/);
  return match ? parseInt(match[1], 10) : 5;
};

const ExercisePlayer: React.FC<ExercisePlayerProps> = ({ exercise, open, onOpenChange }) => {
  const totalSeconds = React.useMemo(() => (exercise ? parseMinutes(exercise.duration) * 60 : 0), [exercise]);
  const [secondsLeft, setSecondsLeft] = React.useState(totalSeconds);
  const [isRunning, setIsRunning] = React.useState(true);

  // Reset when exercise changes or dialog opens
  React.useEffect(() => {
    if (open && exercise) {
      const secs = parseMinutes(exercise.duration) * 60;
      setSecondsLeft(secs);
      setIsRunning(true);
    }
  }, [open, exercise]);

  // Countdown effect
  React.useEffect(() => {
    if (!open || !isRunning || secondsLeft <= 0) return;
    const interval = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [open, isRunning, secondsLeft]);

  const minutes = Math.floor(secondsLeft / 60).toString().padStart(2, '0');
  const seconds = (secondsLeft % 60).toString().padStart(2, '0');
  const progress = totalSeconds ? ((totalSeconds - secondsLeft) / totalSeconds) * 100 : 0;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-2xl">
            {exercise ? exercise.title : 'Exercise'}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {exercise && (
            <>
              <div className="text-muted-foreground">{exercise.description}</div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  Target: {exercise.duration}
                </div>
                <div className="text-3xl font-bold tabular-nums">
                  {minutes}:{seconds}
                </div>
              </div>

              <Progress value={progress} />

              <div className="flex items-center gap-2">
                <Button onClick={() => setIsRunning((v) => !v)} className="flex-1">
                  {isRunning ? (
                    <>
                      <Pause className="h-4 w-4 mr-2" />
                      Pause
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4 mr-2" />
                      Resume
                    </>
                  )}
                </Button>
                <Button variant="outline" onClick={() => onOpenChange(false)}>
                  <StopCircle className="h-4 w-4 mr-2" />
                  Stop
                </Button>
              </div>

              {secondsLeft <= 0 && (
                <div className="p-3 rounded-md bg-primary/10 text-primary text-center font-medium">
                  Great job! Exercise complete.
                </div>
              )}
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ExercisePlayer;
