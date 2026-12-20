GL-APP : catalogue d'articles

Application web de gestion d'un petit catalogue d'articles, réalisée avec React dans le cadre du cours de développement frontend (L2 Génie logiciel, ISI Dakar).

Auteur : Soumaré Synkhé

Fonctionnalités

• Accueil : page de bienvenue.
• Catalogue : affichage des articles sous forme de cartes (catégorie, nom, prix en FCFA).
• Détail d'un article : catégorie, nom, prix, description et retour au catalogue.
• Ajout d'un article : formulaire (nom, catégorie, prix, description) avec validation ; le nouvel article apparaît dans le catalogue.
• Contact : page avec l'adresse e-mail.
• Navigation entre les pages sans rechargement.

Technologies

• React
• Vite
• React Router (react-router-dom)
• Tailwind CSS

Installation et lancement

Prérequis : Node.js installé.

git clone https://github.com/soumareSinkhe02/gl-app-catalogue.git
cd gl-app-catalogue,
npm install
npm run dev

Ouvre ensuite l'adresse affichée dans le terminal (par défaut http://localhost:5173).

Pour créer la version de production :

npm run build

Structure du projet

src/
├── page/
│ ├── Accueil.jsx
│ ├── Catalogue.jsx
│ ├── Detail.jsx
│ ├── Formulaire.jsx
│ └── Contact.jsx
├── App.jsx # routes, navigation et liste des articles (état)
├── main.jsx
└── index.css

Remarque

Les articles sont conservés dans l'état de l'application (useState) : les articles ajoutés disparaissent lorsque la page est rechargée.
