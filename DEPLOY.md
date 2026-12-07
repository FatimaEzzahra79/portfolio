# Mise en ligne — Portfolio Hibat Allah

**Site en ligne :** <https://hibat-allah-fatima-ezzahra.netlify.app/>

Le site est 100 % statique : aucun build, aucune dépendance à installer.
Il suffit de publier le dossier `Portfolio_HibatAllah/` tel quel.

---

## 1. Netlify Drop (le plus rapide, ~2 minutes)

1. Ouvrir <https://app.netlify.com/drop>.
2. Glisser le dossier `Portfolio_HibatAllah` dans la zone de dépôt.
3. Netlify donne une URL du type `https://nom-aleatoire.netlify.app`.
4. Optionnel : **Site settings → Change site name** pour obtenir
   `https://hibat-allah.netlify.app`.

Aucune commande, aucun compte obligatoire au départ (un compte gratuit permet
ensuite de renommer et de garder le site).

## 2. GitHub + Netlify (recommandé : mises à jour en une commande)

Le dossier est déjà prêt : dépôt Git initialisé, `.gitignore` et `netlify.toml`
fournis (en-têtes de sécurité + cache des médias).

1. Créer un dépôt **vide** sur <https://github.com/new> (ex. `portfolio`),
   sans README ni .gitignore (ils existent déjà ici).
2. Dans ce dossier :

   ```bash
   git remote add origin https://github.com/<utilisateur>/portfolio.git
   git push -u origin main
   ```

3. Sur <https://app.netlify.com> : **Add new site → Import an existing project
   → GitHub**, choisir le dépôt, puis **Deploy**. Netlify lit `netlify.toml`
   (build vide, publication à la racine), rien d'autre à régler.
4. Mises à jour ensuite :

   ```bash
   git add .
   git commit -m "maj CV"
   git push
   ```

   Netlify redéploie tout seul en quelques secondes.

## 3. Vercel

1. Créer un compte sur <https://vercel.com>.
2. **Add New → Project → Deploy** sans dépôt, ou importer un dépôt GitHub.
3. Framework preset : **Other** · Build command : *(vide)* · Output directory : `.`
4. Déployer.

## 4. GitHub Pages

```bash
cd Portfolio_HibatAllah
git remote add origin https://github.com/<utilisateur>/<depot>.git
git push -u origin main
```

Puis dans le dépôt : **Settings → Pages → Source : Deploy from a branch →
Branch : `main` / root → Save**.

URL : `https://<utilisateur>.github.io/<depot>/`

---

## Après la mise en ligne — à faire une fois

1. **URL absolue pour le partage (fait ✅)**
   Les balises `og:image` / `twitter:image`, `og:url`, `<link rel="canonical">`
   et les `hreflang` utilisent déjà l'URL finale
   `https://hibat-allah-fatima-ezzahra.netlify.app`.
   Si le domaine change (domaine perso, renommage Netlify), remplacer cette
   chaîne partout :

   ```bash
   # vérifier qu'il ne reste aucune ancienne URL
   grep -rn "netlify.app" *.html en/*.html robots.txt sitemap.xml
   ```

2. **Tester le partage**
   - LinkedIn : <https://www.linkedin.com/post-inspector/>
   - WhatsApp : envoyer le lien à soi-même
   - Aperçu général : <https://www.opengraph.xyz/>

3. **Ajouter le lien sur le profil**
   - LinkedIn → section *Coordonnées* → *Site web*
   - GitHub → *Profile → Website*
   - CV PDF → remplacer la ligne portfolio par l'URL finale

4. **Vérifier les liens**
   - `https://VOTRE-DOMAINE/` (FR)
   - `https://VOTRE-DOMAINE/en/` (EN)
   - `https://VOTRE-DOMAINE/cv.html`
   - `https://VOTRE-DOMAINE/en/cv.html`
   - PDF : `https://VOTRE-DOMAINE/assets/CV_Hibat_Allah_Fatima_Ezzahra.pdf`

---

## Domaine personnalisé (optionnel)

Un domaine `.com` coûte environ 10–15 €/an. Un sous-domaine gratuit
(`hibat-allah.netlify.app`) suffit largement pour une candidature de stage.

Si un domaine est acheté :

- **Netlify** : Domain settings → Add custom domain → suivre les instructions DNS.
- **Vercel** : Settings → Domains → Add.
- **GitHub Pages** : Settings → Pages → Custom domain (+ fichier `CNAME`).

---

## Notes

- Le formulaire de contact utilise `mailto:` : il ouvre la messagerie du
  visiteur. Aucun backend, aucun service tiers, aucune donnée collectée.
- Le bouton « Télécharger le CV » pointe vers le PDF réel
  (`assets/CV_Hibat_Allah_Fatima_Ezzahra.pdf`).
- La page `cv.html` permet aussi d'imprimer / enregistrer le CV en PDF depuis
  le navigateur (bouton en haut de page, mise en page A4).
- Pour modifier le contenu, éditer `index.html` puis répliquer dans
  `en/index.html` (les deux versions sont des fichiers séparés).
