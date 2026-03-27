-- Add image_url column to recommendations table for food item pictures
ALTER TABLE public.recommendations 
ADD COLUMN IF NOT EXISTS image_url TEXT;

-- Update existing recommendations to include image URLs for food items
UPDATE public.recommendations 
SET image_url = CASE 
  WHEN category = 'food' AND title ILIKE '%breakfast%' THEN 'https://images.unsplash.com/photo-1567306295070-04611186e322?w=400&h=300&fit=crop'
  WHEN category = 'food' AND title ILIKE '%almond%' THEN 'https://images.unsplash.com/photo-1508062878650-88b52897f298?w=400&h=300&fit=crop'
  WHEN category = 'food' AND title ILIKE '%smoothie%' THEN 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=400&h=300&fit=crop'
  WHEN category = 'food' AND title ILIKE '%dinner%' THEN 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop'
  WHEN category = 'food' AND title ILIKE '%tea%' THEN 'https://images.unsplash.com/photo-1597318813038-621d4fec8b77?w=400&h=300&fit=crop'
  ELSE NULL
END
WHERE category = 'food' AND image_url IS NULL;