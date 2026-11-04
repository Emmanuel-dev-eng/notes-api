const db =require('../config/db')


const getNotes =(req , res)=>{
      const sql = 'SELECT * FROM notes '
      db.query(sql , (err , results)=> {
        if(err){
            res.status(500).send('failed getting your request')
        }else{
            res.json(results)
        }
      });
};

const getNotesid = (req , res)=>{
    const { id } =req.params
    const sql='SELECT * FROM notes WHERE id =?' ;
    db.query(sql , [ id ] , (err , results)=>{
        if (err){
            res.status(500).send(`failed getting ${id} from notes`)
        }else if(results.affectedRows === 0){
            res.status(404).send('id not found in any data');
        }else{
            res.json(results)
        }
    });
};

const postValues= (req , res)=>{
    const sql ='INSERT INTO notes ( title , content ) VALUES (?, ?)'
    const {title , content}= req.body;
    db.query(sql , [title, content ] , (err) =>{
        if (err) {
            console.log(err);
            res.status(500).send('failed to insert into notes')
        }else{
            res.status(200).send('successfully inserted into notess')
        }
    });
};

const putNotes =(req , res)=>{
    const { id }=req.params;
    const { title , content}=req.body;
    const sql='UPDATE notes SET title = ? , content = ? WHERE id = ? ';
    db.query(sql , [id, title , content] , (err, results)=>{
       if (err){
        console.log(err)
         res.status(500).send('failed updating this field !!!');
       }else if(results.affectedRows === 0){
        console.log(err)
          res.status(404).send('field not found ');
           
       } else{
        console.log(err)
           res.status(200).send('successfully updated this field ');
       }

    });
};

const deleteNote=(req , res)=>{
    const sql ='DELETE * from notes WHERE id = ?'
    const { id }=res.params;
    db.query(sql , [ id ] , (err)=>{
        if (err){
            res.status(500).send('failed deletng field!!!')
        }else{
            res.status(200).send('field successfully deleted .')
        };
    })
}

module.exports ={ getNotes ,getNotesid, postValues , putNotes ,deleteNote};  