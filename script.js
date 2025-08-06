// Données des voitures (prix en FCFA) - Classées par catégories
const cars = [
    // CATÉGORIE PRIX BAS (5-15 millions FCFA)
    {
        id: 1,
        name: "Renault Clio",
        price: 14410000, // 22,000 € × 655 FCFA
        year: 2021,
        mileage: 25000,
        fuel: "Essence",
        transmission: "Manuelle",
        category: "bas",
        image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600&h=400&fit=crop",
        description: "Renault Clio citadine par excellence. Maniable et économique. Parfaite pour les jeunes conducteurs."
    },
    {
        id: 2,
        name: "Dacia Sandero",
        price: 8500000, // 13,000 € × 655 FCFA
        year: 2020,
        mileage: 35000,
        fuel: "Essence",
        transmission: "Manuelle",
        category: "bas",
        image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=600&h=400&fit=crop",
        description: "Dacia Sandero, le rapport qualité-prix par excellence. Économique et fiable pour tous les jours."
    },
    {
        id: 3,
        name: "Suzuki Swift",
        price: 11700000, // 18,000 € × 655 FCFA
        year: 2021,
        mileage: 20000,
        fuel: "Essence",
        transmission: "Manuelle",
        category: "bas",
        image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&h=400&fit=crop",
        description: "Suzuki Swift, citadine agile et économique. Parfaite pour la ville avec une consommation réduite."
    },
    {
        id: 4,
        name: "Fiat Panda",
        price: 9800000, // 15,000 € × 655 FCFA
        year: 2020,
        mileage: 28000,
        fuel: "Essence",
        transmission: "Manuelle",
        category: "bas",
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&h=400&fit=crop",
        description: "Fiat Panda, la citadine polyvalente. Compacte, pratique et économique pour tous les usages."
    },
    {
        id: 5,
        name: "Toyota Aygo",
        price: 10450000, // 16,000 € × 655 FCFA
        year: 2021,
        mileage: 22000,
        fuel: "Essence",
        transmission: "Manuelle",
        category: "bas",
        image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600&h=400&fit=crop",
        description: "Toyota Aygo, la micro-citadine parfaite. Ultra-compacte et économique pour la ville."
    },

    // CATÉGORIE PRIX MOYEN (15-25 millions FCFA)
    {
        id: 6,
        name: "Volkswagen Golf",
        price: 18340000, // 28,000 € × 655 FCFA
        year: 2021,
        mileage: 18000,
        fuel: "Essence",
        transmission: "Manuelle",
        category: "moyen",
        image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&h=400&fit=crop",
        description: "Volkswagen Golf polyvalente et économique. Idéale pour la ville et les trajets quotidiens. Consommation réduite."
    },
    {
        id: 7,
        name: "Peugeot 308",
        price: 20960000, // 32,000 € × 655 FCFA
        year: 2022,
        mileage: 12000,
        fuel: "Hybride",
        transmission: "Automatique",
        category: "moyen",
        image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600&h=400&fit=crop",
        description: "Peugeot 308 hybride moderne et écologique. Design innovant et technologie de pointe. Parfaite pour l'avenir."
    },
    {
        id: 8,
        name: "Ford Focus",
        price: 19600000, // 30,000 € × 655 FCFA
        year: 2021,
        mileage: 16000,
        fuel: "Diesel",
        transmission: "Manuelle",
        category: "moyen",
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&h=400&fit=crop",
        description: "Ford Focus, dynamique et confortable. Conduite sportive et équipements modernes pour tous les trajets."
    },
    {
        id: 9,
        name: "Opel Astra",
        price: 17680000, // 27,000 € × 655 FCFA
        year: 2021,
        mileage: 19000,
        fuel: "Essence",
        transmission: "Automatique",
        category: "moyen",
        image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600&h=400&fit=crop",
        description: "Opel Astra, élégante et technologique. Design moderne et équipements de sécurité avancés."
    },
    {
        id: 10,
        name: "Skoda Octavia",
        price: 22250000, // 34,000 € × 655 FCFA
        year: 2022,
        mileage: 14000,
        fuel: "Diesel",
        transmission: "Automatique",
        category: "moyen",
        image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&h=400&fit=crop",
        description: "Skoda Octavia, spacieuse et polyvalente. Idéale pour les familles avec un grand coffre et un confort optimal."
    },
    {
        id: 11,
        name: "Seat Leon",
        price: 18980000, // 29,000 € × 655 FCFA
        year: 2021,
        mileage: 17000,
        fuel: "Essence",
        transmission: "Manuelle",
        category: "moyen",
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&h=400&fit=crop",
        description: "Seat Leon, sportive et moderne. Design dynamique et conduite engageante pour les passionnés."
    },

    // CATÉGORIE PRIX ÉLEVÉ (25+ millions FCFA)
    {
        id: 12,
        name: "BMW Série 3",
        price: 29475000, // 45,000 € × 655 FCFA
        year: 2022,
        mileage: 15000,
        fuel: "Essence",
        transmission: "Automatique",
        category: "élevé",
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&h=400&fit=crop",
        description: "Magnifique BMW Série 3 en parfait état. Véhicule premium avec toutes les options, idéal pour les trajets quotidiens et les voyages."
    },
    {
        id: 13,
        name: "Audi A4",
        price: 27510000, // 42,000 € × 655 FCFA
        year: 2021,
        mileage: 22000,
        fuel: "Diesel",
        transmission: "Manuelle",
        category: "élevé",
        image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600&h=400&fit=crop",
        description: "Audi A4 élégante et performante. Confort premium et technologie de pointe. Parfaite pour les professionnels exigeants."
    },
    {
        id: 14,
        name: "Mercedes Classe C",
        price: 31440000, // 48,000 € × 655 FCFA
        year: 2023,
        mileage: 8000,
        fuel: "Essence",
        transmission: "Automatique",
        category: "élevé",
        image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&h=400&fit=crop",
        description: "Mercedes Classe C flambant neuve. Luxe et performance réunis. Équipement complet et garantie constructeur."
    },
    {
        id: 15,
        name: "BMW Série 5",
        price: 39200000, // 60,000 € × 655 FCFA
        year: 2022,
        mileage: 12000,
        fuel: "Diesel",
        transmission: "Automatique",
        category: "élevé",
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&h=400&fit=crop",
        description: "BMW Série 5, luxe et performance. Berline premium avec technologie de pointe et confort exceptionnel."
    },
    {
        id: 16,
        name: "Audi A6",
        price: 35980000, // 55,000 € × 655 FCFA
        year: 2021,
        mileage: 18000,
        fuel: "Diesel",
        transmission: "Automatique",
        category: "élevé",
        image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600&h=400&fit=crop",
        description: "Audi A6, élégance et technologie. Berline haut de gamme avec intérieur luxueux et performances exceptionnelles."
    },
    {
        id: 17,
        name: "Mercedes Classe E",
        price: 42550000, // 65,000 € × 655 FCFA
        year: 2023,
        mileage: 5000,
        fuel: "Essence",
        transmission: "Automatique",
        category: "élevé",
        image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&h=400&fit=crop",
        description: "Mercedes Classe E, luxe absolu. Berline de prestige avec équipements de dernière génération et confort royal."
    },
    {
        id: 18,
        name: "Porsche 911",
        price: 78500000, // 120,000 € × 655 FCFA
        year: 2022,
        mileage: 8000,
        fuel: "Essence",
        transmission: "Automatique",
        category: "élevé",
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&h=400&fit=crop",
        description: "Porsche 911, légende automobile. Sportive d'exception avec performances exceptionnelles et design iconique."
    }
];

