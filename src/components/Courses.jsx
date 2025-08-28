import React, { useState, useEffect, useReducer, useMemo, useCallback } from 'react';
import { Plus, Edit, Eye, BookOpen, Users, Award, MessageSquare, Search, ChevronDown, ChevronUp, Trash2 } from 'lucide-react';

// Reducer pour la gestion des cours
const coursesReducer = (state, action) => {
  switch (action.type) {
    case 'SET_COURSES':
      return { ...state, courses: action.payload, loading: false };
    case 'ADD_COURSE':
      return { ...state, courses: [...state.courses, action.payload] };
    case 'UPDATE_COURSE':
      return { 
        ...state, 
        courses: state.courses.map(course => 
          course.id === action.payload.id ? action.payload : course
        ) 
      };
    case 'DELETE_COURSE':
      return { 
        ...state, 
        courses: state.courses.filter(course => course.id !== action.payload) 
      };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    default:
      return state;
  }
};

// Composant Badge de statut
const StatusBadge = ({ status }) => {
  const statusClasses = {
    Actif: 'bg-green-500/20 text-green-400',
    Terminé: 'bg-blue-500/20 text-blue-400',
    Brouillon: 'bg-gray-500/20 text-gray-400'
  };
  
  return (
    <span className={`px-3 py-1 rounded-full text-xs ${statusClasses[status] || statusClasses.Brouillon}`}>
      {status}
    </span>
  );
};

// Composant Barre de progression
const ProgressBar = ({ progress }) => (
  <div className="space-y-2">
    <div className="flex justify-between text-sm">
      <span className="text-gray-300">Progression</span>
      <span className="text-purple-400">{progress}%</span>
    </div>
    <div className="w-full bg-slate-700 rounded-full h-2">
      <div 
        className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full"
        style={{ width: `${progress}%` }}
      />
    </div>
  </div>
);

// Composant Bouton avec icône
const IconButton = ({ icon, onClick, label, text, className = '' }) => (
  <button 
    onClick={onClick}
    className={`flex items-center transition-colors ${className}`}
    aria-label={label}
  >
    {React.cloneElement(icon, { className: "w-4 h-4 mr-1" })}
    {text && <span>{text}</span>}
  </button>
);

// Composant Modal
const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-slate-800 rounded-lg p-6 w-full max-w-md">
        <h3 className="text-xl font-semibold text-white mb-4">{title}</h3>
        {children}
      </div>
    </div>
  );
};

// Composant Carte de cours
const CourseCard = ({ course, onEdit, onDelete, onView }) => (
  <div className="bg-gradient-to-br from-slate-800/80 to-slate-700/40 p-6 rounded-xl border border-purple-500/20 hover:border-purple-500/40 transition-colors">
    <div className="flex items-center justify-between mb-4">
      <div>
        <h3 className="text-lg font-semibold text-white">{course.title}</h3>
        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1">
          <p className="text-gray-400 text-sm flex items-center">
            <Users className="w-3 h-3 mr-1" /> {course.students} étudiants
          </p>
          <p className="text-gray-400 text-sm">{course.duration}</p>
          <p className="text-gray-400 text-sm">
            Créé le: {new Date(course.createdAt).toLocaleDateString('fr-FR')}
          </p>
        </div>
      </div>
      <div className="flex items-center space-x-2">
        <StatusBadge status={course.status} />
        <IconButton icon={<Edit />} onClick={() => onEdit(course)} label="Modifier le cours" />
        <IconButton 
          icon={<Trash2 />} 
          onClick={() => onDelete(course)} 
          label="Supprimer le cours" 
          className="hover:text-red-400" 
        />
        <IconButton icon={<Eye />} onClick={() => onView(course.id)} label="Voir le cours" />
      </div>
    </div>
    
    <ProgressBar progress={course.progress} />
    
    <div className="mt-4 flex justify-between items-center text-sm">
      <div className="flex space-x-2">
        <IconButton 
          icon={<MessageSquare />} 
          label="Discussions" 
          text="Discussions" 
          className="text-gray-400 hover:text-purple-400" 
        />
        <IconButton 
          icon={<Award />} 
          label="Certificats" 
          text="Certificats" 
          className="text-gray-400 hover:text-purple-400" 
        />
      </div>
      <button className="text-purple-400 hover:text-purple-300 transition-colors">
        Voir les détails →
      </button>
    </div>
  </div>
);

