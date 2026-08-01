import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { CourseFilters } from './components/CourseFilters';
import { CourseCard } from './components/CourseCard';
import { CourseDetailModal } from './components/CourseDetailModal';
import { LessonViewerModal } from './components/LessonViewerModal';
import { AuthModal } from './components/AuthModal';
import { UserProfileModal } from './components/UserProfileModal';
import { CreateCourseModal } from './components/CreateCourseModal';
import { InstructorDashboard } from './components/InstructorDashboard';
import { StudentDashboard } from './components/StudentDashboard';
import { LandingPage } from './components/LandingPage';
import { LoadingSpinner } from './components/LoadingSpinner';
import { EmptyState } from './components/EmptyState';
import { ErrorAlert } from './components/ErrorAlert';
import { Course, CourseFilter } from './types';
import { api } from './services/api';
import { Sparkles, BookOpen, GraduationCap, ShieldCheck, Award } from 'lucide-react';

function MainApp() {
  const { user } = useAuth();

  // Navigation state
  const [activeTab, setActiveTab] = useState<'home' | 'catalog' | 'my-learning' | 'instructor'>('home');

  // Courses & Categories state
  const [courses, setCourses] = useState<Course[]>([]);
  const [categories, setCategories] = useState<{ name: string; count: number }[]>([]);
  const [enrolledCourseIds, setEnrolledCourseIds] = useState<string[]>([]);
  
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filters, setFilters] = useState<CourseFilter>({
    category: 'All',
    search: '',
    level: 'All',
    sortBy: 'popular',
  });

  // Modals state
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  
  const [isProfileModalOpen, setIsProfileModalOpen] = useState<boolean>(false);
  const [isCreateCourseModalOpen, setIsCreateCourseModalOpen] = useState<boolean>(false);
  
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  
  const [viewerCourse, setViewerCourse] = useState<Course | null>(null);
  const [viewerLessonIdx, setViewerLessonIdx] = useState<number>(0);

  // Synchronize searchQuery with filters
  useEffect(() => {
    setFilters((prev) => ({ ...prev, search: searchQuery }));
  }, [searchQuery]);

  // Fetch Catalog & User Enrollments
  const fetchCatalogData = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const courseList = await api.getCourses(filters);
      setCourses(courseList);

      const catList = await api.getCategories();
      setCategories(catList);

      if (user) {
        const enrollments = await api.getMyEnrollments();
        setEnrolledCourseIds(enrollments.map((e) => e.course.id));
      } else {
        setEnrolledCourseIds([]);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to load courses.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCatalogData();
  }, [filters, user]);

  const handleEnrollDirect = async (course: Course) => {
    if (!user) {
      setAuthMode('login');
      setIsAuthModalOpen(true);
      return;
    }

    try {
      await api.enroll(course.id);
      setEnrolledCourseIds((prev) => [...prev, course.id]);
      // Open detail or learning
      setSelectedCourseId(course.id);
    } catch (err: any) {
      alert(err.message || 'Enrollment failed');
    }
  };

  const handleStartLesson = (course: Course, lessonIndex: number) => {
    setSelectedCourseId(null);
    setViewerCourse(course);
    setViewerLessonIdx(lessonIndex);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col">
      {/* Top Header Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenAuthModal={(mode) => {
          setAuthMode(mode);
          setIsAuthModalOpen(true);
        }}
        onOpenProfileModal={() => setIsProfileModalOpen(true)}
        onOpenCreateCourseModal={() => setIsCreateCourseModalOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* HOME LANDING PAGE TAB */}
        {activeTab === 'home' && (
          <LandingPage
            featuredCourses={courses}
            onExploreCatalog={() => setActiveTab('catalog')}
            onSelectCourse={(course) => setSelectedCourseId(course.id)}
            onOpenAuth={(mode) => {
              setAuthMode(mode);
              setIsAuthModalOpen(true);
            }}
          />
        )}

        {/* CATALOG TAB */}
        {activeTab === 'catalog' && (
          <div className="space-y-8">
            {/* Hero Welcome Banner */}
            <div className="relative overflow-hidden rounded-3xl bg-slate-900 text-white p-8 sm:p-12 shadow-xl border border-slate-800">
              <div className="relative z-10 max-w-2xl space-y-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold uppercase tracking-wider bg-blue-600/30 text-blue-300 border border-blue-500/30 rounded-full">
                  <Sparkles className="w-3.5 h-3.5" />
                  Elevate Your Skills
                </span>

                <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                  Learn from Industry Experts on EduConnect
                </h1>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
                  Explore curated courses in Web Development, Data Science, UI/UX Design, and Business. Enroll in interactive video modules and gain hands-on mastery.
                </p>

                <div className="flex flex-wrap items-center gap-6 pt-2 text-xs font-semibold text-slate-300">
                  <div className="flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-blue-400" />
                    <span>Expert Instructors</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-emerald-400" />
                    <span>Interactive Curriculum</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-purple-400" />
                    <span>JWT Protected Access</span>
                  </div>
                </div>
              </div>

              {/* Decorative background glow */}
              <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
            </div>

            {/* Filter Dashboard Bar */}
            <CourseFilters
              filters={filters}
              categories={categories}
              onFilterChange={(newF) => setFilters((prev) => ({ ...prev, ...newF }))}
              onReset={() => {
                setSearchQuery('');
                setFilters({
                  category: 'All',
                  search: '',
                  level: 'All',
                  sortBy: 'popular',
                });
              }}
              totalResults={courses.length}
            />

            {/* Error Alert */}
            {error && <ErrorAlert message={error} onRetry={fetchCatalogData} />}

            {/* Course Grid / Loading / Empty State */}
            {isLoading ? (
              <LoadingSpinner message="Fetching public course catalog..." />
            ) : courses.length === 0 ? (
              <EmptyState
                icon="search"
                title="No courses match your criteria"
                description="Try clearing search keywords or selecting a different category filter."
                actionLabel="Clear All Filters"
                onAction={() => {
                  setSearchQuery('');
                  setFilters({ category: 'All', search: '', level: 'All', sortBy: 'popular' });
                }}
              />
            ) : (
              <div id="course-catalog-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {courses.map((c) => (
                  <CourseCard
                    key={c.id}
                    course={c}
                    isEnrolled={enrolledCourseIds.includes(c.id)}
                    onSelect={(course) => setSelectedCourseId(course.id)}
                    onEnroll={handleEnrollDirect}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* MY LEARNING TAB */}
        {activeTab === 'my-learning' && (
          <StudentDashboard
            onStartLesson={handleStartLesson}
            onBrowseCatalog={() => setActiveTab('catalog')}
          />
        )}

        {/* INSTRUCTOR DASHBOARD TAB */}
        {activeTab === 'instructor' && (
          <InstructorDashboard
            onOpenCreateCourseModal={() => setIsCreateCourseModalOpen(true)}
            onSelectCourse={(course) => setSelectedCourseId(course.id)}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="mt-16 bg-white border-t border-slate-200 py-8 text-center text-xs text-slate-500 space-y-2">
        <div className="flex items-center justify-center gap-2 text-slate-800 font-bold">
          <BookOpen className="w-4 h-4 text-blue-600" />
          <span>EduConnect Learning Platform</span>
        </div>
        <p>Full-Stack Online Learning Platform &bull; Node.js/Express &bull; React &bull; JWT Authentication</p>
      </footer>

      {/* MODALS */}
      <AuthModal
        isOpen={isAuthModalOpen}
        initialMode={authMode}
        onClose={() => setIsAuthModalOpen(false)}
      />

      <UserProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
      />

      <CreateCourseModal
        isOpen={isCreateCourseModalOpen}
        onClose={() => setIsCreateCourseModalOpen(false)}
        onSuccess={fetchCatalogData}
      />

      <CourseDetailModal
        courseId={selectedCourseId}
        onClose={() => setSelectedCourseId(null)}
        onStartLesson={handleStartLesson}
        onOpenAuthModal={() => {
          setAuthMode('login');
          setIsAuthModalOpen(true);
        }}
      />

      {viewerCourse && (
        <LessonViewerModal
          course={viewerCourse}
          initialLessonIndex={viewerLessonIdx}
          onClose={() => setViewerCourse(null)}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}
