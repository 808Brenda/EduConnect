import React, { useState } from 'react';
import { BookOpen, Search, User as UserIcon, LogOut, PlusCircle, LayoutDashboard, Compass, Award } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface Props {
  activeTab: 'home' | 'catalog' | 'my-learning' | 'instructor';
  setActiveTab: (tab: 'home' | 'catalog' | 'my-learning' | 'instructor') => void;
  onOpenAuthModal: (mode: 'login' | 'register') => void;
  onOpenProfileModal: () => void;
  onOpenCreateCourseModal: () => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

export const Navbar: React.FC<Props> = ({
  activeTab,
  setActiveTab,
  onOpenAuthModal,
  onOpenProfileModal,
  onOpenCreateCourseModal,
  searchQuery,
  setSearchQuery,
}) => {
  const { user, logout, switchRole } = useAuth();
  const [showDropdown, setShowDropdown] = useState(false);

  // Helper for initials badge
  const getInitials = (name: string) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <header id="main-header" className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      <div id="header-container" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left Brand Logo & Primary Nav */}
        <div id="header-left-brand" className="flex items-center gap-6">
          <button
            id="brand-logo-btn"
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-2.5 text-slate-900 group cursor-pointer"
          >
            <div id="brand-icon-wrapper" className="w-9 h-9 bg-blue-600 text-white rounded-xl flex items-center justify-center shadow-xs group-hover:bg-blue-700 transition">
              <BookOpen id="brand-icon" className="w-5 h-5" />
            </div>
            <div className="flex flex-col text-left">
              <span id="brand-title" className="font-bold text-lg tracking-tight text-slate-900 leading-none">EduConnect</span>
              <span id="brand-tagline" className="text-[10px] uppercase font-bold text-blue-600 tracking-wider">Buea Edition</span>
            </div>
          </button>

          {/* Navigation Items */}
          <nav id="header-nav-items" className="hidden md:flex items-center gap-1">
            <button
              id="nav-home-btn"
              onClick={() => setActiveTab('home')}
              className={`px-3 py-2 rounded-lg text-xs sm:text-sm font-medium transition cursor-pointer ${
                activeTab === 'home'
                  ? 'bg-blue-50 text-blue-700 font-bold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              Home
            </button>

            <button
              id="nav-catalog-btn"
              onClick={() => setActiveTab('catalog')}
              className={`px-3 py-2 rounded-lg text-xs sm:text-sm font-medium flex items-center gap-1.5 transition cursor-pointer ${
                activeTab === 'catalog'
                  ? 'bg-blue-50 text-blue-700 font-bold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Compass className="w-4 h-4" />
              Course Catalog
            </button>

            {user && (
              <button
                id="nav-my-learning-btn"
                onClick={() => setActiveTab('my-learning')}
                className={`px-3 py-2 rounded-lg text-xs sm:text-sm font-medium flex items-center gap-1.5 transition cursor-pointer ${
                  activeTab === 'my-learning'
                    ? 'bg-blue-50 text-blue-700 font-bold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <Award className="w-4 h-4" />
                My Learning
              </button>
            )}

            {user && user.role === 'instructor' && (
              <button
                id="nav-instructor-dash-btn"
                onClick={() => setActiveTab('instructor')}
                className={`px-3 py-2 rounded-lg text-xs sm:text-sm font-medium flex items-center gap-1.5 transition cursor-pointer ${
                  activeTab === 'instructor'
                    ? 'bg-blue-50 text-blue-700 font-bold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <LayoutDashboard className="w-4 h-4" />
                Instructor Portal
              </button>
            )}
          </nav>
        </div>

        {/* Search Bar Input */}
        <div id="header-search-wrapper" className="flex-1 max-w-xs sm:max-w-md hidden sm:block">
          <div className="relative">
            <Search id="search-icon" className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              id="header-search-input"
              type="text"
              placeholder="Search courses, Buea instructors, skills..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-100/80 border border-slate-200/80 rounded-xl text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
            />
          </div>
        </div>

        {/* Right Auth & User Actions */}
        <div id="header-right-actions" className="flex items-center gap-3">
          {user && user.role === 'instructor' && (
            <button
              id="header-create-course-btn"
              onClick={onOpenCreateCourseModal}
              className="hidden sm:flex items-center gap-2 px-3.5 py-2 text-xs font-bold text-white bg-blue-600 rounded-xl hover:bg-blue-700 shadow-xs transition cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              New Course
            </button>
          )}

          {user ? (
            <div id="user-avatar-menu-wrapper" className="relative">
              <button
                id="user-avatar-btn"
                onClick={() => setShowDropdown(!showDropdown)}
                className="flex items-center gap-2 p-1 rounded-xl hover:bg-slate-100 transition cursor-pointer"
              >
                {/* No profile picture image - use clean initial badge */}
                <div className="w-9 h-9 rounded-xl bg-blue-600 text-white font-black text-xs flex items-center justify-center shadow-xs border border-blue-700">
                  {getInitials(user.name || user.username)}
                </div>
                <div id="user-info-text" className="hidden lg:flex flex-col text-left">
                  <span className="text-xs font-bold text-slate-800 leading-snug">{user.name || user.username}</span>
                  <span className="text-[10px] font-semibold text-blue-600 uppercase">{user.role}</span>
                </div>
              </button>

              {/* Dropdown Menu */}
              {showDropdown && (
                <>
                  <div
                    id="dropdown-backdrop"
                    className="fixed inset-0 z-40"
                    onClick={() => setShowDropdown(false)}
                  />
                  <div id="user-menu-dropdown" className="absolute right-0 mt-2 w-64 bg-white border border-slate-200 rounded-2xl shadow-xl z-50 p-2 space-y-1">
                    <div id="user-menu-header" className="px-3 py-2 border-b border-slate-100 flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-blue-600 text-white font-bold text-xs flex items-center justify-center">
                        {getInitials(user.name || user.username)}
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-800">{user.name || user.username}</p>
                        <p className="text-[11px] text-slate-500 truncate">{user.email}</p>
                        <span className="inline-block mt-0.5 px-2 py-0.5 text-[9px] font-bold bg-blue-50 text-blue-700 rounded-md capitalize">
                          Buea {user.role}
                        </span>
                      </div>
                    </div>

                    <button
                      id="dropdown-profile-btn"
                      onClick={() => {
                        setShowDropdown(false);
                        onOpenProfileModal();
                      }}
                      className="w-full text-left px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 rounded-xl flex items-center gap-2.5 transition cursor-pointer"
                    >
                      <UserIcon className="w-4 h-4 text-slate-500" />
                      Edit Profile
                    </button>

                    <button
                      id="dropdown-switch-role-btn"
                      onClick={async () => {
                        setShowDropdown(false);
                        const nextRole = user.role === 'student' ? 'instructor' : 'student';
                        await switchRole(nextRole);
                        setActiveTab(nextRole === 'instructor' ? 'instructor' : 'catalog');
                      }}
                      className="w-full text-left px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 rounded-xl flex items-center gap-2.5 transition cursor-pointer"
                    >
                      <LayoutDashboard className="w-4 h-4 text-slate-500" />
                      Switch to {user.role === 'student' ? 'Instructor' : 'Student'} Mode
                    </button>

                    <div className="border-t border-slate-100 pt-1">
                      <button
                        id="dropdown-logout-btn"
                        onClick={() => {
                          setShowDropdown(false);
                          logout();
                        }}
                        className="w-full text-left px-3 py-2 text-sm text-rose-600 hover:bg-rose-50 rounded-xl flex items-center gap-2.5 transition cursor-pointer"
                      >
                        <LogOut className="w-4 h-4 text-rose-500" />
                        Log Out
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          ) : (
            <div id="guest-auth-buttons" className="flex items-center gap-2">
              <button
                id="header-login-btn"
                onClick={() => onOpenAuthModal('login')}
                className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition cursor-pointer"
              >
                Sign In
              </button>
              <button
                id="header-register-btn"
                onClick={() => onOpenAuthModal('register')}
                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-xs transition cursor-pointer"
              >
                Get Started
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
