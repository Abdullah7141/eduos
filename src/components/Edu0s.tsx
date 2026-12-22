import React, { useEffect, useState } from 'react';
// Remove Firestore imports
// import { collection, query, orderBy, limit, getDocs } from 'firebase/firestore';
// import { db } from '../config/firebase';

// Define a basic type for leaderboard data (or remove if not needed)
interface EducatorLeaderboardData {
  id: string;
  name: string;
  score: number;
  subjects: string[];
  students: number;
}

const Leaderboard: React.FC = () => {
  const [leaderboardData, setLeaderboardData] = useState<EducatorLeaderboardData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Remove Firestore data fetching effect
  // useEffect(() => {
  //   const fetchLeaderboard = async () => {
  //     try {
  //       const q = query(
  //         collection(db, 'educators'),
  //         orderBy('score', 'desc'),
  //         limit(10)
  //       );
  //       const querySnapshot = await getDocs(q);
  //       const data = querySnapshot.docs.map(doc => ({
  //         id: doc.id,
  //         name: doc.data().name || 'N/A',
  //         score: doc.data().score || 0,
  //       }));
  //       setLeaderboardData(data);
  //       setLoading(false);
  //     } catch (err: any) {
  //       console.error('Error fetching leaderboard:', err);
  //       setError('Failed to load leaderboard');
  //       setLoading(false);
  //     }
  //   };

  //   fetchLeaderboard();
  // }, []);

  useEffect(() => {
    // Mock data for the leaderboard
    const mockData: EducatorLeaderboardData[] = [
      {
        id: '1',
        name: 'Dr. Sarah Chen',
        score: 98,
        subjects: ['Machine Learning', 'AI'],
        students: 245
      },
      {
        id: '2',
        name: 'Prof. Alan Turing',
        score: 95,
        subjects: ['Computer Science', 'Mathematics'],
        students: 198
      },
      {
        id: '3',
        name: 'Dr. Emily Johnson',
        score: 92,
        subjects: ['Web Development', 'UI/UX'],
        students: 176
      },
      {
        id: '4',
        name: 'Prof. John Smith',
        score: 90,
        subjects: ['JavaScript', 'React'],
        students: 165
      },
      {
        id: '5',
        name: 'Dr. Maria Garcia',
        score: 88,
        subjects: ['Data Science', 'Python'],
        students: 152
      },
      {
        id: '6',
        name: 'Prof. David Wilson',
        score: 85,
        subjects: ['DevOps', 'Cloud Computing'],
        students: 143
      },
      {
        id: '7',
        name: 'Dr. Lisa Brown',
        score: 83,
        subjects: ['Mobile Development', 'Flutter'],
        students: 138
      },
      {
        id: '8',
        name: 'Prof. Michael Lee',
        score: 80,
        subjects: ['Blockchain', 'Cryptography'],
        students: 125
      },
      {
        id: '9',
        name: 'Dr. James Anderson',
        score: 78,
        subjects: ['Game Development', 'Unity'],
        students: 118
      },
      {
        id: '10',
        name: 'Prof. Rachel Kim',
        score: 75,
        subjects: ['Digital Art', 'Animation'],
        students: 112
      }
    ];

    setLeaderboardData(mockData);
    setLoading(false);
  }, []);

  if (loading) {
    return <div className="text-center text-gray-600 dark:text-gray-400">Loading Leaderboard...</div>;
  }

  if (error) {
    return <div className="text-center text-red-500">Error: {error}</div>;
  }

  return (
    <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6 h-full">
      <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Top Educators Leaderboard</h3>
      {leaderboardData.length === 0 ? (
        <p className="text-gray-600 dark:text-gray-400">Leaderboard data not available.</p>
      ) : (
        <ul className="divide-y divide-gray-200 dark:divide-gray-700 max-h-[600px] overflow-y-auto">
          {leaderboardData.map((educator, index) => (
            <li key={educator.id} className="py-3">
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center">
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-sm font-medium mr-2 ${
                    index === 0 ? 'bg-yellow-400 text-yellow-900' :
                    index === 1 ? 'bg-gray-300 text-gray-700' :
                    index === 2 ? 'bg-amber-600 text-amber-900' :
                    'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                  }`}>
                    {index + 1}
                  </span>
                  <span className="text-gray-900 dark:text-gray-100 font-medium">{educator.name}</span>
                </div>
                <span className="text-primary-600 dark:text-primary-400 font-semibold">{educator.score} pts</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">
                  {educator.subjects.join(', ')}
                </span>
                <span className="text-gray-500 dark:text-gray-500">
                  {educator.students} students
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Leaderboard; 