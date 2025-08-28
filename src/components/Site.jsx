import React, { useState, useEffect } from 'react';
import { ChevronRight, BookOpen, Users, Calendar, BarChart3, Star, Play, Check, Menu, X, ArrowRight, Zap, Shield, Globe, Award, Target, TrendingUp, Clock, Download, MessageCircle } from 'lucide-react';

export default function CourseManagementLanding() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
    {
      icon: BookOpen,
      title: "Gestion Complète des Cours",
      description: "Interface intuitive pour créer, organiser et gérer tous vos contenus pédagogiques avec des outils d'édition avancés et des modèles personnalisables.",
      highlight: "Nouveau"
    },
    {
      icon: Users,
      title: "Collaboration Étudiants",
      description: "Plateforme collaborative avec forums, messagerie instantanée, partage de fichiers et espaces de travail en groupe pour optimiser l'apprentissage.",
      highlight: "Populaire"
    },
    {
      icon: Calendar,
      title: "Planning Intelligent",
      description: "Système de planification automatisé avec synchronisation calendaire, rappels personnalisés et gestion intelligente des conflits d'horaires.",
      highlight: ""
    },
    {
      icon: BarChart3,
      title: "Analytics Avancées",
      description: "Tableaux de bord détaillés avec métriques de performance, analyses prédictives et rapports personnalisables pour un suivi optimal des progrès.",
      highlight: "IA"
    }
  ];

  const benefits = [
    {
      icon: Target,
      title: "Gain de Temps",
      description: "Automatisez jusqu'à 70% de vos tâches administratives",
      metric: "70%"
    },
    {
      icon: TrendingUp,
      title: "Amélioration des Résultats",
      description: "Augmentation moyenne de 35% des performances étudiantes",
      metric: "+35%"
    },
    {
      icon: Clock,
      title: "Suivi en Temps Réel",
      description: "Monitoring instantané des progrès et de l'engagement",
      metric: "24/7"
    }
  ];

  const testimonials = [
    {
      name: "Dr. Marie Dupont",
      role: "Professeure de Mathématiques | Université de Lyon",
      content: "EduManage a transformé ma pédagogie. Les outils d'analyse permettent un suivi personnalisé de chaque étudiant. L'interface est remarquablement intuitive.",
      rating: 5,
      image: "🎓"
    },
    {
      name: "Ahmed Benali",
      role: "Directeur Pédagogique | École Centrale Paris",
      content: "Déploiement fluide sur 1200 utilisateurs. ROI visible dès le premier trimestre. L'équipe support est exceptionnelle et réactive.",
      rating: 5,
      image: "👨‍💼"
    },
    {
      name: "Sophie Martin",
      role: "Étudiante Master 2 | Sciences Po",
      content: "Enfin une plateforme qui centralise tout ! Interface moderne, navigation fluide, notifications intelligentes. Mes études sont mieux organisées.",
      rating: 5,
      image: "👩‍🎓"
    }
  ];

  const pricingPlans = [
    {
      name: "Starter",
      price: "29€",
      period: "/mois",
      description: "Parfait pour les enseignants indépendants",
      features: [
        "Jusqu'à 50 étudiants",
        "5 cours simultanés",
        "Analytics de base",
        "Support email",
        "Stockage 10GB"
      ],
      highlighted: false
    },
    {
      name: "Professional",
      price: "79€",
      period: "/mois",
      description: "Idéal pour les équipes pédagogiques",
      features: [
        "Jusqu'à 500 étudiants",
        "Cours illimités",
        "Analytics avancées",
        "Support prioritaire",
        "Stockage 100GB",
        "Intégrations API",
        "Rapports personnalisés"
      ],
      highlighted: true
    },
    {
      name: "Enterprise",
      price: "Sur mesure",
      period: "",
      description: "Solution complète pour institutions",
      features: [
        "Étudiants illimités",
        "Personnalisation complète",
        "IA prédictive",
        "Support dédié 24/7",
        "Stockage illimité",
        "Sécurité enterprise",
        "Formation incluse"
      ],
      highlighted: false
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white overflow-hidden">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrollY > 50 ? 'bg-slate-900/95 backdrop-blur-xl border-b border-purple-500/30 shadow-2xl' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg">
                <BookOpen className="w-6 h-6" />
              </div>
              <div>
                <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  EduManage
                </span>
                <div className="text-xs text-purple-300 font-medium">Professional</div>
              </div>
            </div>
            
            <div className="hidden md:block">
              <div className="flex items-center space-x-8">
                <a href="#features" className="text-gray-300 hover:text-purple-400 transition-all duration-300 font-medium">Fonctionnalités</a>
                <a href="#benefits" className="text-gray-300 hover:text-purple-400 transition-all duration-300 font-medium">Avantages</a>
                <a href="#testimonials" className="text-gray-300 hover:text-purple-400 transition-all duration-300 font-medium">Témoignages</a>
                <a href="#pricing" className="text-gray-300 hover:text-purple-400 transition-all duration-300 font-medium">Tarifs</a>
                <div className="flex items-center space-x-3">
                  <button className="text-gray-300 hover:text-white transition-colors font-medium">Connexion</button>
                 <a 
                  href="/signIn" 
                  className="bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-3 rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all transform hover:scale-105 shadow-lg font-semibold inline-block"
                >
                  Essai Gratuit
                </a>
                </div>
              </div>
            </div>

            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-purple-500/20 transition-colors"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-slate-900/98 backdrop-blur-xl border-b border-purple-500/30">
            <div className="px-6 py-6 space-y-4">
              <a href="#features" className="block py-2 text-gray-300 hover:text-purple-400 transition-colors font-medium">Fonctionnalités</a>
              <a href="#benefits" className="block py-2 text-gray-300 hover:text-purple-400 transition-colors font-medium">Avantages</a>
              <a href="#testimonials" className="block py-2 text-gray-300 hover:text-purple-400 transition-colors font-medium">Témoignages</a>
              <a href="#pricing" className="block py-2 text-gray-300 hover:text-purple-400 transition-colors font-medium">Tarifs</a>
              <div className="pt-4 space-y-3">
                <button className="w-full text-left py-2 text-gray-300 hover:text-white transition-colors font-medium">Connexion</button>
                <button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-3 rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all font-semibold">
                  Essai Gratuit
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full border border-purple-500/40 mb-8 backdrop-blur-sm">
              <Zap className="w-5 h-5 mr-3 text-yellow-400" />
              <span className="text-sm font-semibold text-purple-200">Nouvelle Version 3.0 : IA Générative Intégrée</span>
              <ArrowRight className="w-4 h-4 ml-3 text-purple-400" />
            </div>
            
            <h1 className="text-6xl md:text-8xl font-bold mb-8 bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent leading-tight">
              L'Éducation
              <br />
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Réinventée</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed font-light">
              La plateforme de gestion éducative la plus avancée. Transformez votre enseignement avec l'intelligence artificielle, 
              optimisez les performances de vos étudiants et simplifiez votre quotidien pédagogique.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
              <button className="group bg-gradient-to-r from-purple-500 to-pink-500 px-10 py-5 rounded-2xl text-lg font-bold hover:from-purple-600 hover:to-pink-600 transition-all transform hover:scale-105 flex items-center shadow-2xl">
                <span>Essai Gratuit 30 Jours</span>
                <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button className="group flex items-center px-10 py-5 border-2 border-white/30 rounded-2xl hover:bg-white/10 transition-all backdrop-blur-sm">
                <Play className="mr-3 w-6 h-6 text-purple-400" />
                <span className="font-semibold">Voir la Démo Interactive</span>
              </button>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-2xl mx-auto">
              <div className="flex flex-col items-center p-4 bg-slate-800/40 rounded-2xl backdrop-blur-sm border border-purple-500/20">
                <Check className="w-6 h-6 mb-2 text-green-400" />
                <span className="font-semibold text-white">Setup en 5 minutes</span>
                <span className="text-sm text-gray-400">Configuration automatique</span>
              </div>
              <div className="flex flex-col items-center p-4 bg-slate-800/40 rounded-2xl backdrop-blur-sm border border-purple-500/20">
                <Shield className="w-6 h-6 mb-2 text-blue-400" />
                <span className="font-semibold text-white">Sécurité Bancaire</span>
                <span className="text-sm text-gray-400">Conformité RGPD</span>
              </div>
              <div className="flex flex-col items-center p-4 bg-slate-800/40 rounded-2xl backdrop-blur-sm border border-purple-500/20">
                <Award className="w-6 h-6 mb-2 text-yellow-400" />
                <span className="font-semibold text-white">Support Premium</span>
                <span className="text-sm text-gray-400">Assistance 24/7</span>
              </div>
            </div>
          </div>
        </div>

        {/* Animated background elements */}
        <div className="absolute top-32 left-10 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-48 right-20 w-48 h-48 bg-pink-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-32 left-1/3 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-slate-800/60 to-purple-800/60 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Résultats Mesurables
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto font-light">
              Des milliers d'institutions nous font confiance pour transformer leur approche pédagogique
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {benefits.map((benefit, index) => (
              <div key={index} className="group text-center p-8 bg-gradient-to-br from-slate-800/80 to-purple-800/40 rounded-3xl border border-purple-500/30 hover:border-purple-400/60 transition-all duration-500 hover:transform hover:scale-105">
                <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform shadow-lg">
                  <benefit.icon className="w-10 h-10" />
                </div>
                <div className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
                  {benefit.metric}
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">
                  {benefit.title}
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 p-8 bg-slate-900/60 rounded-3xl backdrop-blur-sm border border-purple-500/20">
            {[
              { number: "50K+", label: "Enseignants Actifs", sublabel: "Dans 150+ pays" },
              { number: "2.5M+", label: "Étudiants", sublabel: "Utilisateurs quotidiens" },
              { number: "99.9%", label: "Disponibilité", sublabel: "SLA garantie" },
              { number: "4.9/5", label: "Satisfaction", sublabel: "Note moyenne" }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <div className="text-white font-semibold mb-1">
                  {stat.label}
                </div>
                <div className="text-gray-400 text-sm">
                  {stat.sublabel}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Fonctionnalités Avancées
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto font-light">
              Une suite complète d'outils pensés pour optimiser chaque aspect de votre enseignement
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="group relative bg-gradient-to-br from-slate-800/90 to-purple-800/50 p-10 rounded-3xl border border-purple-500/30 hover:border-purple-400/60 transition-all duration-500 hover:transform hover:scale-105 overflow-hidden">
                {feature.highlight && (
                  <div className="absolute top-4 right-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      feature.highlight === 'Nouveau' ? 'bg-green-500/20 text-green-400 border border-green-500/40' :
                      feature.highlight === 'Populaire' ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/40' :
                      'bg-purple-500/20 text-purple-400 border border-purple-500/40'
                    }`}>
                      {feature.highlight}
                    </span>
                  </div>
                )}
                
                <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform shadow-xl">
                  <feature.icon className="w-10 h-10" />
                </div>
                
                <h3 className="text-2xl font-bold mb-6 text-white group-hover:text-purple-300 transition-colors">
                  {feature.title}
                </h3>
                
                <p className="text-gray-300 leading-relaxed mb-6 text-lg">
                  {feature.description}
                </p>
                
                <div className="flex items-center text-purple-400 group-hover:translate-x-2 transition-transform font-semibold">
                  <span>Découvrir cette fonctionnalité</span>
                  <ChevronRight className="w-5 h-5 ml-2" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-purple-800/60 to-slate-800/60 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Témoignages Clients
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto font-light">
              Découvrez comment EduManage transforme l'expérience éducative de nos utilisateurs
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="group bg-gradient-to-br from-slate-800/90 to-purple-800/50 p-8 rounded-3xl border border-purple-500/30 hover:border-purple-400/60 transition-all duration-500 hover:transform hover:scale-105">
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center text-2xl mr-4">
                    {testimonial.image}
                  </div>
                  <div>
                    <div className="font-bold text-white text-lg">{testimonial.name}</div>
                    <div className="text-purple-400 text-sm font-medium">{testimonial.role}</div>
                  </div>
                </div>
                
                <div className="flex mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                
                <p className="text-gray-300 leading-relaxed text-lg italic">
                  "{testimonial.content}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Tarifs Transparents
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto font-light">
              Choisissez la formule qui correspond à vos besoins. Changez ou annulez à tout moment.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <div key={index} className={`relative p-8 rounded-3xl border transition-all duration-500 hover:transform hover:scale-105 ${
                plan.highlighted 
                  ? 'bg-gradient-to-br from-purple-600/30 to-pink-600/30 border-purple-400/60 shadow-2xl' 
                  : 'bg-gradient-to-br from-slate-800/80 to-purple-800/40 border-purple-500/30 hover:border-purple-400/60'
              }`}>
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                      Plus Populaire
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                  <p className="text-gray-400 mb-6">{plan.description}</p>
                  <div className="flex items-baseline justify-center">
                    <span className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                      {plan.price}
                    </span>
                    <span className="text-gray-400 ml-2">{plan.period}</span>
                  </div>
                </div>
                
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-gray-300">
                      <Check className="w-5 h-5 text-green-400 mr-3 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <button className={`w-full py-4 rounded-2xl font-bold transition-all transform hover:scale-105 ${
                  plan.highlighted
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-lg'
                    : 'border-2 border-purple-500/50 hover:border-purple-400 text-purple-400 hover:bg-purple-500/10'
                }`}>
                  {plan.name === 'Enterprise' ? 'Nous Contacter' : 'Commencer l\'essai'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-slate-800/60 to-purple-800/60 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-5xl md:text-6xl font-bold mb-8 bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
            Prêt à Révolutionner 
            <br />Votre Enseignement ?
          </h2>
          
          <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto font-light">
            Rejoignez plus de 50 000 éducateurs qui ont déjà transformé leur approche pédagogique. 
            Commencez votre essai gratuit dès aujourd'hui, aucune carte bancaire requise.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
            <button className="group bg-gradient-to-r from-purple-500 to-pink-500 px-10 py-5 rounded-2xl text-lg font-bold hover:from-purple-600 hover:to-pink-600 transition-all transform hover:scale-105 flex items-center shadow-2xl">
              <span>Démarrer l'Essai Gratuit</span>
              <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button className="group flex items-center px-10 py-5 border-2 border-white/30 rounded-2xl hover:bg-white/10 transition-all backdrop-blur-sm font-semibold">
              <MessageCircle className="mr-3 w-6 h-6 text-purple-400" />
              <span>Planifier une Démo</span>
            </button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="flex flex-col items-center p-4 bg-slate-800/40 rounded-2xl backdrop-blur-sm border border-purple-500/20">
              <Shield className="w-6 h-6 mb-2 text-green-400" />
              <span className="font-semibold text-white">Sécurisé & Conforme</span>
              <span className="text-sm text-gray-400">RGPD, SOC2, ISO27001</span>
            </div>
            <div className="flex flex-col items-center p-4 bg-slate-800/40 rounded-2xl backdrop-blur-sm border border-purple-500/20">
              <Globe className="w-6 h-6 mb-2 text-blue-400" />
              <span className="font-semibold text-white">Multilingue</span>
              <span className="text-sm text-gray-400">Disponible en 15 langues</span>
            </div>
            <div className="flex flex-col items-center p-4 bg-slate-800/40 rounded-2xl backdrop-blur-sm border border-purple-500/20">
              <Download className="w-6 h-6 mb-2 text-purple-400" />
              <span className="font-semibold text-white">Migration Gratuite</span>
              <span className="text-sm text-gray-400">Depuis toute plateforme</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-purple-500/30 py-16 px-4 sm:px-6 lg:px-8 bg-slate-900/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg">
                  <BookOpen className="w-7 h-7" />
                </div>
                <div>
                  <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                    EduManage
                  </span>
                  <div className="text-sm text-purple-300 font-medium">Professional</div>
                </div>
              </div>
              <p className="text-gray-400 leading-relaxed mb-6 max-w-md">
                La plateforme de gestion éducative de nouvelle génération. 
                Transformez votre enseignement avec l'intelligence artificielle et des outils collaboratifs avancés.
              </p>
              <div className="flex space-x-4">
                <button className="w-10 h-10 bg-purple-500/20 hover:bg-purple-500/30 rounded-lg flex items-center justify-center transition-colors">
                  <span className="text-lg">📧</span>
                </button>
                <button className="w-10 h-10 bg-purple-500/20 hover:bg-purple-500/30 rounded-lg flex items-center justify-center transition-colors">
                  <span className="text-lg">💬</span>
                </button>
                <button className="w-10 h-10 bg-purple-500/20 hover:bg-purple-500/30 rounded-lg flex items-center justify-center transition-colors">
                  <span className="text-lg">🐦</span>
                </button>
                <button className="w-10 h-10 bg-purple-500/20 hover:bg-purple-500/30 rounded-lg flex items-center justify-center transition-colors">
                  <span className="text-lg">💼</span>
                </button>
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6">Produit</h4>
              <ul className="space-y-3 text-gray-400">
                <li><a href="#" className="hover:text-purple-400 transition-colors">Fonctionnalités</a></li>
                <li><a href="#" className="hover:text-purple-400 transition-colors">Intégrations</a></li>
                <li><a href="#" className="hover:text-purple-400 transition-colors">API</a></li>
                <li><a href="#" className="hover:text-purple-400 transition-colors">Sécurité</a></li>
                <li><a href="#" className="hover:text-purple-400 transition-colors">Mises à jour</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6">Support</h4>
              <ul className="space-y-3 text-gray-400">
                <li><a href="#" className="hover:text-purple-400 transition-colors">Centre d'aide</a></li>
                <li><a href="#" className="hover:text-purple-400 transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-purple-400 transition-colors">Formation</a></li>
                <li><a href="#" className="hover:text-purple-400 transition-colors">Webinaires</a></li>
                <li><a href="#" className="hover:text-purple-400 transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-purple-500/30 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="flex space-x-8 text-gray-400 mb-4 md:mb-0">
                <a href="#" className="hover:text-white transition-colors text-sm">Politique de Confidentialité</a>
                <a href="#" className="hover:text-white transition-colors text-sm">Conditions Générales</a>
                <a href="#" className="hover:text-white transition-colors text-sm">Mentions Légales</a>
                <a href="#" className="hover:text-white transition-colors text-sm">RGPD</a>
              </div>
              
              <div className="text-gray-400 text-sm">
                <p>&copy; 2025 EduManage SAS. Tous droits réservés.</p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}