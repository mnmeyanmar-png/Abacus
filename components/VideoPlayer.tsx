
import React from 'react';
import type { VideoLesson } from '../types';

interface VideoPlayerProps {
  lesson: VideoLesson | null;
}

const extractYouTubeID = (url: string): string | null => {
  if (!url) return null;
  let videoId: string | null = null;
  try {
    const urlObj = new URL(url);
    if (urlObj.hostname === 'www.youtube.com' || urlObj.hostname === 'youtube.com') {
      videoId = urlObj.searchParams.get('v');
    } else if (urlObj.hostname === 'youtu.be') {
      videoId = urlObj.pathname.substring(1);
    }
  } catch (error) {
    // Regex fallback for URLs that fail to parse
    const regex = /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:[^\/\n\s]+\/\S+\/|(?:v|e(?:mbed)?)\/|\S*?[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
    const match = url.match(regex);
    if (match) {
      videoId = match[1];
    }
  }
  return videoId;
};

export const VideoPlayer: React.FC<VideoPlayerProps> = ({ lesson }) => {
  if (!lesson) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gray-800 rounded-lg">
        <p className="text-gray-400 text-xl">သင်ခန်းစာတစ်ခုကို ရွေးချယ်ပါ</p>
      </div>
    );
  }

  const videoId = extractYouTubeID(lesson.youtube_url);
  const embedUrl = videoId ? `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0` : '';

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col space-y-4">
      <div className="aspect-w-16 aspect-h-9 bg-black rounded-xl shadow-2xl overflow-hidden">
        {videoId ? (
          <iframe
            src={embedUrl}
            title={lesson.title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full"
          ></iframe>
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-800">
            <p className="text-red-400">Invalid YouTube URL</p>
          </div>
        )}
      </div>
      <div className="bg-gray-800 p-4 rounded-lg shadow-lg">
          <h2 className="text-2xl font-bold text-white">{lesson.title}</h2>
          <p className="text-gray-400 mt-1">သင်ခန်းစာ အမှတ်စဉ် {lesson.id}</p>
      </div>
    </div>
  );
};
