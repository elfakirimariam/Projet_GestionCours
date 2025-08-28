import React, { useState } from 'react';
import { Plus, Edit, Trash2, Calendar as CalendarIcon, X, ChevronDown, Check } from 'lucide-react';

const CalendarComponent = () => {
  // États pour les événements et les modales
  const [events, setEvents] = useState([
    { id: 1, title: 'Cours React', time: '09:00', type: 'cours', color: 'purple', date: '2025-06-26' },
    { id: 2, title: 'Examen JavaScript', time: '14:00', type: 'examen', color: 'red', date: '2025-06-26' },
    { id: 3, title: 'Réunion équipe', time: '16:30', type: 'reunion', color: 'blue', date: '2025-06-26' },
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [selectedDate, setSelectedDate] = useState('2025-06-26');

  // Formulaire nouvel événement
  const [newEvent, setNewEvent] = useState({
    title: '',
    time: '',
    type: 'cours',
    color: 'purple',
    date: selectedDate
  });

  // Gestion de l'ajout d'un événement
  const handleAddEvent = () => {
    const newId = Math.max(...events.map(e => e.id), 0) + 1;
    setEvents([...events, { ...newEvent, id: newId }]);
    setShowAddModal(false);
    setNewEvent({
      title: '',
      time: '',
      type: 'cours',
      color: 'purple',
      date: selectedDate
    });
  };

  // Gestion de la modification d'un événement
  const handleEditEvent = () => {
    setEvents(events.map(e => 
      e.id === selectedEvent.id ? selectedEvent : e
    ));
    setShowEditModal(false);
  };

  // Gestion de la suppression d'un événement
  const handleDeleteEvent = () => {
    setEvents(events.filter(e => e.id !== selectedEvent.id));
    setShowDeleteModal(false);
  };

  // Filtrage des événements par date sélectionnée
  const filteredEvents = events.filter(event => event.date === selectedDate);

  // Types d'événements disponibles
  const eventTypes = [
    { value: 'cours', label: 'Cours', color: 'purple' },
    { value: 'examen', label: 'Examen', color: 'red' },
    { value: 'reunion', label: 'Réunion', color: 'blue' },
    { value: 'autre', label: 'Autre', color: 'green' }
  ];

  return (
    <div className="space-y-6">
      {/* En-tête avec bouton d'ajout */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Calendrier</h2>
        <button 
          onClick={() => setShowAddModal(true)}
          className="bg-gradient-to-r from-purple-500 to-pink-500 px-4 py-2 rounded-lg text-white hover:scale-105 transition-transform flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Nouvel Événement</span>
        </button>
      </div>

      {/* Grille calendrier + événements */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendrier */}
        <div className="bg-gradient-to-br from-slate-800/80 to-slate-700/40 p-6 rounded-xl border border-purple-500/20">
          <h3 className="text-lg font-semibold text-white mb-4">Juin 2025</h3>
          <div className="grid grid-cols-7 gap-1 text-center text-sm">
            {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((day, index) => (
              <div key={index} className="text-gray-400 p-2">{day}</div>
            ))}
            {Array.from({ length: 30 }, (_, i) => {
              const date = `2025-06-${i + 1 < 10 ? '0' + (i + 1) : i + 1}`;
              const hasEvents = events.some(e => e.date === date);
              
              return (
                <div 
                  key={i} 
                  onClick={() => setSelectedDate(date)}
                  className={`p-2 rounded hover:bg-slate-700/50 cursor-pointer flex flex-col items-center ${
                    date === selectedDate ? 'bg-purple-500 text-white' : 'text-gray-300'
                  }`}
                >
                  {i + 1}
                  {hasEvents && (
                    <div className="flex mt-1">
                      {events.filter(e => e.date === date).slice(0, 3).map(event => (
                        <div 
                          key={event.id} 
                          className={`w-1 h-1 rounded-full bg-${event.color}-500 mx-0.5`}
                        />
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Liste des événements */}
        <div className="lg:col-span-2 bg-gradient-to-br from-slate-800/80 to-slate-700/40 p-6 rounded-xl border border-purple-500/20">
          <h3 className="text-lg font-semibold text-white mb-4">
            Événements du {new Date(selectedDate).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}
          </h3>
          
          {filteredEvents.length === 0 ? (
            <p className="text-gray-400 text-center py-8">Aucun événement prévu pour cette date</p>
          ) : (
            <div className="space-y-4">
              {filteredEvents.map((event) => (
                <div key={event.id} className="flex items-center space-x-4 p-4 rounded-lg bg-slate-700/30 hover:bg-slate-700/50 transition-colors">
                  <div className={`w-3 h-3 rounded-full bg-${event.color}-500`}></div>
                  <div className="flex-1">
                    <p className="text-white font-medium">{event.title}</p>
                    <p className="text-gray-400 text-sm">{event.time} - {eventTypes.find(t => t.value === event.type)?.label}</p>
                  </div>
                  <div className="flex space-x-2">
                    <button 
                      onClick={() => {
                        setSelectedEvent(event);
                        setShowEditModal(true);
                      }}
                      className="text-gray-400 hover:text-yellow-400"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => {
                        setSelectedEvent(event);
                        setShowDeleteModal(true);
                      }}
                      className="text-gray-400 hover:text-red-400"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Modale d'ajout d'événement */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 rounded-lg max-w-md w-full border border-slate-700">
            <div className="flex justify-between items-center p-4 border-b border-slate-700">
              <h3 className="text-lg font-semibold text-white">Ajouter un événement</h3>
              <button 
                onClick={() => setShowAddModal(false)}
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
                  value={newEvent.title}
                  onChange={(e) => setNewEvent({...newEvent, title: e.target.value})}
                  placeholder="Nom de l'événement"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Heure</label>
                  <input
                    type="time"
                    className="bg-slate-700 border border-slate-600 text-white rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-purple-500"
                    value={newEvent.time}
                    onChange={(e) => setNewEvent({...newEvent, time: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Date</label>
                  <input
                    type="date"
                    className="bg-slate-700 border border-slate-600 text-white rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-purple-500"
                    value={newEvent.date}
                    onChange={(e) => setNewEvent({...newEvent, date: e.target.value})}
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Type</label>
                <select
                  className="bg-slate-700 border border-slate-600 text-white rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-purple-500"
                  value={newEvent.type}
                  onChange={(e) => {
                    const selectedType = eventTypes.find(t => t.value === e.target.value);
                    setNewEvent({
                      ...newEvent, 
                      type: e.target.value,
                      color: selectedType.color
                    });
                  }}
                >
                  {eventTypes.map(type => (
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
                onClick={handleAddEvent}
                disabled={!newEvent.title || !newEvent.time}
                className="bg-purple-500 hover:bg-purple-600 px-4 py-2 rounded-lg text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Ajouter
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modale d'édition d'événement */}
      {showEditModal && selectedEvent && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 rounded-lg max-w-md w-full border border-slate-700">
            <div className="flex justify-between items-center p-4 border-b border-slate-700">
              <h3 className="text-lg font-semibold text-white">Modifier l'événement</h3>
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
                  value={selectedEvent.title}
                  onChange={(e) => setSelectedEvent({...selectedEvent, title: e.target.value})}
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Heure</label>
                  <input
                    type="time"
                    className="bg-slate-700 border border-slate-600 text-white rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-purple-500"
                    value={selectedEvent.time}
                    onChange={(e) => setSelectedEvent({...selectedEvent, time: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Date</label>
                  <input
                    type="date"
                    className="bg-slate-700 border border-slate-600 text-white rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-purple-500"
                    value={selectedEvent.date}
                    onChange={(e) => setSelectedEvent({...selectedEvent, date: e.target.value})}
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Type</label>
                <select
                  className="bg-slate-700 border border-slate-600 text-white rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-purple-500"
                  value={selectedEvent.type}
                  onChange={(e) => {
                    const selectedType = eventTypes.find(t => t.value === e.target.value);
                    setSelectedEvent({
                      ...selectedEvent, 
                      type: e.target.value,
                      color: selectedType.color
                    });
                  }}
                >
                  {eventTypes.map(type => (
                    <option key={type.value} value={type.value}>{type.label}</option>
                  ))}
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
                onClick={handleEditEvent}
                className="bg-purple-500 hover:bg-purple-600 px-4 py-2 rounded-lg text-white transition-colors"
              >
                Enregistrer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modale de suppression d'événement */}
      {showDeleteModal && selectedEvent && (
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
                Êtes-vous sûr de vouloir supprimer l'événement <span className="font-semibold text-white">"{selectedEvent.title}"</span> ?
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
                onClick={handleDeleteEvent}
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

export default CalendarComponent;