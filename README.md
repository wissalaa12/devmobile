# Application Mobile de Gestion de Réservations

Une application mobile complète pour la gestion de réservations de vols, hôtels, activités, trains, voitures, événements et restaurants avec authentification Firebase.

## 🚀 Fonctionnalités

### 🎯 Services de Réservation
- **Vols** - Réservez des billets d'avion
- **Hôtels** - Trouvez et réservez des hébergements
- **Activités** - Découvrez et réservez des expériences
- **Trains** - Réservez des billets de train
- **Voitures** - Louez des véhicules
- **Événements** - Achetez des billets pour des événements
- **Restaurants** - Réservez des tables

### 👥 Gestion des Utilisateurs
- **Authentification Firebase** sécurisée
- **Inscription et connexion** avec email/mot de passe
- **Profils utilisateur** personnalisés
- **Interface Client** pour les réservations
- **Interface Admin** pour la gestion

### 📊 Tableau de Bord Admin
- Statistiques des réservations
- Gestion des utilisateurs
- Surveillance des services
- Rapports détaillés

## 🛠️ Technologies Utilisées

- **React Native** avec **Expo**
- **Firebase Authentication** pour l'authentification
- **Firestore** pour la base de données
- **React Navigation** pour la navigation
- **React Native Paper** pour les composants UI
- **Material Icons** pour les icônes

## 📦 Installation

### Prérequis
- Node.js (version 14 ou supérieure)
- Expo CLI
- Un compte Firebase

### Étapes d'installation

1. **Cloner le projet**
```bash
git clone [repository-url]
cd reservation-app
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Configurer Firebase**
   - Créez un nouveau projet sur [Firebase Console](https://console.firebase.google.com/)
   - Activez l'authentification par email/mot de passe
   - Créez une base de données Firestore
   - Copiez votre configuration Firebase dans `firebaseConfig.js`

4. **Lancer l'application**
```bash
npm start
```

5. **Scanner le QR code** avec l'application Expo Go sur votre téléphone

## 🔧 Configuration Firebase

1. Dans la console Firebase, allez dans **Paramètres du projet**
2. Copiez la configuration de votre application web
3. Remplacez les valeurs dans `firebaseConfig.js`:

```javascript
const firebaseConfig = {
  apiKey: "VOTRE_API_KEY",
  authDomain: "VOTRE_AUTH_DOMAIN",
  projectId: "VOTRE_PROJECT_ID",
  storageBucket: "VOTRE_STORAGE_BUCKET",
  messagingSenderId: "VOTRE_MESSAGING_SENDER_ID",
  appId: "VOTRE_APP_ID"
};
```

## 📱 Structure du Projet

```
reservation-app/
├── screens/
│   ├── client/           # Écrans client
│   │   ├── HomeScreen.js
│   │   ├── FlightsScreen.js
│   │   ├── HotelsScreen.js
│   │   ├── ActivitiesScreen.js
│   │   ├── TrainsScreen.js
│   │   ├── CarsScreen.js
│   │   ├── EventsScreen.js
│   │   ├── RestaurantsScreen.js
│   │   ├── ProfileScreen.js
│   │   └── BookingDetailsScreen.js
│   └── admin/            # Écrans admin
│       ├── AdminDashboard.js
│       ├── ManageFlights.js
│       ├── ManageHotels.js
│       └── ...
├── navigation/           # Configuration de navigation
│   ├── ClientNavigator.js
│   └── AdminNavigator.js
├── services/            # Services backend
│   ├── AuthService.js
│   └── DatabaseService.js
├── components/          # Composants réutilisables
├── firebaseConfig.js    # Configuration Firebase
└── App.js              # Point d'entrée principal
```

## 🎨 Interface Utilisateur

### Interface Client
- **Navigation par onglets** pour accéder facilement aux services
- **Recherche avancée** avec filtres
- **Détails complets** des services
- **Processus de réservation** simple et intuitif
- **Historique des réservations**
- **Profil utilisateur** personnalisable

### Interface Admin
- **Menu latéral** pour la navigation
- **Tableau de bord** avec statistiques en temps réel
- **Gestion complète** des services
- **Modération des réservations**
- **Gestion des utilisateurs**

## 🔐 Sécurité

- **Authentification sécurisée** via Firebase
- **Validation des données** côté client et serveur
- **Contrôle d'accès** basé sur les rôles
- **Données protégées** dans Firestore

## 🚀 Déploiement

### Pour le développement
```bash
npm start
```

### Pour la production
```bash
# Build pour Android
expo build:android

# Build pour iOS
expo build:ios
```

## 🤝 Contribuer

1. Fork le projet
2. Créer une branche de fonctionnalité (`git checkout -b feature/AmazingFeature`)
3. Commit les changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📝 Licence

Ce projet est sous licence MIT - voir le fichier [LICENSE](LICENSE) pour plus de détails.

## 📞 Support

Pour toute question ou support technique, veuillez contacter:
- Email: support@reservation-app.com
- GitHub Issues: [Créer une issue](https://github.com/[username]/reservation-app/issues)

## 🌟 Fonctionnalités Futures

- [ ] Paiements intégrés
- [ ] Notifications push
- [ ] Multi-langues
- [ ] Mode hors ligne
- [ ] Intégration avec des APIs externes
- [ ] Reviews et évaluations
- [ ] Programme de fidélité
