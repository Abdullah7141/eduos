import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import ClassCard from '../components/ClassCard';
import { Link } from 'react-router-dom';

// Define a basic type for enrolled classes if needed elsewhere, or remove
interface EnrolledClass {
  id: string;
  title: string;
  educator: string;
  progress: number;
}

// Define a type for ClassCard data
interface ClassCardData {
  id: string;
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

// Placeholder data for multiple ClassCards
const sampleClasses: ClassCardData[] = [
  {
    id: '1',
    title: 'Introduction to React',
    educator: 'Jane Doe',
    date: '2024-04-10',
    time: '10:00 AM',
    description: 'Learn the basics of React for building user interfaces.',
    upvotes: 15,
    duration: 60,
    maxStudents: 20,
    currentStudents: 18,
    price: 25.00,
    category: 'Web Development',
    level: 'Beginner',
    meetingLink: 'https://meet.google.com/react-intro',
    isUpvoted: false,
    isJoined: false,
  },
  {
    id: '2',
    title: 'Advanced JavaScript Concepts',
    educator: 'John Smith',
    date: '2024-04-12',
    time: '02:00 PM',
    description: 'Dive deeper into advanced JavaScript topics like closures and prototypes.',
    upvotes: 22,
    duration: 90,
    maxStudents: 15,
    currentStudents: 12,
    price: 35.00,
    category: 'Programming',
    level: 'Intermediate',
    meetingLink: 'https://meet.google.com/js-advanced',
    isUpvoted: true,
    isJoined: false,
  },
  {
    id: '3',
    title: 'CSS Grid and Flexbox Mastery',
    educator: 'Emily Johnson',
    date: '2024-04-15',
    time: '11:00 AM',
    description: 'Master modern CSS layout techniques with Grid and Flexbox.',
    upvotes: 18,
    duration: 75,
    maxStudents: 25,
    currentStudents: 25,
    price: 15.00,
    category: 'Web Design',
    level: 'Beginner',
    meetingLink: 'https://meet.google.com/css-layouts',
    isUpvoted: false,
    isJoined: true,
  },
  {
    id: '4',
    title: 'Introduction to Machine Learning',
    educator: 'Alan Turing',
    date: '2024-04-18',
    time: '01:00 PM',
    description: 'A beginner-friendly introduction to the concepts of machine learning.',
    upvotes: 30,
    duration: 90,
    maxStudents: 25,
    currentStudents: 20,
    price: 40.00,
    category: 'AI/ML',
    level: 'Beginner',
    meetingLink: 'https://meet.google.com/ml-intro',
    isUpvoted: false,
    isJoined: false,
  },
  {
    id: '5',
    title: 'Digital Painting Basics',
    educator: 'Bob Ross',
    date: '2024-04-20',
    time: '03:00 PM',
    description: 'Learn the fundamentals of digital painting using popular software.',
    upvotes: 25,
    duration: 75,
    maxStudents: 18,
    currentStudents: 15,
    price: 20.00,
    category: 'Art',
    level: 'Beginner',
    meetingLink: 'https://meet.google.com/painting-basics',
    isUpvoted: true,
    isJoined: false,
  },
  {
    id: '6',
    title: 'Python for Data Science',
    educator: 'Guido van Rossum',
    date: '2024-04-22',
    time: '09:00 AM',
    description: 'Learn Python programming with focus on data analysis and visualization.',
    upvotes: 45,
    duration: 120,
    maxStudents: 30,
    currentStudents: 28,
    price: 45.00,
    category: 'Data Science',
    level: 'Intermediate',
    meetingLink: 'https://meet.google.com/python-ds',
    isUpvoted: false,
    isJoined: false,
  },
  {
    id: '7',
    title: 'Mobile App Development with Flutter',
    educator: 'Sarah Chen',
    date: '2024-04-25',
    time: '02:30 PM',
    description: 'Build cross-platform mobile apps using Flutter framework.',
    upvotes: 33,
    duration: 90,
    maxStudents: 20,
    currentStudents: 16,
    price: 35.00,
    category: 'Mobile Development',
    level: 'Intermediate',
    meetingLink: 'https://meet.google.com/flutter-dev',
    isUpvoted: true,
    isJoined: false,
  },
  {
    id: '8',
    title: 'UI/UX Design Fundamentals',
    educator: 'Don Norman',
    date: '2024-04-28',
    time: '11:30 AM',
    description: 'Master the principles of user interface and user experience design.',
    upvotes: 28,
    duration: 60,
    maxStudents: 25,
    currentStudents: 22,
    price: 30.00,
    category: 'Design',
    level: 'Beginner',
    meetingLink: 'https://meet.google.com/uiux-design',
    isUpvoted: false,
    isJoined: false,
  },
  {
    id: '9',
    title: 'Blockchain Development',
    educator: 'Vitalik Buterin',
    date: '2024-05-01',
    time: '03:00 PM',
    description: 'Learn blockchain technology and smart contract development.',
    upvotes: 50,
    duration: 120,
    maxStudents: 15,
    currentStudents: 14,
    price: 60.00,
    category: 'Blockchain',
    level: 'Advanced',
    meetingLink: 'https://meet.google.com/blockchain-dev',
    isUpvoted: true,
    isJoined: false,
  },
  {
    id: '10',
    title: 'DevOps and CI/CD',
    educator: 'Linus Torvalds',
    date: '2024-05-03',
    time: '10:00 AM',
    description: 'Learn modern DevOps practices and continuous integration/deployment.',
    upvotes: 38,
    duration: 90,
    maxStudents: 20,
    currentStudents: 18,
    price: 40.00,
    category: 'DevOps',
    level: 'Intermediate',
    meetingLink: 'https://meet.google.com/devops-cicd',
    isUpvoted: false,
    isJoined: false,
  }
];

const LearnerDashboard: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'all' | 'enrolled' | 'upcoming'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedLevel, setSelectedLevel] = useState<string>('all');

  const displayedClasses = sampleClasses.filter(classData => {
    const matchesSearch = classData.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         classData.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || classData.category === selectedCategory;
    const matchesLevel = selectedLevel === 'all' || classData.level === selectedLevel;
    return matchesSearch && matchesCategory && matchesLevel;
  });

  const categories = ['all', ...Array.from(new Set(sampleClasses.map(c => c.category)))];
  const levels = ['all', 'Beginner', 'Intermediate', 'Advanced'];

  if (!user) {
    return <div className="text-center text-red-500">Please log in to view your dashboard.</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Welcome back, {user.email || 'Learner'}!</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Discover and join amazing classes</p>
        </div>
        <Link
          to="/leaderboard"
          className="mt-4 md:mt-0 px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
        >
          View Leaderboard
        </Link>
      </div>

      {/* Search and Filter Section */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-8">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search classes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category === 'all' ? 'All Categories' : category}
              </option>
            ))}
          </select>
          <select
            value={selectedLevel}
            onChange={(e) => setSelectedLevel(e.target.value)}
            className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            {levels.map(level => (
              <option key={level} value={level}>
                {level === 'all' ? 'All Levels' : level}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Tabs Section */}
      <div className="border-b border-gray-200 dark:border-gray-700 mb-8">
        <nav className="-mb-px flex space-x-8" aria-label="Tabs">
          {['all', 'enrolled', 'upcoming'].map((tab) => (
            <button
              key={tab}
              className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab
                  ? 'border-primary-500 text-primary-600 dark:text-primary-400'
                  : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 hover:border-gray-300 dark:hover:text-gray-300 dark:hover:border-gray-500'
              }`}
              onClick={() => setActiveTab(tab as 'all' | 'enrolled' | 'upcoming')}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)} Classes
            </button>
          ))}
        </nav>
      </div>

      {/* Classes Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {displayedClasses.length === 0 ? (
          <div className="col-span-full text-center py-12">
            <p className="text-gray-600 dark:text-gray-400 text-lg">No classes found matching your criteria.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
                setSelectedLevel('all');
              }}
              className="mt-4 px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          displayedClasses.map((classData) => (
            <ClassCard key={classData.id} {...classData} />
          ))
        )}
      </motion.div>
    </div>
  );
};

export default LearnerDashboard; 