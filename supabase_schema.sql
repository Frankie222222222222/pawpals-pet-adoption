-- Create tables for the Pet Adoption App

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Pets Table
CREATE TABLE pets (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  breed TEXT NOT NULL,
  location TEXT NOT NULL,
  age TEXT NOT NULL,
  sex TEXT CHECK (sex IN ('Male', 'Female')),
  weight TEXT NOT NULL,
  energy TEXT CHECK (energy IN ('Low', 'Medium', 'High')),
  is_vaccinated BOOLEAN DEFAULT false,
  is_neutered BOOLEAN DEFAULT false,
  is_friendly BOOLEAN DEFAULT false,
  about TEXT,
  images TEXT[] DEFAULT '{}',
  distance TEXT, -- In a real app, calculate via PostGIS, but storing text for simple MVP
  category TEXT CHECK (category IN ('Dogs', 'Cats', 'Rabbits')),
  is_featured BOOLEAN DEFAULT false,
  status TEXT CHECK (status IN ('Available', 'Pending', 'Adopted')) DEFAULT 'Available',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Posts Table (User Feed)
CREATE TABLE posts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_name TEXT NOT NULL,
  user_avatar TEXT,
  image TEXT NOT NULL,
  caption TEXT,
  likes INTEGER DEFAULT 0,
  comments INTEGER DEFAULT 0,
  is_following BOOLEAN DEFAULT false, -- Simplified for MVP
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Applications Table
CREATE TABLE applications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  pet_id UUID REFERENCES pets(id), -- Link to pet
  user_id UUID, -- Placeholder for auth user id
  status TEXT CHECK (status IN ('Reviewing', 'Approved', 'Rejected')) DEFAULT 'Reviewing',
  submitted_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS (Row Level Security) - optional but recommended
ALTER TABLE pets ENABLE ROW LEVEL SECURITY;
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE applications ENABLE ROW LEVEL SECURITY;

-- Simple policies for public read access (MVP)
CREATE POLICY "Allow public read access on pets" ON pets FOR SELECT USING (true);
CREATE POLICY "Allow public read access on posts" ON posts FOR SELECT USING (true);
CREATE POLICY "Allow public read access on applications" ON applications FOR SELECT USING (true);

-- Allow authenticated insert/update (if auth is setup, otherwise these tables are read-only for public)
-- For now, enabling public full access for development if needed, or stick to read-only.
-- Let's stick to public read, and assume manual inserts via Supabase dashboard or seed script for now.
