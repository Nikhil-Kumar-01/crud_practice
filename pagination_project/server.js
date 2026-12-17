const express = require('express');
const db = require('./db');

const app = express();

app.use(express.json());

// GET ALL STUDENTS WITH PAGINATION
app.get('/students', (req, res) => {

    // Get page and limit from URL
    let page = Number(req.query.page) || 1;
    let limit = Number(req.query.limit) || 5;

    // Validation
    if (!Number.isInteger(page) || page < 1 ||
        !Number.isInteger(limit) || limit < 1 || limit > 100) {
        return res.status(400).json({
            message: 'Invalid page or limit'
        });
    }

    // Pagination formula
    let offset = (page - 1) * limit;

    // Count total students
    db.query(
        'SELECT COUNT(*) AS total FROM students',
        (err, countResult) => {

            if (err) {
                return res.status(500).json(err);
            }

            let totalStudents = countResult[0].total;

            // Calculate total pages
            let totalPages = Math.ceil(totalStudents / limit);

            // Get students according to page
            db.query(
                'SELECT * FROM students ORDER BY id ASC LIMIT ? OFFSET ?',
                [limit, offset],
                (err, data) => {

                    if (err) {
                        return res.status(500).json(err);
                    }

                    // Send response
                    res.status(200).json({
                        message: 'Students fetched successfully',
                        currentPage: page,
                        limit: limit,
                        totalStudents: totalStudents,
                        totalPages: totalPages,
                        data: data
                    });

                }
            );

        }
    );

});

// Start server
app.listen(3000, () => {
    console.log('Server running on port 3000');
});