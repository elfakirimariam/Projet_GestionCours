import React, { useState, useEffect } from 'react';
import { 
  Plus, FileText, TrendingUp, Award, 
  Activity, Eye, Download, Trash2, 
  Edit, X, Search, Loader2, Check 
} from 'lucide-react';

const Reports = () => {
  // États pour les rapports
  const [reports, setReports] = useState(() => {
    const saved = localStorage.getItem('reports');
    return saved ? JSON.parse(saved) : [
      { id: 1, title: 'Rapport Mensuel - Juin 2025', type: 'monthly', date: '2025-06-26', status: 'Généré' },
      { id: 2, title: 'Analyse Performance Étudiants', type: 'performance', date: '2025-06-25', status: 'En cours' },
      { id: 3, title: 'Statistiques Cours React', type: 'course', date: '2025-06-24', status: 'Généré' },
      { id: 4, title: 'Rapport Assiduité', type: 'attendance', date: '2025-06-23', status: 'Généré' },
    ];
  });

  // États pour l'UI
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [currentReport, setCurrentReport] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [isGenerating, setIsGenerating] = useState(false);

  // Nouveau rapport formulaire
  const [newReport, setNewReport] = useState({
    title: '',
    type: 'monthly',
    status: 'En cours'
  });

  // Types de rapports disponibles
  const reportTypes = [
    { value: 'monthly', label: 'Mensuel' },
    { value: 'performance', label: 'Performance' },
    { value: 'course', label: 'Cours' },
    { value: 'attendance', label: 'Assiduité' },
    { value: 'other', label: 'Autre' }
  ];

  // Sauvegarder dans localStorage
  useEffect(() => {
    localStorage.setItem('reports', JSON.stringify(reports));
  }, [reports]);

  // Générer un nouveau rapport
  const handleGenerateReport = () => {
    setIsGenerating(true);
    
    // Simulation de génération de rapport
    setTimeout(() => {
      const newId = Math.max(...reports.map(r => r.id), 0) + 1;
      const today = new Date().toISOString().split('T')[0];
      
      setReports([{
        id: newId,
        title: newReport.title || `Nouveau Rapport - ${today}`,
        type: newReport.type,
        date: today,
        status: 'Généré',
        content: `Contenu du rapport ${newReport.title}...`
      }, ...reports]);
      
      setShowAddModal(false);
      setNewReport({ title: '', type: 'monthly', status: 'En cours' });
      setIsGenerating(false);
    }, 1500);
  };

  // Modifier un rapport
  const handleEditReport = () => {
    setReports(reports.map(r => 
      r.id === currentReport.id ? currentReport : r
    ));
    setShowEditModal(false);
  };

  // Supprimer un rapport
  const handleDeleteReport = () => {
    setReports(reports.filter(r => r.id !== currentReport.id));
    setShowDeleteModal(false);
  };

  // Filtrer les rapports
  const filteredReports = reports.filter(report => {
    const matchesSearch = report.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || report.status === statusFilter;
    const matchesType = typeFilter === 'all' || report.type === typeFilter;
    return matchesSearch && matchesStatus && matchesType;
  });

  // Statistiques calculées
  const stats = {
    totalReports: reports.length,
    successRate: Math.round((reports.filter(r => r.status === 'Généré').length / reports.length) * 100) || 0,
    averageScore: '15.2/20', // Peut être calculé dynamiquement
    attendanceRate: '92%'     // Peut être calculé dynamiquement
  };

  return (
    <div className="space-y-6">
      {/* En-tête avec bouton générer */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Rapports</h2>
        <button 
          onClick={() => setShowAddModal(true)}
          className="bg-gradient-to-r from-purple-500 to-pink-500 px-4 py-2 rounded-lg text-white hover:scale-105 transition-transform flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Générer Rapport</span>
        </button>
      </div>

      {/* Barre de recherche et filtres */}
      <div className="bg-slate-800/50 p-4 rounded-lg">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher un rapport..."
              className="bg-slate-700/50 border border-slate-600 rounded-lg pl-10 pr-4 py-2 w-full text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <select
            className="bg-slate-700 border border-slate-600 text-white rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-purple-500"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">Tous les statuts</option>
            <option value="Généré">Généré</option>
            <option value="En cours">En cours</option>
          </select>
          
          <select
            className="bg-slate-700 border border-slate-600 text-white rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-purple-500"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
          >
            <option value="all">Tous les types</option>
            {reportTypes.map(type => (
              <option key={type.value} value={type.value}>{type.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-slate-800/80 to-slate-700/40 p-4 rounded-xl border border-purple-500/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Rapports ce mois</p>
              <p className="text-2xl font-bold text-white">{stats.totalReports}</p>
            </div>
            <FileText className="w-8 h-8 text-purple-400" />
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-slate-800/80 to-slate-700/40 p-4 rounded-xl border border-purple-500/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Taux de réussite</p>
              <p className="text-2xl font-bold text-white">{stats.successRate}%</p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-400" />
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-slate-800/80 to-slate-700/40 p-4 rounded-xl border border-purple-500/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Moyenne générale</p>
              <p className="text-2xl font-bold text-white">{stats.averageScore}</p>
            </div>
            <Award className="w-8 h-8 text-yellow-400" />
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-slate-800/80 to-slate-700/40 p-4 rounded-xl border border-purple-500/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Assiduité</p>
              <p className="text-2xl font-bold text-white">{stats.attendanceRate}</p>
            </div>
            <Activity className="w-8 h-8 text-blue-400" />
          </div>
        </div>
      </div>

      {/* Liste des rapports */}
      <div className="bg-gradient-to-br from-slate-800/80 to-slate-700/40 rounded-xl border border-purple-500/20 overflow-hidden">
        <div className="p-6 border-b border-slate-700/50">
          <h3 className="text-lg font-semibold text-white">Rapports Récents</h3>
        </div>
        
        {filteredReports.length === 0 ? (
          <div className="p-6 text-center text-gray-400">
            Aucun rapport trouvé
          </div>
        ) : (
          <div className="divide-y divide-slate-700/50">
            {filteredReports.map((report) => (
              <div key={report.id} className="p-6 hover:bg-slate-700/30 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                      <FileText className="w-5 h-5 text-purple-400" />
                    </div>
                    <div>
                      <h4 className="text-white font-medium">{report.title}</h4>
                      <p className="text-gray-400 text-sm">Généré le {report.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className={`px-3 py-1 rounded-full text-xs ${
                      report.status === 'Généré' 
                        ? 'bg-green-500/20 text-green-400' 
                        : 'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {report.status}
                    </span>
                    <div className="flex space-x-2">
                      <button 
                        onClick={() => {
                          setCurrentReport(report);
                          setShowViewModal(true);
                        }}
                        className="text-gray-400 hover:text-white"
                        title="Voir"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => {
                          setCurrentReport({...report});
                          setShowEditModal(true);
                        }}
                        className="text-gray-400 hover:text-yellow-400"
                        title="Modifier"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => {
                          setCurrentReport(report);
                          setShowDeleteModal(true);
                        }}
                        className="text-gray-400 hover:text-red-400"
                        title="Supprimer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => alert(`Téléchargement du rapport: ${report.title}`)}
                        className="text-gray-400 hover:text-white"
                        title="Télécharger"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modale Ajout Rapport */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 rounded-lg max-w-md w-full border border-slate-700">
            <div className="flex justify-between items-center p-4 border-b border-slate-700">
              <h3 className="text-lg font-semibold text-white">Générer un nouveau rapport</h3>
              <button 
                onClick={() => setShowAddModal(false)}
                className="text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Titre du rapport</label>
                <input
                  type="text"
                  className="bg-slate-700 border border-slate-600 text-white rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-purple-500"
                  value={newReport.title}
                  onChange={(e) => setNewReport({...newReport, title: e.target.value})}
                  placeholder="Donnez un titre à votre rapport"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Type de rapport</label>
                <select
                  className="bg-slate-700 border border-slate-600 text-white rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-purple-500"
                  value={newReport.type}
                  onChange={(e) => setNewReport({...newReport, type: e.target.value})}
                >
                  {reportTypes.map(type => (
                    <option key={type.value} value={type.value}>{type.label}</option>
                  ))}
                </select>
              </div>
            </div>
            
            <div className="flex justify-end space-x-3 p-4 border-t border-slate-700">
              <button 
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 rounded-lg text-gray-300 hover:text-white transition-colors"
              >
                Annuler
              </button>
              <button 
                onClick={handleGenerateReport}
                disabled={isGenerating}
                className="bg-purple-500 hover:bg-purple-600 px-4 py-2 rounded-lg text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Génération...</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" />
                    <span>Générer</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modale Voir Rapport */}
      {showViewModal && currentReport && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 rounded-lg max-w-2xl w-full border border-slate-700">
            <div className="flex justify-between items-center p-4 border-b border-slate-700">
              <h3 className="text-lg font-semibold text-white">{currentReport.title}</h3>
              <button 
                onClick={() => setShowViewModal(false)}
                className="text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-4 space-y-4">
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-gray-400 text-sm">Type</p>
                  <p className="text-white">
                    {reportTypes.find(t => t.value === currentReport.type)?.label}
                  </p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Date</p>
                  <p className="text-white">{currentReport.date}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Statut</p>
                  <p className="text-white">{currentReport.status}</p>
                </div>
              </div>
              
              <div className="bg-slate-700/50 rounded-lg p-4 min-h-[200px]">
                <h4 className="text-white font-medium mb-2">Contenu du rapport</h4>
                <p className="text-gray-300">
                  {currentReport.content || "Ceci est un exemple de contenu de rapport. Le rapport réel contiendrait des données détaillées, des analyses et des visualisations."}
                </p>
              </div>
            </div>
            
            <div className="flex justify-end space-x-3 p-4 border-t border-slate-700">
              <button 
                onClick={() => {
                  alert(`Téléchargement du rapport: ${currentReport.title}`);
                  setShowViewModal(false);
                }}
                className="bg-purple-500 hover:bg-purple-600 px-4 py-2 rounded-lg text-white transition-colors flex items-center space-x-2"
              >
                <Download className="w-4 h-4" />
                <span>Télécharger</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modale Modifier Rapport */}
      {showEditModal && currentReport && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 rounded-lg max-w-md w-full border border-slate-700">
            <div className="flex justify-between items-center p-4 border-b border-slate-700">
              <h3 className="text-lg font-semibold text-white">Modifier le rapport</h3>
              <button 
                onClick={() => setShowEditModal(false)}
                className="text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Titre</label>
                <input
                  type="text"
                  className="bg-slate-700 border border-slate-600 text-white rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-purple-500"
                  value={currentReport.title}
                  onChange={(e) => setCurrentReport({...currentReport, title: e.target.value})}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Type</label>
                <select
                  className="bg-slate-700 border border-slate-600 text-white rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-purple-500"
                  value={currentReport.type}
                  onChange={(e) => setCurrentReport({...currentReport, type: e.target.value})}
                >
                  {reportTypes.map(type => (
                    <option key={type.value} value={type.value}>{type.label}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Statut</label>
                <select
                  className="bg-slate-700 border border-slate-600 text-white rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-purple-500"
                  value={currentReport.status}
                  onChange={(e) => setCurrentReport({...currentReport, status: e.target.value})}
                >
                  <option value="Généré">Généré</option>
                  <option value="En cours">En cours</option>
                </select>
              </div>
            </div>
            
            <div className="flex justify-end space-x-3 p-4 border-t border-slate-700">
              <button 
                onClick={() => setShowEditModal(false)}
                className="px-4 py-2 rounded-lg text-gray-300 hover:text-white transition-colors"
              >
                Annuler
              </button>
              <button 
                onClick={handleEditReport}
                className="bg-purple-500 hover:bg-purple-600 px-4 py-2 rounded-lg text-white transition-colors"
              >
                Enregistrer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modale Supprimer Rapport */}
      {showDeleteModal && currentReport && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 rounded-lg max-w-md w-full border border-slate-700">
            <div className="flex justify-between items-center p-4 border-b border-slate-700">
              <h3 className="text-lg font-semibold text-white">Confirmer la suppression</h3>
              <button 
                onClick={() => setShowDeleteModal(false)}
                className="text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-4">
              <p className="text-gray-300">
                Êtes-vous sûr de vouloir supprimer le rapport <span className="font-semibold text-white">"{currentReport.title}"</span> ?
                Cette action est irréversible.
              </p>
            </div>
            
            <div className="flex justify-end space-x-3 p-4 border-t border-slate-700">
              <button 
                onClick={() => setShowDeleteModal(false)}
                className="px-4 py-2 rounded-lg text-gray-300 hover:text-white transition-colors"
              >
                Annuler
              </button>
              <button 
                onClick={handleDeleteReport}
                className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg text-white transition-colors"
              >
                Supprimer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Reports;