// Éléments DOM
const carsGrid = document.getElementById('carsGrid');
const carModal = document.getElementById('carModal');
const modalBody = document.getElementById('modalBody');
const closeModal = document.querySelector('.close-modal');
const burgerMenu = document.querySelector('.burger-menu');
const nav = document.querySelector('.nav');
const contactForm = document.getElementById('contactForm');

// Variables globales pour le filtrage
let currentFilter = 'tous';
let filteredCars = [...cars];

// Affichage des voitures avec filtrage
function displayCars(carsToDisplay = filteredCars) {
    carsGrid.innerHTML = '';
    
    // Ajouter un loader pendant le chargement
    carsGrid.innerHTML = `
        <div class="loading-spinner">
            <div class="spinner"></div>
            <p>Chargement des voitures...</p>
        </div>
    `;
    
    setTimeout(() => {
        carsGrid.innerHTML = '';
        
        if (carsToDisplay.length === 0) {
            carsGrid.innerHTML = `
                <div class="no-cars-message">
                    <i class="fas fa-search"></i>
                    <h3>Aucune voiture trouvée</h3>
                    <p>Aucune voiture ne correspond à vos critères de recherche.</p>
                    <button class="btn btn-primary" onclick="resetFilters()">
                        <i class="fas fa-refresh"></i> Voir toutes les voitures
                    </button>
                </div>
            `;
            return;
        }
    
        carsToDisplay.forEach((car, index) => {
            const carCard = document.createElement('div');
            carCard.className = 'car-card';
            carCard.style.animationDelay = `${index * 0.1}s`;
            carCard.innerHTML = `
                <div class="car-image-container">
                    <img src="${car.image}" alt="${car.name}" class="car-image">
                    <div class="car-overlay">
                        <div class="car-quick-info">
                            <span class="quick-price">${car.price.toLocaleString('fr-FR')} FCFA</span>
                            <span class="quick-year">${car.year}</span>
                        </div>
                    </div>
                    <div class="car-category-badge ${car.category}">
                        ${getCategoryLabel(car.category)}
                    </div>
                </div>
                <div class="car-info">
                    <h3 class="car-title">${car.name}</h3>
                    <div class="car-price">${car.price.toLocaleString('fr-FR')} FCFA</div>
                    <div class="car-details">
                        <span><i class="fas fa-calendar"></i> ${car.year}</span>
                        <span><i class="fas fa-road"></i> ${car.mileage.toLocaleString('fr-FR')} km</span>
                        <span><i class="fas fa-gas-pump"></i> ${car.fuel}</span>
                    </div>
                    <div class="car-actions">
                        <button class="btn btn-primary hover-effect" onclick="showCarDetails(${car.id})">
                            <i class="fas fa-eye"></i> Voir plus
                        </button>
                        <button class="btn btn-secondary" onclick="contactAboutCar('${car.name}')">
                            <i class="fas fa-phone"></i> Contacter
                        </button>
                    </div>
                </div>
            `;
            carsGrid.appendChild(carCard);
        });
    });
}

