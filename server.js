const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// Cargar variables de entorno si las tienes, como para las credenciales de la DB
// require('dotenv').config();

const app = express();
const port = 3000; // Puedes usar el puerto que desees
const jwtSecret = 'tu-clave-secreta-muy-fuerte'; // ¡Cambia esto por una clave secreta fuerte y guárdala en una variable de entorno!

// Middleware para permitir CORS (Cross-Origin Resource Sharing)
// Esto permite que tu aplicación de Angular, que corre en un puerto diferente,
// pueda hacer peticiones a este servidor.
app.use(cors());
app.use(express.json());

// Configuración de la conexión a la base de datos MySQL
const db = mysql.createConnection({
    host: 'localhost', // O la IP de tu servidor de base de datos
    user: 'root',      // Tu usuario de MySQL
    password: 'root', // Tu contraseña de MySQL
    database: 'tienda_rock' // El nombre de tu base de datos
});

// Conectar a la base de datos
db.connect(err => {
    if (err) {
        console.error('Error al conectar a la base de datos:', err);
        return;
    }
    console.log('Conexión exitosa a la base de datos MySQL.');
});

// --- Endpoints de la API ---

// Endpoint para el registro de nuevos usuarios
app.post('/api/register', async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'Email y contraseña son requeridos' });
    }

    try {
        // Encriptar la contraseña antes de guardarla en la base de datos
        const hashedPassword = await bcrypt.hash(password, 10);
        const sql = 'INSERT INTO users (email, password) VALUES (?, ?)';
        db.query(sql, [email, hashedPassword], (err, result) => {
            if (err) {
                // Si el email ya existe, el error de MySQL será un ER_DUP_ENTRY
                if (err.code === 'ER_DUP_ENTRY') {
                    return res.status(409).json({ message: 'El email ya está registrado' });
                }
                console.error('Error al registrar usuario:', err);
                return res.status(500).json({ message: 'Error del servidor' });
            }
            res.status(201).json({ message: 'Usuario registrado exitosamente' });
        });
    } catch (error) {
        console.error('Error al encriptar la contraseña:', error);
        res.status(500).json({ message: 'Error del servidor' });
    }
});

// Endpoint para el inicio de sesión
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'Email y contraseña son requeridos' });
    }

    const sql = 'SELECT * FROM users WHERE email = ?';
    db.query(sql, [email], async (err, results) => {
        if (err) {
            console.error('Error en el inicio de sesión:', err);
            return res.status(500).json({ message: 'Error del servidor' });
        }

        // Si no se encuentra el usuario
        if (results.length === 0) {
            return res.status(401).json({ message: 'Email o contraseña incorrectos' });
        }

        const user = results[0];
        // Comparar la contraseña ingresada con la encriptada en la base de datos
        const match = await bcrypt.compare(password, user.password);

        if (!match) {
            return res.status(401).json({ message: 'Email o contraseña incorrectos' });
        }

        // Si la contraseña coincide, crear un token JWT
        const token = jwt.sign({ id: user.id, email: user.email }, jwtSecret, { expiresIn: '1h' });

        res.status(200).json({ token, message: 'Inicio de sesión exitoso' });
    });
});

// Middleware para verificar el token JWT
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // El token viene en el formato "Bearer TOKEN"

    if (token == null) {
        return res.status(401).json({ message: 'No autorizado' }); // Si no hay token, denegar acceso
    }

    jwt.verify(token, jwtSecret, (err, user) => {
        if (err) {
            console.error('Error de verificación de token:', err);
            return res.status(403).json({ message: 'Token inválido' }); // Si el token no es válido, denegar acceso
        }
        req.user = user; // Almacenar la información del usuario en el objeto de la solicitud
        next(); // Continuar con la siguiente función de middleware o la ruta
    });
};

// Endpoint para obtener todos los productos (protegido)
// Solo se puede acceder a esta ruta si se tiene un token válido
app.get('/api/productos', authenticateToken, (req, res) => {
    const sql = 'SELECT * FROM productos'; // Asegúrate de que el nombre de la tabla sea correcto
    db.query(sql, (err, results) => {
        if (err) {
            console.error('Error al obtener los productos:', err);
            res.status(500).send('Error del servidor');
            return;
        }
        res.json(results); // Envía los datos como JSON a tu aplicación Angular
    });
});

// Iniciar el servidor
app.listen(port, () => {
    console.log(`Servidor de Node.js escuchando en http://localhost:${port}`);
});