// Composant Barre de recherche
const SearchBar = ({ searchTerm, onSearchChange, showFilters, onToggleFilters }) => (
  <div className="flex justify-between items-center mb-4">
    <div className="relative w-full max-w-md">
      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
      <input
        type="text"
        placeholder="Rechercher des cours..."
        className="bg-slate-700/50 border border-slate-600 rounded-lg pl-10 pr-4 py-2 w-full text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        aria-label="Rechercher des cours"
      />
    </div>
    
    <button 
      onClick={onToggleFilters}
      className="ml-4 flex items-center space-x-2 bg-slate-700/50 hover:bg-slate-700/70 px-4 py-2 rounded-lg transition-colors"
      aria-expanded={showFilters}
    >
      <span className="text-gray-300">Filtres</span>
      {showFilters ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
    </button>
  </div>
);

// Composant Filtres
const Filters = ({ statusFilter, onStatusFilterChange, sortConfig, onSortChange }) => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4 p-4 bg-slate-700/30 rounded-lg">
    <div>
      <label className="block text-sm font-medium text-gray-300 mb-1">Statut</label>
      <select
        className="bg-slate-700 border border-slate-600 text-white rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-purple-500"
        value={statusFilter}
        onChange={(e) => onStatusFilterChange(e.target.value)}
        aria-label="Filtrer par statut"
      >
        <option value="all">Tous les statuts</option>
        <option value="Actif">Actif</option>
        <option value="Terminé">Terminé</option>
        <option value="Brouillon">Brouillon</option>
      </select>
    </div>
    
    <div>
      <label className="block text-sm font-medium text-gray-300 mb-1">Trier par</label>
      <select
        className="bg-slate-700 border border-slate-600 text-white rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-purple-500"
        value={sortConfig.key}
        onChange={(e) => onSortChange(e.target.value)}
        aria-label="Trier par"
      >
        <option value="title">Titre</option>
        <option value="students">Nombre d'étudiants</option>
        <option value="progress">Progression</option>
        <option value="createdAt">Date de création</option>
      </select>
    </div>
    
    <div className="flex items-end">
      <button 
        onClick={() => onSortChange(sortConfig.key)}
        className="bg-slate-600 hover:bg-slate-700 px-4 py-2 rounded-lg text-white transition-colors"
        aria-label={`Trier en ordre ${sortConfig.direction === 'ascending' ? 'décroissant' : 'croissant'}`}
      >
        {sortConfig.direction === 'ascending' ? 'Croissant' : 'Décroissant'}
      </button>
    </div>
  </div>
);

// Composant État vide
const EmptyState = () => (
  <div className="bg-slate-800/50 p-8 rounded-lg text-center">
    <BookOpen className="mx-auto h-12 w-12 text-gray-500 mb-4" />
    <h3 className="text-lg font-medium text-gray-300">Aucun cours trouvé</h3>
    <p className="mt-1 text-sm text-gray-500">Essayez d'ajuster vos filtres de recherche</p>
  </div>
);

// Composant Champ de formulaire
const FormField = ({ 
  type = 'text', 
  label, 
  name, 
  value, 
  onChange, 
  error, 
  required = false, 
  ...props 
}) => (
  <div>
    <label className="block text-sm font-medium text-gray-300 mb-1">
      {label}
      {required && <span className="text-red-500 ml-1">*</span>}
    </label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      className={`bg-slate-700 border ${error ? 'border-red-500' : 'border-slate-600'} text-white rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-purple-500`}
      {...props}
    />
    {error && <p className="mt-1 text-sm text-red-400">{error}</p>}
  </div>
);

