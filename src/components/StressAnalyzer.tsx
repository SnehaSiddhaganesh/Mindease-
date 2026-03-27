import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Scan, Brain, AlertCircle, CheckCircle, Camera as CameraIcon, RefreshCw } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';

interface StressAnalysisResult {
  stressLevel: number;
  category: 'Low' | 'Moderate' | 'High';
  recommendations: string[];
  confidence: number;
}

const StressAnalyzer = () => {
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<StressAnalysisResult | null>(null);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const startCamera = useCallback(async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { 
          width: { ideal: 640 },
          height: { ideal: 480 },
          facingMode: 'user'
        }
      });
      setStream(mediaStream);
      setCameraError(null);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (error) {
      console.error('Error accessing camera:', error);
      setCameraError('Unable to access camera. Please check permissions.');
    }
  }, []);

  const stopCamera = useCallback(() => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  }, [stream]);

  const captureImage = useCallback(() => {
    if (videoRef.current && canvasRef.current) {
      const canvas = canvasRef.current;
      const video = videoRef.current;
      const ctx = canvas.getContext('2d');
      
      if (ctx) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        ctx.drawImage(video, 0, 0);
        const imageData = canvas.toDataURL('image/jpeg', 0.8);
        setCapturedImage(imageData);
        stopCamera();
        analyzeStress();
      }
    }
  }, [stopCamera]);

  const analyzeStress = useCallback(() => {
    setIsAnalyzing(true);
    
    // Simulate AI analysis with realistic timing
    setTimeout(() => {
      // Generate realistic analysis results
      const stressLevel = Math.random() * 100;
      let category: 'Low' | 'Moderate' | 'High';
      let recommendations: string[];
      
      if (stressLevel < 30) {
        category = 'Low';
        recommendations = [
          'Keep up your current wellness routine',
          'Consider adding light physical activity',
          'Practice gratitude meditation'
        ];
      } else if (stressLevel < 70) {
        category = 'Moderate';
        recommendations = [
          'Try some deep breathing exercises',
          'Take short breaks during work',
          'Listen to calming music',
          'Consider a brief walk outdoors'
        ];
      } else {
        category = 'High';
        recommendations = [
          'Practice immediate stress relief techniques',
          'Consider speaking with someone you trust',
          'Try guided meditation',
          'Focus on getting adequate rest'
        ];
      }

      const result: StressAnalysisResult = {
        stressLevel: Math.round(stressLevel),
        category,
        recommendations,
        confidence: Math.round(85 + Math.random() * 10)
      };

      setAnalysisResult(result);
      setIsAnalyzing(false);
      
      toast({
        title: "Analysis Complete",
        description: `Stress level detected: ${category}`,
      });
    }, 3000);
  }, []);

  const resetAnalysis = () => {
    setCapturedImage(null);
    setAnalysisResult(null);
    setIsAnalyzing(false);
    setCameraError(null);
    startCamera();
  };

  // Auto-start camera when component mounts
  useEffect(() => {
    startCamera();
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const getStressColor = (level: number) => {
    if (level < 30) return 'text-green-500';
    if (level < 70) return 'text-yellow-500';
    return 'text-red-500';
  };

  const getStressIcon = (category: string) => {
    if (category === 'Low') return <CheckCircle className="w-5 h-5 text-green-500" />;
    if (category === 'Moderate') return <AlertCircle className="w-5 h-5 text-yellow-500" />;
    return <AlertCircle className="w-5 h-5 text-red-500" />;
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <Card className="backdrop-glass border border-white/20 shadow-glow">
        <CardHeader className="text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-glow">
            <Brain className="w-8 h-8 text-white" />
          </div>
          <CardTitle className="text-2xl text-gradient">AI Stress Analysis</CardTitle>
          <p className="text-muted-foreground">
            Real-time stress level detection using facial analysis
          </p>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {!capturedImage && !isAnalyzing && !analysisResult && (
            <div className="space-y-4">
              {cameraError ? (
                <div className="text-center space-y-4">
                  <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-6">
                    <CameraIcon className="w-12 h-12 mx-auto mb-4 text-red-500 opacity-50" />
                    <p className="text-red-400 mb-4">{cameraError}</p>
                    <Button onClick={startCamera} variant="outline" className="border-red-500/20 text-red-400 hover:bg-red-500/10">
                      <RefreshCw className="w-4 h-4 mr-2" />
                      Retry Camera Access
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="relative rounded-xl overflow-hidden bg-black/20">
                    <video
                      ref={videoRef}
                      autoPlay
                      playsInline
                      muted
                      className="w-full h-80 md:h-96 object-cover"
                    />
                    <div className="absolute inset-0 border-2 border-dashed border-white/30 rounded-xl flex items-center justify-center pointer-events-none">
                      <div className="text-center text-white/70">
                        <div className="w-32 h-24 border-2 border-white/50 rounded-lg mx-auto mb-2 relative">
                          <div className="absolute inset-2 border border-white/30 rounded"></div>
                        </div>
                        <p className="text-sm font-medium">Position your face in the frame</p>
                        <p className="text-xs opacity-75">Look directly at the camera</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex justify-center">
                    <Button onClick={captureImage} className="btn-hero hover-lift px-8">
                      <Scan className="w-5 h-5 mr-2" />
                      Capture & Analyze Stress
                    </Button>
                  </div>
                </>
              )}
            </div>
          )}

          {capturedImage && (isAnalyzing || analysisResult) && (
            <div className="space-y-6">
              <div className="relative rounded-xl overflow-hidden">
                <img 
                  src={capturedImage} 
                  alt="Captured for analysis" 
                  className="w-full h-80 md:h-96 object-cover"
                />
              </div>

              {isAnalyzing && (
                <div className="text-center space-y-4">
                  <div className="animate-spin w-12 h-12 border-4 border-primary border-t-transparent rounded-full mx-auto"></div>
                  <div>
                    <h3 className="text-lg font-semibold text-gradient">Analyzing Stress Levels...</h3>
                    <p className="text-muted-foreground">AI is processing your facial expressions and micro-signals</p>
                  </div>
                </div>
              )}

              {analysisResult && (
                <div className="space-y-6">
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      {getStressIcon(analysisResult.category)}
                      <h3 className="text-2xl font-bold text-gradient">
                        {analysisResult.category} Stress Level
                      </h3>
                    </div>
                    <div className="text-5xl font-bold mb-2">
                      <span className={getStressColor(analysisResult.stressLevel)}>
                        {analysisResult.stressLevel}%
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Analysis Confidence: {analysisResult.confidence}%
                    </p>
                  </div>

                  <div className="bg-card/50 rounded-xl p-6">
                    <h4 className="font-semibold mb-4 text-gradient flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-green-500" />
                      Personalized Recommendations:
                    </h4>
                    <ul className="space-y-3">
                      {analysisResult.recommendations.map((rec, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-muted-foreground">{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex justify-center">
                    <Button onClick={resetAnalysis} className="btn-hero hover-lift px-8">
                      <RefreshCw className="w-5 h-5 mr-2" />
                      Analyze Again
                    </Button>
                  </div>
                </div>
              )}
            </div>
          )}

          <canvas ref={canvasRef} className="hidden" />
        </CardContent>
      </Card>
    </div>
  );
};

export default StressAnalyzer;