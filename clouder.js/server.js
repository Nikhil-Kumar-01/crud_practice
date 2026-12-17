const express = require('express');
const mysql = require('mysql2');
const multer = require('multer');
const dotenv = require('dotenv');
const path = require('path');
const cloudinary = require('cloudinary').v2;

dotenv.config({
    path: path.join(__dirname, '.env')
});

const app = express();
app.use(express.json());

// MySQL Connection
const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: 3306,
    allowPublicKeyRetrieval: true
});

db.connect((err) => {
    if (err) {
        console.log(err);
    } else {
        console.log('Database Connected');
    }
});

// Cloudinary Configuration
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});

// Multer Configuration
const upload = multer({
    storage: multer.memoryStorage()
});

// Upload Image to Cloudinary
function uploadImage(file) {
    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
            { folder: 'students' },
            (error, result) => {
                if (error) reject(error);
                else resolve(result);
            }
        );

        stream.end(file.buffer);
    });
}

// CREATE Student + Image
app.post('/students', upload.single('image'), async (req, res) => {
    try {
        const { name, email, age } = req.body;

        if (!req.file) {
            return res.status(400).json({ message: 'Image is required' });
        }

        const result = await uploadImage(req.file);

        const sql = `INSERT INTO students
        (name, email, age, image_url, public_id)
        VALUES (?, ?, ?, ?, ?)`;

        db.query(sql,
            [name, email, age, result.secure_url, result.public_id],
            (err, data) => {
                if (err) {
                    return res.status(500).json(err);
                }

                res.json({
                    message: 'Student Added Successfully',
                    id: data.insertId,
                    image: result.secure_url
                });
            }
        );

    } catch (error) {
        res.status(500).json(error.message);
    }
});

// READ All Students
app.get('/students', (req, res) => {
    db.query(
        // OLD QUERY: All students show hote the
        // 'SELECT * FROM students',

        // NEW QUERY: Deleted students show nahi honge
        `SELECT * FROM students
         WHERE status != 'deleted'`,
        (err, data) => {
            if (err) return res.status(500).json(err);

            res.json(data);
        }
    );
});

// READ Single Student
app.get('/students/:id', (req, res) => {
    db.query(
        'SELECT * FROM students WHERE id = ?',
        [req.params.id],
        (err, data) => {
            if (err) return res.status(500).json(err);

            if (data.length === 0) {
                return res.status(404).json({ message: 'Student not found' });
            }

            res.json(data[0]);
        }
    );
});

// UPDATE Student + Optional Image
app.put('/students/:id', upload.single('image'), async (req, res) => {
    try {
        const { name, email, age } = req.body;

        db.query(
            'SELECT * FROM students WHERE id = ?',
            [req.params.id],
            async (err, data) => {
                if (err) return res.status(500).json(err);

                if (data.length === 0) {
                    return res.status(404).json({ message: 'Student not found' });
                }

                const oldStudent = data[0];
                let imageUrl = oldStudent.image_url;
                let publicId = oldStudent.public_id;

                if (req.file) {
                    const result = await uploadImage(req.file);
                    imageUrl = result.secure_url;
                    publicId = result.public_id;
                }

                const sql = `UPDATE students SET
                name = ?, email = ?, age = ?,
                image_url = ?, public_id = ?
                WHERE id = ?`;

                db.query(sql,
                    [
                        name || oldStudent.name,
                        email || oldStudent.email,
                        age || oldStudent.age,
                        imageUrl,
                        publicId,
                        req.params.id
                    ],
                    async (err) => {
                        if (err) return res.status(500).json(err);

                        if (req.file && oldStudent.public_id) {
                            await cloudinary.uploader.destroy(oldStudent.public_id);
                        }

                        res.json({ message: 'Student Updated Successfully' });
                    }
                );
            }
        );

    } catch (error) {
        res.status(500).json(error.message);
    }
});

// DELETE Student + Cloudinary Image
app.delete('/students/:id', (req, res) => {
    db.query(
        'SELECT * FROM students WHERE id = ?',
        [req.params.id],
        async (err, data) => {
            if (err) return res.status(500).json(err);

            if (data.length === 0) {
                return res.status(404).json({ message: 'Student not found' });
            }

            try {
                const student = data[0];

                if (student.public_id) {
                    await cloudinary.uploader.destroy(student.public_id);
                }

                db.query(
                    // 'DELETE FROM students WHERE id = ?',
                    `UPDATE students
                     SET deleted_at = CURRENT_TIMESTAMP,
                         status = 'deleted'
                     WHERE id = ?`,
                    [req.params.id],
                    (err) => {
                        if (err) return res.status(500).json(err);

                        res.json({
                            message: 'Student and Image Deleted Successfully'
                        });
                    }
                );

            } catch (error) {
                res.status(500).json(error.message);
            }
        }
    );
});

// Server
app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
});