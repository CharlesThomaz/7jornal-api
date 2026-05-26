const express = require('express');
const Parser = require('rss-parser');
const cors = require('cors');

const app = express();
const parser = new Parser();

app.use(cors());

app.get('/news', async (req, res) => {

    try {

        const feed = await parser.parseURL(
          'https://news.google.com/rss?hl=pt-BR&gl=BR&ceid=BR:pt-419'
        );

        res.json(feed.items);

    } catch (err) {

        res.status(500).json({
            error: 'Erro ao buscar RSS'
        });

    }

});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});
