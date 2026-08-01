import React from 'react';
import {
  Sparkles,
  BookOpen,
  GraduationCap,
  ShieldCheck,
  CheckCircle,
  ArrowRight,
  Award,
  Users,
  MapPin,
  TrendingUp,
  Star,
  Play
} from 'lucide-react';
import { Course } from '../types';

interface Props {
  featuredCourses: Course[];
  onExploreCatalog: () => void;
  onSelectCourse: (course: Course) => void;
  onOpenAuth: (mode: 'login' | 'register') => void;
}

export const LandingPage: React.FC<Props> = ({
  featuredCourses,
  onExploreCatalog,
  onSelectCourse,
  onOpenAuth,
}) => {
  // Helper to format currency in XAF
  const formatXAF = (amount: number) => {
    return new Intl.NumberFormat('fr-CM', {
      style: 'currency',
      currency: 'XAF',
      maximumFractionDigits: 0,
    }).format(amount).replace('FCFA', 'XAF');
  };

  // Extract initials for instructor avatar fallback
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const bueaInstructors = [
    {
      name: 'Dr. Enoh Tanyi',
      role: 'Senior Software Engineer & UB Lecturer',
      location: 'University of Buea (UB), Cameroon',
      specialty: 'Full-Stack Web & Backend Systems',
      initials: 'ET',
      bgGradient: 'from-blue-600 to-indigo-700',
    },
    {
      name: 'Prof. Njie Mbella',
      role: 'Lead UX Architect & Design Consultant',
      location: 'Silicon Mountain, Buea',
      specialty: 'UI/UX Design Systems & Figma',
      initials: 'NM',
      bgGradient: 'from-purple-600 to-indigo-700',
    },
    {
      name: 'Engr. Ebonlo Bessem',
      role: 'Cloud Security & Infrastructure Architect',
      location: 'Molyko Tech Hub, Buea',
      specialty: 'Cloud Containerization & Linux',
      initials: 'EB',
      bgGradient: 'from-emerald-600 to-teal-700',
    },
  ];

  return (
    <div id="landing-page-root" className="space-y-16 py-4">
      
      {/* 1. HERO BANNER SECTION */}
      <section className="relative overflow-hidden rounded-3xl bg-slate-900 text-white p-8 sm:p-14 shadow-2xl border border-slate-800">
        <div className="relative z-10 max-w-3xl space-y-6">
          
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 text-xs font-bold uppercase tracking-wider bg-blue-600/30 text-blue-300 border border-blue-500/30 rounded-full">
              <Sparkles className="w-3.5 h-3.5" />
              Silicon Mountain &bull; Buea, Cameroon
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1 text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-full">
              <MapPin className="w-3 h-3" />
              Buea Tech Hub
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            Empowering Cameroon’s Tech Innovators from <span className="text-blue-400">Buea</span>
          </h1>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal max-w-2xl">
            Learn high-demand digital skills from top lecturers and industry experts based in Buea, South West Region, Cameroon. Affordable course fees priced transparently in <strong>XAF</strong>.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={onExploreCatalog}
              className="px-6 py-3.5 text-xs sm:text-sm font-bold bg-blue-600 hover:bg-blue-500 text-white rounded-2xl transition shadow-lg flex items-center gap-2 cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
              Browse Course Catalog
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => onOpenAuth('register')}
              className="px-6 py-3.5 text-xs sm:text-sm font-bold bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-2xl transition flex items-center gap-2 cursor-pointer"
            >
              Create Free Account
            </button>
          </div>

          {/* Quick Stats bar inside Hero */}
          <div className="pt-6 border-t border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-semibold">
            <div>
              <span className="text-2xl font-black text-white block">100%</span>
              <span className="text-slate-400 font-normal">Buea Instructors</span>
            </div>
            <div>
              <span className="text-2xl font-black text-blue-400 block">XAF</span>
              <span className="text-slate-400 font-normal">Local Currency Pricing</span>
            </div>
            <div>
              <span className="text-2xl font-black text-emerald-400 block">2,400+</span>
              <span className="text-slate-400 font-normal">Active Students</span>
            </div>
            <div>
              <span className="text-2xl font-black text-purple-400 block">JWT</span>
              <span className="text-slate-400 font-normal">Secure Portal</span>
            </div>
          </div>
        </div>

        {/* Ambient glow decoration */}
        <div className="absolute top-0 right-0 -mt-16 -mr-16 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 -mb-16 w-80 h-80 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" />
      </section>

      {/* 2. FEATURED BUEA INSTRUCTORS SECTION (NO PROFILE PICTURE - INITIAL BADGES) */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-extrabold text-blue-600 uppercase tracking-wider block mb-1">
              Silicon Mountain Mentors
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Learn from Top Instructors in Buea, Cameroon
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 max-w-md">
            All course creators are experienced practitioners, University of Buea lecturers, and tech hub mentors.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {bueaInstructors.map((inst, idx) => (
            <div
              key={idx}
              className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-xs hover:shadow-md transition space-y-4"
            >
              <div className="flex items-center gap-4">
                {/* Clean Initial Circle instead of Profile Picture */}
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${inst.bgGradient} text-white font-black text-lg flex items-center justify-center shadow-md shrink-0`}>
                  {inst.initials}
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">{inst.name}</h3>
                  <p className="text-xs text-blue-600 font-medium">{inst.role}</p>
                  <span className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3 text-slate-400" />
                    {inst.location}
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-500 font-medium">Specialty:</span>
                <span className="font-bold text-slate-800 bg-slate-100 px-2.5 py-1 rounded-md">
                  {inst.specialty}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. FEATURED COURSES PRICED IN XAF */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-extrabold text-emerald-600 uppercase tracking-wider block mb-1">
              Featured Curriculum
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Explore Popular Courses (XAF Pricing)
            </h2>
          </div>
          <button
            onClick={onExploreCatalog}
            className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1 cursor-pointer"
          >
            View All Courses
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredCourses.slice(0, 3).map((course) => (
            <div key={course.id}>
              {/* Reuse sleek CourseCard */}
              <div
                onClick={() => onSelectCourse(course)}
                className="cursor-pointer"
              >
                <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs hover:shadow-xl hover:border-blue-400/60 transition-all duration-300 flex flex-col overflow-hidden group">
                  <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
                    <img
                      src={course.thumbnailUrl}
                      alt={course.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-blue-600/90 text-white backdrop-blur-md text-[11px] font-extrabold px-2.5 py-1 rounded-lg border border-blue-400/30">
                      {course.category}
                    </div>
                    <div className="absolute bottom-3 right-3 bg-slate-950/80 text-white backdrop-blur-md text-[10px] font-bold px-2 py-0.5 rounded-md">
                      {course.level}
                    </div>
                  </div>

                  <div className="p-5 space-y-3">
                    <h3 className="text-base font-extrabold text-slate-900 line-clamp-2 leading-snug group-hover:text-blue-600 transition">
                      {course.title}
                    </h3>
                    <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                      {course.description}
                    </p>

                    <div className="flex items-center gap-2 pt-3 border-t border-slate-100">
                      <div className="w-7 h-7 rounded-lg bg-blue-600 text-white text-[10px] font-black flex items-center justify-center shrink-0">
                        {getInitials(course.instructorName)}
                      </div>
                      <div>
                        <span className="text-xs font-bold text-slate-800 block">
                          {course.instructorName}
                        </span>
                        <span className="text-[10px] text-slate-400 font-medium">Buea, Cameroon</span>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                      <div>
                        <span className="text-[9px] uppercase font-bold text-slate-400 block">Fee (XAF)</span>
                        <span className="text-base font-black text-slate-900">
                          {formatXAF(course.price)}
                        </span>
                      </div>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectCourse(course);
                        }}
                        className="px-4 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition flex items-center gap-1.5 cursor-pointer shadow-md"
                      >
                        <Play className="w-3.5 h-3.5 fill-white" />
                        Explore Course
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. WHY EDUCONNECT BUEA EDITION */}
      <section className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="px-3 py-1 text-xs font-bold bg-blue-500/20 text-blue-300 border border-blue-500/30 rounded-full inline-block">
            Why Learn With Us
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Designed for Learners & Professionals in Cameroon
          </h2>
          <p className="text-xs sm:text-sm text-slate-300">
            High-quality software, design, and cloud training tailored to local industry needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-800/80 border border-slate-700 rounded-2xl p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600/30 text-blue-400 flex items-center justify-center font-bold">
              <Users className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">Buea Industry Mentors</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Courses created directly by seasoned software architects and lecturers in Buea's Silicon Mountain tech community.
            </p>
          </div>

          <div className="bg-slate-800/80 border border-slate-700 rounded-2xl p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-600/30 text-emerald-400 flex items-center justify-center font-bold">
              <TrendingUp className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">XAF Currency Pricing</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              All prices are listed in Central African CFA franc (XAF). Transparent pricing with no hidden foreign transaction surcharges.
            </p>
          </div>

          <div className="bg-slate-800/80 border border-slate-700 rounded-2xl p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-purple-600/30 text-purple-400 flex items-center justify-center font-bold">
              <Award className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">Verified Certificate</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Complete course modules to earn verified completion certificates to showcase on your CV and professional profiles.
            </p>
          </div>
        </div>
      </section>

      {/* 5. STUDENT TESTIMONIALS FROM BUEA */}
      <section className="space-y-6">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-xs font-extrabold text-blue-600 uppercase tracking-wider block">
            Student Feedback
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Trusted by Students Across Buea & Cameroon
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-xs">
            <div className="flex items-center gap-1 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed italic">
              "Dr. Enoh Tanyi's Full-Stack Web Engineering course gave me the exact skills needed to build modern Express APIs and React apps. Learning from a Buea lecturer made the lessons very practical!"
            </p>
            <div className="flex items-center gap-3 pt-2 border-t border-slate-100">
              <div className="w-9 h-9 rounded-xl bg-blue-600 text-white font-bold text-xs flex items-center justify-center">
                ND
              </div>
              <div>
                <span className="text-xs font-bold text-slate-900 block">Nkem Divine</span>
                <span className="text-[11px] text-slate-400">Computer Engineering Student, UB</span>
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-xs">
            <div className="flex items-center gap-1 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed italic">
              "Prof. Njie Mbella's UI/UX masterclass simplified Figma auto-layouts and design system tokens. The XAF pricing made it accessible for our local team in Molyko!"
            </p>
            <div className="flex items-center gap-3 pt-2 border-t border-slate-100">
              <div className="w-9 h-9 rounded-xl bg-purple-600 text-white font-bold text-xs flex items-center justify-center">
                TA
              </div>
              <div>
                <span className="text-xs font-bold text-slate-900 block">Tabe Arrey</span>
                <span className="text-[11px] text-slate-400">Product Designer, Buea</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CALL TO ACTION BANNER */}
      <section className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white rounded-3xl p-8 sm:p-10 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center sm:text-left">
          <h2 className="text-2xl font-black text-white">Start Learning Today on EduConnect</h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-lg">
            Join thousands of Cameroonian students building high-value technical careers with expert guidance from Buea instructors.
          </p>
        </div>

        <button
          onClick={onExploreCatalog}
          className="px-6 py-3.5 text-xs sm:text-sm font-bold bg-white text-slate-900 hover:bg-slate-100 rounded-2xl transition shadow-lg cursor-pointer shrink-0 flex items-center gap-2"
        >
          <Sparkles className="w-4 h-4 text-blue-600" />
          Explore Course Catalog
        </button>
      </section>

    </div>
  );
};
