
// This file simulates fetching data from a Supabase backend.
// To connect to your actual Supabase project, you would:
// 1. Install the Supabase client library: `npm install @supabase/supabase-js`
// 2. Uncomment the Supabase client initialization code.
// 3. Replace the placeholder credentials with your Supabase URL and anon key.
//    It's best practice to store these in environment variables.
// 4. Uncomment the real `fetchLessons` function and remove the mock version.

// import { createClient } from '@supabase/supabase-js';
import type { VideoLesson } from '../types';

// --- Real Supabase Client Setup (Commented Out) ---
// const supabaseUrl = 'YOUR_SUPABASE_URL'; // Replace with your Supabase project URL
// const supabaseAnonKey = 'YOUR_SUPABASE_ANON_KEY'; // Replace with your Supabase anon key
//
// if (!supabaseUrl || !supabaseAnonKey) {
//   throw new Error("Supabase URL and anon key are required.");
// }
//
// const supabase = createClient(supabaseUrl, supabaseAnonKey);
//
// export const fetchLessons = async (): Promise<VideoLesson[]> => {
//   const { data, error } = await supabase
//     .from('lessons') // Assuming your table is named 'lessons'
//     .select('*')
//     .order('id', { ascending: true });
//
//   if (error) {
//     console.error('Error fetching lessons:', error);
//     throw new Error(error.message);
//   }
//
//   return data || [];
// };


// --- Mock Service for Demonstration ---
const mockLessons: VideoLesson[] = [
  { id: 1, title: 'အပိုင်း (၁) - ပေသီးမိတ်ဆက်', youtube_url: 'https://www.youtube.com/watch?v=7h82a6HNYyI', created_at: new Date().toISOString() },
  { id: 2, title: 'အပိုင်း (၂) - ပေသီးပေါ်မှာ ကိန်းတွေကို ဘယ်လိုထားမလဲ', youtube_url: 'https://www.youtube.com/watch?v=s5R5f5TEo-Q', created_at: new Date().toISOString() },
  { id: 3, title: 'အပိုင်း (၃) - လက်ချောင်းတွေ ဘယ်လိုသုံးမလဲ', youtube_url: 'https://www.youtube.com/watch?v=K3y3CPEgaOU', created_at: new Date().toISOString() },
  { id: 4, title: 'အပိုင်း (၄) - ပေါင်းခြင်း၊ နှုတ်ခြင်း အခြေခံ', youtube_url: 'https://www.youtube.com/watch?v=ZJmJe0sVj2c', created_at: new Date().toISOString() },
  { id: 5, title: 'အပိုင်း (၅) - သူငယ်ချင်းကိန်း (၅) ပေါင်းနည်း', youtube_url: 'https://www.youtube.com/watch?v=t5A5aR3z_KE', created_at: new Date().toISOString() },
  { id: 6, title: 'အပိုင်း (၆) - သူငယ်ချင်းကိန်း (၅) နှုတ်နည်း', youtube_url: 'https://www.youtube.com/watch?v=B7bH_I-5fZE', created_at: new Date().toISOString() },
  { id: 7, title: 'အပိုင်း (၇) - သူငယ်ချင်းကိန်း (၁၀) ပေါင်းနည်း', youtube_url: 'https://www.youtube.com/watch?v=K_TfYWpQv4Q', created_at: new Date().toISOString() },
  { id: 8, title: 'အပိုင်း (၈) - သူငယ်ချင်းကိန်း (၁၀) နှုတ်နည်း', youtube_url: 'https://www.youtube.com/watch?v=3-VAMJgDqMA', created_at: new Date().toISOString() },
];

export const fetchLessons = (): Promise<VideoLesson[]> => {
  console.log("Fetching mock lessons...");
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockLessons);
    }, 800); // Simulate network delay
  });
};
