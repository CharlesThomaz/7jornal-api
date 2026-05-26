const express = require('express');
const Parser = require('rss-parser');
const cors = require('cors');

const app = express();

app.use(cors());

const parser = new Parser();

app.get('/', (req, res) => {
    res.send('API 7Jornal ONLINE');
});

app.get('/news', async (req, res) => {

    try {

        const q = req.query.q || 'brasil';

        const feed = await parser.parseURL(
            `https://news.google.com/rss/search?q=${q}&hl=pt-BR&gl=BR&ceid=BR:pt-419`
        );

        res.json(feed.items);

    } catch (err) {

        console.log(err);

        res.status(500).json({
            erro: 'Erro ao buscar notícias'
        });

    }

});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log('Servidor rodando');
});