// Composant Modal de formulaire
const CourseFormModal = ({ 
  isOpen, 
  onClose, 
  currentCourse, 
  formData, 
  formErrors, 
  onInputChange, 
  onSubmit 
}) => (
  <Modal 
    isOpen={isOpen} 
    onClose={onClose} 
    title={currentCourse ? 'Modifier le Cours' : 'Ajouter un Nouveau Cours'}
  >
    <form onSubmit={onSubmit}>
      <div className="space-y-4">
        <FormField
          label="Titre du cours"
          name="title"
          value={formData.title}
          onChange={onInputChange}
          error={formErrors.title}
          required
        />
        
        <div className="grid grid-cols-2 gap-4">
          <FormField
            type="number"
            label="Nombre d'étudiants"
            name="students"
            value={formData.students}
            onChange={onInputChange}
            error={formErrors.students}
            min="0"
          />
          
          <FormField
            type="number"
            label="Progression (%)"
            name="progress"
            value={formData.progress}
            onChange={onInputChange}
            error={formErrors.progress}
            min="0"
            max="100"
          />
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <FormField
            label="Durée"
            name="duration"
            value={formData.duration}
            onChange={onInputChange}
            error={formErrors.duration}
            placeholder="ex: 8 semaines"
          />
          
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Statut</label>
            <select
              name="status"
              value={formData.status}
              onChange={onInputChange}
              className="bg-slate-700 border border-slate-600 text-white rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="Actif">Actif</option>
              <option value="Terminé">Terminé</option>
              <option value="Brouillon">Brouillon</option>
            </select>
          </div>
        </div>
        
        <FormField
          type="date"
          label="Date de création"
          name="createdAt"
          value={formData.createdAt}
          onChange={onInputChange}
        />
      </div>
      
      <div className="mt-6 flex justify-end space-x-3">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 rounded-lg border border-slate-600 text-gray-300 hover:bg-slate-700/50 transition-colors"
        >
          Annuler
        </button>
        <button
          type="submit"
          className="bg-gradient-to-r from-purple-500 to-pink-500 px-4 py-2 rounded-lg text-white hover:opacity-90 transition-opacity"
        >
          {currentCourse ? 'Mettre à jour' : 'Créer'}
        </button>
      </div>
    </form>
  </Modal>
);

// Composant Confirmation de suppression
const DeleteConfirmationModal = ({ isOpen, onClose, onConfirm, courseTitle }) => (
  <Modal 
    isOpen={isOpen} 
    onClose={onClose} 
    title="Confirmer la suppression"
  >
    <p className="text-gray-300 mb-6">
      Êtes-vous sûr de vouloir supprimer le cours "{courseTitle}" ? Cette action est irréversible.
    </p>
    
    <div className="flex justify-end space-x-3">
      <button
        onClick={onClose}
        className="px-4 py-2 rounded-lg border border-slate-600 text-gray-300 hover:bg-slate-700/50 transition-colors"
      >
        Annuler
      </button>
      <button
        onClick={onConfirm}
        className="bg-red-500/90 px-4 py-2 rounded-lg text-white hover:bg-red-500 transition-colors"
      >
        Supprimer
      </button>
    </div>
  </Modal>
);

