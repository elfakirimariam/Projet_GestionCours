import React, { useState, useEffect } from 'react';
import { Send, User, Plus, Trash2, Edit, X, ChevronDown, Search } from 'lucide-react';

const Messages = () => {
  // États pour les conversations et messages
  const [conversations, setConversations] = useState([
    { 
      id: 1, 
      name: 'Alice Dubois', 
      avatar: 'AD',
      status: 'online',
      lastMessage: 'Question sur le projet React', 
      time: '10:30', 
      unread: 2,
      messages: [
        { id: 1, sender: 'Alice', content: 'Bonjour Prof. Martin, j\'ai une question sur le projet React.', time: '10:30' },
        { id: 2, sender: 'Vous', content: 'Bonjour Alice ! Je vous écoute, quelle est votre question ?', time: '10:35' }
      ]
    },
    { 
      id: 2, 
      name: 'Équipe Pédagogique', 
      avatar: 'EP',
      status: 'offline',
      lastMessage: 'Réunion de demain reportée', 
      time: '09:15', 
      unread: 0,
      messages: [
        { id: 1, sender: 'Équipe', content: 'La réunion de demain est reportée à vendredi.', time: '09:15' }
      ]
    },
    { 
      id: 3, 
      name: 'Bob Martin', 
      avatar: 'BM',
      status: 'online',
      lastMessage: 'Merci pour les corrections', 
      time: 'Hier', 
      unread: 1,
      messages: [
        { id: 1, sender: 'Bob', content: 'Merci pour les corrections, c\'est beaucoup plus clair maintenant!', time: 'Hier' }
      ]
    },
  ]);

  // États pour l'UI
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [newMessage, setNewMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [showNewConversationModal, setShowNewConversationModal] = useState(false);
  const [newContact, setNewContact] = useState('');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [conversationToDelete, setConversationToDelete] = useState(null);

  // Sélectionner la première conversation par défaut
  useEffect(() => {
    if (conversations.length > 0 && !selectedConversation) {
      setSelectedConversation(conversations[0]);
    }
  }, [conversations, selectedConversation]);

  // Envoyer un nouveau message
  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedConversation) return;

    const updatedConversations = conversations.map(conv => {
      if (conv.id === selectedConversation.id) {
        const newMsg = {
          id: conv.messages.length + 1,
          sender: 'Vous',
          content: newMessage,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        return {
          ...conv,
          lastMessage: newMessage,
          time: 'À l\'instant',
          messages: [...conv.messages, newMsg]
        };
      }
      return conv;
    });

    setConversations(updatedConversations);
    setSelectedConversation(updatedConversations.find(c => c.id === selectedConversation.id));
    setNewMessage('');
  };

  // Démarrer une nouvelle conversation
  const handleNewConversation = () => {
    if (!newContact.trim()) return;

    const newId = Math.max(...conversations.map(c => c.id), 0) + 1;
    const newConv = {
      id: newId,
      name: newContact,
      avatar: newContact.split(' ').map(n => n[0]).join(''),
      status: 'online',
      lastMessage: 'Nouvelle conversation',
      time: 'À l\'instant',
      unread: 0,
      messages: []
    };

    setConversations([newConv, ...conversations]);
    setSelectedConversation(newConv);
    setNewContact('');
    setShowNewConversationModal(false);
  };

  // Supprimer une conversation
  const handleDeleteConversation = () => {
    setConversations(conversations.filter(c => c.id !== conversationToDelete));
    if (selectedConversation && selectedConversation.id === conversationToDelete) {
      setSelectedConversation(conversations.length > 1 ? 
        conversations.find(c => c.id !== conversationToDelete) : null);
    }
    setShowDeleteModal(false);
  };

  // Marquer les messages comme lus
  const markAsRead = (convId) => {
    setConversations(conversations.map(conv => 
      conv.id === convId ? { ...conv, unread: 0 } : conv
    ));
  };

  // Filtrer les conversations
  const filteredConversations = conversations.filter(conv => 
    conv.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* En-tête avec bouton nouveau message */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Messages</h2>
        <button 
          onClick={() => setShowNewConversationModal(true)}
          className="bg-gradient-to-r from-purple-500 to-pink-500 px-4 py-2 rounded-lg text-white hover:scale-105 transition-transform flex items-center space-x-2"
        >
          <Send className="w-4 h-4" />
          <span>Nouveau Message</span>
        </button>
      </div>

      {/* Barre de recherche */}
      <div className="bg-slate-800/50 p-4 rounded-lg">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Rechercher une conversation..."
            className="bg-slate-700/50 border border-slate-600 rounded-lg pl-10 pr-4 py-2 w-full text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Grille conversations + messages */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Liste des conversations */}
        <div className="bg-gradient-to-br from-slate-800/80 to-slate-700/40 rounded-xl border border-purple-500/20 p-4">
          <h3 className="text-lg font-semibold text-white mb-4">Conversations</h3>
          
          {filteredConversations.length === 0 ? (
            <p className="text-gray-400 text-center py-8">Aucune conversation trouvée</p>
          ) : (
            <div className="space-y-2">
              {filteredConversations.map((conv) => (
                <div 
                  key={conv.id} 
                  onClick={() => {
                    setSelectedConversation(conv);
                    markAsRead(conv.id);
                  }}
                  className={`flex items-center space-x-3 p-3 rounded-lg cursor-pointer transition-colors ${
                    selectedConversation?.id === conv.id ? 'bg-purple-500/20' : 'hover:bg-slate-700/30'
                  }`}
                >
                  <div className="relative">
                    <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-medium">{conv.avatar}</span>
                    </div>
                    {conv.status === 'online' && (
                      <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-slate-800"></div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-medium truncate">{conv.name}</p>
                    <p className="text-gray-400 text-sm truncate">{conv.lastMessage}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-gray-400 text-xs">{conv.time}</p>
                    {conv.unread > 0 && (
                      <span className="bg-purple-500 text-white text-xs rounded-full px-2 py-1 mt-1 inline-block">
                        {conv.unread}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Zone de messages */}
        {selectedConversation ? (
          <div className="lg:col-span-2 bg-gradient-to-br from-slate-800/80 to-slate-700/40 rounded-xl border border-purple-500/20 p-6 flex flex-col">
            {/* En-tête de conversation */}
            <div className="flex items-center justify-between mb-4 pb-4 border-b border-slate-700/50">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-medium">{selectedConversation.avatar}</span>
                  </div>
                  {selectedConversation.status === 'online' && (
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-slate-800"></div>
                  )}
                </div>
                <div>
                  <p className="text-white font-medium">{selectedConversation.name}</p>
                  <p className="text-gray-400 text-sm">
                    {selectedConversation.status === 'online' ? 'En ligne' : 'Hors ligne'}
                  </p>
                </div>
              </div>
              <button 
                onClick={() => {
                  setConversationToDelete(selectedConversation.id);
                  setShowDeleteModal(true);
                }}
                className="text-gray-400 hover:text-red-400 transition-colors"
                title="Supprimer la conversation"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
            
            {/* Messages */}
            <div className="flex-1 space-y-4 mb-4 overflow-y-auto max-h-[400px]">
              {selectedConversation.messages.length === 0 ? (
                <p className="text-gray-400 text-center py-8">Aucun message dans cette conversation</p>
              ) : (
                selectedConversation.messages.map((msg) => (
                  <div 
                    key={msg.id} 
                    className={`flex ${msg.sender === 'Vous' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`p-3 rounded-lg max-w-xs ${
                      msg.sender === 'Vous' 
                        ? 'bg-purple-500' 
                        : 'bg-slate-700/50'
                    }`}>
                      <p className="text-white text-sm">{msg.content}</p>
                      <p className={`text-xs mt-1 ${
                        msg.sender === 'Vous' 
                          ? 'text-purple-200' 
                          : 'text-gray-400'
                      }`}>
                        {msg.time}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
            
            {/* Champ d'envoi de message */}
            <div className="flex space-x-2">
              <input
                type="text"
                placeholder="Tapez votre message..."
                className="flex-1 bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white placeholder-gray-400 focus:border-purple-500 focus:outline-none"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              />
              <button 
                onClick={handleSendMessage}
                disabled={!newMessage.trim()}
                className="bg-purple-500 hover:bg-purple-600 px-4 py-2 rounded-lg text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className="lg:col-span-2 bg-gradient-to-br from-slate-800/80 to-slate-700/40 rounded-xl border border-purple-500/20 p-6 flex items-center justify-center">
            <p className="text-gray-400">Sélectionnez une conversation pour commencer à discuter</p>
          </div>
        )}
      </div>

      {/* Modale nouvelle conversation */}
      {showNewConversationModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 rounded-lg max-w-md w-full border border-slate-700">
            <div className="flex justify-between items-center p-4 border-b border-slate-700">
              <h3 className="text-lg font-semibold text-white">Nouvelle Conversation</h3>
              <button 
                onClick={() => setShowNewConversationModal(false)}
                className="text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Nom du contact</label>
                <input
                  type="text"
                  className="bg-slate-700 border border-slate-600 text-white rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-purple-500"
                  value={newContact}
                  onChange={(e) => setNewContact(e.target.value)}
                  placeholder="Entrez le nom du contact"
                />
              </div>
            </div>
            
            <div className="flex justify-end space-x-3 p-4 border-t border-slate-700">
              <button 
                onClick={() => setShowNewConversationModal(false)}
                className="px-4 py-2 rounded-lg text-gray-300 hover:text-white transition-colors"
              >
                Annuler
              </button>
              <button 
                onClick={handleNewConversation}
                disabled={!newContact.trim()}
                className="bg-purple-500 hover:bg-purple-600 px-4 py-2 rounded-lg text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Créer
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
                Êtes-vous sûr de vouloir supprimer cette conversation ? Tous les messages seront perdus.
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
                onClick={handleDeleteConversation}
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

export default Messages;