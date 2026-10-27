const express=require('express');
const router=express.Router();
const db = require('../config/db');

router.get('/' , (req , res) =>{
     const sql ='SELECT * FROM notes';
     db.query(sql , (err , results)=>{
        if(err){
            res.status(500).send('UNABLE TO GET NOTES')
        }else{
            res.json(results);
        }
     })
});

router.get('/:id', (req, res) => {
  const { id } = req.params;
  db.query('SELECT * FROM notes WHERE id = ?', [id], (err, results) => {
    if (err) {
      console.log(err);
      res.status(500).send('UNABLE TO GET NOTE');
    } else {
      res.json(results);
    }
  });
});

router.post('/' , (req , res)=>{
    const {title , content}=req.body;
    const sql ='INSERT INTO notes (title , content) VALUES (?,?)';
    db.query(sql , [title , content ] , (err, results)=>{
        if (err){
          console.log(err)
          res.status(500).send('FAILED INSERTING NEW NOTES')
        }else{
            res.status(200).send('SUCCESSFULLY INSERTED!')
        }
    })
});

router.put('/:id' , (req , res)=> {
    const { id }=req.params
    const sql='UPDATE notes SET title = ? , content = ? WHERE id = ? ';
    const {title , content}=req.body

    db.query(sql, [title , content , id] , (err , results)=>{
       if (err) {
        console.log(err);
        res.status(500).send('ERROR DELETING NOTE');
       } else if ( results.affectedRows === 0){
             res.status(404).send('NOT FOUND ');
       } else {
        res.status(200).send(`SUCCESSFULLY UPDATED NOTE ${id}`)
       }
    })
});

router.delete('/:id' , (req , res )=>{
    const { id } =req.params
    db.query('DELETE FROM notes WHERE id = ?' , [ id ] , (err , results)=>{
        if (err){
            console.log(err);
            res.status(500).send('unable to delete this user');
        }else if(results.affectedRows === 0){
            res.status(404).send('NOT FOUND DUDE')
        }else {
            res.status(200).send('successfully deleted what u need ')
        }
    })
})
module.exports = router