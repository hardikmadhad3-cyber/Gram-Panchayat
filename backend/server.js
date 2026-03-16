const express = require('express');
const cors = require('cors');
const sql = require('mssql');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// SQL Connection Config
const dbConfig = {
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    server: process.env.DB_SERVER,
    database: process.env.DB_NAME,
    options: {
        encrypt: false, // true if using Azure
        trustServerCertificate: true
    }
};

// API Route to get Staff Attendance from SQL Server
app.get('/api/staff-attendance', async (req, res) => {
    try {
        await sql.connect(dbConfig);
        const result = await sql.query(`
            SELECT EmployeeInitials, EmployeeName, Designation, TimeIn, LocationStatus, StatusType 
            FROM StaffAttendance
        `);
        res.json(result.recordset);
    } catch (err) {
        console.error("Database error:", err);
        res.status(500).json({ error: "Failed to fetch data" });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend API running on port ${PORT}`));