// Fonction pour obtenir le label de catégorie
function getCategoryLabel(category) {
    switch(category) {
        case 'bas': return 'Prix Bas';
        case 'moyen': return 'Prix Moyen';
        case 'élevé': return 'Prix Élevé';
        default: return '';
    }
}

// Fonction de filtrage par catégorie
function filterCars(category) {
    currentFilter = category;
    
    if (category === 'tous') {
        filteredCars = [...cars];
    } else {
        filteredCars = cars.filter(car => car.category === category);
    }
    
    displayCars(filteredCars);
    updateFilterButtons(category);
}

// Fonction pour réinitialiser les filtres
function resetFilters() {
    currentFilter = 'tous';
    filteredCars = [...cars];
    displayCars();
    updateFilterButtons('tous');
}

// Fonction pour mettre à jour l'état des boutons de filtre
function updateFilterButtons(activeCategory) {
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.category === activeCategory) {
            btn.classList.add('active');
        }
    });
}

// Fonction pour générer les boutons de filtre
function generateFilterButtons() {
    const filterButtonsContainer = document.getElementById('filterButtons');
    
    const filters = [
        {
            category: 'tous',
            icon: 'fas fa-car',
            label: 'Toutes les voitures',
            count: cars.length
        },
        {
            category: 'bas',
            icon: 'fas fa-euro-sign',
            label: 'Prix Bas (5-15M FCFA)',
            count: cars.filter(car => car.category === 'bas').length
        },
        {
            category: 'moyen',
            icon: 'fas fa-euro-sign',
            label: 'Prix Moyen (15-25M FCFA)',
            count: cars.filter(car => car.category === 'moyen').length
        },
        {
            category: 'élevé',
            icon: 'fas fa-euro-sign',
            label: 'Prix Élevé (25M+ FCFA)',
            count: cars.filter(car => car.category === 'élevé').length
        }
    ];
    
    filterButtonsContainer.innerHTML = filters.map(filter => `
        <button class="filter-btn ${filter.category === 'tous' ? 'active' : ''}" 
                data-category="${filter.category}" 
                onclick="filterCars('${filter.category}')">
            <i class="${filter.icon}"></i>
            ${filter.label}
            <span class="filter-count">${filter.count}</span>
        </button>
    `).join('');
}

