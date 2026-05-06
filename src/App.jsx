import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Layout from './components/layout/Layout';
import ProtectedRoute from './components/auth/ProtectedRoute';
import AdminRoute from './components/auth/AdminRoute';
import LoadingSkeleton from './components/common/LoadingSkeleton';

// Lazy load pages for performance
const LoginPage = lazy(() => import('./pages/LoginPage'));
const SignupPage = lazy(() => import('./pages/SignupPage'));
const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const MyTasksPage = lazy(() => import('./pages/MyTasksPage'));
const ProjectsListPage = lazy(() => import('./pages/ProjectsListPage'));
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'));
const AdminDashboardPage = lazy(() => import('./pages/AdminDashboardPage'));
const AdminUsersPage = lazy(() => import('./pages/AdminUsersPage'));
const SearchPage = lazy(() => import('./pages/SearchPage'));

const App = () => {
  return (
    <>
      <Toaster position="top-right" toastOptions={{ duration: 3000 }} />
      <Suspense fallback={<div className="p-12 max-w-7xl mx-auto"><LoadingSkeleton count={5} /></div>}>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/unauthorized" element={
            <div className="flex h-screen items-center justify-center bg-gray-50 flex-col">
              <h1 className="text-6xl font-bold text-gray-800 mb-4">401</h1>
              <h2 className="text-2xl text-gray-600 mb-8">Unauthorized Access</h2>
              <p className="text-gray-500 mb-8">You don't have permission to view this page.</p>
              <button onClick={() => window.location.href = '/dashboard'} className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-indigo-700">Go to Dashboard</button>
            </div>
          } />

          {/* Protected Routes */}
          <Route element={<ProtectedRoute />}>
            <Route element={<Layout />}>
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/tasks" element={<MyTasksPage />} />
              <Route path="/projects" element={<ProjectsListPage />} />
              <Route path="/projects/:id" element={<ProjectDetailPage />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="/profile" element={
                <div className="p-8 bg-white rounded-xl shadow-sm"><h2 className="text-2xl font-bold">Profile</h2><p className="mt-4 text-gray-500">Profile management coming soon...</p></div>
              } />

              {/* Admin Routes */}
              <Route element={<AdminRoute />}>
                <Route path="/admin" element={<AdminDashboardPage />} />
                <Route path="/admin/users" element={<AdminUsersPage />} />
              </Route>
            </Route>
          </Route>

          {/* 404 Fallback */}
          <Route path="*" element={
            <div className="flex h-screen items-center justify-center bg-gray-50 flex-col">
              <h1 className="text-6xl font-bold text-gray-800 mb-4">404</h1>
              <h2 className="text-2xl text-gray-600 mb-8">Page Not Found</h2>
              <button onClick={() => window.location.href = '/'} className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-indigo-700">Return Home</button>
            </div>
          } />
        </Routes>
      </Suspense>
    </>
  );
};

export default App;
