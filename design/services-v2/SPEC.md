# Pages services v2 — cahier des charges

Objectif : passer les 4 pages services au design de la nouvelle page d'accueil :
- `/fr/agents-ia`
- `/fr/acquisition-publicite`
- `/fr/crm-automatisation`
- `/fr/consulting-ia`

Les 4 pages partagent **un seul nouveau composant**, alimenté par des données.

## 1. Fichiers fournis (branche `design/services-v2`)

- `design/services-v2/maquette-service-agents-ia.html` : maquette validée de la page Agents IA, en 1440 px. C'est la **référence visuelle exacte** pour les 4 pages : couleurs, ombres, rayons, espacements, ordre des sections. Même format d'outil de design que `design/homepage-v2/maquette-accueil.html` (`<x-dc>`, `<helmet>`, `{{ … }}`) : à reproduire en React. Les `href="#"` sont des emplacements (voir les routes plus bas).
- `lib/services-v2.ts` : **tout le contenu des 4 pages**, déjà écrit et typé. À utiliser tel quel, sans réécrire ni « améliorer » les textes. Les textes des sections sont ceux du site actuel.
- `components/service-v2/service-icons.tsx` : composant `ServiceIcon` avec toutes les icônes nécessaires. À utiliser pour **toutes** les icônes des pages services.

## 2. Règles

- Partir de la branche `design/services-v2`, créer une nouvelle branche et ouvrir une PR vers `main`. **Ne pas merger.**
- Ne pas toucher :
  - `middleware.ts` : le questionnaire reste obligatoire ;
  - le portail, `/api`, Supabase ;
  - la page d'accueil, sauf les 2 petits points listés en 3.3 et 3.4.
- Garder le `generateMetadata` de chaque page tel quel (titres et descriptions SEO actuels).
- Ne pas supprimer `components/service-page.tsx` dans cette PR. Il n'est plus utilisé par ces 4 pages, c'est tout.

## 3. Architecture

