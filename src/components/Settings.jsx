import React, { useState, useEffect } from 'react';
import { 
  User, Bell, Lock, Globe, FileText, Calendar,
  Shield, Monitor, Clock, Save, LogOut, Eye, EyeOff
} from 'lucide-react';

const Settings = () => {
  // État pour les données utilisateur
  const [userData, setUserData] = useState({
    fullName: 'Prof. Martin',
    email: 'martin@school.edu',
    phone: '+33 1 23 45 67 89',
    language: 'Français',
    timezone: 'Europe/Paris'
  });

  // État pour les notifications
  const [notifications, setNotifications] = useState([
    { id: 1, label: 'Nouveaux messages', enabled: true, icon: Bell },
    { id: 2, label: 'Nouveaux étudiants', enabled: true, icon: User },
    { id: 3, label: 'Devoirs rendus', enabled: false, icon: FileText },
    { id: 4, label: 'Rappels de cours', enabled: true, icon: Calendar },
  ]);

  // État pour la sécurité
  const [security, setSecurity] = useState({
    twoFactorAuth: false,
    activeSessions: [
      { id: 1, device: 'MacBook Pro', location: 'Paris, FR', lastActive: '2 heures ago' },
      { id: 2, device: 'iPhone 13', location: 'Lyon, FR', lastActive: '30 minutes ago' }
    ]
  });

  // État pour le changement de mot de passe
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState({
    current: false,
    new: false,
    confirm: false
  });
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [passwordError, setPasswordError] = useState('');

  // États pour les modals
  const [activeModal, setActiveModal] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Gérer les changements de données utilisateur
  const handleUserDataChange = (e) => {
    const { name, value } = e.target;
    setUserData({
      ...userData,
      [name]: value
    });
  };

  // Basculer les notifications
  const toggleNotification = (id) => {
    setNotifications(notifications.map(notification => 
      notification.id === id ? { ...notification, enabled: !notification.enabled } : notification
    ));
  };

  // Gérer le changement de mot de passe
  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData({
      ...passwordData,
      [name]: value
    });
  };

  // Soumettre le changement de mot de passe
  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    setPasswordError('');

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setPasswordError('Les nouveaux mots de passe ne correspondent pas');
      return;
    }

    if (passwordData.newPassword.length < 8) {
      setPasswordError('Le mot de passe doit contenir au moins 8 caractères');
      return;
    }

    // Simuler une requête API
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsPasswordModalOpen(false);
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
      // Ici, vous ajouteriez la logique réelle de changement de mot de passe
    }, 1500);
  };

  // Basculer l'authentification à deux facteurs
  const toggleTwoFactorAuth = () => {
    setSecurity({
      ...security,
      twoFactorAuth: !security.twoFactorAuth
    });
  };

  // Terminer une session
  const endSession = (id) => {
    setSecurity({
      ...security,
      activeSessions: security.activeSessions.filter(session => session.id !== id)
    });
  };

  // Sauvegarder les paramètres
  const saveSettings = () => {
    setIsLoading(true);
    // Simuler une requête API
    setTimeout(() => {
      setIsLoading(false);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    }, 1000);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Paramètres</h2>
        {saveSuccess && (
          <div className="bg-green-500/20 border border-green-500/40 text-green-400 px-4 py-2 rounded-lg text-sm">
            Paramètres sauvegardés avec succès
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Section Profil Utilisateur */}
        <div className="bg-gradient-to-br from-slate-800/80 to-slate-700/40 p-6 rounded-xl border border-purple-500/20">
          <h3 className="text-lg font-semibold text-white mb-4">Profil Utilisateur</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-gray-300 text-sm mb-2">Nom complet</label>
              <input
                type="text"
                name="fullName"
                value={userData.fullName}
                onChange={handleUserDataChange}
                className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:border-purple-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-gray-300 text-sm mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={userData.email}
                onChange={handleUserDataChange}
                className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:border-purple-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-gray-300 text-sm mb-2">Téléphone</label>
              <input
                type="tel"
                name="phone"
                value={userData.phone}
                onChange={handleUserDataChange}
                className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:border-purple-500 focus:outline-none"
              />
            </div>
            <button 
              onClick={saveSettings}
              disabled={isLoading}
              className="flex items-center justify-center space-x-2 bg-purple-500 hover:bg-purple-600 px-4 py-2 rounded-lg text-white transition-colors disabled:opacity-50"
            >
              {isLoading ? (
                <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white"></div>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  <span>Sauvegarder</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Section Notifications */}
        <div className="bg-gradient-to-br from-slate-800/80 to-slate-700/40 p-6 rounded-xl border border-purple-500/20">
          <h3 className="text-lg font-semibold text-white mb-4">Notifications</h3>
          <div className="space-y-4">
            {notifications.map((item) => (
              <div key={item.id} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <item.icon className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-300">{item.label}</span>
                </div>
                <button 
                  onClick={() => toggleNotification(item.id)}
                  className={`w-12 h-6 rounded-full transition-colors flex items-center ${
                    item.enabled ? 'bg-purple-500 justify-end' : 'bg-slate-600 justify-start'
                  }`}
                >
                  <div className="w-5 h-5 bg-white rounded-full mx-1"></div>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Section Sécurité */}
        <div className="bg-gradient-to-br from-slate-800/80 to-slate-700/40 p-6 rounded-xl border border-purple-500/20">
          <h3 className="text-lg font-semibold text-white mb-4">Sécurité</h3>
          <div className="space-y-4">
            <button 
              onClick={() => setIsPasswordModalOpen(true)}
              className="w-full flex items-center space-x-3 bg-slate-700 hover:bg-slate-600 p-3 rounded-lg text-white text-left transition-colors"
            >
              <Lock className="w-4 h-4" />
              <span>Changer le mot de passe</span>
            </button>
            
            <div className="flex items-center justify-between bg-slate-700 hover:bg-slate-600 p-3 rounded-lg transition-colors">
              <div className="flex items-center space-x-3">
                <Shield className="w-4 h-4" />
                <span className="text-white">Authentification à deux facteurs</span>
              </div>
              <button 
                onClick={toggleTwoFactorAuth}
                className={`w-12 h-6 rounded-full transition-colors flex items-center ${
                  security.twoFactorAuth ? 'bg-purple-500 justify-end' : 'bg-slate-600 justify-start'
                }`}
              >
                <div className="w-5 h-5 bg-white rounded-full mx-1"></div>
              </button>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-gray-300">
                <Monitor className="w-4 h-4" />
                <span>Sessions actives</span>
              </div>
              <div className="space-y-2 pl-7">
                {security.activeSessions.map(session => (
                  <div key={session.id} className="flex justify-between items-center bg-slate-800/50 p-2 rounded-lg">
                    <div>
                      <p className="text-sm text-white">{session.device}</p>
                      <p className="text-xs text-gray-400">{session.location} · {session.lastActive}</p>
                    </div>
                    <button 
                      onClick={() => endSession(session.id)}
                      className="text-red-400 hover:text-red-300 text-sm flex items-center space-x-1"
                    >
                      <LogOut className="w-3 h-3" />
                      <span>Terminer</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Section Système */}
        <div className="bg-gradient-to-br from-slate-800/80 to-slate-700/40 p-6 rounded-xl border border-purple-500/20">
          <h3 className="text-lg font-semibold text-white mb-4">Système</h3>
          <div className="space-y-4">
            <div>
              <label className="flex items-center space-x-3 text-gray-300 text-sm mb-2">
                <Globe className="w-4 h-4" />
                <span>Langue</span>
              </label>
              <select 
                name="language"
                value={userData.language}
                onChange={handleUserDataChange}
                className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:border-purple-500 focus:outline-none"
              >
                <option>Français</option>
                <option>English</option>
                <option>Español</option>
              </select>
            </div>
            <div>
              <label className="flex items-center space-x-3 text-gray-300 text-sm mb-2">
                <Clock className="w-4 h-4" />
                <span>Fuseau horaire</span>
              </label>
              <select 
                name="timezone"
                value={userData.timezone}
                onChange={handleUserDataChange}
                className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:border-purple-500 focus:outline-none"
              >
                <option>Europe/Paris</option>
                <option>America/New_York</option>
                <option>Asia/Tokyo</option>
              </select>
            </div>
            <button 
              onClick={saveSettings}
              disabled={isLoading}
              className="flex items-center justify-center space-x-2 bg-purple-500 hover:bg-purple-600 px-4 py-2 rounded-lg text-white transition-colors disabled:opacity-50 w-full"
            >
              {isLoading ? (
                <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white"></div>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  <span>Sauvegarder</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Modal de changement de mot de passe */}
      {isPasswordModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-slate-800 rounded-lg p-6 w-full max-w-md">
            <h3 className="text-xl font-semibold text-white mb-4">Changer le mot de passe</h3>
            
            <form onSubmit={handlePasswordSubmit} className="space-y-4">
              {passwordError && (
                <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3 text-red-400 text-sm">
                  {passwordError}
                </div>
              )}
              
              <div>
                <label className="block text-gray-300 text-sm mb-2">Mot de passe actuel</label>
                <div className="relative">
                  <input
                    type={showPassword.current ? "text" : "password"}
                    name="currentPassword"
                    value={passwordData.currentPassword}
                    onChange={handlePasswordChange}
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:border-purple-500 focus:outline-none pr-10"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword({...showPassword, current: !showPassword.current})}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
                  >
                    {showPassword.current ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              
              <div>
                <label className="block text-gray-300 text-sm mb-2">Nouveau mot de passe</label>
                <div className="relative">
                  <input
                    type={showPassword.new ? "text" : "password"}
                    name="newPassword"
                    value={passwordData.newPassword}
                    onChange={handlePasswordChange}
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:border-purple-500 focus:outline-none pr-10"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword({...showPassword, new: !showPassword.new})}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
                  >
                    {showPassword.new ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              
              <div>
                <label className="block text-gray-300 text-sm mb-2">Confirmer le nouveau mot de passe</label>
                <div className="relative">
                  <input
                    type={showPassword.confirm ? "text" : "password"}
                    name="confirmPassword"
                    value={passwordData.confirmPassword}
                    onChange={handlePasswordChange}
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:border-purple-500 focus:outline-none pr-10"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword({...showPassword, confirm: !showPassword.confirm})}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
                  >
                    {showPassword.confirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              
              <div className="flex justify-end space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsPasswordModalOpen(false)}
                  className="px-4 py-2 rounded-lg border border-slate-600 text-gray-300 hover:bg-slate-700/50 transition-colors"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="bg-purple-500 hover:bg-purple-600 px-4 py-2 rounded-lg text-white transition-colors disabled:opacity-50 flex items-center space-x-2"
                >
                  {isLoading ? (
                    <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white"></div>
                  ) : (
                    <>
                      <Save className="w-4 h-4" />
                      <span>Enregistrer</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Settings;