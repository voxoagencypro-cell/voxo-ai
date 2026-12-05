# Nouvelle page d'accueil VOXO AI — cahier des charges

Ce dossier contient la maquette validée de la nouvelle page d'accueil. Objectif : la reproduire dans le site Next.js, au pixel près sur ordinateur, et proprement adaptée au mobile.

## 1. Fichiers fournis

- `design/homepage-v2/maquette-accueil.html` : maquette desktop validée (largeur 1440 px). C'est la **référence visuelle exacte** : textes, couleurs, dégradés, ombres, rayons, espacements, ordre des sections et animations (keyframes dans le bloc `<style>` en haut).
  - Ce fichier vient d'un outil de design : `<x-dc>`, `<helmet>`, `{{ … }}`, `<sc-for>`, `<sc-if>` et le `<script type="text/x-dc">` ne sont pas du HTML standard. Il faut les reproduire en React. Le script contient les textes de la FAQ et la logique « un seul son à la fois ».
  - Les liens `href="#"` de la maquette sont des emplacements : utiliser les vraies routes indiquées plus bas.
- `public/videos/realisations/` : 5 vidéos MP4 (H.264, déjà compressées pour le web) et leur affiche JPG :
  - `dayness.mp4` (9:16, sans piste audio)
  - `ad-trainer-alex.mp4` (4:5)
  - `hellofresh-canada.mp4` (9:16)
  - `lays-beauty.mp4` (4:5)
  - `raphael-coaching.mp4` (16:9)

## 2. Périmètre et règles

- Travailler sur une branche dédiée et ouvrir une PR vers `main`. **Ne pas merger** : attendre l'accord du propriétaire.
- Remplacer uniquement le contenu de la page d'accueil (`app/[locale]/page.tsx`) par de nouveaux composants (par exemple `components/home-v2/`).
  - Garder `generateMetadata` (`pageMetadata`, titre et description actuels), `ProfessionalServiceJsonLd`, `isLocale` et `notFound`.
  - Ne pas supprimer les anciens composants (`marketing-home-page.tsx`, `home-marketing-faq.tsx`…) dans cette PR. Ne plus les utiliser sur l'accueil suffit.
- **Ne pas toucher** :
  - `middleware.ts` : le questionnaire reste obligatoire à l'entrée du site ;
  - le portail (`app/[locale]/portail`), `/api`, Supabase (aucune migration, aucune table) ;
  - le SEO des autres pages, `sitemap`, `robots`, le noindex en/de ;
  - les pages services et secteurs.
- `components/locale-shell.tsx` : ajouter la page d'accueil **exacte** (`/fr`, `/en`, `/de`) aux pages « nues ». L'accueil affiche ainsi son propre en-tête (intégré au hero bleu) et son propre pied de page, comme dans la maquette. Les autres pages gardent la navbar et le footer actuels.

## 3. Sections, dans l'ordre

1. **Hero (fond bleu)**
   - En-tête : le logo renvoie à `/{locale}`.
   - Liens, identiques à la navbar actuelle : Consulting IA `/{locale}/consulting-ia`, Acquisition & Publicité `/{locale}/acquisition-publicite`, Agents IA `/{locale}/agents-ia`, CRM & Automatisation `/{locale}/crm-automatisation`, Réalisations `#realisations`, Contact `/{locale}/contact`.
   - Bouton « Réserver une démo gratuite » vers `/{locale}/demo`.
   - Sur mobile : menu burger accessible (aria-expanded, fermeture avec Échap).
   - Contenu : H1, sous-titre, CTA démo vers `/{locale}/demo`, bouton « Voir comment ça marche » vers `#parcours`, badges « Gratuit / Sans engagement », badge « 4,5 sur Google · 2 avis » vers `#avis`.
   - Téléphone réaliste incliné avec la conversation animée (Sophie M.) : boucle de 16 s, keyframes `vxM1`, `vxT1`, `vxM2`, `vxM3`, `vxT2`, `vxM4`, `vxM5` et `vxDot`. Garder la légende « EXEMPLE · DONNÉES FICTIVES ».
2. **Avis Google** (`id="avis"`), qui chevauche le bas du hero (`margin-top: -84px`).
   - Carte 4,5 / 5 avec un lien vers https://maps.app.goo.gl/LMBFZMgFRmcr5m6M8 (nouvel onglet, `rel="noopener"`).
   - Les 2 avis : textes **exacts**, à ne pas corriger ni modifier.
   - Bandeau « ILS NOUS FONT CONFIANCE » avec les 5 noms et un lien vers `#realisations`. Les noms viennent de `lib/realisations.ts`.
