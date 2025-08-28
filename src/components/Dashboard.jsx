import React, { useState, useEffect } from 'react';
import { 
  Users, BookOpen, Target, Star, ArrowUp, ArrowDown,
  Plus, Calendar, MessageSquare, BarChart3, Award, Filter,
  RefreshCw, Bell, Settings, TrendingUp, Clock, CheckCircle
} from 'lucide-react';

const StatsCard = ({ title, value, change, icon: Icon, trend, isAnimating }) => {
  const [displayValue, setDisplayValue] = useState(0);
  const numericValue = parseInt(value.replace(/[^\d]/g, ''));

  useEffect(() => {
    const timer = setTimeout(() => {
      const increment = numericValue / 50;
      let current = 0;
      const counter = setInterval(() => {
        current += increment;
        if (current >= numericValue) {
          setDisplayValue(numericValue);
          clearInterval(counter);
        } else {
          setDisplayValue(Math.floor(current));
        }
      }, 20);
    }, Math.random() * 500);

    return () => clearTimeout(timer);
  }, [numericValue]);

  const formatValue = (val) => {
    if (value.includes('/')) return `${(val / numericValue * parseFloat(value.split('/')[0])).toFixed(1)}/5`;
    if (value.includes('%')) return `${Math.floor(val / numericValue * parseInt(value.replace('%', '')))}%`;
    if (val >= 1000) return `${(val / 1000).toFixed(1)}k`;
    return val.toLocaleString();
  };

  return (
    <div className={`bg-gradient-to-br from-slate-800/80 to-slate-700/40 p-6 rounded-xl border border-purple-500/20 transition-all duration-300 hover:scale-105 hover:border-purple-400/40 ${isAnimating ? 'animate-pulse' : ''}`}>
      <div className="flex items-center justify-between mb-4">
        <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center transform hover:rotate-12 transition-transform">
          <Icon className="w-6 h-6 text-white" />
        </div>
        <div className={`flex items-center space-x-1 text-sm transition-colors ${trend === 'up' ? 'text-green-400' : 'text-red-400'}`}>
          {trend === 'up' ? 
            <ArrowUp className="w-4 h-4 animate-bounce" /> : 
            <ArrowDown className="w-4 h-4 animate-bounce" />
          }
          <span className="font-semibold">{change}</span>
        </div>
      </div>
      <h3 className="text-2xl font-bold text-white mb-1 transition-all duration-300">
        {formatValue(displayValue)}
      </h3>
      <p className="text-gray-400 text-sm">{title}</p>
    </div>
  );
};