// Affichage des détails d'une voiture dans la modale
function showCarDetails(carId) {
    const car = cars.find(c => c.id === carId);
    if (!car) return;

    // Animation d'ouverture de la modale
    carModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    // Contenu avec animation progressive
    modalBody.innerHTML = `
        <div class="modal-content-animated">
            <div class="modal-image-container">
                <img src="${car.image}" alt="${car.name}" class="modal-car-image fade-in">
            </div>
            <div class="modal-info-container">
                <h2 class="modal-car-title slide-in-left">${car.name}</h2>
                <div class="modal-car-price slide-in-right">${car.price.toLocaleString('fr-FR')} FCFA</div>
                
                <div class="modal-car-details">
                    <div class="detail-item fade-in-delay-1">
                        <span class="detail-label">Année</span>
                        <span class="detail-value">${car.year}</span>
                    </div>
                    <div class="detail-item fade-in-delay-2">
                        <span class="detail-label">Kilométrage</span>
                        <span class="detail-value">${car.mileage.toLocaleString('fr-FR')} km</span>
                    </div>
                    <div class="detail-item fade-in-delay-3">
                        <span class="detail-label">Carburant</span>
                        <span class="detail-value">${car.fuel}</span>
                    </div>
                    <div class="detail-item fade-in-delay-4">
                        <span class="detail-label">Transmission</span>
                        <span class="detail-value">${car.transmission}</span>
                    </div>
                </div>
                
                <div class="modal-description-container fade-in-delay-5">
                    <h3 class="description-title">Description</h3>
                    <p class="modal-car-description">${car.description}</p>
                </div>
                
                <div class="modal-actions fade-in-delay-6">
                    <button class="btn btn-primary pulse-animation" onclick="contactAboutCar('${car.name}')">
                        <i class="fas fa-phone"></i> Contacter pour cette voiture
                    </button>
                    <button class="btn btn-secondary" onclick="closeCarModal()">
                        <i class="fas fa-times"></i> Fermer
                    </button>
                </div>
            </div>
        </div>
    `;
    
    // Déclencher les animations après un court délai
    setTimeout(() => {
        const animatedElements = modalBody.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .fade-in-delay-1, .fade-in-delay-2, .fade-in-delay-3, .fade-in-delay-4, .fade-in-delay-5, .fade-in-delay-6');
        animatedElements.forEach(el => el.classList.add('animate'));
    }, 100);
}

// Fermeture de la modale
function closeCarModal() {
    // Animation de fermeture
    const modalContent = document.querySelector('.modal-content-animated');
    if (modalContent) {
        modalContent.style.animation = 'modalSlideOut 0.3s ease forwards';
    }
    
    setTimeout(() => {
        carModal.style.display = 'none';
        document.body.style.overflow = 'auto';
        // Réinitialiser l'animation
        if (modalContent) {
            modalContent.style.animation = '';
        }
    }, 300);
}

// Contact pour une voiture spécifique
function contactAboutCar(carName) {
    closeCarModal();
    document.getElementById('message').value = `Je suis intéressé(e) par la ${carName}. Pouvez-vous me donner plus d'informations ?`;
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
}

// Gestion du menu burger
function toggleBurgerMenu() {
    burgerMenu.classList.toggle('active');
    nav.classList.toggle('active');
}

// Validation du formulaire
function validateForm() {
    let isValid = true;
    
    // Validation du nom
    const name = document.getElementById('name');
    const nameError = document.getElementById('nameError');
    if (name.value.trim().length < 2) {
        nameError.textContent = 'Le nom doit contenir au moins 2 caractères';
        isValid = false;
    } else {
        nameError.textContent = '';
    }
    
    // Validation de l'email
    const email = document.getElementById('email');
    const emailError = document.getElementById('emailError');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value)) {
        emailError.textContent = 'Veuillez entrer une adresse email valide';
        isValid = false;
    } else {
        emailError.textContent = '';
    }
    
    // Validation du téléphone (optionnel)
    const phone = document.getElementById('phone');
    const phoneError = document.getElementById('phoneError');
    if (phone.value && !/^[\d\s\-\+\(\)]{10,}$/.test(phone.value)) {
        phoneError.textContent = 'Veuillez entrer un numéro de téléphone valide';
        isValid = false;
    } else {
        phoneError.textContent = '';
    }
    
    // Validation du message
    const message = document.getElementById('message');
    const messageError = document.getElementById('messageError');
    if (message.value.trim().length < 10) {
        messageError.textContent = 'Le message doit contenir au moins 10 caractères';
        isValid = false;
    } else {
        messageError.textContent = '';
    }
    
    return isValid;
}

