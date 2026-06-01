// On importe Express
const express = require('express');

// On crée l'application
const app = express();
const PORT = 5000;

// Middleware : pour lire le JSON qu'on reçoit
app.use(express.json());

// Notre "base de données" simulée (un simple tableau)
let articles = [
    { id: 1, titre: "Premier article", contenu: "Bonjour le monde !" },
    { id: 2, titre: "Deuxième article", contenu: "Node.js c'est cool !" }
];

// Route GET : récupérer tous les articles
app.get('/api/articles', (req, res) => {
    res.status(200).json(articles);
});

// Route POST : ajouter un nouvel article
app.post('/api/articles', (req, res) => {
    const nouvelArticle = req.body;
    articles.push(nouvelArticle);
    res.status(201).json({ message: "Article ajouté avec succès !", article: nouvelArticle });
});

// Lancer le serveur
app.listen(PORT, () => {
    console.log(`Serveur lancé sur http://localhost:${PORT}`);
});
