import React from 'react';
import './App.css';
// Import des composants UI utilisés depuis react-bootstrap
import { Navbar, Nav, Container, Row, Col, Card, Carousel, Form, Button } from 'react-bootstrap';

function App() {
  // Données des cartes (titre / texte / image)
  // Astuce: on mappe ce tableau pour générer l'UI de façon déclarative
  const cards = [
    {
      id: 1,
      title: 'Carte 1',
      text: 'Utilisez les composants de React-Bootstrap pour créer rapidement des interfaces réactives.',
      img: 'https://picsum.photos/seed/card1/600/300'
    },
    {
      id: 2,
      title: 'Carte 2',
      text: 'Les grilles et conteneurs facilitent la mise en page responsive (Row/Col/Container).',
      img: 'https://picsum.photos/seed/card2/600/300'
    },
    {
      id: 3,
      title: 'Carte 3',
      text: 'Personnalisez les variantes, les couleurs et les espacements avec les classes Bootstrap.',
      img: 'https://picsum.photos/seed/card3/600/300'
    }
  ];

  // Gestion simple de l'envoi du formulaire (démo)
  // Remplacez par un appel API / envoi d'email / intégration backend selon vos besoins
  const handleSubmit = (e) => {
    e.preventDefault();
    // Démo simple: afficher une alerte. Remplacez par votre logique (API, etc.).
    alert('Message envoyé !');
  };

  return (
    <>
      <div className="App">
        {/* Barre de navigation */}
        <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
          <Container>
            <Navbar.Brand href="#home">Premier Projet</Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="me-auto">
                <Nav.Link href="#home">Accueil</Nav.Link>
                <Nav.Link href="#features">Fonctionnalités</Nav.Link>
                <Nav.Link href="#contact">Contact</Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        {/* Carousel pleine largeur */}
        {/* Container fluid + p-0 pour désactiver les marges/gutters et occuper 100% de la largeur */}
        <Container fluid className="p-0">
          <Carousel>
            <Carousel.Item>
              <img
                className="d-block w-100"
                src="https://picsum.photos/seed/slide1/1600/500"
                alt="Slide 1"
                // object-fit: cover pour garder le ratio et remplir le conteneur sans déformer
                style={{ maxHeight: '500px', objectFit: 'cover' }}
              />
              <Carousel.Caption>
                <h3>Interface réactive</h3>
                <p>Créez des interfaces modernes rapidement avec react-bootstrap.</p>
              </Carousel.Caption>
            </Carousel.Item>
            <Carousel.Item>
              <img
                className="d-block w-100"
                src="https://picsum.photos/seed/slide2/1600/500"
                alt="Slide 2"
                style={{ maxHeight: '500px', objectFit: 'cover' }}
              />
              <Carousel.Caption>
                <h3>Mise en page fluide</h3>
                <p>Utilisez Container, Row et Col pour un layout responsive.</p>
              </Carousel.Caption>
            </Carousel.Item>
            <Carousel.Item>
              <img
                className="d-block w-100"
                src="https://picsum.photos/seed/slide3/1600/500"
                alt="Slide 3"
                style={{ maxHeight: '500px', objectFit: 'cover' }}
              />
              <Carousel.Caption>
                <h3>Composants réutilisables</h3>
                <p>Composez votre UI avec des composants prêts à l’emploi.</p>
              </Carousel.Caption>
            </Carousel.Item>
          </Carousel>
        </Container>

        {/* En-tête de page */}
        <Container className="py-5 text-center">
          <h1 className="display-5 fw-bold">Bienvenue dans votre premier projet React</h1>
          <p className="lead text-muted mb-0">
            Ceci est un exemple simple utilisant react-bootstrap: une barre de navigation, un en-tête et trois cartes.
          </p>
        </Container>

        {/* Cartes */}
        {/* Grille responsive: 3 colonnes à partir de md, 1 colonne sur mobile (xs) */}
        <Container id="features" className="pb-5">
          <Row className="g-4">
            {cards.map((c) => (
              <Col key={c.id} xs={12} md={4}>
                <Card className="h-100 shadow-sm">
                  {/* Image de couverture de la carte */}
                  <Card.Img variant="top" src={c.img} alt={c.title} />
                  <Card.Body>
                    <Card.Title>{c.title}</Card.Title>
                    <Card.Text>{c.text}</Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>

        {/* Formulaire de contact */}
        {/* Exemple basique avec validation HTML5 (required) */}
        <Container id="contact" className="py-5">
          <Row className="justify-content-center">
            <Col xs={12} md={10} lg={8}>
              <h2 className="mb-4 text-center">Contactez-nous</h2>
              <Form onSubmit={handleSubmit}>
                <Row className="g-3">
                  <Col xs={12} md={6}>
                    {/* Champ Nom */}
                    <Form.Group controlId="contactName">
                      <Form.Label>Nom</Form.Label>
                      <Form.Control type="text" placeholder="Votre nom" required />
                    </Form.Group>
                  </Col>
                  <Col xs={12} md={6}>
                    {/* Champ Email */}
                    <Form.Group controlId="contactEmail">
                      <Form.Label>Email</Form.Label>
                      <Form.Control type="email" placeholder="votre@email.com" required />
                    </Form.Group>
                  </Col>
                  <Col xs={12}>
                    {/* Champ Message */}
                    <Form.Group controlId="contactMessage">
                      <Form.Label>Message</Form.Label>
                      <Form.Control as="textarea" rows={5} placeholder="Votre message" required />
                    </Form.Group>
                  </Col>
                  <Col xs={12} className="text-end">
                    {/* Bouton d'envoi */}
                    <Button type="submit" variant="primary">Envoyer</Button>
                  </Col>
                </Row>
              </Form>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
}

export default App;
