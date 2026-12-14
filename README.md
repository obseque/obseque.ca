# Obsèque

Site portfolio statique d'Obsèque. Il utilise uniquement HTML, CSS et JavaScript natifs et reste déployable sur GitHub Pages. Le domaine `obseque.ca` et la configuration CNAME existante sont conservés.

## Prévisualisation locale

À la racine du dépôt, lancez un serveur statique :

```sh
python3 -m http.server 8000
```

Ouvrez ensuite `http://localhost:8000`. Les pages internes peuvent aussi être ouvertes directement :

- `http://localhost:8000/direction-photo.html`
- `http://localhost:8000/realisation.html`
- `http://localhost:8000/colorisation.html`
- `http://localhost:8000/photo.html`

## Modifier les projets

- **Direction photo :** ajoutez ou modifiez les entrées dans `direction-photo.html`. Chaque film est un article `.text-project`.
- **Réalisation :** modifiez l'ordre et les crédits des `.film-row` dans `realisation.html`. Pour un film avec vidéo, mettez à jour l'URL dans les deux liens et l'adresse de sa vignette existante. Les URL déjà présentes dans le site ont été conservées.
- **Colorisation :** ajoutez les projets non publiés comme `.color-text-project`. Pour un projet publié, copiez un bloc `<article class="color-project released-project">` et associez ses quatre chemins d'images dans `.color-gallery`. La grille est visible par défaut; `portfolio.js` gère l'ouverture des images en lightbox.
- Les crédits de **Salut Dad** apparaissent sur deux pages et doivent être gardés cohérents si vous les modifiez.

Les vignettes de **Réalisation** sont des JPEG locaux dans `thumbnails/`. Les quatre originaux n'ont pas pu être téléchargés depuis cet environnement (DNS YouTube inaccessible); ajoutez les fichiers ci-dessous sans les recadrer, les réenregistrer ou les agrandir :

| Fichier à ajouter | Vignette officielle |
| --- | --- |
| `thumbnails/salut-dad.jpg` | `https://img.youtube.com/vi/VP9nTG6Pu_M/maxresdefault.jpg` |
| `thumbnails/bye-lorem-ipsum.jpg` | `https://img.youtube.com/vi/45ZqfHnofxI/maxresdefault.jpg` |
| `thumbnails/le-chat-ronfle.jpg` | `https://img.youtube.com/vi/EurUbe6ZBEg/maxresdefault.jpg` |
| `thumbnails/memento-mori-calisse.jpg` | `https://img.youtube.com/vi/u28oM7qivUE/maxresdefault.jpg` |

## Modifier les photographies

La séquence explicite se trouve dans `photo.html`, dans la section `.photo-sequence`. Ajoutez, retirez ou déplacez les éléments `<img>` pour changer l'ordre; utilisez les noms de fichiers avec leur casse exacte. Les fichiers actuellement disponibles forment la sélection `Jpeg_1.jpg`, `Jpeg_2.jpg`, `Jpeg_3.jpg`, `Jpeg_6.jpg`, `Jpeg_7.jpg`, `Jpeg_8.jpg`, `Jpeg_9.jpg`, `Jpeg_10.jpg`, `Jpeg_12.jpg`, `Jpeg_13.jpg`, `Jpeg_15.jpg`, `Jpeg_16.jpg`, `Jpeg_18.jpg`, `Jpeg_19.jpg`, `Jpeg_20.jpg`, `Jpeg_21.jpg`, `Jpeg_22.jpg`, `Jpeg_23.jpg`, `Jpeg_24.jpg` et `Jpeg_25.jpg`. L'ordre actuel suit leur numérotation; aucun ordre de curation distinct n'était documenté dans le dépôt.

## Logos, tailles et mise en ligne

- Accueil : `ObsequeLog.png` (logo graphique), `obseque_bottom.png` (logo manuscrit) et `Cat_acceuil.jpg` (photographie).
- Pages internes : `obseque_bottom.png`.
- Les réglages de marges, tailles d'images, espacements et corps typographiques sont centralisés en haut de `styles.css`, dans `:root`. La police existante `"Helvetica Neue", Helvetica, Arial, sans-serif` est conservée.
- Pour proposer le site à la production, prévisualisez la branche de développement, puis faites réviser et fusionner sa pull request vers `main`. Ne changez ni le CNAME ni la configuration du domaine avant cette approbation.

## Informations à compléter

La durée de **Le chat ronfle et tu parles dans ton sommeil** n'a pas pu être vérifiée et reste omise. L'URL de la chaîne YouTube OBSÈQUE n'est pas présente dans le dépôt. Une liste d'ordre photographique autre que la numérotation actuelle n'était pas présente non plus.
