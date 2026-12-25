import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import ErrorBoundary from "./components/ErrorBoundary";
import NotFound from "./pages/NotFound";

import AppLayout from "./AppLayout";

import StudentLogin from './pages/student-login';
import StudentRegistration from './pages/student-registration';

import CollegeDirectory from './pages/college-directory';
import AssessmentQuiz from './pages/assessment-quiz';
import CareerExploration from './pages/career-exploration';
import StudentDashboard from './pages/student-dashboard';
import StudyResources from './pages/study-resources';
import PeerChatSystem from './pages/peer-chat-system';
import ParentDashboard from './pages/parent-dashboard';
import ProfileManagement from './pages/profile-management';

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <ScrollToTop />
        <Routes>
          {/* Pages without Header */}
          <Route path="/student-login" element={<StudentLogin />} />
          <Route path="/student-registration" element={<StudentRegistration />} />

          {/* Pages with Header */}
          <Route element={<AppLayout />}>
            <Route path="/" element={<AssessmentQuiz />} />
            <Route path="/assessment-quiz" element={<AssessmentQuiz />} />
            <Route path="/career-exploration" element={<CareerExploration />} />
            <Route path="/college-directory" element={<CollegeDirectory />} />
            <Route path="/student-dashboard" element={<StudentDashboard />} />
            <Route path="/study-resources" element={<StudyResources />} />
            <Route path="/peer-chat-system" element={<PeerChatSystem />} />
            <Route path="/parent-dashboard" element={<ParentDashboard />} />
            <Route path="/profile-management" element={<ProfileManagement />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default AppRoutes;

