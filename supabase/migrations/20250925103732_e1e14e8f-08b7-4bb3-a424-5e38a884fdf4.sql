-- Create user profiles table
CREATE TABLE IF NOT EXISTS user_profiles (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users NOT NULL,
    full_name TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create daily schedules table  
CREATE TABLE IF NOT EXISTS daily_schedules (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users NOT NULL,
    wake_up_time TIME NOT NULL,
    sleep_time TIME NOT NULL,
    work_start TIME NOT NULL,
    work_end TIME NOT NULL,
    breakfast_time TIME NOT NULL,
    lunch_time TIME NOT NULL,
    dinner_time TIME NOT NULL,
    exercise_time TIME NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create stress assessments table
CREATE TABLE IF NOT EXISTS stress_assessments (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users NOT NULL,
    stress_level TEXT CHECK (stress_level IN ('low', 'moderate', 'high')) NOT NULL,
    mood_score INTEGER CHECK (mood_score >= 1 AND mood_score <= 10),
    energy_score INTEGER CHECK (energy_score >= 1 AND energy_score <= 10),
    focus_score INTEGER CHECK (focus_score >= 1 AND focus_score <= 10),
    total_score INTEGER NOT NULL,
    assessment_data JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create recommendations table
CREATE TABLE IF NOT EXISTS recommendations (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users NOT NULL,
    category TEXT CHECK (category IN ('movie', 'music', 'exercise', 'food')) NOT NULL,
    title TEXT NOT NULL,
    description TEXT,
    time_slot TIME,
    youtube_url TEXT,
    image_url TEXT,
    is_completed BOOLEAN DEFAULT FALSE,
    feedback TEXT CHECK (feedback IN ('helpful', 'not_helpful')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create user feedback table
CREATE TABLE IF NOT EXISTS user_feedback (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users NOT NULL,
    recommendation_id UUID REFERENCES recommendations(id),
    feedback_type TEXT CHECK (feedback_type IN ('helpful', 'not_helpful')) NOT NULL,
    comment TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS on all tables
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE daily_schedules ENABLE ROW LEVEL SECURITY;
ALTER TABLE stress_assessments ENABLE ROW LEVEL SECURITY;
ALTER TABLE recommendations ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_feedback ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for user_profiles
CREATE POLICY "Users can view own profile" ON user_profiles FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own profile" ON user_profiles FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own profile" ON user_profiles FOR UPDATE USING (auth.uid() = user_id);

-- Create RLS policies for daily_schedules
CREATE POLICY "Users can view own schedule" ON daily_schedules FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own schedule" ON daily_schedules FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own schedule" ON daily_schedules FOR UPDATE USING (auth.uid() = user_id);

-- Create RLS policies for stress_assessments
CREATE POLICY "Users can view own assessments" ON stress_assessments FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own assessments" ON stress_assessments FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Create RLS policies for recommendations
CREATE POLICY "Users can view own recommendations" ON recommendations FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own recommendations" ON recommendations FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own recommendations" ON recommendations FOR UPDATE USING (auth.uid() = user_id);

-- Create RLS policies for user_feedback
CREATE POLICY "Users can view own feedback" ON user_feedback FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own feedback" ON user_feedback FOR INSERT WITH CHECK (auth.uid() = user_id);