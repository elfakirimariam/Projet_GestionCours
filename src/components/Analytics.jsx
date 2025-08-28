import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, Clock, Target, ArrowUp, 
  BarChart2, PieChart, RefreshCw, Filter,
  ChevronDown, ChevronUp
} from 'lucide-react';

const Analytics = () => {
  // État pour les données analytiques
  const [analyticsData, setAnalyticsData] = useState({
    engagement: 87,
    avgTime: '2h 15m',
    progress: 74,
    trend: 'up',
    enrollments: [40, 65, 45, 80, 70, 90, 75],
    courseDistribution: [
      { name: 'React Fundamentals', percentage: 35, color: 'bg-purple-500' },
      { name: 'JavaScript ES6+', percentage: 28, color: 'bg-blue-500' },
      { name: 'Node.js Backend', percentage: 22, color: 'bg-green-500' },
      { name: 'Database Design', percentage: 15, color: 'bg-orange-500' },
    ]
  });

  // État pour les filtres
  const [timeRange, setTimeRange] = useState('month');
  const [loading, setLoading] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [activeChart, setActiveChart] = useState('enrollments');

  // Simuler le chargement des données
  const fetchAnalyticsData = async (range = timeRange) => {
    setLoading(true);
    try {
      // Simuler une requête API
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Données simulées en fonction de la période sélectionnée
      let data;
      if (range === 'week') {
        data = {
          engagement: 82,
          avgTime: '1h 45m',
          progress: 68,
          trend: 'up',
          enrollments: [20, 35, 40, 55, 60, 75, 80],
          courseDistribution: [
            { name: 'React Fundamentals', percentage: 38, color: 'bg-purple-500' },
            { name: 'JavaScript ES6+', percentage: 25, color: 'bg-blue-500' },
            { name: 'Node.js Backend', percentage: 20, color: 'bg-green-500' },
            { name: 'Database Design', percentage: 17, color: 'bg-orange-500' },
          ]
        };
      } else if (range === 'month') {
        data = {
          engagement: 87,
          avgTime: '2h 15m',
          progress: 74,
          trend: 'up',
          enrollments: [40, 65, 45, 80, 70, 90, 75],
          courseDistribution: [
            { name: 'React Fundamentals', percentage: 35, color: 'bg-purple-500' },
            { name: 'JavaScript ES6+', percentage: 28, color: 'bg-blue-500' },
            { name: 'Node.js Backend', percentage: 22, color: 'bg-green-500' },
            { name: 'Database Design', percentage: 15, color: 'bg-orange-500' },
          ]
        };
      } else { // year
        data = {
          engagement: 91,
          avgTime: '2h 40m',
          progress: 82,
          trend: 'up',
          enrollments: [15, 30, 45, 60, 75, 90, 105, 120, 135, 150, 165, 180],
          courseDistribution: [
            { name: 'React Fundamentals', percentage: 32, color: 'bg-purple-500' },
            { name: 'JavaScript ES6+', percentage: 30, color: 'bg-blue-500' },
            { name: 'Node.js Backend', percentage: 25, color: 'bg-green-500' },
            { name: 'Database Design', percentage: 13, color: 'bg-orange-500' },
          ]
        };
      }
      
      setAnalyticsData(data);
    } catch (error) {
      console.error("Error fetching analytics data:", error);
    } finally {
      setLoading(false);
    }
  };

  // Charger les données initiales
  useEffect(() => {
    fetchAnalyticsData();
  }, []);

  // Gérer le changement de période
  const handleTimeRangeChange = (range) => {
    setTimeRange(range);
    fetchAnalyticsData(range);
  };

  // Obtenir les mois ou semaines pour le graphique en fonction de la période
  const getChartLabels = () => {
    if (timeRange === 'week') {
      return ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
    } else if (timeRange === 'month') {
      return ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4', 'Sem 5'];
    } else {
      return ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc'];
    }
  };

  // Calculer la variation pour l'affichage
  const calculateVariation = (current, previous) => {
    const change = ((current - previous) / previous) * 100;
    return {
      value: Math.abs(Math.round(change)),
      direction: change >= 0 ? 'up' : 'down'
    };
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Analytics</h2>
        
        <div className="flex items-center space-x-3">
          <button 
            onClick={() => fetchAnalyticsData()}
            disabled={loading}
            className={`p-2 rounded-lg bg-slate-700/50 hover:bg-slate-700/70 transition-colors ${loading ? 'animate-spin' : ''}`}
            aria-label="Rafraîchir les données"
          >
            <RefreshCw className={`w-5 h-5 ${loading ? 'text-purple-400' : 'text-gray-400'}`} />
          </button>
          
          <button 
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center space-x-2 bg-slate-700/50 hover:bg-slate-700/70 px-4 py-2 rounded-lg transition-colors"
          >
            <Filter className="w-5 h-5 text-gray-400" />
            <span className="text-gray-300">Filtres</span>
            {showFilters ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {showFilters && (
        <div className="bg-slate-800/50 p-4 rounded-lg">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Période</label>
              <div className="flex space-x-2">
                {['week', 'month', 'year'].map((range) => (
                  <button
                    key={range}
                    onClick={() => handleTimeRangeChange(range)}
                    className={`px-3 py-1 rounded-lg text-sm ${
                      timeRange === range
                        ? 'bg-purple-500 text-white'
                        : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
                    }`}
                  >
                    {range === 'week' ? 'Semaine' : range === 'month' ? 'Mois' : 'Année'}
                  </button>
                ))}
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Graphique principal</label>
              <div className="flex space-x-2">
                {['enrollments', 'distribution'].map((chart) => (
                  <button
                    key={chart}
                    onClick={() => setActiveChart(chart)}
                    className={`px-3 py-1 rounded-lg text-sm flex items-center ${
                      activeChart === chart
                        ? 'bg-purple-500 text-white'
                        : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
                    }`}
                  >
                    {chart === 'enrollments' ? (
                      <>
                        <BarChart2 className="w-4 h-4 mr-1" />
                        Inscriptions
                      </>
                    ) : (
                      <>
                        <PieChart className="w-4 h-4 mr-1" />
                        Répartition
                      </>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Carte Engagement */}
        <div className="bg-gradient-to-br from-slate-800/80 to-slate-700/40 p-6 rounded-xl border border-purple-500/20 hover:border-purple-500/40 transition-colors">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Engagement</h3>
            <TrendingUp className="w-6 h-6 text-green-400" />
          </div>
          <p className="text-3xl font-bold text-white mb-2">{analyticsData.engagement}%</p>
          <div className="flex items-center">
            <span className={`text-sm ${
              analyticsData.trend === 'up' ? 'text-green-400' : 'text-red-400'
            }`}>
              {analyticsData.trend === 'up' ? '+' : '-'}5% ce {timeRange === 'week' ? 'semaine' : timeRange === 'month' ? 'mois' : 'an'}
            </span>
          </div>
        </div>
        
        {/* Carte Temps moyen */}
        <div className="bg-gradient-to-br from-slate-800/80 to-slate-700/40 p-6 rounded-xl border border-purple-500/20 hover:border-purple-500/40 transition-colors">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Temps moyen</h3>
            <Clock className="w-6 h-6 text-blue-400" />
          </div>
          <p className="text-3xl font-bold text-white mb-2">{analyticsData.avgTime}</p>
          <p className="text-blue-400 text-sm">par session</p>
        </div>
        
        {/* Carte Progression */}
        <div className="bg-gradient-to-br from-slate-800/80 to-slate-700/40 p-6 rounded-xl border border-purple-500/20 hover:border-purple-500/40 transition-colors">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Progression</h3>
            <Target className="w-6 h-6 text-purple-400" />
          </div>
          <p className="text-3xl font-bold text-white mb-2">{analyticsData.progress}%</p>
          <p className="text-purple-400 text-sm">moyenne globale</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Graphique des inscriptions */}
        {activeChart === 'enrollments' && (
          <div className="bg-gradient-to-br from-slate-800/80 to-slate-700/40 p-6 rounded-xl border border-purple-500/20 hover:border-purple-500/40 transition-colors">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-white">Évolution des inscriptions</h3>
              <div className="flex items-center space-x-1 text-sm text-gray-400">
                <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                <span>Inscriptions</span>
              </div>
            </div>
            <div className="h-64 flex items-end justify-between space-x-1">
              {analyticsData.enrollments.map((height, index) => (
                <div 
                  key={index} 
                  className="flex-1 relative group"
                >
                  <div 
                    className="bg-gradient-to-t from-purple-500/80 to-pink-500/80 rounded-t transition-all duration-300 hover:opacity-90"
                    style={{ height: `${height}%` }}
                  ></div>
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-slate-800 px-2 py-1 rounded text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                    {height} inscrits
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-between text-xs text-gray-400 mt-2">
              {getChartLabels().map((label, index) => (
                <span key={index}>{label}</span>
              ))}
            </div>
          </div>
        )}
        
        {/* Graphique de répartition */}
        {activeChart === 'distribution' && (
          <div className="bg-gradient-to-br from-slate-800/80 to-slate-700/40 p-6 rounded-xl border border-purple-500/20 hover:border-purple-500/40 transition-colors">
            <h3 className="text-lg font-semibold text-white mb-4">Répartition par cours</h3>
            <div className="flex items-center justify-center h-64">
              <div className="relative w-48 h-48">
                {analyticsData.courseDistribution.map((item, index, array) => {
                  const start = array.slice(0, index).reduce((acc, curr) => acc + curr.percentage, 0);
                  return (
                    <div
                      key={index}
                      className={`absolute inset-0 rounded-full ${item.color}`}
                      style={{
                        clipPath: `conic-gradient(from ${start}%, ${item.color} ${item.percentage}%, transparent 0%)`
                      }}
                    ></div>
                  );
                })}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-4">
              {analyticsData.courseDistribution.map((item, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                  <span className="text-gray-300 text-sm truncate">{item.name}</span>
                  <span className="text-gray-400 text-sm">{item.percentage}%</span>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {/* Graphique alternatif (toujours visible) */}
        <div className="bg-gradient-to-br from-slate-800/80 to-slate-700/40 p-6 rounded-xl border border-purple-500/20 hover:border-purple-500/40 transition-colors">
          <h3 className="text-lg font-semibold text-white mb-4">
            {activeChart === 'enrollments' ? 'Top Cours' : 'Activité Récente'}
          </h3>
          
          {activeChart === 'enrollments' ? (
            <div className="space-y-4">
              {analyticsData.courseDistribution.map((course, index) => (
                <div key={index} className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-300">{course.name}</span>
                    <span className="text-gray-400">{course.percentage}%</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${course.color}`}
                      style={{ width: `${course.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {[
                { name: 'React Fundamentals', change: '+12%', direction: 'up' },
                { name: 'JavaScript ES6+', change: '+8%', direction: 'up' },
                { name: 'Database Design', change: '-3%', direction: 'down' },
                { name: 'Node.js Backend', change: '+5%', direction: 'up' },
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-gray-300 text-sm">{item.name}</span>
                  <div className="flex items-center">
                    <span className={`text-xs ${
                      item.direction === 'up' ? 'text-green-400' : 'text-red-400'
                    }`}>
                      {item.change}
                    </span>
                    {item.direction === 'up' ? (
                      <ArrowUp className="w-4 h-4 text-green-400 ml-1" />
                    ) : (
                      <ArrowUp className="w-4 h-4 text-red-400 ml-1 transform rotate-180" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Analytics;