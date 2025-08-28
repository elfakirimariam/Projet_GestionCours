import React, { useState, useEffect } from 'react';
import { 
  BookOpen, Eye, EyeOff, User, School, Mail, Lock, 
  ArrowRight, CheckCircle, Building, GraduationCap,
  Users, Calendar, BarChart3, Award, Globe, Shield,
  AlertCircle, Check, X, Loader, ChevronRight, Zap
} from 'lucide-react';

// Logo Component avec animation
const Logo = () => (
  <div className="flex items-center justify-center space-x-3 mb-8 animate-fade-in">
    <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform duration-300">
      <BookOpen className="w-7 h-7 text-white" />
    </div>
    <span className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
      EduManage Pro
    </span>
  </div>
);

// Validation utilitaires (inchangé)
const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

const validatePassword = (password) => {
  return {
    length: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    number: /\d/.test(password),
    special: /[!@#$%^&*(),.?":{}|<>]/.test(password)
  };
};

// Composant de validation du mot de passe (inchangé)
const PasswordStrength = ({ password, isVisible }) => {
  const validation = validatePassword(password);
  const score = Object.values(validation).filter(Boolean).length;
  
  if (!isVisible || !password) return null;

  const getStrengthColor = () => {
    if (score <= 2) return 'text-red-400';
    if (score <= 4) return 'text-yellow-400';
    return 'text-green-400';
  };

  const getStrengthText = () => {
    if (score <= 2) return 'Faible';
    if (score <= 4) return 'Moyen';
    return 'Fort';
  };

  return (
    <div className="mt-2 p-3 bg-slate-800/50 rounded-lg border border-purple-500/20">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-gray-300">Force du mot de passe</span>
        <span className={`text-sm font-medium ${getStrengthColor()}`}>
          {getStrengthText()}
        </span>
      </div>
      <div className="grid grid-cols-5 gap-1 mb-2">
        {[1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className={`h-1 rounded-full transition-colors duration-300 ${
              i <= score ? getStrengthColor().replace('text-', 'bg-') : 'bg-slate-600'
            }`}
          />
        ))}
      </div>
      <div className="space-y-1">
        {Object.entries({
          length: '8+ caractères',
          uppercase: 'Majuscule',
          lowercase: 'Minuscule', 
          number: 'Chiffre',
          special: 'Caractère spécial'
        }).map(([key, label]) => (
          <div key={key} className="flex items-center space-x-2">
            {validation[key] ? (
              <Check className="w-3 h-3 text-green-400" />
            ) : (
              <X className="w-3 h-3 text-red-400" />
            )}
            <span className={`text-xs ${validation[key] ? 'text-green-400' : 'text-gray-400'}`}>
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

// Composant Feature Card avec nouvelles animations
const FeatureCard = ({ icon: Icon, title, description, delay = 0 }) => (
  <div 
    className="bg-gradient-to-br from-slate-800/60 to-slate-700/30 p-6 rounded-xl border border-purple-500/20 backdrop-blur-sm hover:border-purple-400/40 transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg animate-slide-up"
    style={{ animationDelay: `${delay}ms` }}
  >
    <div className="w-12 h-12 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-lg flex items-center justify-center mb-4 border border-purple-500/30">
      <Icon className="w-6 h-6 text-purple-400" />
    </div>
    <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
    <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
  </div>
);

// Input Field Component avec nouvelles couleurs
const InputField = ({ 
  label, 
  type = 'text', 
  value, 
  onChange, 
  placeholder, 
  icon: Icon, 
  error, 
  success,
  showPasswordToggle,
  onTogglePassword,
  showPassword,
  required = true 
}) => (
  <div className="space-y-2">
    <label className="block text-sm font-medium text-gray-300">
      {label} {required && <span className="text-red-400">*</span>}
    </label>
    <div className="relative">
      {Icon && (
        <Icon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
      )}
      <input
        type={showPasswordToggle ? (showPassword ? 'text' : 'password') : type}
        value={value}
        onChange={onChange}
        className={`w-full bg-slate-700/50 border rounded-lg py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 transition-all duration-200 ${
          Icon ? 'pl-11 pr-4' : 'px-4'
        } ${showPasswordToggle ? 'pr-12' : ''} ${
          error 
            ? 'border-red-500 focus:border-red-400 focus:ring-red-500/20' 
            : success 
              ? 'border-green-500 focus:border-green-400 focus:ring-green-500/20'
              : 'border-purple-500/30 focus:border-purple-400 focus:ring-purple-500/20'
        }`}
        placeholder={placeholder}
        required={required}
      />
      {showPasswordToggle && (
        <button
          type="button"
          onClick={onTogglePassword}
          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-purple-300 transition-colors"
        >
          {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
        </button>
      )}
      {error && (
        <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
          <AlertCircle className="w-5 h-5 text-red-400" />
        </div>
      )}
      {success && !showPasswordToggle && (
        <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
          <CheckCircle className="w-5 h-5 text-green-400" />
        </div>
      )}
    </div>
    {error && (
      <p className="text-red-400 text-sm flex items-center space-x-1">
        <AlertCircle className="w-4 h-4" />
        <span>{error}</span>
      </p>
    )}
  </div>
);

// Loading Button Component avec nouveau style
const LoadingButton = ({ loading, children, onClick, className }) => (
  <button
    onClick={onClick}
    disabled={loading}
    className={`${className} disabled:opacity-70 disabled:cursor-not-allowed`}
  >
    {loading ? (
      <div className="flex items-center justify-center space-x-2">
        <Loader className="w-5 h-5 animate-spin" />
        <span>Chargement...</span>
      </div>
    ) : (
      children
    )}
  </button>
);

// Sign In Component avec nouveau style
const SignIn = ({ onToggleAuth, onToggleUserType, userType }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.email) {
      newErrors.email = 'L\'email est requis';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Email invalide';
    }
    
    if (!formData.password) {
      newErrors.password = 'Le mot de passe est requis';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;
    
    setLoading(true);
    
    // Simulation d'un appel API
    setTimeout(() => {
      console.log('Sign in:', { ...formData, userType });
      setLoading(false);
      // Redirection ou gestion du succès
    }, 2000);
  };

  const handleInputChange = (field, value) => {
    setFormData({...formData, [field]: value});
    // Effacer l'erreur quand l'utilisateur tape
    if (errors[field]) {
      setErrors({...errors, [field]: ''});
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex overflow-hidden">
      {/* Particules d'arrière-plan améliorées */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-purple-400/20 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
              opacity: 0.7
            }}
          />
        ))}
      </div>

      {/* Left Panel - Form */}
      <div className="flex-1 flex items-center justify-center p-8 relative z-10">
        <div className="w-full max-w-md">
          <Logo />
          
          <div className="bg-gradient-to-br from-slate-800/90 to-slate-700/50 p-8 rounded-2xl border border-purple-500/30 backdrop-blur-xl shadow-2xl animate-slide-up">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-white mb-2">Bon retour !</h2>
              <p className="text-gray-400">Connectez-vous à votre espace {userType === 'teacher' ? 'professeur' : 'établissement'}</p>
            </div>

            {/* User Type Toggle amélioré */}
            <div className="flex bg-slate-700/50 rounded-xl p-1 mb-6 border border-purple-500/30">
              <button
                onClick={() => onToggleUserType('teacher')}
                className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-lg transition-all duration-300 ${
                  userType === 'teacher' 
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg' 
                    : 'text-gray-400 hover:text-white hover:bg-slate-600/30'
                }`}
              >
                <GraduationCap className="w-4 h-4" />
                <span className="text-sm font-medium">Professeur</span>
              </button>
              <button
                onClick={() => onToggleUserType('school')}
                className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-lg transition-all duration-300 ${
                  userType === 'school' 
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg' 
                    : 'text-gray-400 hover:text-white hover:bg-slate-600/30'
                }`}
              >
                <Building className="w-4 h-4" />
                <span className="text-sm font-medium">École</span>
              </button>
            </div>

            <div className="space-y-6">
              <InputField
                label="Adresse e-mail"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                placeholder="votre@email.com"
                icon={Mail}
                error={errors.email}
                success={formData.email && !errors.email && validateEmail(formData.email)}
              />

              <InputField
                label="Mot de passe"
                value={formData.password}
                onChange={(e) => handleInputChange('password', e.target.value)}
                placeholder="••••••••"
                icon={Lock}
                error={errors.password}
                showPasswordToggle={true}
                showPassword={showPassword}
                onTogglePassword={() => setShowPassword(!showPassword)}
              />

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.rememberMe}
                    onChange={(e) => setFormData({...formData, rememberMe: e.target.checked})}
                    className="w-4 h-4 text-purple-500 bg-slate-700 border-slate-600 rounded focus:ring-purple-500 focus:ring-2"
                  />
                  <span className="text-sm text-gray-300">Se souvenir de moi</span>
                </label>
                <button type="button" className="text-sm text-purple-400 hover:text-purple-300 transition-colors">
                  Mot de passe oublié ?
                </button>
              </div>

              {/* Submit Button amélioré */}
              <LoadingButton
                loading={loading}
                onClick={handleSubmit}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 px-4 rounded-lg font-semibold hover:from-purple-600 hover:to-pink-600 focus:outline-none focus:ring-2 focus:ring-purple-500/30 transition-all duration-300 flex items-center justify-center space-x-2 transform hover:scale-[1.02] shadow-lg hover:shadow-purple-500/20"
              >
               <a href="/dashboard" className="flex items-center space-x-2">
                 <span>Se connecter</span>
               </a>
                <ArrowRight className="w-5 h-5" />
              </LoadingButton>
            </div>

            <div className="mt-6 text-center">
              <span className="text-gray-400">Pas encore de compte ? </span>
              <button 
                onClick={() => onToggleAuth('signup')}
                className="text-purple-400 hover:text-purple-300 font-medium transition-colors"
              >
                S'inscrire gratuitement
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Features */}
      <div className="hidden lg:flex flex-1 items-center justify-center p-8 bg-gradient-to-br from-purple-900/30 to-pink-900/30 relative">
        <div className="max-w-md relative z-10">
          <h3 className="text-4xl font-bold text-white mb-6 animate-fade-in">
            Gérez votre {userType === 'teacher' ? 'enseignement' : 'établissement'} avec excellence
          </h3>
          <p className="text-gray-300 mb-8 text-lg animate-fade-in" style={{animationDelay: '200ms'}}>
            {userType === 'teacher' 
              ? 'Des outils modernes pour transformer votre pédagogie et suivre vos étudiants efficacement.'
              : 'Une plateforme complète pour optimiser la gestion de votre établissement et améliorer les performances.'
            }
          </p>
          
          <div className="grid gap-6">
            {userType === 'teacher' ? (
              <>
                <FeatureCard 
                  icon={BookOpen}
                  title="Cours Interactifs"
                  description="Créez des expériences d'apprentissage engageantes avec nos outils multimédias"
                  delay={400}
                />
                <FeatureCard 
                  icon={Users}
                  title="Analytics Avancées"
                  description="Suivez les progrès en temps réel avec des tableaux de bord intuitifs"
                  delay={600}
                />
                <FeatureCard 
                  icon={BarChart3}
                  title="Évaluation Intelligente"
                  description="Automatisez les corrections et générez des rapports personnalisés"
                  delay={800}
                />
              </>
            ) : (
              <>
                <FeatureCard 
                  icon={Building}
                  title="Gestion Centralisée"
                  description="Pilotez tous vos campus depuis une interface unifiée et moderne"
                  delay={400}
                />
                <FeatureCard 
                  icon={Award}
                  title="Performance Globale"
                  description="Analysez et optimisez les résultats de votre établissement"
                  delay={600}
                />
                <FeatureCard 
                  icon={Shield}
                  title="Sécurité Premium"
                  description="Protection maximale des données avec certification ISO 27001"
                  delay={800}
                />
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Sign Up Component avec nouveau style
const SignUp = ({ onToggleAuth, onToggleUserType, userType }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [showPasswordStrength, setShowPasswordStrength] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    institution: '',
    acceptTerms: false
  });

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.firstName) {
      newErrors.firstName = userType === 'teacher' ? 'Le prénom est requis' : 'Le nom de l\'établissement est requis';
    }
    
    if (!formData.lastName) {
      newErrors.lastName = userType === 'teacher' ? 'Le nom est requis' : 'Le type est requis';
    }
    
    if (!formData.email) {
      newErrors.email = 'L\'email est requis';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Email invalide';
    }
    
    if (userType === 'teacher' && !formData.institution) {
      newErrors.institution = 'L\'établissement est requis';
    }
    
    if (!formData.password) {
      newErrors.password = 'Le mot de passe est requis';
    } else {
      const passwordValidation = validatePassword(formData.password);
      const validationScore = Object.values(passwordValidation).filter(Boolean).length;
      if (validationScore < 4) {
        newErrors.password = 'Le mot de passe doit respecter au moins 4 critères';
      }
    }
    
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Veuillez confirmer le mot de passe';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Les mots de passe ne correspondent pas';
    }
    
    if (!formData.acceptTerms) {
      newErrors.acceptTerms = 'Vous devez accepter les conditions';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;
    
    setLoading(true);
    
    // Simulation d'un appel API
    setTimeout(() => {
      console.log('Sign up:', { ...formData, userType });
      setLoading(false);
      // Redirection ou gestion du succès
    }, 3000);
  };

  const handleInputChange = (field, value) => {
    setFormData({...formData, [field]: value});
    // Effacer l'erreur quand l'utilisateur tape
    if (errors[field]) {
      setErrors({...errors, [field]: ''});
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex overflow-hidden">
      {/* Particules d'arrière-plan améliorées */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(35)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-pink-400/20 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${4 + Math.random() * 3}s`,
              opacity: 0.7
            }}
          />
        ))}
      </div>

      {/* Left Panel - Features */}
      <div className="hidden lg:flex flex-1 items-center justify-center p-8 bg-gradient-to-br from-purple-900/40 to-pink-900/30 relative">
        <div className="max-w-md relative z-10">
          <h3 className="text-4xl font-bold text-white mb-6 animate-fade-in">
            Rejoignez l'élite éducative
          </h3>
          <p className="text-gray-300 mb-8 text-lg animate-fade-in" style={{animationDelay: '200ms'}}>
            Plus de 50,000 {userType === 'teacher' ? 'enseignants' : 'établissements'} utilisent déjà EduManage Pro pour révolutionner l'éducation.
          </p>
          
          <div className="space-y-6">
            <div className="flex items-center space-x-4 animate-slide-left" style={{animationDelay: '400ms'}}>
              <div className="w-12 h-12 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-xl flex items-center justify-center border border-green-500/30">
                <CheckCircle className="w-6 h-6 text-green-400" />
              </div>
              <div>
                <h4 className="text-white font-semibold text-lg">Essai Gratuit 30 Jours</h4>
                <p className="text-gray-400">Aucune carte bancaire requise pour commencer</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4 animate-slide-left" style={{animationDelay: '600ms'}}>
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-xl flex items-center justify-center border border-blue-500/30">
                <Globe className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <h4 className="text-white font-semibold text-lg">Accessible Partout</h4>
                <p className="text-gray-400">Applications mobiles et web synchronisées</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4 animate-slide-left" style={{animationDelay: '800ms'}}>
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-xl flex items-center justify-center border border-purple-500/30">
                <Award className="w-6 h-6 text-purple-400" />
              </div>
              <div>
                <h4 className="text-white font-semibold text-lg">Support Premium</h4>
                <p className="text-gray-400">Assistance dédiée et formation personnalisée</p>
              </div>
            </div>

            {/* Testimonial */}
            <div className="mt-8 p-6 bg-gradient-to-r from-slate-800/60 to-slate-700/40 rounded-xl border border-purple-500/20 animate-fade-in" style={{animationDelay: '1000ms'}}>
              <p className="text-gray-300 italic mb-3">
                "EduManage Pro a transformé notre approche pédagogique. Les résultats parlent d'eux-mêmes."
              </p>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold text-sm">MD</span>
                </div>
                <div>
                  <p className="text-white font-medium">Marie Dubois</p>
                  <p className="text-gray-400 text-sm">Directrice, Lycée Henri IV</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Form */}
      <div className="flex-1 flex items-center justify-center p-8 relative z-10">
        <div className="w-full max-w-md">
          <Logo />
          
          <div className="bg-gradient-to-br from-slate-800/90 to-slate-700/50 p-8 rounded-2xl border border-purple-500/30 backdrop-blur-xl shadow-2xl animate-slide-up">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-white mb-2">Créer un compte</h2>
              <p className="text-gray-400">Rejoignez EduManage Pro en tant que {userType === 'teacher' ? 'professeur' : 'établissement'}</p>
            </div>

            {/* User Type Toggle amélioré */}
            <div className="flex bg-slate-700/50 rounded-xl p-1 mb-6 border border-purple-500/30">
              <button
                onClick={() => onToggleUserType('teacher')}
                className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-lg transition-all duration-300 ${
                  userType === 'teacher' 
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg' 
                    : 'text-gray-400 hover:text-white hover:bg-slate-600/30'
                }`}
              >
                <GraduationCap className="w-4 h-4" />
                <span className="text-sm font-medium">Professeur</span>
              </button>
              <button
                onClick={() => onToggleUserType('school')}
                className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-lg transition-all duration-300 ${
                  userType === 'school' 
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg' 
                    : 'text-gray-400 hover:text-white hover:bg-slate-600/30'
                }`}
              >
                <Building className="w-4 h-4" />
                <span className="text-sm font-medium">École</span>
              </button>
            </div>

            <div className="space-y-4">
              {/* Name Fields */}
              <div className="grid grid-cols-2 gap-4">
                <InputField
                  label={userType === 'teacher' ? 'Prénom' : 'Nom de l\'établissement'}
                  value={formData.firstName}
                  onChange={(e) => handleInputChange('firstName', e.target.value)}
                  placeholder={userType === 'teacher' ? 'Jean' : 'Lycée...'}
                  error={errors.firstName}
                />
                <InputField
                  label={userType === 'teacher' ? 'Nom' : 'Type'}
                  value={formData.lastName}
                  onChange={(e) => handleInputChange('lastName', e.target.value)}
                  placeholder={userType === 'teacher' ? 'Dupont' : 'Public/Privé'}
                  error={errors.lastName}
                />
              </div>

              {/* Email Field */}
              <InputField
                label="Adresse e-mail"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                placeholder="votre@email.com"
                icon={Mail}
                error={errors.email}
                success={formData.email && !errors.email && validateEmail(formData.email)}
              />

              {/* Institution Field (for teachers) */}
              {userType === 'teacher' && (
                <InputField
                  label="Établissement"
                  value={formData.institution}
                  onChange={(e) => handleInputChange('institution', e.target.value)}
                  placeholder="Nom de votre établissement"
                  icon={School}
                  error={errors.institution}
                />
              )}

              {/* Password Fields */}
              <div className="space-y-4">
                <div>
                  <InputField
                    label="Mot de passe"
                    value={formData.password}
                    onChange={(e) => handleInputChange('password', e.target.value)}
                    placeholder="••••••••"
                    icon={Lock}
                    error={errors.password}
                    showPasswordToggle={true}
                    showPassword={showPassword}
                    onTogglePassword={() => setShowPassword(!showPassword)}
                  />
                  <PasswordStrength 
                    password={formData.password} 
                    isVisible={formData.password.length > 0}
                  />
                </div>
                
                <InputField
                  label="Confirmer le mot de passe"
                  value={formData.confirmPassword}
                  onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                  placeholder="••••••••"
                  icon={Lock}
                  error={errors.confirmPassword}
                  showPasswordToggle={true}
                  showPassword={showConfirmPassword}
                  onTogglePassword={() => setShowConfirmPassword(!showConfirmPassword)}
                  success={formData.confirmPassword && formData.password === formData.confirmPassword && formData.password.length > 0}
                />
              </div>

              {/* Terms Checkbox amélioré */}
              <div className="space-y-2">
                <div className="flex items-start space-x-3">
                  <input
                    type="checkbox"
                    checked={formData.acceptTerms}
                    onChange={(e) => handleInputChange('acceptTerms', e.target.checked)}
                    className={`w-4 h-4 mt-1 bg-slate-700 border rounded focus:ring-2 ${
                      errors.acceptTerms ? 'border-red-500 focus:ring-red-500/20' : 'border-purple-500 focus:ring-purple-500/20'
                    }`}
                  />
                  <label className="text-sm text-gray-300 leading-relaxed">
                    J'accepte les{' '}
                    <button type="button" className="text-purple-400 hover:text-purple-300 underline">
                      conditions d'utilisation
                    </button>
                    {' '}et la{' '}
                    <button type="button" className="text-purple-400 hover:text-purple-300 underline">
                      politique de confidentialité
                    </button>
                  </label>
                </div>
                {errors.acceptTerms && (
                  <p className="text-red-400 text-sm flex items-center space-x-1">
                    <AlertCircle className="w-4 h-4" />
                    <span>{errors.acceptTerms}</span>
                  </p>
                )}
              </div>

              {/* Submit Button amélioré */}
              <LoadingButton
                loading={loading}
                onClick={handleSubmit}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 px-4 rounded-lg font-semibold hover:from-purple-600 hover:to-pink-600 focus:outline-none focus:ring-2 focus:ring-purple-500/30 transition-all duration-300 flex items-center justify-center space-x-2 transform hover:scale-[1.02] shadow-lg hover:shadow-purple-500/20"
              >
                <span>Créer mon compte gratuit</span>
                <ArrowRight className="w-5 h-5" />
              </LoadingButton>
            </div>

            <div className="mt-6 text-center">
              <span className="text-gray-400">Déjà un compte ? </span>
              <button 
                onClick={() => onToggleAuth('signin')}
                className="text-purple-400 hover:text-purple-300 font-medium transition-colors"
              >
                Se connecter
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Main Auth Component
export default function AuthPages() {
  const [authMode, setAuthMode] = useState('signin'); // 'signin' or 'signup'
  const [userType, setUserType] = useState('teacher'); // 'teacher' or 'school'

  const toggleAuthMode = (mode) => {
    setAuthMode(mode);
  };

  const toggleUserType = (type) => {
    setUserType(type);
  };

  return (
    <div className="relative">
      {/* Styles CSS pour les animations */}
      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes slide-left {
          from { opacity: 0; transform: translateX(30px); }
          to { opacity: 1; transform: translateX(0); }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-10px) rotate(120deg); }
          66% { transform: translateY(5px) rotate(240deg); }
        }
        
        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
        }
        
        .animate-slide-up {
          animation: slide-up 0.8s ease-out forwards;
        }
        
        .animate-slide-left {
          animation: slide-left 0.6s ease-out forwards;
        }
        
        .animate-float {
          animation: float linear infinite;
        }
      `}</style>

      {authMode === 'signin' ? (
        <SignIn 
          onToggleAuth={toggleAuthMode}
          onToggleUserType={toggleUserType}
          userType={userType}
        />
      ) : (
        <SignUp 
          onToggleAuth={toggleAuthMode}
          onToggleUserType={toggleUserType}
          userType={userType}
        />
      )}
    </div>
  );
}