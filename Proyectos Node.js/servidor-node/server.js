const express = require('express');
const app = express();
const PORT = 3000;

// Ruta principal
app.get('/', (req, res) => {
    res.send(`
        <html>
            <head>
                <title>Servidor Node.js</title>
            </head>
            <body>
                <h1>Servidor Node.js funcionando 🚀</h1>
                <p>Hola Mundo :), tu servidor está activo.</p>
            </body>
        </html>
    `);
});

// Levantar servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});