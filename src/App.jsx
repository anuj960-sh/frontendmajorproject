

import React, { useState, useEffect } from 'react';
import { 
  BarChart3, Users, Clock, TrendingUp, Calendar, Settings, LogOut, Bell, Search, 
  ChevronRight, ArrowUpRight, Award, Zap, PieChart, Activity, MapPin, Target, 
  Briefcase, GraduationCap, DollarSign, AlertCircle, CheckCircle, BookOpen,
  Layers, GitBranch, MoreVertical, Filter, Download, Eye, Edit, Trash2,
  UserCheck, UserX, Clock2, Smile, AlertTriangle, TrendingDown, Plus, FileText,
  Inbox, Send, Shield, Lock, Globe, Rocket, Star, Heart, Share2,
  MessageSquare, ThumbsUp, Home, Grid, Menu, X,
  ArrowRight, ArrowDown, Code, Database, Cloud, Cpu, Monitor, Package
} from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart as RePieChart, Pie, Cell, Legend, AreaChart, Area } from 'recharts';

export default function PremiumWorkforceSystem() {
  const [activeTab, setActiveTab] = useState('overview');
  const [animateCards, setAnimateCards] = useState(false);
  const [expandedRow, setExpandedRow] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setAnimateCards(true);
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Data
  const mainStats = [
    { label: 'Total Faculty', value: '248', change: '+12', icon: Users, color: 'from-cyan-600 to-blue-600', accent: 'bg-cyan-500/20' },
    { label: 'Hours Scheduled', value: '1,240', change: '+8%', icon: Clock, color: 'from-purple-600 to-pink-600', accent: 'bg-purple-500/20' },
    { label: 'Efficiency Rating', value: '94.2%', change: '+2.1%', icon: TrendingUp, color: 'from-green-600 to-emerald-600', accent: 'bg-green-500/20' },
    { label: 'Active Assignments', value: '187', change: '+24', icon: Award, color: 'from-orange-600 to-red-600', accent: 'bg-orange-500/20' }
  ];

  const departments = [
    { name: 'Engineering', staff: 52, utilization: 92, budget: '$540K', color: 'from-blue-500 to-cyan-500', projects: 24, revenue: '$2.4M' },
    { name: 'Management', staff: 18, utilization: 88, budget: '$245K', color: 'from-purple-500 to-pink-500', projects: 12, revenue: '$1.2M' },
    { name: 'Sciences', staff: 47, utilization: 85, budget: '$485K', color: 'from-green-500 to-emerald-500', projects: 18, revenue: '$1.8M' },
    { name: 'Arts & Humanities', staff: 38, utilization: 79, budget: '$380K', color: 'from-orange-500 to-red-500', projects: 14, revenue: '$1.4M' },
    { name: 'Administration', staff: 24, utilization: 91, budget: '$195K', color: 'from-yellow-500 to-orange-500', projects: 8, revenue: '$800K' },
    { name: 'Support Services', staff: 69, utilization: 87, budget: '$420K', color: 'from-pink-500 to-rose-500', projects: 16, revenue: '$1.6M' }
  ];

  const performanceData = [
    { name: 'Week 1', performance: 78, target: 85, utilization: 92, satisfaction: 75 },
    { name: 'Week 2', performance: 82, target: 85, utilization: 88, satisfaction: 80 },
    { name: 'Week 3', performance: 85, target: 85, utilization: 94, satisfaction: 85 },
    { name: 'Week 4', performance: 88, target: 85, utilization: 96, satisfaction: 88 },
    { name: 'Week 5', performance: 91, target: 85, utilization: 95, satisfaction: 90 },
    { name: 'Week 6', performance: 94, target: 85, utilization: 97, satisfaction: 92 }
  ];

  const revenueData = [
    { month: 'Jan', revenue: 45000, target: 50000, growth: 5 },
    { month: 'Feb', revenue: 52000, target: 50000, growth: 15 },
    { month: 'Mar', revenue: 58000, target: 55000, growth: 25 },
    { month: 'Apr', revenue: 65000, target: 60000, growth: 35 },
    { month: 'May', revenue: 72000, target: 65000, growth: 42 },
    { month: 'Jun', revenue: 85000, target: 70000, growth: 55 }
  ];

  const facultyList = [
    { id: 1, name: 'Dr. Rajesh Kumar', dept: 'Engineering', qualification: 'PhD', experience: 12, rating: 4.8, status: 'active', email: 'rajesh.kumar@college.edu', students: 156, courses: 4 },
    { id: 2, name: 'Prof. Priya Singh', dept: 'Sciences', qualification: 'PhD', experience: 8, rating: 4.6, status: 'active', email: 'priya.singh@college.edu', students: 142, courses: 3 },
    { id: 3, name: 'Dr. Amit Patel', dept: 'Management', qualification: 'PhD', experience: 15, rating: 4.9, status: 'active', email: 'amit.patel@college.edu', students: 178, courses: 5 },
    { id: 4, name: 'Ms. Deepika Sharma', dept: 'Arts & Humanities', qualification: 'Masters', experience: 6, rating: 4.5, status: 'leave', email: 'deepika.sharma@college.edu', students: 124, courses: 2 },
    { id: 5, name: 'Dr. Sanjay Gupta', dept: 'Engineering', qualification: 'PhD', experience: 10, rating: 4.7, status: 'active', email: 'sanjay.gupta@college.edu', students: 168, courses: 4 },
    { id: 6, name: 'Prof. Neha Verma', dept: 'Sciences', qualification: 'PhD', experience: 14, rating: 4.8, status: 'active', email: 'neha.verma@college.edu', students: 145, courses: 3 },
  ];

  const scheduleData = [
    { time: '8:00 AM', mon: 12, tue: 14, wed: 16, thu: 13, fri: 11 },
    { time: '10:00 AM', mon: 18, tue: 19, wed: 20, thu: 17, fri: 15 },
    { time: '1:00 PM', mon: 16, tue: 15, wed: 17, thu: 16, fri: 14 },
    { time: '3:00 PM', mon: 14, tue: 13, wed: 15, thu: 14, fri: 12 },
    { time: '5:00 PM', mon: 10, tue: 11, wed: 12, thu: 10, fri: 9 }
  ];

  const budgetData = [
    { name: 'Salaries', value: 2500, color: '#06b6d4' },
    { name: 'Benefits', value: 800, color: '#8b5cf6' },
    { name: 'Training', value: 400, color: '#ec4899' },
    { name: 'Equipment', value: 600, color: '#f59e0b' },
    { name: 'Operations', value: 300, color: '#10b981' }
  ];

  const upcomingEvents = [
    { title: 'Department Meeting', date: 'Mar 15, 2:00 PM', participants: 12, status: 'scheduled', location: 'Room 101' },
    { title: 'Faculty Training', date: 'Mar 16, 10:00 AM', participants: 45, status: 'confirmed', location: 'Auditorium' },
    { title: 'Quarterly Review', date: 'Mar 18, 3:30 PM', participants: 8, status: 'pending', location: 'Hall' },
    { title: 'Curriculum Workshop', date: 'Mar 20, 9:00 AM', participants: 28, status: 'scheduled', location: 'Room 201' },
    { title: 'Research Symposium', date: 'Mar 22, 1:00 PM', participants: 85, status: 'confirmed', location: 'Main Hall' },
    { title: 'Faculty Dinner', date: 'Mar 25, 6:00 PM', participants: 150, status: 'scheduled', location: 'Club' }
  ];

  const leaveRequests = [
    { faculty: 'Dr. Rajesh Kumar', type: 'Sick Leave', duration: '2 days', status: 'pending', date: '2024-03-15' },
    { faculty: 'Ms. Deepika Sharma', type: 'Casual Leave', duration: '5 days', status: 'approved', date: '2024-03-20' },
    { faculty: 'Prof. Priya Singh', type: 'Conference Leave', duration: '7 days', status: 'pending', date: '2024-04-01' },
    { faculty: 'Dr. Sanjay Gupta', type: 'Sabbatical', duration: '30 days', status: 'review', date: '2024-05-15' },
  ];

  const attendanceData = [
    { date: 'Mar 01', present: 240, absent: 8, late: 5 },
    { date: 'Mar 02', present: 242, absent: 6, late: 3 },
    { date: 'Mar 03', present: 238, absent: 10, late: 4 },
    { date: 'Mar 04', present: 244, absent: 4, late: 2 },
    { date: 'Mar 05', present: 240, absent: 8, late: 6 },
  ];

  const featuredProjects = [
    { title: 'AI-Powered Learning', status: 'In Progress', completion: 75, team: 8, budget: '$125K', icon: Zap },
    { title: 'Campus Management', status: 'Active', completion: 92, team: 12, budget: '$250K', icon: Globe },
    { title: 'Research Analytics', status: 'Planning', completion: 35, team: 5, budget: '$80K', icon: Database },
    { title: 'Student Portal', status: 'In Review', completion: 60, team: 6, budget: '$95K', icon: Monitor },
  ];

  const notifications = [
    { id: 1, type: 'success', title: 'Leave Approved', message: 'Leave request approved', time: '2 min ago' },
    { id: 2, type: 'warning', title: 'Budget Alert', message: 'Engineering at 85% budget', time: '15 min ago' },
    { id: 3, type: 'info', title: 'New Assignment', message: 'You have 3 new course reviews', time: '1 hour ago' },
    { id: 4, type: 'success', title: 'Certification Added', message: 'New certification verified', time: '3 hours ago' },
  ];

  const performanceMetrics = [
    { label: 'Teaching Quality', value: 92, target: 90, trend: 'up' },
    { label: 'Research Output', value: 78, target: 80, trend: 'up' },
    { label: 'Student Satisfaction', value: 88, target: 85, trend: 'up' },
    { label: 'Attendance Rate', value: 96.8, target: 95, trend: 'up' },
    { label: 'Course Completion', value: 94, target: 90, trend: 'up' },
    { label: 'Admin Compliance', value: 95, target: 95, trend: 'stable' },
  ];

  // Components
  const StatCard = ({ stat, index }) => (
    <div
      className={`relative group overflow-hidden rounded-2xl backdrop-blur-xl bg-gradient-to-br ${stat.color} p-0.5 transition-all duration-500 ${
        animateCards ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } hover:shadow-2xl hover:scale-105`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="relative bg-slate-900/95 rounded-2xl p-6 h-full">
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className={`absolute inset-0 ${stat.accent} rounded-2xl`}></div>
        </div>
        <div className="relative z-10">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-slate-400 text-sm font-medium mb-2">{stat.label}</p>
              <h3 className="text-3xl font-bold text-white">{stat.value}</h3>
            </div>
            <div className={`p-3 rounded-lg bg-gradient-to-br ${stat.color}`}>
              <stat.icon className="w-6 h-6 text-white" />
            </div>
          </div>
          <div className="flex items-center gap-1 text-green-400 text-sm font-semibold">
            <ArrowUpRight className="w-4 h-4" />
            {stat.change}
          </div>
        </div>
      </div>
    </div>
  );

  const DepartmentCard = ({ dept, index }) => (
    <div
      className={`group relative overflow-hidden rounded-xl backdrop-blur-sm bg-slate-800/50 border border-slate-700/50 p-6 hover:border-slate-600/80 transition-all duration-500 ${
        animateCards ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } hover:shadow-xl hover:shadow-cyan-500/20 cursor-pointer`}
      style={{ transitionDelay: `${600 + index * 80}ms` }}
    >
      <div className="absolute inset-0 opacity-0 group-hover:opacity-30 transition-opacity duration-300">
        <div className={`absolute inset-0 bg-gradient-to-br ${dept.color} blur-2xl`}></div>
      </div>
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-semibold text-white text-lg">{dept.name}</h4>
          <span className="text-xs bg-slate-700/80 text-cyan-300 px-3 py-1 rounded-full font-medium">{dept.staff} staff</span>
        </div>
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-slate-400">Utilization</span>
              <span className="text-sm font-bold text-cyan-400">{dept.utilization}%</span>
            </div>
            <div className="w-full bg-slate-700/50 rounded-full h-2 overflow-hidden">
              <div
                className={`h-full bg-gradient-to-r ${dept.color} transition-all duration-1000`}
                style={{ width: animateCards ? `${dept.utilization}%` : '0%' }}
              ></div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3 pt-2 border-t border-slate-700/50">
            <div>
              <p className="text-xs text-slate-400">Budget</p>
              <p className="text-sm font-bold text-emerald-400">{dept.budget}</p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Projects</p>
              <p className="text-sm font-bold text-blue-400">{dept.projects}</p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Revenue</p>
              <p className="text-sm font-bold text-purple-400">{dept.revenue}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const ChartCard = ({ title, children, delay }) => (
    <div
      className={`rounded-2xl backdrop-blur-sm bg-slate-800/50 border border-slate-700/50 p-6 transition-all duration-500 ${
        animateCards ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <h3 className="text-lg font-bold mb-6 text-white">{title}</h3>
      {children}
    </div>
  );

  const ProjectCard = ({ project, index }) => (
    <div
      className={`rounded-xl backdrop-blur-sm bg-slate-800/50 border border-slate-700/50 p-6 hover:border-cyan-600/50 transition-all duration-500 ${
        animateCards ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${1200 + index * 80}ms` }}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-lg bg-gradient-to-br from-cyan-600 to-blue-600">
            <project.icon className="w-5 h-5 text-white" />
          </div>
          <div>
            <h4 className="font-semibold text-white">{project.title}</h4>
            <p className="text-xs text-slate-400 mt-1">{project.status}</p>
          </div>
        </div>
      </div>
      <div className="space-y-3">
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-slate-400">Completion</span>
            <span className="text-sm font-bold text-cyan-400">{project.completion}%</span>
          </div>
          <div className="w-full bg-slate-700/50 rounded-full h-2 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-cyan-600 to-blue-600 transition-all duration-1000"
              style={{ width: animateCards ? `${project.completion}%` : '0%' }}
            ></div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2 pt-2 text-xs text-slate-400">
          <div>Team: <span className="text-white font-semibold">{project.team}</span></div>
          <div>Budget: <span className="text-cyan-400 font-semibold">{project.budget}</span></div>
          <div></div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-x-hidden">
      {/* Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-cyan-600/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/2 -left-40 w-80 h-80 bg-purple-600/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative z-10">
        {/* Header */}
        <header className={`backdrop-blur-xl transition-all duration-300 sticky top-0 z-40 ${scrolled ? 'bg-slate-900/90 border-b border-slate-800/50 shadow-lg' : 'bg-slate-900/70 border-b border-slate-800/30'}`}>
          <div className="px-4 sm:px-8 py-4">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 sm:gap-4">
                <div className="p-2 rounded-lg bg-gradient-to-br from-cyan-600 to-blue-600 flex-shrink-0">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <div className="hidden sm:block">
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">WorkFlow Pro</h1>
                  <p className="text-xs text-slate-400">Enterprise Workforce 2027</p>
                </div>
              </div>

              <div className="flex items-center gap-2 sm:gap-6">
                <div className="hidden md:flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800/50 border border-slate-700/50">
                  <Search className="w-4 h-4 text-slate-400" />
                  <input type="text" placeholder="Search..." className="bg-transparent outline-none text-sm text-slate-300 placeholder-slate-500 w-40" />
                </div>
                <button className="relative p-2 rounded-lg bg-slate-800/50 border border-slate-700/50 hover:border-cyan-600/50 transition-all group">
                  <Bell className="w-5 h-5 text-slate-300 group-hover:text-cyan-400 transition-colors" />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Navigation */}
        <div className="sticky top-16 backdrop-blur-xl bg-slate-900/50 border-b border-slate-800/50 z-30 overflow-x-auto">
          <div className="px-4 sm:px-8 py-4">
            <div className="flex gap-2 sm:gap-4 overflow-x-auto pb-2">
              {[
                { id: 'overview', label: 'Overview' },
                { id: 'faculty', label: 'Faculty' },
                { id: 'departments', label: 'Departments' },
                { id: 'projects', label: 'Projects' },
                { id: 'schedule', label: 'Schedule' },
                { id: 'analytics', label: 'Analytics' },
                { id: 'attendance', label: 'Attendance' },
                { id: 'leaves', label: 'Leaves' },
                { id: 'finance', label: 'Finance' },
                { id: 'settings', label: 'Settings' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 rounded-lg whitespace-nowrap transition-all duration-300 text-sm font-medium ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-cyan-600/40 to-blue-600/40 border border-cyan-500/60 text-cyan-300'
                      : 'text-slate-400 hover:text-slate-300 hover:bg-slate-800/30'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <main className="px-4 sm:px-8 py-8">

          {/* OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-8 pb-20">
              <div>
                <h2 className="text-4xl font-bold mb-2">Welcome Back</h2>
                <p className="text-slate-400">Real-time insights into your institution</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {mainStats.map((stat, index) => (
                  <StatCard key={index} stat={stat} index={index} />
                ))}
              </div>

              <ChartCard title="Faculty Performance" delay={400}>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={performanceData}>
                    <defs>
                      <linearGradient id="colorPerf" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
                    <XAxis dataKey="name" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" />
                    <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }} />
                    <Area type="monotone" dataKey="performance" stroke="#06b6d4" fillOpacity={1} fill="url(#colorPerf)" />
                  </AreaChart>
                </ResponsiveContainer>
              </ChartCard>

              <div>
                <h3 className="text-2xl font-bold mb-6">Department Overview</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {departments.map((dept, index) => (
                    <DepartmentCard key={index} dept={dept} index={index} />
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ChartCard title="Revenue Growth" delay={800}>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={revenueData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
                      <XAxis dataKey="month" stroke="#94a3b8" />
                      <YAxis stroke="#94a3b8" />
                      <Tooltip contentStyle={{ backgroundColor: '#1e293b' }} />
                      <Line type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </ChartCard>

                <ChartCard title="Weekly Load" delay={900}>
                  <div className="space-y-4">
                    {[
                      { day: 'Monday', load: 92 },
                      { day: 'Tuesday', load: 88 },
                      { day: 'Wednesday', load: 95 },
                      { day: 'Thursday', load: 86 },
                      { day: 'Friday', load: 72 }
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-center gap-4">
                        <span className="text-sm font-medium text-slate-400 w-24">{item.day}</span>
                        <div className="flex-1 bg-slate-700/50 rounded-full h-3 overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-cyan-600 to-blue-600"
                            style={{ width: animateCards ? `${item.load}%` : '0%' }}
                          ></div>
                        </div>
                        <span className="text-sm font-bold text-cyan-400 w-10">{item.load}%</span>
                      </div>
                    ))}
                  </div>
                </ChartCard>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ChartCard title="Upcoming Events" delay={1000}>
                  <div className="space-y-3">
                    {upcomingEvents.slice(0, 4).map((event, index) => (
                      <div key={index} className="p-4 rounded-lg bg-slate-700/30 border border-slate-600/30 hover:border-cyan-600/50 transition-all">
                        <h4 className="font-semibold text-sm text-white mb-2">{event.title}</h4>
                        <div className="flex items-center gap-2 text-xs text-slate-400">
                          <Calendar className="w-3 h-3" />
                          {event.date}
                        </div>
                      </div>
                    ))}
                  </div>
                </ChartCard>

                <ChartCard title="Notifications" delay={1100}>
                  <div className="space-y-3">
                    {notifications.map((notif) => (
                      <div key={notif.id} className={`p-3 rounded-lg border ${
                        notif.type === 'success' ? 'bg-green-500/10 border-green-500/30' :
                        notif.type === 'warning' ? 'bg-yellow-500/10 border-yellow-500/30' :
                        'bg-blue-500/10 border-blue-500/30'
                      }`}>
                        <p className="text-sm font-semibold text-white">{notif.title}</p>
                        <p className="text-xs text-slate-400 mt-1">{notif.message}</p>
                      </div>
                    ))}
                  </div>
                </ChartCard>
              </div>

              <ChartCard title="Performance Scorecard" delay={1200}>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {performanceMetrics.map((metric, idx) => (
                    <div key={idx} className="p-4 rounded-lg bg-slate-700/20 border border-slate-600/30">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm font-semibold text-white">{metric.label}</span>
                        <span className="text-lg font-bold text-cyan-400">{metric.value}%</span>
                      </div>
                      <div className="w-full bg-slate-700/50 rounded-full h-2 overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-cyan-600 to-blue-600" style={{ width: `${metric.value}%` }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </ChartCard>
            </div>
          )}

          {/* FACULTY */}
          {activeTab === 'faculty' && (
            <div className="space-y-6 pb-20">
              <h2 className="text-2xl font-bold">Faculty Management</h2>
              <div className={`rounded-2xl backdrop-blur-sm bg-slate-800/50 border border-slate-700/50 overflow-hidden ${
                animateCards ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}>
                {facultyList.map((faculty, index) => (
                  <div key={faculty.id} className="border-b border-slate-700/50 hover:bg-slate-800/30 transition-all px-6 py-4">
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
                      <div>
                        <p className="font-semibold text-white">{faculty.name}</p>
                        <p className="text-xs text-slate-400">{faculty.email}</p>
                      </div>
                      <div>
                        <span className="text-sm text-slate-300">{faculty.dept}</span>
                      </div>
                      <div>
                        <span className="text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded font-medium">{faculty.qualification}</span>
                      </div>
                      <div className="hidden md:block">
                        <div className="flex items-center gap-1">
                          <span className="text-yellow-400">★</span>
                          <span className="text-sm font-semibold">{faculty.rating}</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className={`text-xs px-2 py-1 rounded-full font-semibold ${
                          faculty.status === 'active' ? 'bg-green-500/20 text-green-300' : 'bg-yellow-500/20 text-yellow-300'
                        }`}>
                          {faculty.status === 'active' ? 'Active' : 'Leave'}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* DEPARTMENTS */}
          {activeTab === 'departments' && (
            <div className="space-y-6 pb-20">
              <h2 className="text-2xl font-bold">Department Analytics</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {departments.map((dept, index) => (
                  <DepartmentCard key={index} dept={dept} index={index} />
                ))}
              </div>
            </div>
          )}

          {/* PROJECTS */}
          {activeTab === 'projects' && (
            <div className="space-y-6 pb-20">
              <h2 className="text-2xl font-bold">Projects</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {featuredProjects.map((project, index) => (
                  <ProjectCard key={index} project={project} index={index} />
                ))}
              </div>
            </div>
          )}

          {/* SCHEDULE */}
          {activeTab === 'schedule' && (
            <div className="space-y-6 pb-20">
              <h2 className="text-2xl font-bold">Schedule</h2>
              <ChartCard title="Daily Distribution" delay={300}>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={scheduleData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
                    <XAxis dataKey="time" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" />
                    <Tooltip contentStyle={{ backgroundColor: '#1e293b' }} />
                    <Bar dataKey="mon" fill="#06b6d4" />
                    <Bar dataKey="tue" fill="#8b5cf6" />
                    <Bar dataKey="wed" fill="#ec4899" />
                    <Bar dataKey="thu" fill="#f59e0b" />
                    <Bar dataKey="fri" fill="#10b981" />
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>
            </div>
          )}

          {/* ANALYTICS */}
          {activeTab === 'analytics' && (
            <div className="space-y-6 pb-20">
              <h2 className="text-2xl font-bold">Analytics</h2>
              <ChartCard title="Distribution" delay={300}>
                <ResponsiveContainer width="100%" height={300}>
                  <RePieChart>
                    <Pie data={[{ name: 'Full-time', value: 180 }, { name: 'Part-time', value: 48 }, { name: 'Contract', value: 20 }]} cx="50%" cy="50%" innerRadius={60} outerRadius={100} dataKey="value">
                      <Cell fill="#06b6d4" />
                      <Cell fill="#8b5cf6" />
                      <Cell fill="#ec4899" />
                    </Pie>
                  </RePieChart>
                </ResponsiveContainer>
              </ChartCard>
            </div>
          )}

          {/* ATTENDANCE */}
          {activeTab === 'attendance' && (
            <div className="space-y-6 pb-20">
              <h2 className="text-2xl font-bold">Attendance</h2>
              <ChartCard title="Daily Attendance" delay={300}>
                <ResponsiveContainer width="100%" height={350}>
                  <BarChart data={attendanceData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
                    <XAxis dataKey="date" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" />
                    <Tooltip contentStyle={{ backgroundColor: '#1e293b' }} />
                    <Bar dataKey="present" fill="#10b981" />
                    <Bar dataKey="absent" fill="#ef4444" />
                    <Bar dataKey="late" fill="#f59e0b" />
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>
            </div>
          )}

          {/* LEAVES */}
          {activeTab === 'leaves' && (
            <div className="space-y-6 pb-20">
              <h2 className="text-2xl font-bold">Leave Management</h2>
              <div className={`rounded-2xl backdrop-blur-sm bg-slate-800/50 border border-slate-700/50 overflow-hidden ${
                animateCards ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}>
                {leaveRequests.map((leave, idx) => (
                  <div key={idx} className="border-b border-slate-700/50 px-6 py-4 hover:bg-slate-800/30 transition-all">
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
                      <div>
                        <p className="font-semibold text-white">{leave.faculty}</p>
                      </div>
                      <div>
                        <span className="text-sm text-slate-300">{leave.type}</span>
                      </div>
                      <div>
                        <span className="text-sm text-slate-400">{leave.duration}</span>
                      </div>
                      <div>
                        <span className={`text-xs px-3 py-1 rounded-full font-semibold ${
                          leave.status === 'approved' ? 'bg-green-500/20 text-green-300' : 'bg-yellow-500/20 text-yellow-300'
                        }`}>
                          {leave.status}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* FINANCE */}
          {activeTab === 'finance' && (
            <div className="space-y-6 pb-20">
              <h2 className="text-2xl font-bold">Finance</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ChartCard title="Budget Distribution" delay={300}>
                  <ResponsiveContainer width="100%" height={300}>
                    <RePieChart>
                      <Pie data={budgetData} cx="50%" cy="50%" outerRadius={100} dataKey="value">
                        {budgetData.map((entry, index) => (
                          <Cell key={index} fill={entry.color} />
                        ))}
                      </Pie>
                    </RePieChart>
                  </ResponsiveContainer>
                </ChartCard>
                <ChartCard title="Summary" delay={400}>
                  <div className="space-y-4">
                    {[
                      { label: 'Total Budget', value: '$4.6M' },
                      { label: 'Spent', value: '$3.2M' },
                      { label: 'Remaining', value: '$1.4M' },
                      { label: 'Burn Rate', value: '69.6%' }
                    ].map((item, idx) => (
                      <div key={idx} className="p-4 rounded-lg bg-slate-700/30">
                        <div className="flex items-center justify-between">
                          <p className="text-slate-400 text-sm">{item.label}</p>
                          <span className="font-bold text-cyan-400">{item.value}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </ChartCard>
              </div>
            </div>
          )}

          {/* SETTINGS */}
          {activeTab === 'settings' && (
            <div className="space-y-6 pb-20">
              <h2 className="text-2xl font-bold">Settings</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { icon: Shield, title: 'Security', desc: 'Manage security settings' },
                  { icon: Lock, title: 'Privacy', desc: 'Control data privacy' },
                  { icon: Globe, title: 'System', desc: 'Configure system' },
                  { icon: Database, title: 'Backup', desc: 'Manage backups' },
                  { icon: Cloud, title: 'Cloud', desc: 'Cloud settings' },
                  { icon: Cpu, title: 'Performance', desc: 'Optimize performance' }
                ].map((setting, idx) => (
                  <div key={idx} className={`p-6 rounded-xl backdrop-blur-sm bg-slate-800/50 border border-slate-700/50 hover:border-cyan-600/50 transition-all ${
                    animateCards ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`} style={{ transitionDelay: `${400 + idx * 80}ms` }}>
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-lg bg-gradient-to-br from-cyan-600 to-blue-600">
                        <setting.icon className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-white">{setting.title}</h4>
                        <p className="text-sm text-slate-400">{setting.desc}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </main>
      </div>

      {/* Styles */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&display=swap');
        * { font-family: 'Syne', sans-serif; }
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 10px; }
        ::-webkit-scrollbar-track { background: rgba(15,23,42,0.5); }
        ::-webkit-scrollbar-thumb { background: linear-gradient(180deg,#06b6d4,#0ea5e9); border-radius: 5px; }
      `}</style>
    </div>
  );
}