import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import Navigation from './components/Navigation';
import Login from './components/Login';
import SignUp from './components/SignUp';
import ScheduleClass from './components/ScheduleClass';
import Leaderboard from './components/Leaderboard';
import ClassCard from './components/ClassCard';
import EducatorProfile from './components/EducatorProfile';
import LearnerProfile from './components/LearnerProfile';
import ProtectedRoute from './components/ProtectedRoute';
import LearnerDashboard from './components/LearnerDashboard';
import EducatorDashboard from './components/EducatorDashboard';

const App: React.FC = () => {
  return (
    <Router future={{ v7_startTransition: true }}>
      <ThemeProvider>
        <AuthProvider>
          <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            <Navigation />
            <main className="pt-16">
              <Routes>
                {/* Redirect root to login */}
                <Route path="/" element={<Navigate to="/login" replace />} />
                
                {/* Auth routes */}
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<SignUp />} />

                {/* Protected routes */}
                {/* Dashboard route */}
                <Route
                  path="/dashboard"
                  element={
                    <ProtectedRoute>
                      <div className="container mx-auto px-4 py-8">
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                          <div className="lg:col-span-3">
                            <ClassCard
                              title="General Dashboard Class"
                              educator="Educator Name"
                              date="2024-04-01"
                              time="10:00 AM"
                              description="This is a sample class for the general dashboard."
                              upvotes={50}
                              duration={75}
                              maxStudents={25}
                              currentStudents={20}
                              price={29.99}
                              category="General"
                              level="Intermediate"
                              meetingLink="https://meet.google.com/general-dashboard-class"
                              isUpvoted={false}
                              isJoined={true}
                            />
                          </div>
                        </div>
                      </div>
                    </ProtectedRoute>
                  }
                />

                {/* Leaderboard route */}
                <Route
                  path="/leaderboard"
                  element={
                    <ProtectedRoute>
                      <div className="container mx-auto px-4 py-8">
                        <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">Top Educators Leaderboard</h1>
                        <div className="max-w-3xl mx-auto">
                          <Leaderboard />
                        </div>
                      </div>
                    </ProtectedRoute>
                  }
                />

                {/* Learner Dashboard showing ClassCard */}
                <Route
                  path="/dashboard-learner"
                  element={
                    <ProtectedRoute>
                      <LearnerDashboard />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/dashboard-educator"
                  element={
                    <ProtectedRoute>
                      {/* Educator dashboard content */}
                      <EducatorDashboard />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/educator-profile"
                  element={
                    <ProtectedRoute>
                      <EducatorProfile />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/profile"
                  element={
                    <ProtectedRoute>
                      <LearnerProfile />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/educator/:educatorId"
                  element={
                    <ProtectedRoute>
                      <EducatorProfile />
                    </ProtectedRoute>
                  }
                />
                 {/* Add a route for ScheduleClass if needed and protect it */}
                 <Route
                   path="/schedule-class"
                   element={
                     <ProtectedRoute>
                       <ScheduleClass />
                     </ProtectedRoute>
                   }
                 />

              </Routes>
            </main>
          </div>
        </AuthProvider>
      </ThemeProvider>
    </Router>
  );
};

export default App;
