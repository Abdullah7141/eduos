import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

interface ClassCardProps {
  title: string;
  educator: string;
  date: string;
  time: string;
  description: string;
  upvotes: number;
  duration: number;
  maxStudents: number;
  currentStudents: number;
  price: number;
  category: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  meetingLink: string;
  isUpvoted: boolean;
  isJoined: boolean;
}

const ClassCard: React.FC<ClassCardProps> = ({
  title,
  educator,
  date,
  time,
  description,
  upvotes,
  duration,
  maxStudents,
  currentStudents,
  price,
  category,
  level,
  meetingLink,
  isUpvoted: initialIsUpvoted,
  isJoined: initialIsJoined,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [isUpvoted, setIsUpvoted] = useState(initialIsUpvoted);
  const [upvoteCount, setUpvoteCount] = useState(upvotes);
  const [isJoined, setIsJoined] = useState(initialIsJoined);
  const [currentStudentCount, setCurrentStudentCount] = useState(currentStudents);

  const handleUpvote = () => {
    setIsUpvoted(!isUpvoted);
    setUpvoteCount(prev => isUpvoted ? prev - 1 : prev + 1);
  };

  const handleZoom = () => {
    window.open(meetingLink, '_blank');
  };

  const handleJoinToggle = () => {
    if (!isJoined && currentStudentCount >= maxStudents) {
      alert('Sorry, this class is full!');
      return;
    }
    setIsJoined(!isJoined);
    setCurrentStudentCount(prev => isJoined ? prev - 1 : prev + 1);
  };

  return (
    <motion.div
      ref={cardRef}
      className="class-card bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden transform transition-all duration-300"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              {title}
            </h3>
            <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
              <span>by</span>
              <Link
                to={`/educator/${educator.toLowerCase().replace(/\s+/g, '-')}`}
                className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300"
              >
                {educator}
              </Link>
            </div>
          </div>
          <div className="flex space-x-2">
            <span className="px-3 py-1 text-sm font-medium text-primary-600 dark:text-primary-400 bg-primary-100 dark:bg-primary-900 rounded-full">
              {category}
            </span>
            <span className="px-3 py-1 text-sm font-medium text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 rounded-full">
              {level}
            </span>
          </div>
        </div>

        <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
          {description}
        </p>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <svg
                className="w-5 h-5 text-gray-500 dark:text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {duration} min
              </span>
            </div>
            <div className="flex items-center space-x-1">
              <svg
                className="w-5 h-5 text-gray-500 dark:text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {currentStudentCount}/{maxStudents}
              </span>
            </div>
          </div>
          <div className="text-lg font-semibold text-primary-600 dark:text-primary-400">
            ${price}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex space-x-2">
            <button
              onClick={handleUpvote}
              className={`flex items-center space-x-1 px-4 py-2 rounded-lg transition-colors ${
                isUpvoted
                  ? 'bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-400'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              <svg
                className="w-5 h-5"
                fill={isUpvoted ? "currentColor" : "none"}
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 15l7-7 7 7"
                />
              </svg>
              <span>{upvoteCount}</span>
            </button>

            <button
              onClick={handleZoom}
              className="flex items-center space-x-1 px-4 py-2 rounded-lg bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                />
              </svg>
              <span>Join Zoom</span>
            </button>
          </div>

          <button
            onClick={handleJoinToggle}
            className={`px-6 py-2 rounded-lg font-medium transition-colors ${
              isJoined
                ? 'bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-800'
                : 'bg-primary-600 dark:bg-primary-500 text-white hover:bg-primary-700 dark:hover:bg-primary-600'
            }`}
          >
            {isJoined ? 'Leave' : 'Join'}
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ClassCard; 