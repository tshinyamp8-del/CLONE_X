/************************************************
 * ETAT GLOBAL
 ************************************************/
 let users = [];
 
 let tweets = JSON.parse(localStorage.getItem('tweets')) || [];

 let currentUser = {
    name: "Anonyme",
    handle: "@user",
    bio: "Passionné de code | Building X Clone 🚀",
    photo: "https://abs.twimg.com/sticky/default_profile_images/default_profile_400x400.png",
    banner: "https://images.unsplash.com/photo-1557683316-973673baf926",
    followers: [], 
    following: []  
};

 let selectedMedia = { data: null, type: null };
 
 /************************************************
  * NAVIGATION PRINCIPALE (WELCOME / LOGIN / APP)
  ************************************************/
 function showSection(sectionId) {
     // 1. Liste exhaustive de toutes tes sections "pages"
     const sections = [
         'welcomeSection',
         'registerSection',
         'loginSection',
         'welcomeUserSection', // La nouvelle page de succès
         'settingsSection',
         'appContainer'
     ];
 
     // 2. On les cache toutes
     sections.forEach(id => {
         const el = document.getElementById(id);
         if (el) {
             el.style.display = 'none';
             el.classList.add('hidden');
         }
     });
 
     // 3. On affiche uniquement celle demandée
     const target = document.getElementById(sectionId);
     if (target) {
         target.classList.remove('hidden');
         // Utilise flex pour l'app principale, block pour les formulaires
         target.style.display = (sectionId === 'appContainer') ? 'flex' : 'block';
     }
 }
 
 function showRegister() { showSection('registerSection'); }
 function showLogin() { showSection('loginSection'); }
 
 /************************************************
  * NAVIGATION INTERNE (ACCUEIL / PROFIL)
  ************************************************/
 function showPage(pageName) {
     // 🔹 Ajouter toutes les pages ici
     const pages = [
         'page-home',
         'page-profile',
         'page-explorer',
         'page-notifications',
         'page-messages',
         'page-bookmarks'
     ];
 
     // 🔹 Cacher toutes les pages
     pages.forEach(p => {
         const el = document.getElementById(p);
         if (el) el.classList.add('hidden');
     });
 
     // 🔹 Afficher la page demandée
     const targetId = 'page-' + pageName;
     const target = document.getElementById(targetId);
 
     if (target) {
         target.classList.remove('hidden');
     }
 
     // 🔹 Actions spécifiques
     if (pageName === 'profile') {
         updateProfileUI();
     }
 
     if (pageName === 'notifications') {
         renderNotifications?.(); // optionnel
     }
 
     if (pageName === 'bookmarks') {
         renderBookmarks?.(); // optionnel
     }
 }
 
 /************************************************
  * AUTHENTIFICATION
  ************************************************/
 function login() {
     const emailInput = document.getElementById('loginEmail');
     if (!emailInput || !emailInput.value) return alert("Entrez un identifiant");
 
     const email = emailInput.value;
     currentUser.name = email.includes('@') ? email.split('@')[0] : email;
     currentUser.handle = "@" + currentUser.name.toLowerCase().replace(/\s/g, '');
 
     updateSidebarProfile();
     updateProfileUI();
     showSection('appContainer');
 }
 
 function register() {
     const nameInput = document.getElementById('registerName');
     const emailInput = document.getElementById('registerEmail');
     const passwordInput = document.getElementById('registerPassword');
 
     if (!nameInput.value || !emailInput.value || !passwordInput.value) {
         alert("Veuillez remplir tous les champs.");
         return;
     }
 
     // 🔹 1. Récupérer les utilisateurs existants
     let users = JSON.parse(localStorage.getItem('users')) || [];
 
     // 🔹 2. Créer un NOUVEL utilisateur
     const user = {
         id: Date.now(),
         name: nameInput.value,
         email: emailInput.value,
         password: passwordInput.value,
         handle: "@" + nameInput.value.toLowerCase().replace(/\s/g, ''),
         followers: [],
         following: [],
         bio: "Nouveau sur X 🚀",
         photo: "https://abs.twimg.com/sticky/default_profile_images/default_profile_400x400.png",
         banner: "https://images.unsplash.com/photo-1557683316-973673baf926"
     };
 
     // 🔹 3. Ajouter dans la "base de données"
     users.push(user);
 
     // 🔹 4. Sauvegarder
     localStorage.setItem('users', JSON.stringify(users));
 
     // 🔹 5. Définir l'utilisateur connecté
     localStorage.setItem('currentUser', JSON.stringify(user));
     localStorage.setItem('isLoggedIn', 'true');
 
     // 🔹 6. Mettre à jour currentUser global
     currentUser = user;
 
     // 🔹 7. Message de bienvenue
     const welcomeTitle = document.getElementById('welcomeTitle');
     if (welcomeTitle) {
         welcomeTitle.innerText = `Bienvenue sur X, ${user.name} !`;
     }
 
     // 🔹 8. Aller à la page suivante
     showSection('welcomeUserSection');
 }
 
 
 // Fonction pour enlever le message et montrer l'app
 function finishRegistration() {
     const overlay = document.querySelector('.welcome-overlay');
     if (overlay) overlay.remove();
     showSection('appContainer');
 }
 
 /************************************************
  * MISE À JOUR UI PROFIL
  ************************************************/
 function updateProfileUI() {
     // Éléments du DOM
     const nameDisplay = document.getElementById('profNameDisplay');
     const nameTitle = document.getElementById('profNameTitle');
     const handleDisplay = document.getElementById('profHandleDisplay');
     const bioDisplay = document.querySelector('.profile-info .bio'); // Sélecteur plus large
     const bannerImg = document.getElementById('userBanner');
     const profileImg = document.getElementById('userProfilePic');
 
     if (nameDisplay) nameDisplay.innerText = currentUser.name;
     if (nameTitle) nameTitle.innerText = currentUser.name;
     if (handleDisplay) handleDisplay.innerText = currentUser.handle;
     if (bioDisplay) bioDisplay.innerText = currentUser.bio;
 
     if (bannerImg && currentUser.banner) bannerImg.src = currentUser.banner;
     if (profileImg) profileImg.src = currentUser.photo;
 
     // Met à jour toutes les petites icônes (avatar) partout
     document.querySelectorAll('.avatar-small').forEach(img => {
         img.src = currentUser.photo;
     });
 }
 
 function updateSidebarProfile() {
     const container = document.getElementById('userProfileSide');
     if (!container) return;
 
     container.innerHTML = `
         <img src="${currentUser.photo}" class="avatar-small">
         <div style="margin-left:10px">
             <strong style="display:block">${currentUser.name}</strong>
             <span style="color:#71767b">${currentUser.handle}</span>
         </div>
     `;
 }
 
 /************************************************
  * ÉDITION PROFIL
  ************************************************/
 function openEditModal() {
     const modal = document.getElementById('editProfileModal');
     if (modal) {
         modal.classList.remove('hidden');
         document.getElementById('editName').value = currentUser.name;
         document.getElementById('editBio').value = currentUser.bio;
     }
 }
 
 function closeEditModal() {
     document.getElementById('editProfileModal').classList.add('hidden');
 }
 
 
 async function saveProfile() {
     const nameVal = document.getElementById('editName').value;
     const bioVal = document.getElementById('editBio').value;
     const bannerInput = document.getElementById('editBannerFile');
     const photoInput = document.getElementById('editPhotoFile');
 
     if (nameVal) currentUser.name = nameVal;
     currentUser.bio = bioVal;
 
     const readAsDataURL = (file) => {
         return new Promise((resolve) => {
             const reader = new FileReader();
             reader.onload = (e) => resolve(e.target.result);
             reader.readAsDataURL(file);
         });
     };
 
     // On attend que les images soient converties avant de continuer
     if (bannerInput.files[0]) currentUser.banner = await readAsDataURL(bannerInput.files[0]);
     if (photoInput.files[0]) currentUser.photo = await readAsDataURL(photoInput.files[0]);
 
     // 1. Mise à jour visuelle immédiate
     updateProfileUI();
     updateSidebarProfile();
     closeEditModal();
 
     // 2. SAUVEGARDE PERMANENTE (C'est ici qu'on l'ajoute)
     // On transforme l'objet currentUser en texte (JSON) pour le stocker
     localStorage.setItem('twitter-user', JSON.stringify(currentUser));
 
 }
 
 /************************************************
  * TWEETS ET MÉDIAS
  ************************************************/
 function handleMediaSelect(input, type) {
    if (!input.files[0]) return;

    const reader = new FileReader();
    reader.onload = e => {
        // On stocke la donnée brute
        selectedMedia = { data: e.target.result, type: type };
        
        const container = document.getElementById('mediaPreview');
        const preview = document.getElementById('previewContent');
        
        if (container) container.classList.remove('hidden');
        if (preview) {
            preview.innerHTML = (type === 'image')
                ? `<img src="${e.target.result}" style="width:100%; border-radius:15px;">`
                : `<video controls style="width:100%; border-radius:15px;"><source src="${e.target.result}"></video>`;
        }
    };
    reader.readAsDataURL(input.files[0]);
}
 
 function clearMedia() {
     selectedMedia = { data: null, type: null };
     document.getElementById('mediaPreview').classList.add('hidden');
 }
 
 // Fonction pour supprimer un tweet spécifique
 function deleteTweet(tweetId) {
    if (confirm("Voulez-vous vraiment supprimer ce post ?")) {
        // 1. On nettoie le tableau (Données)
        // On compare en transformant en String pour éviter les erreurs de type
        tweets = tweets.filter(t => String(t.id) !== String(tweetId));

        // 2. On sauvegarde le tableau vide (Persistance)
        localStorage.setItem('tweets', JSON.stringify(tweets));

        // 3. On rafraîchit l'écran (Visuel)
        renderTweets();
    }
}
 
 // Version modifiée de postTweet
 function postTweet() {
    const input = document.getElementById('tweetInput');
    if (!input.value.trim() && !selectedMedia.data) return;

    // Le tweet qu'on va afficher (il contient l'image/vidéo)
    const tweet = {
        id: Date.now(),
        content: input.value,
        media: { ...selectedMedia }, 
        author: { ...currentUser },
        likes: []
    };

    // On l'ajoute à notre liste de travail
    tweets.unshift(tweet);

    // --- LA SOLUTION POUR LE POIDS ---
    // On crée une version "légère" pour le localStorage (sans les données médias lourdes)
    const tweetsLegers = tweets.map(t => ({
        ...t,
        media: { data: null, type: t.media.type } // On garde le type mais on vide la data
    }));

    try {
        localStorage.setItem('tweets', JSON.stringify(tweetsLegers));
    } catch (e) {
        // Si même le texte est trop lourd (rare), on vide tout
        console.error("LocalStorage saturé, sauvegarde impossible");
    }

    renderTweets();
    input.value = "";
    clearMedia();
}
 
 function renderTweets() {
     const container = document.getElementById('tweetsContainer');
     container.innerHTML = "";
 
     tweets.forEach(tweet => {
         const isLiked = tweet.likes.includes(currentUser.id);
 
         let mediaHTML = "";
         if (tweet.media.type === 'image') {
             mediaHTML = `<img src="${tweet.media.data}" style="width:100%; border-radius:15px;">`;
         } else if (tweet.media.type === 'video') {
             mediaHTML = `<video controls style="width:100%"><source src="${tweet.media.data}"></video>`;
         }
 
         const div = document.createElement('div');
        div.className = "tweet";
        div.id = tweet.id; 
        div.style.borderBottom = "1px solid #333";
 
         div.innerHTML = `
             <div style="display:flex; gap:12px; padding:15px;">
                 <img src="${tweet.author.photo}" class="avatar-small">
                 <div style="flex:1">
 
                     <div style="display:flex; justify-content:space-between;">
                         <div>
                             <strong>${tweet.author.name}</strong>
                             <span style="color:#71767b">${tweet.author.handle}</span>
                         </div>
 
                         <i class="fa-solid fa-trash-can"
                            onclick="deleteTweet(${tweet.id})"
                            style="cursor:pointer;"></i>
                     </div>
 
                     <p>${tweet.content}</p>
                     ${mediaHTML}
 
                     <div style="margin-top:10px;">
                         <button onclick="toggleLike(${tweet.id})"
                             style="border:none; background:none; cursor:pointer;">
                             ${isLiked ? "❤️" : "🤍"} ${tweet.likes.length}
                         </button>
                     </div>
 
                 </div>
             </div>
         `;
 
         container.appendChild(div);
     });
 }
 
 function toggleLike(id) {
     const tweet = tweets.find(t => t.id === id);
     if (!tweet) return;
 
     const liked = tweet.likes.includes(currentUser.id);
 
     if (liked) {
         tweet.likes = tweet.likes.filter(u => u !== currentUser.id);
     } else {
         tweet.likes.push(currentUser.id);
     }
 
     localStorage.setItem('tweets', JSON.stringify(tweets));
     renderTweets();
 }
 
 
 // Changer le thème de fond
 function setTheme(themeName) {
     // Applique le thème au document
     document.documentElement.setAttribute('data-theme', themeName);
 
     // Sauvegarde le choix pour le prochain chargement
     localStorage.setItem('twitter-clone-theme', themeName);
     console.log("Thème activé : " + themeName);
 }
 
 function setAccent(colorCode) {
     // Modifie la variable de couleur principale
     document.documentElement.style.setProperty('--brand-color', colorCode);
 
     // Sauvegarde la couleur
     localStorage.setItem('twitter-clone-accent', colorCode);
     console.log("Couleur accentuée : " + colorCode);
 }
 
 
 function changeMainColor(newColor) {
     console.log("Changement de couleur vers : " + newColor); // Vérification
 
     // Applique la couleur à la racine du document
     document.documentElement.style.setProperty('--brand-color', newColor);
 
     // Sauvegarde pour que la couleur reste après actualisation
     localStorage.setItem('twitter-clone-color', newColor);
 }
 
 // Appliquer la couleur sauvegardée au démarrage
 window.onload = () => {
     // 🔹 1. Charger la couleur
     const savedColor = localStorage.getItem('twitter-clone-color');
     if (savedColor) {
         document.documentElement.style.setProperty('--brand-color', savedColor);
     }
 
     // 🔹 2. Charger tous les utilisateurs
     const savedUsers = localStorage.getItem('users');
     if (savedUsers) {
         users = JSON.parse(savedUsers);
     }
 
     // 🔹 3. Charger l'utilisateur connecté
     const savedCurrentUser = localStorage.getItem('currentUser');
     if (savedCurrentUser) {
         currentUser = JSON.parse(savedCurrentUser);
 
         updateProfileUI();
         updateSidebarProfile();
     }
 
     // 🔹 4. Vérifier connexion
     if (localStorage.getItem('isLoggedIn') === 'true') {
         showSection('appContainer');
     }
 
     // 🔹 5. Charger les données UI
     renderTweets();
     renderUsers();
     updateFollowStats();
 };
 
 /**
  * Gère la connexion de l'utilisateur
  */
 function handleLogin(event) {
     // Empêche le rechargement de la page par défaut du formulaire
     if (event) event.preventDefault();
 
     // 1. On valide la connexion (pour le projet, on accepte tout)
     localStorage.setItem('isLoggedIn', 'true');
 
     // 2. On bascule vers l'application
     showSection('appContainer');
 
     console.log("Session démarrée.");
 }
 
 function logout() {
     // 1. Supprimer la preuve de connexion
     localStorage.removeItem('isLoggedIn');
 
     // 2. (Optionnel) Supprimer les infos de l'utilisateur stockées
     // localStorage.removeItem('currentUser');
 
     // 3. Forcer un rechargement de la page pour vider la mémoire vive (RAM)
     // C'est l'étape cruciale pour éviter le "retour en arrière" facile
     window.location.reload();
 }
 
 function renderUsers() {
     const container = document.getElementById('usersList');
     if (!container) return;
 
     container.innerHTML = "";
 
     users.forEach(user => {
         // ne pas afficher soi-même
         if (user.id === currentUser.id) return;
 
         const isFollowing = currentUser.following.includes(user.id);
 
         const div = document.createElement('div');
         div.innerHTML = `
             <div style="padding:10px; border-bottom:1px solid #333">
                 <strong>${user.name}</strong>
                 <button onclick="toggleFollow(${user.id})">
                     ${isFollowing ? "Se désabonner" : "Suivre"}
                 </button>
             </div>
         `;
 
         container.appendChild(div);
     });
 }
 
 function toggleFollow(userId) {
     const targetUser = users.find(u => u.id === userId);
 
     if (!targetUser) return;
 
     const isFollowing = currentUser.following.includes(userId);
 
     if (isFollowing) {
         // UNFOLLOW
         currentUser.following = currentUser.following.filter(id => id !== userId);
         targetUser.followers = targetUser.followers.filter(id => id !== currentUser.id);
     } else {
         // FOLLOW
         currentUser.following.push(userId);
         targetUser.followers.push(currentUser.id);
     }
 
     // Mettre à jour dans users
     users = users.map(u => {
         if (u.id === currentUser.id) return currentUser;
         if (u.id === targetUser.id) return targetUser;
         return u;
     });
 
     localStorage.setItem('users', JSON.stringify(users));
     localStorage.setItem('currentUser', JSON.stringify(currentUser));
 
     renderUsers();
     updateFollowStats();
 }
 
 function updateFollowStats() {
    const followersEl = document.getElementById('followersCount');
    const followingEl = document.getElementById('followingCount');

    // On utilise une sécurité : si followers n'existe pas, on affiche 0
    if (followersEl) {
        followersEl.innerText = (currentUser.followers && currentUser.followers.length) || 0;
    }
    if (followingEl) {
        followingEl.innerText = (currentUser.following && currentUser.following.length) || 0;
    }
}