// Composant principal Courses
const Courses = () => {
  const [state, dispatch] = useReducer(coursesReducer, {
    courses: [],
    loading: true,
    error: null
  });
  
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'id', direction: 'ascending' });
  const [showFilters, setShowFilters] = useState(false);
  const [statusFilter, setStatusFilter] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentCourse, setCurrentCourse] = useState(null);
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
  const [courseToDelete, setCourseToDelete] = useState(null);
  const [formErrors, setFormErrors] = useState({});

  const initialFormData = {
    title: '',
    students: 0,
    progress: 0,
    status: 'Actif',
    duration: '',
    createdAt: new Date().toISOString().split('T')[0]
  };
  
  const [formData, setFormData] = useState(initialFormData);

  // Chargement des cours
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const mockData = [
          { id: 1, title: 'React Fundamentals', students: 124, progress: 85, status: 'Actif', duration: '8 semaines', createdAt: '2023-05-15' },
          { id: 2, title: 'JavaScript ES6+', students: 98, progress: 72, status: 'Actif', duration: '6 semaines', createdAt: '2023-06-20' },
          { id: 3, title: 'Node.js Backend', students: 87, progress: 91, status: 'Terminé', duration: '10 semaines', createdAt: '2023-04-10' },
          { id: 4, title: 'Database Design', students: 156, progress: 68, status: 'Actif', duration: '12 semaines', createdAt: '2023-07-05' },
          { id: 5, title: 'Advanced CSS', students: 210, progress: 45, status: 'Brouillon', duration: '5 semaines', createdAt: '2023-08-12' },
          { id: 6, title: 'TypeScript Mastery', students: 132, progress: 78, status: 'Actif', duration: '7 semaines', createdAt: '2023-03-22' },
        ];
        
        dispatch({ type: 'SET_COURSES', payload: mockData });
      } catch (err) {
        dispatch({ type: 'SET_ERROR', payload: 'Failed to load courses. Please try again later.' });
        console.error('Error fetching courses:', err);
      }
    };

    fetchCourses();
  }, []);

  // Tri et filtrage optimisé
  const sortedAndFilteredCourses = useMemo(() => {
    const sorted = [...state.courses].sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key]) {
        return sortConfig.direction === 'ascending' ? -1 : 1;
      }
      if (a[sortConfig.key] > b[sortConfig.key]) {
        return sortConfig.direction === 'ascending' ? 1 : -1;
      }
      return 0;
    });

    return sorted.filter(course => {
      const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          course.status.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'all' || course.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [state.courses, sortConfig, searchTerm, statusFilter]);

  // Validation du formulaire
  const validateForm = () => {
    const errors = {};
    if (!formData.title.trim()) errors.title = 'Le titre est requis';
    if (formData.students < 0) errors.students = 'Doit être positif';
    if (formData.progress < 0 || formData.progress > 100) {
      errors.progress = 'Doit être entre 0 et 100';
    }
    if (!formData.duration.trim()) errors.duration = 'La durée est requise';
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Gestion des actions
  const handleSort = useCallback((key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  }, [sortConfig]);

  const handleCreateCourse = () => {
    setCurrentCourse(null);
    setFormData(initialFormData);
    setFormErrors({});
    setIsModalOpen(true);
  };

  const handleEditCourse = useCallback((course) => {
    setCurrentCourse(course);
    setFormData({
      title: course.title,
      students: course.students,
      progress: course.progress,
      status: course.status,
      duration: course.duration,
      createdAt: course.createdAt
    });
    setFormErrors({});
    setIsModalOpen(true);
  }, []);

  const handleDeleteCourse = useCallback((course) => {
    setCourseToDelete(course);
    setIsDeleteConfirmOpen(true);
  }, []);

  const confirmDelete = useCallback(() => {
    dispatch({ type: 'DELETE_COURSE', payload: courseToDelete.id });
    setIsDeleteConfirmOpen(false);
    setCourseToDelete(null);
  }, [courseToDelete]);

  const handleViewCourse = useCallback((courseId) => {
    alert(`View course with ID: ${courseId}`);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === 'students' || name === 'progress' ? parseInt(value) || 0 : value
    });
    
    if (formErrors[name]) {
      setFormErrors({
        ...formErrors,
        [name]: null
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    if (currentCourse) {
      const updatedCourse = { ...currentCourse, ...formData };
      dispatch({ type: 'UPDATE_COURSE', payload: updatedCourse });
    } else {
      const newCourse = {
        id: Math.max(...state.courses.map(c => c.id), 0) + 1,
        ...formData
      };
      dispatch({ type: 'ADD_COURSE', payload: newCourse });
    }
    
    setIsModalOpen(false);
  };

  if (state.loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  if (state.error) {
    return (
      <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4 text-red-400">
        {state.error}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Gestion des Cours</h2>
        <button 
          onClick={handleCreateCourse}
          className="bg-gradient-to-r from-purple-500 to-pink-500 px-4 py-2 rounded-lg text-white hover:scale-105 transition-transform flex items-center space-x-2"
          aria-label="Ajouter un nouveau cours"
        >
          <Plus className="w-4 h-4" />
          <span>Nouveau Cours</span>
        </button>
      </div>

      <div className="bg-slate-800/50 p-4 rounded-lg">
        <SearchBar 
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          showFilters={showFilters}
          onToggleFilters={() => setShowFilters(!showFilters)}
        />
        
        {showFilters && (
          <Filters 
            statusFilter={statusFilter}
            onStatusFilterChange={setStatusFilter}
            sortConfig={sortConfig}
            onSortChange={handleSort}
          />
        )}
      </div>

      {sortedAndFilteredCourses.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="grid gap-6">
          {sortedAndFilteredCourses.map((course) => (
            <CourseCard 
              key={course.id}
              course={course}
              onEdit={handleEditCourse}
              onDelete={handleDeleteCourse}
              onView={handleViewCourse}
            />
          ))}
        </div>
      )}

      <CourseFormModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        currentCourse={currentCourse}
        formData={formData}
        formErrors={formErrors}
        onInputChange={handleInputChange}
        onSubmit={handleSubmit}
      />
      
      <DeleteConfirmationModal 
        isOpen={isDeleteConfirmOpen}
        onClose={() => setIsDeleteConfirmOpen(false)}
        onConfirm={confirmDelete}
        courseTitle={courseToDelete?.title}
      />
    </div>
  );
};

export default Courses;