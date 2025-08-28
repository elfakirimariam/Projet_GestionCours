import React, { useState, useEffect } from 'react';
import { Plus, Filter, User, Mail, Trash2, Edit, X, ChevronDown, Loader2, Check, Search } from 'lucide-react';

const Students = () => {
  // États pour les données
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // États pour les modales
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  
  // États pour les formulaires
  const [newStudent, setNewStudent] = useState({
    name: '',
    email: '',
    course: 'React Fundamentals',
    grade: 'A',
    status: 'Actif'
  });
  
  const [editStudent, setEditStudent] = useState(null);
  const [studentToDelete, setStudentToDelete] = useState(null);
  
  // États pour les filtres
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [courseFilter, setCourseFilter] = useState('all');
  const [showFilters, setShowFilters] = useState(false);

  // Chargement initial des données
  useEffect(() => {
    const fetchStudents = async () => {
      try {
        // Simulation d'un appel API
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const mockData = [
          { id: 1, name: 'Alice Dubois', email: 'alice@example.com', course: 'React Fundamentals', grade: 'A', status: 'Actif' },
          { id: 2, name: 'Bob Martin', email: 'bob@example.com', course: 'JavaScript ES6+', grade: 'B+', status: 'Actif' },
          { id: 3, name: 'Claire Moreau', email: 'claire@example.com', course: 'Node.js Backend', grade: 'A-', status: 'Inactif' },
          { id: 4, name: 'David Petit', email: 'david@example.com', course: 'Database Design', grade: 'B', status: 'Actif' },
        ];
        
        setStudents(mockData);
        setLoading(false);
      } catch (err) {
        setError('Erreur de chargement des étudiants');
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  // Gestion de l'ajout d'un étudiant
  const handleAddStudent = () => {
    const newId = Math.max(...students.map(s => s.id), 0) + 1;
    setStudents([...students, { ...newStudent, id: newId }]);
    setShowAddModal(false);
    setNewStudent({
      name: '',
      email: '',
      course: 'React Fundamentals',
      grade: 'A',
      status: 'Actif'
    });
  };

  // Gestion de la modification d'un étudiant
  const handleEditStudent = () => {
    setStudents(students.map(s => 
      s.id === editStudent.id ? editStudent : s
    ));
    setShowEditModal(false);
  };

  // Gestion de la suppression d'un étudiant
  const handleDeleteStudent = () => {
    setStudents(students.filter(s => s.id !== studentToDelete));
    setShowDeleteModal(false);
  };

  // Filtrage des étudiants
  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         student.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || student.status === statusFilter;
    const matchesCourse = courseFilter === 'all' || student.course === courseFilter;
    return matchesSearch && matchesStatus && matchesCourse;
  });

  // Liste des cours disponibles
  const availableCourses = [
    'React Fundamentals',
    'JavaScript ES6+',
    'Node.js Backend',
    'Database Design'
  ];

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="animate-spin h-12 w-12 text-purple-500" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4 text-red-400">
        {error}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* En-tête avec actions */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h2 className="text-2xl font-bold text-white">Gestion des Étudiants</h2>
        
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative">
            <button 
              onClick={() => setShowFilters(!showFilters)}
              className="bg-slate-700 hover:bg-slate-600 px-4 py-2 rounded-lg text-white transition-colors flex items-center space-x-2"
            >
              <Filter className="w-4 h-4" />
              <span>Filtres</span>
            </button>
            
            {showFilters && (
              <div className="absolute right-0 mt-2 w-64 bg-slate-800 border border-slate-700 rounded-lg shadow-lg z-10 p-4">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="font-medium text-white">Filtrer les étudiants</h3>
                  <button onClick={() => setShowFilters(false)} className="text-gray-400 hover:text-white">
                    <X className="w-5 h-5" />
                  </button>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">Statut</label>
                    <select
                      className="bg-slate-700 border border-slate-600 text-white rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-purple-500"
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                    >
                      <option value="all">Tous les statuts</option>
                      <option value="Actif">Actif</option>
                      <option value="Inactif">Inactif</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">Cours</label>
                    <select
                      className="bg-slate-700 border border-slate-600 text-white rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-purple-500"
                      value={courseFilter}
                      onChange={(e) => setCourseFilter(e.target.value)}
                    >
                      <option value="all">Tous les cours</option>
                      {availableCourses.map(course => (
                        <option key={course} value={course}>{course}</option>
                      ))}
                    </select>
                  </div>
                  
                  <button 
                    onClick={() => {
                      setStatusFilter('all');
                      setCourseFilter('all');
                    }}
                    className="text-purple-400 hover:text-purple-300 text-sm flex items-center"
                  >
                    <X className="w-4 h-4 mr-1" />
                    Réinitialiser les filtres
                  </button>
                </div>
              </div>
            )}
          </div>
          
          <button 
            onClick={() => setShowAddModal(true)}
            className="bg-gradient-to-r from-purple-500 to-pink-500 px-4 py-2 rounded-lg text-white hover:scale-105 transition-all flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>Ajouter Étudiant</span>
          </button>
        </div>
      </div>

      {/* Barre de recherche */}
      <div className="bg-slate-800/50 p-4 rounded-lg">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Rechercher par nom ou email..."
            className="bg-slate-700/50 border border-slate-600 rounded-lg pl-10 pr-4 py-2 w-full text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Tableau des étudiants */}
      <div className="bg-gradient-to-br from-slate-800/80 to-slate-700/40 rounded-xl border border-purple-500/20 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-700/50">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-300">Nom</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-300">Email</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-300">Cours</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-300">Note</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-300">Statut</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-300">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/50">
              {filteredStudents.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-6 py-8 text-center text-gray-400">
                    Aucun étudiant trouvé
                  </td>
                </tr>
              ) : (
                filteredStudents.map((student) => (
                  <tr key={student.id} className="hover:bg-slate-700/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                          <User className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-white font-medium">{student.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-300">{student.email}</td>
                    <td className="px-6 py-4 text-gray-300">{student.course}</td>
                    <td className="px-6 py-4">
                      <span className="bg-purple-500/20 text-purple-400 px-2 py-1 rounded text-sm">
                        {student.grade}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs ${
                        student.status === 'Actif' 
                          ? 'bg-green-500/20 text-green-400' 
                          : 'bg-red-500/20 text-red-400'
                      }`}>
                        {student.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex space-x-2">
                        <button 
                          onClick={() => {
                            setEditStudent(student);
                            setShowEditModal(true);
                          }}
                          className="text-gray-400 hover:text-yellow-400 transition-colors"
                          title="Modifier"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => alert(`Envoyer un email à ${student.email}`)}
                          className="text-gray-400 hover:text-blue-400 transition-colors"
                          title="Envoyer email"
                        >
                          <Mail className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => {
                            setStudentToDelete(student.id);
                            setShowDeleteModal(true);
                          }}
                          className="text-gray-400 hover:text-red-400 transition-colors"
                          title="Supprimer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modale d'ajout */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 rounded-lg max-w-md w-full border border-slate-700">
            <div className="flex justify-between items-center p-4 border-b border-slate-700">
              <h3 className="text-lg font-semibold text-white">Ajouter un étudiant</h3>
              <button 
                onClick={() => setShowAddModal(false)}
                className="text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Nom complet</label>
                <input
                  type="text"
                  className="bg-slate-700 border border-slate-600 text-white rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-purple-500"
                  value={newStudent.name}
                  onChange={(e) => setNewStudent({...newStudent, name: e.target.value})}
                  placeholder="Prénom Nom"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Email</label>
                <input
                  type="email"
                  className="bg-slate-700 border border-slate-600 text-white rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-purple-500"
                  value={newStudent.email}
                  onChange={(e) => setNewStudent({...newStudent, email: e.target.value})}
                  placeholder="email@exemple.com"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Cours</label>
                  <select
                    className="bg-slate-700 border border-slate-600 text-white rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-purple-500"
                    value={newStudent.course}
                    onChange={(e) => setNewStudent({...newStudent, course: e.target.value})}
                  >
                    {availableCourses.map(course => (
                      <option key={course} value={course}>{course}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Note</label>
                  <select
                    className="bg-slate-700 border border-slate-600 text-white rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-purple-500"
                    value={newStudent.grade}
                    onChange={(e) => setNewStudent({...newStudent, grade: e.target.value})}
                  >
                    <option value="A">A</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B">B</option>
                    <option value="B-">B-</option>
                    <option value="C+">C+</option>
                    <option value="C">C</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Statut</label>
                <select
                  className="bg-slate-700 border border-slate-600 text-white rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-purple-500"
                  value={newStudent.status}
                  onChange={(e) => setNewStudent({...newStudent, status: e.target.value})}
                >
                  <option value="Actif">Actif</option>
                  <option value="Inactif">Inactif</option>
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
                onClick={handleAddStudent}
                disabled={!newStudent.name || !newStudent.email}
                className="bg-purple-500 hover:bg-purple-600 px-4 py-2 rounded-lg text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Ajouter
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modale d'édition */}
      {showEditModal && editStudent && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 rounded-lg max-w-md w-full border border-slate-700">
            <div className="flex justify-between items-center p-4 border-b border-slate-700">
              <h3 className="text-lg font-semibold text-white">Modifier l'étudiant</h3>
              <button 
                onClick={() => setShowEditModal(false)}
                className="text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Nom complet</label>
                <input
                  type="text"
                  className="bg-slate-700 border border-slate-600 text-white rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-purple-500"
                  value={editStudent.name}
                  onChange={(e) => setEditStudent({...editStudent, name: e.target.value})}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Email</label>
                <input
                  type="email"
                  className="bg-slate-700 border border-slate-600 text-white rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-purple-500"
                  value={editStudent.email}
                  onChange={(e) => setEditStudent({...editStudent, email: e.target.value})}
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Cours</label>
                  <select
                    className="bg-slate-700 border border-slate-600 text-white rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-purple-500"
                    value={editStudent.course}
                    onChange={(e) => setEditStudent({...editStudent, course: e.target.value})}
                  >
                    {availableCourses.map(course => (
                      <option key={course} value={course}>{course}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Note</label>
                  <select
                    className="bg-slate-700 border border-slate-600 text-white rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-purple-500"
                    value={editStudent.grade}
                    onChange={(e) => setEditStudent({...editStudent, grade: e.target.value})}
                  >
                    <option value="A">A</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B">B</option>
                    <option value="B-">B-</option>
                    <option value="C+">C+</option>
                    <option value="C">C</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Statut</label>
                <select
                  className="bg-slate-700 border border-slate-600 text-white rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-purple-500"
                  value={editStudent.status}
                  onChange={(e) => setEditStudent({...editStudent, status: e.target.value})}
                >
                  <option value="Actif">Actif</option>
                  <option value="Inactif">Inactif</option>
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
                onClick={handleEditStudent}
                className="bg-purple-500 hover:bg-purple-600 px-4 py-2 rounded-lg text-white transition-colors"
              >
                Enregistrer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modale de suppression */}
      {showDeleteModal && (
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
                Êtes-vous sûr de vouloir supprimer cet étudiant ? Cette action est irréversible.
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
                onClick={handleDeleteStudent}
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

export default Students;