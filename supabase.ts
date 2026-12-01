import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type DailyProgress = {
  id: string;
  date: string;
  water_cups: number;
  water_goal: number;
  workout_done: boolean;
  challenge_day: number;
  challenge_active: boolean;
  created_at: string;
  updated_at: string;
};

export type UserProfile = {
  id: string;
  name: string | null;
  weight_kg: number | null;
  height_cm: number | null;
  fitness_goal: string | null;
  notifications_enabled: boolean;
  workout_reminders: boolean;
  water_reminders: boolean;
  units_metric: boolean;
  created_at: string;
  updated_at: string;
};