// Gestion de la soumission du formulaire
function handleFormSubmit(e) {
    e.preventDefault();
    
    if (validateForm()) {
        // Simulation d'envoi du formulaire
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        submitBtn.textContent = 'Envoi en cours...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            alert('Votre message a été envoyé avec succès ! Nous vous répondrons dans les plus brefs délais.');
            contactForm.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 2000);
    }
}

// Navigation fluide
function smoothScroll(e) {
    e.preventDefault();
    const targetId = e.target.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    
    if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
        
        // Fermer le menu burger si ouvert
        if (nav.classList.contains('active')) {
            toggleBurgerMenu();
        }
    }
}

// Événements
document.addEventListener('DOMContentLoaded', function() {
    // Génération des boutons de filtre
    generateFilterButtons();
    
    // Affichage initial des voitures
    displayCars();
    
    // Événements pour la modale
    closeModal.addEventListener('click', closeCarModal);
    carModal.addEventListener('click', function(e) {
        if (e.target === carModal) {
            closeCarModal();
        }
    });
    
    // Événement pour le menu burger
    burgerMenu.addEventListener('click', toggleBurgerMenu);
    
    // Événements pour la navigation fluide
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', smoothScroll);
    });
    
    // Événement pour le formulaire
    contactForm.addEventListener('submit', handleFormSubmit);
    
    // Fermeture du menu burger au clic sur un lien
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function() {
            if (nav.classList.contains('active')) {
                toggleBurgerMenu();
            }
        });
    });
    
    // Fermeture du menu burger au clic en dehors
    document.addEventListener('click', function(e) {
        if (!nav.contains(e.target) && !burgerMenu.contains(e.target) && nav.classList.contains('active')) {
            toggleBurgerMenu();
        }
    });
});

// Animation au scroll pour les cartes de voitures
function animateOnScroll() {
    const carCards = document.querySelectorAll('.car-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    carCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

// Création de particules flottantes
function createFloatingParticles() {
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'floating-particles';
    document.body.appendChild(particlesContainer);
    
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 6 + 's';
        particle.style.animationDuration = (Math.random() * 3 + 3) + 's';
        particlesContainer.appendChild(particle);
    }
}

// Effet de parallaxe au scroll
function initParallaxEffect() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.car-card');
        
        parallaxElements.forEach((element, index) => {
            const speed = 0.5 + (index * 0.1);
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
}

// Animation de typewriter pour le titre
function initTypewriterEffect() {
    const title = document.querySelector('.hero-content h1');
    if (title) {
        title.classList.add('typewriter');
    }
}

// Effet de morphing pour les boutons de filtre
function initMorphingButtons() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            btn.style.borderRadius = '25px';
            btn.style.transform = 'scale(1.1) rotate(2deg)';
        });
        
        btn.addEventListener('mouseleave', () => {
            btn.style.borderRadius = '16px';
            btn.style.transform = 'scale(1) rotate(0deg)';
        });
    });
}

// Effet de néon pour les boutons
function initNeonEffect() {
    const buttons = document.querySelectorAll('.btn-primary');
    
    buttons.forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            btn.style.boxShadow = '0 0 20px rgba(37, 99, 235, 0.8)';
            btn.style.textShadow = '0 0 10px rgba(255, 255, 255, 0.8)';
        });
        
        btn.addEventListener('mouseleave', () => {
            btn.style.boxShadow = '';
            btn.style.textShadow = '';
        });
    });
}

// Animation de pulse pour les badges
function initPulseBadges() {
    const badges = document.querySelectorAll('.car-category-badge');
    
    badges.forEach(badge => {
        badge.addEventListener('mouseenter', () => {
            badge.style.animation = 'badgePulse 0.5s ease-in-out infinite';
        });
        
        badge.addEventListener('mouseleave', () => {
            badge.style.animation = '';
        });
    });
}

// Initialisation de l'animation au scroll
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(animateOnScroll, 500);
    
    // Initialiser tous les effets frontend
    createFloatingParticles();
    initParallaxEffect();
    initTypewriterEffect();
    initMorphingButtons();
    initNeonEffect();
    initPulseBadges();
});