3. **Le problème** : 6 cartes. Mêmes liens que le tableau `pains` actuel : `acquisition-publicite`, `agents-ia`, `agents-ia`, `agents-ia#rendez-vous`, `crm-automatisation#devis-factures`, `consulting-ia`, chacun préfixé par `/{locale}/`.
4. **Le système** (`id="parcours"`) : 6 étapes reliées par une ligne, un point qui voyage, et l'encadré « reprise humaine ».
5. **Moment fort** : grand titre, puis bandeau défilant des secteurs.
6. **En vidéo** : la scène animée en CSS « Le système complet », dans un cadre de Reel. Boutons « Réserver une démo gratuite » et « Plus de vidéos sur Instagram » (https://www.instagram.com/voxo_ai/). Garder la légende « EXTRAIT DE NOS VIDÉOS · EXEMPLE FICTIF ».
7. **La méthode** : 4 étapes et un CTA démo.
8. **Nos réalisations** (`id="realisations"`).
   - Les données vont dans `lib/realisations.ts` : un tableau avec `slug`, `eyebrow`, `name`, `text`, `tags[]`, `video`, `poster`, `format` (`"9:16" | "4:5" | "16:9"`), `hasAudio`, `featured?`, `link?`, `steps?`.
   - Il faut pouvoir masquer un client en retirant une seule ligne (HelloFresh attend encore une autorisation).
   - Disposition desktop :
     - Dayness en pleine largeur : téléphone 9:16, texte, étiquettes et les 4 étapes numérotées ;
     - puis 3 cartes côte à côte (Alex 4:5, HelloFresh 9:16, LAYS BEAUTY 4:5), vidéo au-dessus et texte dessous ;
     - puis Raphaël en pleine largeur, avec une vidéo 16:9 à gauche.
   - Alex a un lien « Voir adtrainer.ch → » (https://adtrainer.ch, nouvel onglet).
9. **FAQ** : accordéon de 5 questions. Les textes sont dans le script de la maquette. La première question est ouverte par défaut. Utiliser des boutons avec `aria-expanded` et `aria-controls`.
10. **CTA final** : « Prêt à ne plus perdre de clients ? », boutons démo et contact `/{locale}/contact`. Les tuiles décoratives sont masquées sous 1180 px.
11. **Pied de page sombre** (`#050E66`), avec les mêmes liens que `components/footer.tsx` aujourd'hui :
    - le téléphone de `siteInfo` ;
    - Tarifs ;
    - les pages secteurs ;
    - Instagram https://www.instagram.com/voxo_ai/ et LinkedIn https://www.linkedin.com/company/voxo-ai/ ;
    - Espace client `/login`, Mentions légales, Confidentialité ;
    - l'e-mail, seulement si `siteInfo.email` est rempli.

## 4. Vidéos des réalisations (important)

- Balise : `<video muted autoPlay loop playsInline preload="metadata" poster="…">`. Ajouter `controls` seulement si `hasAudio` est vrai : Alex, HelloFresh, LAYS et Raphaël oui, Dayness non (pas de piste audio).
- **Un seul son à la fois** : quand une vidéo se met à jouer avec le son (événement `volumechange` ou `play` alors qu'elle n'est pas muette), couper le son de toutes les autres vidéos de la page. À faire avec un petit hook ou un contexte client (`useSoloSound`).
- **Performance** : une vidéo ne joue que lorsqu'elle est visible. Utiliser IntersectionObserver : `play()` quand elle entre à l'écran, `pause()` quand elle en sort.
- `prefers-reduced-motion: reduce` : pas de lecture automatique (afficher l'affiche et les contrôles), animations CSS coupées.
- Ne jamais recadrer une vidéo : son cadre a son ratio exact (9:16, 4:5 ou 16:9), avec `object-fit: cover`.

## 5. Style

- Police **Sora** : réutiliser `next/font/local` avec `app/fonts/sora-variable.woff2`, comme dans `app/[locale]/portail/page.tsx`. **Ne pas** utiliser `next/font/google` pour Sora : cela a déjà cassé le déploiement Vercel.
- Couleurs : reprendre celles de la maquette, notamment :
  - fond bleu : `linear-gradient(165deg, #081AA8 0%, #0026FC 55%, #1C7DFF 100%)` avec des halos `rgba(130,210,255,.45)` ;
  - texte `#0B1440`, texte secondaire `#5B6585`, fond clair `#F6F8FE`.
- Cartes blanches en relief : `0 12px 0 #DCE6FF` sur fond clair, `0 14px 0 #8FAAF0` sur fond bleu, plus une ombre portée douce.
- CSS : utiliser des classes préfixées (par exemple `vxh-` dans un fichier CSS dédié, comme `portail-vx.css`) ou Tailwind. Le rendu doit être identique à la maquette.
- Animations sobres, comme dans la maquette. Le léger effet 3D au survol (`.vx-tilt`) seulement avec `@media (hover: hover)`.
- Logo avec `next/image` (`VOXO_BRAND` dans `lib/brand-assets.ts`).

## 6. Responsive

- **1180 px et plus** : comme la maquette.
- **De 760 à 1180 px** : grilles sur 2 colonnes, cartes de réalisations en pleine largeur, tuiles décoratives masquées.
- **Moins de 760 px** :
  - tout sur 1 colonne et menu burger ;
  - hero : le texte d'abord, puis le téléphone (réduit à environ 80 %) ;
  - parcours : étapes en liste verticale, sans la ligne horizontale ;
  - vidéos 16:9 en pleine largeur ;
  - titres réduits avec `clamp()`.
- Aucun défilement horizontal à 360 px de large.

## 7. Vérifications avant d'ouvrir la PR

- `npm run lint` et `npm run build` passent.
- Le questionnaire reste obligatoire : `/fr` sans cookie redirige vers `/fr/portail`.
- Les 5 vidéos se chargent depuis `/videos/realisations/…`, et le son ne joue que sur une vidéo à la fois.
- Dans la PR : la liste des fichiers modifiés, le lien de preview Vercel, et si possible des captures desktop et mobile.
