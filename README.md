# Portfolio — Hibat Allah Fatima Ezzahra

Portfolio bilingue (français / anglais) en HTML / CSS / JavaScript, sans framework ni build.
Design sombre par défaut (mode clair inclus), responsive du mobile au grand écran,
animations au défilement et CV web imprimable.

**En ligne :** <https://hibat-allah-fatima-ezzahra.netlify.app/>

## Aperçu

- **Hero** : portrait, disponibilité stage PFE (2 mois, Rabat / Casablanca, avril 2027), CV téléchargeable
- **À propos** : parcours et chiffres clés
- **Compétences** : langages, front-end, back-end, bases de données, IoT, outils
- **Expérience** : stage NOMAC (NOOR III) et vie associative
- **Projets** : gestion IN/OUT, TaskFlow, SIF — avec rôle, durée et statut
- **Formation** : DUT CDL, Bac, certifications, langues
- **Contact** : formulaire mailto, copie de l'email, WhatsApp, vCard, GitHub, LinkedIn
- **CV web** : page imprimable A4 (`cv.html` / `en/cv.html`) + PDF téléchargeable

## Structure

```
Portfolio_HibatAllah/
├── index.html                  # portfolio FR
├── cv.html                     # CV web FR (impression A4)
├── en/
│   ├── index.html              # portfolio EN
│   └── cv.html                 # CV web EN
├── css/
│   ├── style.css               # thème, mise en page, responsive
│   └── cv.css                  # styles écran + impression du CV
├── js/
│   └── main.js                 # thème, menu, animations, compteurs, formulaire
├── assets/
│   ├── CV_Hibat_Allah_Fatima_Ezzahra.pdf
│   ├── photo.jpg               # portrait 720 × 900
│   ├── og-image.jpg            # image de partage 1200 × 630
│   └── hibat-allah.vcf         # contact prêt à importer
├── robots.txt
├── sitemap.xml                 # 4 URLs (FR, EN, CV FR, CV EN)
├── netlify.toml                # publication statique + en-têtes
└── DEPLOY.md                   # guide de mise en ligne
```

## Ouvrir le site

Double-cliquer sur `index.html`, ou lancer un petit serveur local :

```bash
python -m http.server 5500
```

puis ouvrir <http://localhost:5500>.

## Personnaliser

- **Textes, projets, liens** : dans `index.html` et `en/index.html` (contenu miroir).
- **Couleurs et polices** : variables `:root` en haut de `css/style.css`
  (`--accent`, `--accent-2`, `--bg`, `--gradient`…).
- **CV** : remplacer le fichier dans `assets/` en gardant le même nom,
  ou modifier les liens `download` dans les pages.
- **Photo** : remplacer `assets/photo.jpg` par un portrait au format 4:5
  (720 × 900 px recommandé).
- **Rôles animés** : attribut `data-roles` (séparé par `|`) sur `#roleText`.
- **Thème par défaut** : `data-theme="dark"` sur la balise `<html>`
  (ou `"light"`). Le choix du visiteur est mémorisé (`portfolio-theme`).

## Fonctionnement du formulaire

Le formulaire de contact n'envoie rien à un serveur : il ouvre la messagerie du
visiteur avec un email prérempli (`mailto:`). Cela fonctionne sans backend, sans
compte tiers et sans collecte de données. Le bouton « Copier l'email » et le lien
WhatsApp offrent deux alternatives immédiates.

## Mettre en ligne (gratuit)

Voir `DEPLOY.md` pour le détail (GitHub Pages, Netlify, Vercel) et la note sur
l'URL absolue de l'image Open Graph.

## Notes

- Les polices (Sora, Inter, JetBrains Mono) viennent de Google Fonts ;
  hors ligne, le site retombe proprement sur les polices système.
- Aucune dépendance, aucun tracking, aucun cookie.
- Le PDF du CV est la version française ; les pages `cv.html` servent de version
  web bilingue et d'impression.
