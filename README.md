# Dar Zine — Site Vitrine d'Artisanat Marocain (v1)

Site vitrine léger, responsive et multilingue (**Français**, **العربية RTL**, **English**), sans dépendances externes ni build obligatoire.

## Structure du projet

- `index.html` — Page principale (Accueil, Engagements, Catalogue, Savoir-faire, Sur-mesure, Contact, Modal produit).
- `css/style.css` — Design éditorial aux tons naturels avec propriétés CSS logiques pour la bascule LTR / RTL.
- `js/config.js` — **Vos coordonnées** (numéro WhatsApp, téléphone affiché, e-mail, Google Maps, Instagram, TikTok, option d'affichage des prix).
- `js/products.js` — **Catalogue des pièces** (référence, catégorie, prix, image et descriptions FR / AR / EN).
- `js/translations.js` — Textes complets de l'interface et modèles de messages WhatsApp en FR, AR et EN.
- `js/app.js` — Changement de langue persisté (`localStorage` + support `?lang=fr|ar|en`), filtres par catégorie, fiche produit rapide, menu mobile et formulaire relié à WhatsApp.
- `images/` — Visuels du showroom, de l'atelier et des produits.

## Personnalisation rapide

1. **Coordonnées & WhatsApp :** ouvrez `js/config.js` et remplacez `whatsappNumber`, `displayPhone`, `email` et vos liens sociaux.
2. **Produits & photos :** ajoutez vos photos dans `images/` puis modifiez les entrées dans `js/products.js`.
3. **Nom de marque / textes :** ajustez `js/translations.js` (et les balises `<title>` / `<meta>` dans `index.html`).

## Lancer en local

Vous pouvez ouvrir `index.html` directement dans votre navigateur, ou lancer un petit serveur local :

```powershell
npx --yes serve .
```

## Déploiement gratuit

Glissez-déposez ce dossier sur **Netlify Drop** ou connectez-le à **Vercel** / **GitHub Pages**.
