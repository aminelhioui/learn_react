# Workshop React – Premier Projet

Application créée avec [Create React App](https://github.com/facebook/create-react-app) et mise en page avec [react-bootstrap](https://react-bootstrap.github.io/).

## Aperçu rapide

- Navbar (entête) avec marque « Premier Projet »
- Carousel pleine largeur avec 3 images (picsum.photos)
- Section d’introduction (titre + texte)
- 3 cartes en grille responsive (images + titres + textes)
- Formulaire de contact (Nom, Email, Message)

## Installation et démarrage

```powershell
cmd /c npm install
cmd /c npm start
```

Tests (mode non interactif):
```powershell
cmd /c "set CI=true && npm test -- --watchAll=false"
```

Build de production:
```powershell
cmd /c npm run build
```

## Utilisation de react-bootstrap

- Dépendances: `react-bootstrap` et `bootstrap`
- Import global du CSS Bootstrap dans `src/index.js`:
	```js
	import 'bootstrap/dist/css/bootstrap.min.css';
	```
- Composants utilisés dans `src/App.js`:
	- Navbar, Nav, Container, Row, Col, Card, Carousel, Form, Button

## Structure de la page

- Navbar sticky-top avec liens vers `#features` (cartes) et `#contact` (formulaire)
- Carousel pleine largeur (conteneur `fluid` + `p-0`) avec images responsives `w-100`
- Section d’intro (Container centré, titre + texte)
- Grille de cartes: 3 colonnes à partir de `md`, 1 colonne sur mobile
- Formulaire de contact avec validation HTML5 (attribut `required`)

## Personnalisation

- Images du Carousel: dans `src/App.js`, modifiez les URLs `https://picsum.photos/seed/slideX/1600/500`
- Images des cartes: modifiez les URLs du tableau `cards`
- Textes, titres et liens de la Navbar: modifiez les valeurs dans `App.js`

## Accessibilité et tests

- Le test cible le lien de marque avec un sélecteur basé sur le rôle ARIA:
	```js
	screen.getByRole('link', { name: /Premier Projet/i })
	```
	Cela évite les collisions lorsque du texte similaire apparaît ailleurs.

---

Ci-dessous, la documentation CRA d’origine:

# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