1. **Nouveau composant serveur** `components/service-v2/service-page-v2.tsx` : `ServicePageV2({ locale, slug })`. Il lit `SERVICES_V2[slug]`. Les styles vont dans `components/service-v2/service-v2.css`, avec des classes préfixées `vxs-`. Réutiliser les jetons de `components/home-v2/home-v2.css` et la police `homeV2Sora` (Sora en local, **jamais** `next/font/google`).
2. **Les 4 pages** : remplacer `<ServicePage … />` par `<ServicePageV2 locale={locale} slug="…" />`.
   - Dans `agents-ia/page.tsx`, supprimer le `<div id="rendez-vous" className="sr-only" …>` : l'id est maintenant sur la carte « Rendez-vous & agendas ».
   - Dans `consulting-ia/page.tsx`, retirer les imports devenus inutiles (photo d'équipe).
3. **`components/locale-shell.tsx`** : ajouter les 4 chemins exacts (`/{locale}/agents-ia`, etc.) aux pages « nues », comme l'accueil. Ces pages affichent alors l'en-tête et le pied de page du nouveau design.
4. **`components/home-v2/header.tsx`** :
   - ajouter une prop optionnelle `active?: "consulting" | "acquisition" | "agents" | "crm"` : le lien correspondant reçoit `aria-current="page"` et un soulignement blanc (`box-shadow: inset 0 -2px 0 #fff; padding-bottom: 6px`) ;
   - changer le lien « Réalisations » de `#realisations` à `/{locale}#realisations`, pour qu'il marche depuis toutes les pages.
5. **Réutiliser** :
   - `HomeV2Footer` ;
   - `SoloSoundProvider` et `RealisationVideo` (un seul son à la fois, lecture seulement quand la vidéo est visible) ;
   - les cartes de réalisations de `components/home-v2/realisations-section.tsx` ;
   - le CTA final de l'accueil : le sortir dans `components/home-v2/cta-final.tsx` et l'importer dans les deux pages, **avec ses 2 tuiles décoratives et leurs icônes**.

## 4. Sections, dans l'ordre (voir la maquette)

1. **Hero bleu**
   - En-tête avec `active` correspondant au service.
   - Fil d'Ariane « Accueil › {breadcrumb} » (`nav aria-label="Fil d'Ariane"`), plus un JSON-LD `BreadcrumbList`.
   - Pastille `eyebrow` avec le point vert pulsant.
   - **H1 = `title`**, dont la fin (`titleHighlight`) est mise en valeur comme « occupé. » sur l'accueil.
   - `intro`.
   - Boutons : « Réserver une démo gratuite » vers `/{locale}/demo` (blanc, flèche) et « Voir ce que ça change » vers `#solutions` (verre, icône `arrowDown` dans un rond blanc).
   - Ligne de confiance : « ✓ Gratuit », « ✓ Sans engagement » et un badge « 4,5 sur Google · 2 avis » vers https://maps.app.goo.gl/LMBFZMgFRmcr5m6M8 (nouvel onglet, `rel="noopener noreferrer"`).
   - À droite, **les 3 `heroCards`** :
     - conteneur `role="img"` avec `aria-label={heroAriaLabel}`, 470 × 620 px ;
     - positions desktop :
       - carte 1 : `left 0; top 0; width 340px; rotate(-2.5deg)` ;
       - carte 2 : `right 0; top 222px; width 310px; rotate(2deg)` ;
       - carte 3 : `left 24px; top 474px; width 320px; rotate(-1deg)` ;
     - apparition `vxUp` décalée de 0,2 s, 0,45 s et 0,7 s, sur un wrapper (la rotation reste sur la carte) ;
     - légende « EXEMPLE · DONNÉES FICTIVES » dessous.
   - **Composant `HeroCard` générique** :
     - en-tête : pastille 42 px avec un dégradé bleu ou vert selon `tone` et l'icône `icon` en blanc, `title`, `sub`, et le point vert pulsant si `live` ;
     - puis les `bubbles` s'il y en a (client à gauche sur fond `#F1F4FB`, agent à droite en `#0026FC` texte blanc) ;
     - puis `quote` s'il y en a (encadré `#F6F8FE`) ;
     - puis les `chips` (vert `#ECFDF3` / `#15803D` ou bleu `#EEF2FF` / `#0026FC`, chacune avec l'icône `check`).
2. **Ce que ça change** (`id="solutions"`, fond blanc)
   - Pastille « CE QUE ÇA CHANGE », H2 = `solutionsTitle`, chapô : « Pour chaque situation : ce qui se passe aujourd'hui, ce que nous mettons en place, et ce que vous y gagnez. »
   - Une carte par élément de `sections` (`<article id={section.id}>` avec `scroll-margin-top`) :
     - en-tête : pastille 62 px bleue avec l'icône de la section, numéro « 0n », titre ;
     - puis 3 encadrés reliés par des flèches (rond `#EEF2FF` avec l'icône `arrowRight`) :
       - **AUJOURD'HUI** : icône `x`, fond `#F6F8FE`, texte `difficulty` ;
       - **AVEC VOXO AI** : icône `check`, dégradé bleu, texte blanc `solution` ;
       - **CE QUE VOUS Y GAGNEZ** : icône `trend`, fond `#ECFDF3`, texte `#14532D` en gras `benefit`.
3. **La mise en place** (fond bleu)
   - Pastille « LA MISE EN PLACE », H2 = `methodTitle`, chapô « Quatre étapes claires, sans jargon, de l'analyse à l'amélioration continue. », bouton démo blanc.
   - 4 cartes `METHOD_STEPS` : 01 à 03 en blanc, 04 en dégradé vert.
4. **Réalisations** (fond `#F6F8FE`) : seulement si `relatedRealisations` contient au moins une réalisation visible (`getVisibleRealisations`).
   - Pastille « RÉALISATION » (ou « RÉALISATIONS » s'il y en a plusieurs), H2 « Déjà en place chez nos clients », lien « Voir toutes nos réalisations → » vers `/{locale}#realisations`.
   - 1 réalisation : carte pleine largeur, comme Dayness sur l'accueil.
   - 2 réalisations : 2 colonnes, avec la carte compacte de l'accueil (vidéo au-dessus).
5. **Nos autres services** (fond blanc)
   - Pastille « NOS AUTRES SERVICES », H2 « Tout fonctionne ensemble », chapô = `othersIntro`.
   - 3 cartes `getOtherServices(slug)`, chacune un lien vers `/{locale}/{slug}` : pastille bleue avec `card.icon`, `card.eyebrow`, `card.title`, `card.text`, « Découvrir → ».
6. **CTA final** : identique à l'accueil.
7. **Pied de page** : `HomeV2Footer`.

## 5. ✅ Liste de contrôle des icônes (obligatoire)

Sur l'accueil, des pastilles étaient restées vides. Ici, **chaque pastille doit contenir son icône `ServiceIcon`** :

- [ ] hero : les 3 pastilles des cartes (`heroCards[n].icon`) ;
- [ ] hero : l'icône `check` de chaque chip ;
- [ ] hero : l'icône `arrowDown` du bouton « Voir ce que ça change » ;
- [ ] « Ce que ça change » : la pastille de chaque section (`section.icon`) ;
- [ ] « Ce que ça change » : les icônes `x`, `check` et `trend` des 3 étiquettes ;
- [ ] « Ce que ça change » : les 2 flèches `arrowRight` entre les encadrés ;
- [ ] « Nos autres services » : la pastille de chaque carte (`card.icon`) ;
- [ ] CTA final : les 2 tuiles décoratives (bulle et coche).

Avant d'ouvrir la PR, vérifier qu'aucun `<span className="…icon…" />` ne reste vide.

## 6. Responsive

- **Moins de 980 px** : les 3 encadrés d'une section passent en colonne, et les flèches tournent de 90°.
- **Moins de 760 px** :
  - les cartes du hero ne sont plus en position absolue : elles s'empilent, sans rotation, sur toute la largeur (max 420 px) ;
  - tout passe sur 1 colonne ;
  - titres avec `clamp()`.
- Aucun défilement horizontal à 360 px.
- `prefers-reduced-motion` : pas d'animation, et vidéos sans lecture automatique.

## 7. Vérifications avant la PR

- `npm run build` passe.
- Avec le cookie du questionnaire, les 4 pages s'affichent. Sans cookie, elles redirigent vers `/fr/portail` (middleware inchangé).
- `/fr/agents-ia#rendez-vous` et `/fr/crm-automatisation#devis-factures` défilent jusqu'à la bonne carte : les cartes de l'accueil y renvoient.
- Le lien « Réalisations » du menu fonctionne depuis une page service et depuis l'accueil.
- La liste de contrôle des icônes est entièrement cochée.
- Dans la PR : la liste des fichiers modifiés, le lien de preview Vercel, et si possible une capture desktop et une capture mobile d'une page service.
