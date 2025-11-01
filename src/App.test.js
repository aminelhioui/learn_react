import { render, screen } from '@testing-library/react';
import App from './App';

test('affiche la barre de navigation avec la marque', () => {
  render(<App />);
  // On cible spécifiquement le lien de marque de la Navbar via son rôle et son nom accessible
  // (plus robuste que getByText, qui pourrait retourner plusieurs éléments contenant le texte)
  const brandLink = screen.getByRole('link', { name: /Premier Projet/i });
  expect(brandLink).toBeInTheDocument();
});
