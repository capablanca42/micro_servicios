const express = require('express');
const axios = require('axios');
const app = express();
const PORT = 3002;

app.get('/reporte/final', async (req, res) => {
    try {
        // Llamamos al microservicio de docentes (Puerto 3001)
        const respuesta = await axios.get('http://localhost:3001/docentes');
        const listaDocentes = respuesta.data;

        // Diseño unificado y elegante
        let html = `
            <html>
                <head>
                    <title>Reporte Consolidado</title>
                    <style>
                        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f0f2f5; padding: 40px; }
                        .container { background: white; padding: 30px; border-radius: 15px; box-shadow: 0 10px 30px rgba(0,0,0,0.1); max-width: 800px; margin: auto; }
                        h1 { color: #1a73e8; border-bottom: 3px solid #1a73e8; padding-bottom: 10px; }
                        table { width: 100%; border-collapse: collapse; margin-top: 20px; }
                        th { background-color: #1a73e8; color: white; padding: 15px; text-align: left; }
                        td { padding: 15px; border-bottom: 1px solid #eee; color: #333; }
                        tr:hover { background-color: #f8f9fa; }
                        .info { margin-top: 20px; font-size: 0.9em; color: #666; }
                        .badge { background: #e8f0fe; color: #1a73e8; padding: 5px 10px; border-radius: 5px; font-weight: bold; }
                    </style>
                </head>
                <body>
                    <div class="container">
                        <h1>Reporte Académico Final</h1>
                        <p><strong>Estudiante:</strong> Jandry Steven Zambrano</p>
                        <p><strong>Estado del Sistema:</strong> <span class="badge">Conectado a MongoDB</span></p>
                        <table>
                            <tr>
                                <th>Nombre del Docente</th>
                                <th>Materia / Cátedra</th>
                            </tr>
                            ${listaDocentes.map(d => `
                                <tr>
                                    <td>${d.nombre}</td>
                                    <td>${d.materia}</td>
                                </tr>
                            `).join('')}
                        </table>
                        <div class="info">
                            <p>Datos recuperados en tiempo real desde el Microservicio de Docentes (Puerto 3001).</p>
                        </div>
                    </div>
                </body>
            </html>
        `;
        res.send(html);
    } catch (error) {
        res.status(500).send("<h1>Error: No se pudo conectar con el microservicio de Docentes. Asegúrate de que el puerto 3001 esté encendido.</h1>");
    }
});

app.listen(PORT, () => console.log(`🚀 Reporte Final listo en http://localhost:${PORT}/reporte/final`));