const express = require('express');
const mongoose = require('mongoose');
const app = express();
const PORT = 3001;

// 1. CONEXIÓN A MONGODB
mongoose.connect('mongodb://localhost:27017/academia_jandry')
  .then(() => {
      console.log("✅ ¡Éxito! VS Code y MongoDB están unificados");
      insertarDatosDePrueba(); 
  })
  .catch(err => console.error("❌ Error al unificar:", err));

// 2. MODELO
const Docente = mongoose.model('Docente', { 
    nombre: String, 
    materia: String 
});

// 3. FUNCIÓN DE DATOS INICIALES
async function insertarDatosDePrueba() {
    const conteo = await Docente.countDocuments();
    if (conteo === 0) {
        await Docente.insertMany([
            { nombre: "Jean Piere valencia", materia: "Matemáticas" },
            { nombre: "Jonathan Garcia", materia: "Programación" },
            { nombre: "Saul campos", materia: "Base de Datos" },
            { nombre: "Farit Reasco", materia: "Cloud Computing" },
            { nombre: "Axel Angulo", materia: "Análisis de Sistemas" },
            { nombre: "Andres Santillan", materia: "Arquitectura Empresarial" },
            { nombre: "Jandry Zambrano", materia: "Desarrollo Web" },
            { nombre: "Carlos Herrera", materia: "Emprendimiento" }
        ]);
        console.log("📝 Datos guardados permanentemente en MongoDB");
    }
}

// 4. RUTA ÚNICA (Corregida)
app.get('/docentes', async (req, res) => {
    try {
        const listaDocentes = await Docente.find(); // Buscamos en la BDD real
        
        // Si la petición viene de Axios (Microservicio de Reportes puerto 3002)
        if (req.headers['user-agent'] && req.headers['user-agent'].includes('axios')) {
            return res.json(listaDocentes);
        }
        
        // Diseño HTML para ver en el navegador
        let html = `
            <html>
                <head><title>Microservicio Docentes</title></head>
                <body style="font-family:sans-serif; padding:40px; background:#e8f5e9;">
                    <div style="background:white; padding:20px; border-radius:10px; border-left:5px solid #2e7d32; box-shadow:0 2px 5px rgba(0,0,0,0.1);">
                        <h1 style="color:#2e7d32;">Base de Datos de Docentes (Puerto 3001)</h1>
                        <ul>
                            ${listaDocentes.map(d => `<li><strong>${d.nombre}</strong> - ${d.materia}</li>`).join('')}
                        </ul>
                        <p style="color:gray; font-size:0.8em;">Cargado desde MongoDB local</p>
                    </div>
                </body>
            </html>`;
        res.send(html); 
    } catch (error) {
        res.status(500).send("Error en la base de datos");
    }
});

app.listen(PORT, () => console.log(`🚀 Microservicio corriendo en http://localhost:${PORT}`));