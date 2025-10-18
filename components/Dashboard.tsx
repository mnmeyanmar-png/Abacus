import React, { useState, useEffect } from 'react';
import type { Session } from '@supabase/supabase-js';
import { supabase } from '../services/supabaseClient';
import type { VideoLesson } from '../types';

interface DashboardProps {
  session: Session;
}

type FormState = {
    id: number | null,
    title: string;
    youtube_url: string;
}

export const Dashboard: React.FC<DashboardProps> = ({ session }) => {
  const [loading, setLoading] = useState(true);
  const [lessons, setLessons] = useState<VideoLesson[]>([]);
  const [formState, setFormState] = useState<FormState>({ id: null, title: '', youtube_url: '' });
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getLessons();
  }, []);

  const getLessons = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('lessons')
      .select('*')
      .order('id', { ascending: true });

    if (error) {
      console.error('Error fetching lessons:', error);
      setError(error.message);
    } else {
      setLessons(data || []);
    }
    setLoading(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const { name, value } = e.target;
      setFormState(prev => ({...prev, [name]: value}));
  }

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (!formState.title || !formState.youtube_url) {
          setError("Title and URL are required.");
          return;
      }
      setError(null);

      // If id exists, update. Otherwise, insert.
      const { error } = formState.id
        ? await supabase.from('lessons').update({ title: formState.title, youtube_url: formState.youtube_url }).eq('id', formState.id)
        : await supabase.from('lessons').insert({ title: formState.title, youtube_url: formState.youtube_url });

      if (error) {
          setError(error.message);
      } else {
          setFormState({ id: null, title: '', youtube_url: '' }); // Reset form
          await getLessons(); // Refresh list
      }
  }

  const handleEdit = (lesson: VideoLesson) => {
      setFormState({ id: lesson.id, title: lesson.title, youtube_url: lesson.youtube_url });
      window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this lesson?')) {
        const { error } = await supabase.from('lessons').delete().eq('id', id);
        if (error) {
            setError(error.message);
        } else {
            await getLessons();
        }
    }
  }

  const isEditing = formState.id !== null;

  return (
    <div className="container mx-auto p-4 md:p-8">
      <header className="flex items-center justify-between pb-4 mb-6 border-b border-gray-700">
        <div>
          <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>
          <p className="text-gray-400">Logged in as: {session.user.email}</p>
        </div>
        <button
          onClick={() => supabase.auth.signOut()}
          className="px-4 py-2 font-semibold text-white bg-red-600 rounded-md hover:bg-red-700"
        >
          Sign Out
        </button>
      </header>

      <section className="p-6 mb-8 bg-gray-800 rounded-lg">
        <h2 className="text-2xl font-bold mb-4">{isEditing ? 'Edit Lesson' : 'Add New Lesson'}</h2>
        <form onSubmit={handleFormSubmit} className="space-y-4">
             <div>
                <label htmlFor="title" className="block mb-1 text-sm font-medium text-gray-300">Title</label>
                <input type="text" name="title" id="title" value={formState.title} onChange={handleInputChange} className="w-full p-2 bg-gray-700 rounded-md focus:ring-cyan-500 focus:outline-none"/>
             </div>
             <div>
                <label htmlFor="youtube_url" className="block mb-1 text-sm font-medium text-gray-300">YouTube URL</label>
                <input type="url" name="youtube_url" id="youtube_url" value={formState.youtube_url} onChange={handleInputChange} className="w-full p-2 bg-gray-700 rounded-md focus:ring-cyan-500 focus:outline-none"/>
             </div>
             <div className="flex items-center space-x-4">
                <button type="submit" className="px-5 py-2 font-bold text-white bg-cyan-600 rounded-md hover:bg-cyan-700">{isEditing ? 'Update Lesson' : 'Add Lesson'}</button>
                {isEditing && <button type="button" onClick={() => setFormState({id: null, title: '', youtube_url: ''})} className="px-5 py-2 font-bold text-gray-300 bg-gray-600 rounded-md hover:bg-gray-500">Cancel Edit</button>}
             </div>
        </form>
      </section>

       <section>
            <h2 className="text-2xl font-bold mb-4">Existing Lessons</h2>
             {loading ? (
                <p className="text-gray-400">Loading lessons...</p>
             ) : error ? (
                <p className="text-red-400">Error: {error}</p>
             ) : (
                <div className="space-y-3">
                    {lessons.map(lesson => (
                        <div key={lesson.id} className="flex items-center justify-between p-4 bg-gray-800 rounded-md">
                            <div>
                                <p className="font-bold text-white">{lesson.id}. {lesson.title}</p>
                                <p className="text-sm text-gray-400">{lesson.youtube_url}</p>
                            </div>
                            <div className="flex space-x-2">
                                <button onClick={() => handleEdit(lesson)} className="px-3 py-1 text-sm font-medium text-white bg-yellow-600 rounded-md hover:bg-yellow-700">Edit</button>
                                <button onClick={() => handleDelete(lesson.id)} className="px-3 py-1 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700">Delete</button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
       </section>

    </div>
  );
};
