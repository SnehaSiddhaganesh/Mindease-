-- First, delete duplicate schedules, keeping only the most recent one for each user
DELETE FROM daily_schedules
WHERE id NOT IN (
  SELECT DISTINCT ON (user_id) id
  FROM daily_schedules
  ORDER BY user_id, updated_at DESC
);

-- Add unique constraint on user_id to prevent duplicates
ALTER TABLE daily_schedules
ADD CONSTRAINT daily_schedules_user_id_key UNIQUE (user_id);