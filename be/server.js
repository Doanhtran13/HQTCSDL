const express = require('express');
const sql = require('mssql');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json()); 

const config = {
    user: 'sa',
    password: '123456', 
    server: 'localhost', 
    database: 'ClothShopDB',
    options: {
        instanceName: 'SQLEXPRESS',
        encrypt: true,
        trustServerCertificate: true
    }
};


app.get('/api/products', async (req, res) => {
    try {
        let pool = await sql.connect(config);
        let result = await pool.request().query(''); 
        res.json(result.recordset);
    } catch (err) {
        res.status(500).send("Lỗi kết nối CSDL: " + err.message);
    }
});

app.post('/api/query', async (req, res) => {
    const { sqlQuery } = req.body; 

    const cleanQuery = sqlQuery.trim().toLowerCase();
    if (!cleanQuery.startsWith('select')) {
        return res.status(400).send("Chỉ cho phép lệnh SELECT để đảm bảo an toàn.");
    }

    const forbiddenWords = ['drop', 'delete', 'update', 'insert', 'truncate', 'alter'];
    const containsForbidden = forbiddenWords.some(word => cleanQuery.includes(word));

    if (containsForbidden) {
        return res.status(403).send("Lỗi bảo mật: Câu lệnh chứa từ khóa bị cấm!");
    }

    try {
        let pool = await sql.connect(config);
        let result = await pool.request().query(sqlQuery); 
        res.json(result.recordset); 
    } catch (err) {
        res.status(500).send("Lỗi thực thi SQL: " + err.message);
    }
});

app.listen(5000, () => {
    console.log("Database chạy thành công")
});