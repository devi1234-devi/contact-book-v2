const express=require("express");
const mysql=require("mysql2");
const cors=require("cors");
const bodyParser=require("body-parser");

const app=express();
app.use(cors());
app.use(bodyParser.json());
const db=mysql.createConnection({host: "localhost",user:"root",password:"ANU55**s",database:"contactbook"});

db.connect((error)=>{
    if(error){
        console.error("DB connection failed", error);
        process.exit(1);
    }
    console.log("DB connection successful");
});

app.post("/contacts", (req, res) => {
    const { name, email, phone } = req.body;
    db.query("INSERT INTO contacts (name, email, phone) VALUES (?, ?, ?)", [name, email, phone], (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ id: result.insertId, name, email, phone });
    });
  });

  app.get("/contacts", (req, res) => {
    const page = parseInt(req.query.page) || 1;
    const limit = 10;
    const offset = (page - 1) * limit;
  
    db.query("SELECT * FROM contacts ORDER BY id DESC LIMIT ? OFFSET ?", [limit, offset], (err, rows) => {
      if (err) return res.status(500).json({ error: err });
      res.json(rows);
    });
  });
  
  app.delete("/contacts/:id", (req, res) => {
    const { id } = req.params;
    db.query("DELETE FROM contacts WHERE id = ?", [id], (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ success: true });
    });
  });
  
  const PORT = 8080;
  app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));