const RecentActivity = ({ activities, isRealTime }) => {
  const [localActivities, setLocalActivities] = useState(activities);
  const [newActivity, setNewActivity] = useState(null);

  useEffect(() => {
    if (!isRealTime) return;
    
    const interval = setInterval(() => {
      const newActivities = [
        { type: 'student', message: 'Nouvel étudiant inscrit: Marie Dubois', time: 'maintenant', icon: Users, isNew: true },
        { type: 'grade', message: 'Quiz HTML/CSS terminé par 23 étudiants', time: '1m', icon: Award, isNew: true },
        { type: 'message', message: 'Question posée dans le forum React', time: '2m', icon: MessageSquare, isNew: true },
        { type: 'course', message: 'Cours "Vue.js Basics" mis à jour', time: '3m', icon: BookOpen, isNew: true }
      ];
      
      const randomActivity = newActivities[Math.floor(Math.random() * newActivities.length)];
      setNewActivity(randomActivity);
      
      setTimeout(() => {
        setLocalActivities(prev => [randomActivity, ...prev.slice(0, 3)]);
        setNewActivity(null);
      }, 1000);
    }, 8000);

    return () => clearInterval(interval);
  }, [isRealTime]);

  return (
    <div className="bg-gradient-to-br from-slate-800/80 to-slate-700/40 p-6 rounded-xl border border-purple-500/20">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <h3 className="text-lg font-semibold text-white">Activité Récente</h3>
          {isRealTime && <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>}
        </div>
        <button className="text-purple-400 hover:text-purple-300 text-sm transition-colors">
          Voir tout
        </button>
      </div>
      
      {newActivity && (
        <div className="mb-4 p-3 bg-green-500/20 border border-green-500/30 rounded-lg animate-fadeIn">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-green-500/30 rounded-lg flex items-center justify-center">
              <newActivity.icon className="w-4 h-4 text-green-400" />
            </div>
            <div className="flex-1">
              <p className="text-white text-sm font-medium">✨ {newActivity.message}</p>
              <p className="text-green-400 text-xs">Nouveau!</p>
            </div>
          </div>
        </div>
      )}
      
      <div className="space-y-4">
        {localActivities.map((activity, index) => (
          <div 
            key={`${activity.message}-${index}`} 
            className={`flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-700/30 transition-all duration-300 ${activity.isNew ? 'animate-slideIn' : ''}`}
          >
            <div className="w-8 h-8 bg-purple-500/20 rounded-lg flex items-center justify-center">
              <activity.icon className="w-4 h-4 text-purple-400" />
            </div>
            <div className="flex-1">
              <p className="text-white text-sm">{activity.message}</p>
              <p className="text-gray-400 text-xs">Il y a {activity.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const QuickActions = ({ onActionClick }) => {
  const actions = [
    { label: 'Nouveau Cours', icon: Plus, color: 'from-purple-500 to-purple-600', id: 'course' },
    { label: 'Planifier Examen', icon: Calendar, color: 'from-blue-500 to-blue-600', id: 'exam' },
    { label: 'Message Groupe', icon: MessageSquare, color: 'from-green-500 to-green-600', id: 'message' },
    { label: 'Rapport Analyse', icon: BarChart3, color: 'from-orange-500 to-orange-600', id: 'report' },
  ];

  return (
    <div className="bg-gradient-to-br from-slate-800/80 to-slate-700/40 p-6 rounded-xl border border-purple-500/20">
      <h3 className="text-lg font-semibold text-white mb-6">Actions Rapides</h3>
      
      <div className="grid grid-cols-2 gap-3">
        {actions.map((action, index) => (
          <button
            key={index}
            onClick={() => onActionClick(action)}
            className={`bg-gradient-to-r ${action.color} p-4 rounded-lg hover:scale-105 active:scale-95 transition-all duration-200 flex flex-col items-center space-y-2 text-white shadow-lg hover:shadow-xl`}
          >
            <action.icon className="w-6 h-6" />
            <span className="text-sm font-medium">{action.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

const PerformanceChart = ({ data, isAnimated }) => {
  const [animatedData, setAnimatedData] = useState(data.map(item => ({ ...item, animatedProgress: 0 })));

  useEffect(() => {
    if (!isAnimated) return;
    
    animatedData.forEach((item, index) => {
      setTimeout(() => {
        setAnimatedData(prev => 
          prev.map((prevItem, prevIndex) => 
            prevIndex === index 
              ? { ...prevItem, animatedProgress: prevItem.progress }
              : prevItem
          )
        );
      }, index * 200);
    });
  }, [isAnimated]);

  return (
    <div className="bg-gradient-to-br from-slate-800/80 to-slate-700/40 p-6 rounded-xl border border-purple-500/20">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-white">Performance des Cours</h3>
        <div className="flex items-center space-x-2">
          <button className="text-gray-400 hover:text-white transition-colors">
            <Filter className="w-4 h-4" />
          </button>
          <button className="text-gray-400 hover:text-white transition-colors">
            <TrendingUp className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      <div className="space-y-4">
        {animatedData.map((item, index) => (
          <div key={index} className="space-y-2 group">
            <div className="flex justify-between text-sm">
              <span className="text-white font-medium">{item.course}</span>
              <div className="flex items-center space-x-2">
                <span className="text-gray-400">{item.students} étudiants</span>
                <CheckCircle className="w-4 h-4 text-green-400 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden">
              <div 
                className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full transition-all duration-1000 ease-out relative"
                style={{ width: `${isAnimated ? item.animatedProgress : item.progress}%` }}
              >
                <div className="absolute inset-0 bg-white/20 animate-pulse rounded-full"></div>
              </div>
            </div>
            <div className="text-right text-xs text-purple-400 font-semibold">
              {isAnimated ? Math.floor(item.animatedProgress) : item.progress}%
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const NotificationPanel = ({ notifications, onDismiss }) => {
  if (notifications.length === 0) return null;

  return (
    <div className="fixed top-4 right-4 space-y-2 z-50">
      {notifications.map((notification, index) => (
        <div
          key={index}
          className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-4 rounded-lg shadow-lg animate-slideInRight max-w-sm"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Bell className="w-4 h-4" />
              <span className="text-sm font-medium">{notification.message}</span>
            </div>
            <button
              onClick={() => onDismiss(index)}
              className="text-white/80 hover:text-white transition-colors"
            >
              ×
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

const Dashboard = () => {
  const [stats, setStats] = useState([
    { title: "Total Étudiants", value: "1,247", change: "+12%", icon: Users, trend: "up" },
    { title: "Cours Actifs", value: "24", change: "+3%", icon: BookOpen, trend: "up" },
    { title: "Taux de Réussite", value: "89%", change: "+5%", icon: Target, trend: "up" },
    { title: "Satisfaction", value: "4.8/5", change: "+0.2", icon: Star, trend: "up" }
  ]);

  const [courseData, setCourseData] = useState([
    { course: 'React Fundamentals', progress: 85, students: 124 },
    { course: 'JavaScript ES6+', progress: 72, students: 98 },
    { course: 'Node.js Backend', progress: 91, students: 87 },
    { course: 'Database Design', progress: 68, students: 156 },
  ]);

  const [activities] = useState([
    { type: 'course', message: 'Nouveau cours "React Avancé" créé', time: '2h', icon: BookOpen },
    { type: 'student', message: '15 nouveaux étudiants inscrits', time: '4h', icon: Users },
    { type: 'grade', message: 'Notes du quiz JavaScript publiées', time: '6h', icon: Award },
    { type: 'message', message: '3 nouveaux messages reçus', time: '8h', icon: MessageSquare },
  ]);

  const [isRealTime, setIsRealTime] = useState(false);
  const [isAnimated, setIsAnimated] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (isRealTime) {
      const interval = setInterval(() => {
        setStats(prev => prev.map(stat => {
          const change = (Math.random() - 0.5) * 2;
          const newValue = Math.max(0, parseInt(stat.value.replace(/[^\d]/g, '')) + Math.floor(change));
          return {
            ...stat,
            value: stat.value.includes('%') ? `${newValue}%` : 
                   stat.value.includes('/') ? `${(newValue/100*5).toFixed(1)}/5` : 
                   newValue.toLocaleString(),
            trend: change > 0 ? 'up' : 'down',
            change: `${change > 0 ? '+' : ''}${change.toFixed(1)}%`
          };
        }));
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [isRealTime]);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setIsAnimated(true);
    
    setTimeout(() => {
      setStats(prev => prev.map(stat => ({
        ...stat,
        change: `+${(Math.random() * 10 + 1).toFixed(1)}%`,
        trend: 'up'
      })));
      
      setCourseData(prev => prev.map(course => ({
        ...course,
        progress: Math.min(100, course.progress + Math.floor(Math.random() * 10))
      })));
      
      setIsRefreshing(false);
      addNotification("Données mises à jour avec succès!");
    }, 2000);
  };

  const addNotification = (message) => {
    const newNotification = { message, id: Date.now() };
    setNotifications(prev => [...prev, newNotification]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== newNotification.id));
    }, 4000);
  };

  const dismissNotification = (index) => {
    setNotifications(prev => prev.filter((_, i) => i !== index));
  };

  const handleActionClick = (action) => {
    addNotification(`Action "${action.label}" déclenchée!`);
  };

  const toggleRealTime = () => {
    setIsRealTime(!isRealTime);
    addNotification(isRealTime ? "Mode temps réel désactivé" : "Mode temps réel activé");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900 p-6">
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        .animate-fadeIn { animation: fadeIn 0.5s ease-out; }
        .animate-slideIn { animation: slideIn 0.3s ease-out; }
        .animate-slideInRight { animation: slideInRight 0.3s ease-out; }
      `}</style>

      <NotificationPanel notifications={notifications} onDismiss={dismissNotification} />

      <div className="space-y-6">
        {/* Header avec contrôles */}
        <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">Bienvenue, Prof. Martin ! 👋</h2>
              <p className="text-gray-300">Vous avez 3 cours aujourd'hui et 12 devoirs à corriger.</p>
              <div className="flex items-center space-x-2 mt-2 text-sm text-gray-400">
                <Clock className="w-4 h-4" />
                <span>{currentTime.toLocaleTimeString()}</span>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={toggleRealTime}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  isRealTime 
                    ? 'bg-green-500 text-white shadow-lg' 
                    : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
                }`}
              >
                {isRealTime ? 'Temps Réel ON' : 'Temps Réel OFF'}
              </button>
              <button
                onClick={handleRefresh}
                disabled={isRefreshing}
                className="bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-all"
              >
                <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
                <span>Actualiser</span>
              </button>
              <button className="text-gray-400 hover:text-white transition-colors">
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <StatsCard 
              key={index}
              title={stat.title} 
              value={stat.value} 
              change={stat.change} 
              icon={stat.icon} 
              trend={stat.trend}
              isAnimating={isRefreshing}
            />
          ))}
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <PerformanceChart data={courseData} isAnimated={isAnimated} />
          </div>
          <div className="space-y-6">
            <QuickActions onActionClick={handleActionClick} />
            <RecentActivity activities={activities} isRealTime={isRealTime} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;