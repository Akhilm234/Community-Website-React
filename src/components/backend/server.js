import express from 'express';
import cors from 'cors';
import users from '../user.js';
import db from '../backend/database.js';

const app = express();
const port = 3000;


app.use(cors());          
app.use(express.json());  


app.get('/api/users', (req, res) => {
  db.query("select * from users",(err,result)=>{
    if (err){
      return res.status(500).send(err);
    }
    res.json(result);
  })
});

app.post('/api/users',(req,res)=>{
  const {name,descr,date,location}=req.body;
  db.query("insert into users (name,descr,date,location) values(?,?,?,?)",[name,descr,date,location],(err,result)=>{
    if(err){
      return res.status(500).send(err);

    }
    res.status(201).json({id:result.insertId,name,descr,date,location});
  })

})

app.put('/api/users/:id',(req,res)=>{
  const {id}=req.params;
  const {name,descr,date,location}=req.body;
  db.query("update users set name=?,descr=?,date=?,location=? where id=?",[name,descr,date,location,id],(err,result)=>{
    if(err){
      res.status(500).send(err);
    }
    res.json({id,name,descr,date,location});
  })
})

app.delete('/api/users/:id',(req,res)=>{
  const {id}=req.params;
  db.query("delete from users where id=?",[id],(err,result)=>{
    if (err){
      res.status(500).send(err);
    }
    res.json(result);
  })
})

app.listen(port, () => {
  console.log(`✅ Server is running on http://localhost:${port}`);
});
