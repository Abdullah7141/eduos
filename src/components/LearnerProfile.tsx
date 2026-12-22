import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

interface EnrolledClass {
  id: string;
  title: string;
  educator: string;
  progress: number;
}

const LearnerProfile: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'profile' | 'classes'>('profile');
  const [enrolledClasses] = useState<EnrolledClass[]>([
    { id: '1', title: 'Introduction to React', educator: 'Jane Doe', progress: 75 },
    { id: '2', title: 'Advanced JavaScript', educator: 'John Smith', progress: 50 },
  ]);

  if (!user) {
    return <div className="text-center text-red-500">Please log in to view your profile.</div>;
  }

  const fullName = user.fullName || 'N/A';
  const email = user.email || 'N/A';
  const role = 'Learner';

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">Learner Profile</h1>

      <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6 mb-8">
        <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">User Information</h2>
        <p className="text-gray-700 dark:text-gray-300 mb-2"><strong>Name:</strong> {fullName}</p>
        <p className="text-gray-700 dark:text-gray-300 mb-2"><strong>Email:</strong> {email}</p>
        <p className="text-gray-700 dark:text-gray-300"><strong>Role:</strong> {role}</p>
      </div>

      <div className="border-b border-gray-200 dark:border-gray-700">
        <nav className="-mb-px flex space-x-8" aria-label="Tabs">
          <button
            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'profile'
                ? 'border-primary-500 text-primary-600 dark:text-primary-400'
                : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 hover:border-gray-300 dark:hover:text-gray-300 dark:hover:border-gray-500'
            }`}
            onClick={() => setActiveTab('profile')}
          >
            Profile Details
          </button>
          <button
            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'classes'
                ? 'border-primary-500 text-primary-600 dark:text-primary-400'
                : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 hover:border-gray-300 dark:hover:text-gray-300 dark:hover:border-gray-500'
            }`}
            onClick={() => setActiveTab('classes')}
          >
            Enrolled Classes
          </button>
        </nav>
      </div>

      <div className="mt-8">
        {activeTab === 'profile' && (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Profile Details</h3>
            <p className="text-gray-600 dark:text-gray-400">Additional profile information would go here.</p>
          </div>
        )}

        {activeTab === 'classes' && (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Enrolled Classes</h3>
            {enrolledClasses.length === 0 ? (
              <p className="text-gray-600 dark:text-gray-400">You are not enrolled in any classes yet.</p>
            ) : (
              <ul className="divide-y divide-gray-200 dark:divide-gray-700">
                {enrolledClasses.map((classItem) => (
                  <li key={classItem.id} className="py-4">
                    <div className="flex justify-between">
                      <h4 className="text-lg font-medium text-gray-900 dark:text-white">{classItem.title}</h4>
                      <span className="text-sm text-gray-600 dark:text-gray-400">Progress: {classItem.progress}%</span>
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Educator: {classItem.educator}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default LearnerProfile; 