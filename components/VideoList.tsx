
import React from 'react';
import type { VideoLesson } from '../types';

interface VideoListProps {
  lessons: VideoLesson[];
  selectedLesson: VideoLesson | null;
  onSelectLesson: (lesson: VideoLesson) => void;
}

const LessonItem: React.FC<{
  lesson: VideoLesson;
  isSelected: boolean;
  onSelect: () => void;
}> = ({ lesson, isSelected, onSelect }) => {
  const baseClasses = "w-full text-left p-3 rounded-lg transition-colors duration-200 flex items-center space-x-3";
  const selectedClasses = "bg-cyan-600 text-white shadow-lg";
  const unselectedClasses = "bg-gray-700 hover:bg-gray-600 text-gray-200";

  return (
    <button
      onClick={onSelect}
      className={`${baseClasses} ${isSelected ? selectedClasses : unselectedClasses}`}
    >
      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold ${isSelected ? 'bg-white text-cyan-700' : 'bg-gray-600 text-gray-300'}`}>
        {lesson.id}
      </div>
      <span className="flex-grow">{lesson.title}</span>
    </button>
  );
};

export const VideoList: React.FC<VideoListProps> = ({ lessons, selectedLesson, onSelectLesson }) => {
  return (
    <div className="p-4 space-y-2">
      <h2 className="text-lg font-semibold text-gray-300 px-2 mb-2">သင်ခန်းစာများ</h2>
      {lessons.map((lesson) => (
        <LessonItem
          key={lesson.id}
          lesson={lesson}
          isSelected={selectedLesson?.id === lesson.id}
          onSelect={() => onSelectLesson(lesson)}
        />
      ))}
    </div>
  );
};
