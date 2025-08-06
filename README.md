# AutoVente - Site Web de Vente de Voitures

Un site web moderne et responsive pour la vente de voitures, développé en HTML, CSS et JavaScript.

## 🚗 Fonctionnalités

### Design Responsive
- **100% responsive** : s'adapte parfaitement à tous les écrans (smartphones, tablettes, ordinateurs)
- **Flexbox et CSS Grid** : organisation moderne et flexible des éléments
- **Menu burger** : navigation mobile optimisée
- **Animations fluides** : transitions et effets visuels modernes

### Interface Utilisateur
- **En-tête fixe** : navigation toujours accessible
- **Section Hero** : présentation attractive avec appel à l'action
- **Grille de voitures** : affichage en cartes avec images et informations
- **Modales interactives** : détails complets des voitures
- **Formulaire de contact** : validation JavaScript complète

### Fonctionnalités JavaScript
- **Données dynamiques** : voitures stockées dans un tableau d'objets
- **Modales** : affichage des détails au clic sur "Voir plus"
- **Validation de formulaire** : vérification en temps réel des champs
- **Navigation fluide** : défilement doux entre les sections
- **Animations au scroll** : effets visuels lors du défilement

## 📁 Structure des Fichiers

```
├── index.html          # Page principale
├── styles.css          # Styles CSS avec design responsive
├── script.js           # Logique JavaScript
└── README.md           # Documentation
```

## 🎨 Design

### Couleurs Modernes
- **Bleu principal** : #2563eb
- **Bleu secondaire** : #1e40af
- **Accent doré** : #f59e0b
- **Texte** : #1f2937
- **Gris clair** : #f3f4f6

### Typographie
- **Police** : Segoe UI, Tahoma, Geneva, Verdana, sans-serif
- **Hiérarchie claire** : tailles et poids variés pour une meilleure lisibilité

## 📱 Responsive Design

### Breakpoints
- **Desktop** : > 768px
- **Tablette** : ≤ 768px
- **Mobile** : ≤ 480px

### Adaptations Mobile
- Menu burger avec animation
- Grille en colonne unique
- Formulaire optimisé pour le tactile
- Modales adaptées aux petits écrans

## 🚀 Utilisation

1. **Ouvrir le site** : Double-cliquer sur `index.html`
2. **Naviguer** : Utiliser le menu ou faire défiler
3. **Voir les voitures** : Cliquer sur "Voir plus" pour les détails
4. **Contacter** : Remplir le formulaire avec validation

## ✨ Fonctionnalités Avancées

### Validation de Formulaire
- **Nom** : minimum 2 caractères
- **Email** : format valide requis
- **Téléphone** : format optionnel mais validé
- **Message** : minimum 10 caractères

### Interactions
- **Hover effects** : animations au survol
- **Smooth scroll** : défilement fluide
- **Modal management** : ouverture/fermeture intuitive
- **Form feedback** : messages d'erreur et de succès

### Performance
- **Images optimisées** : via Unsplash avec paramètres de taille
- **CSS optimisé** : variables CSS pour la cohérence
- **JavaScript modulaire** : fonctions bien organisées

## 🔧 Personnalisation

### Ajouter des Voitures
Modifier le tableau `cars` dans `script.js` :

```javascript
{
    id: 7,
    name: "Nouvelle Voiture",
    price: 35000,
    year: 2023,
    mileage: 10000,
    fuel: "Électrique",
    transmission: "Automatique",
    image: "URL_DE_L_IMAGE",
    description: "Description de la voiture"
}
```

### Modifier les Couleurs
Éditer les variables CSS dans `styles.css` :

```css
:root {
    --primary-color: #votre-couleur;
    --secondary-color: #votre-couleur-secondaire;
    /* ... */
}
```

## 📞 Support

Pour toute question ou modification, n'hésitez pas à contacter l'équipe de développement.

---

**Développé avec ❤️ pour une expérience utilisateur optimale** 