import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import NavBar from './NavBar';
import pages from './pagesManifest.json';

const componentMap = {
  Landing: lazy(() => import('./pages/Landing.jsx')),
  Auth: lazy(() => import('./pages/Auth.jsx')),
  SubmitIdea: lazy(() => import('./pages/SubmitIdea.jsx')),
  AdvisorProfiles: lazy(() => import('./pages/AdvisorProfiles.jsx')),
  ProposalStatus: lazy(() => import('./pages/ProposalStatus.jsx')),
  StudentDashboard: lazy(() => import('./pages/StudentDashboard.jsx')),
  MilestoneTimeline: lazy(() => import('./pages/MilestoneTimeline.jsx')),
  AIChatbot: lazy(() => import('./pages/AIChatbot.jsx')),
  AdminAnalytics: lazy(() => import('./pages/AdminAnalytics.jsx')),
  MobileScreens: lazy(() => import('./pages/MobileScreens.jsx')),
  AdvisorDashboard: lazy(() => import('./pages/AdvisorDashboard.jsx')),
  AdvisorProposalReview: lazy(() => import('./pages/AdvisorProposalReview.jsx')),
  AdvisorMilestoneManagement: lazy(() => import('./pages/AdvisorMilestoneManagement.jsx')),
  RatingsFeedback: lazy(() => import('./pages/RatingsFeedback.jsx')),
  NotificationsPanel: lazy(() => import('./pages/NotificationsPanel.jsx')),
};

export default function App() {
  return (
    <div className="app-shell">
      <NavBar />
      <main className="app-content">
        <Suspense fallback={<div style={{ padding: 24 }}>Loading…</div>}>
          <Routes>
            {pages.map(p => {
              const Comp = componentMap[p.component];
              return <Route key={p.route} path={p.route} element={<Comp />} />;
            })}
          </Routes>
        </Suspense>
      </main>
    </div>
  );
}
