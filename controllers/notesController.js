const db = require('../config/db');

const getNotes = (req, res) => {
  const sql = 'SELECT * FROM notes';
  db.query(sql, (err, results) => {
    if (err) {
      console.log(err);
      res.status(500).send('failed getting your request');
    } else {
      res.json(results);
    }
  });
};

const getNotesid = (req, res) => {
  const { id } = req.params;
  const sql = 'SELECT * FROM notes WHERE id = ?';
  db.query(sql, [id], (err, results) => {
    if (err) {
      console.log(err);
      res.status(500).send(`failed getting ${id} from notes`);
    } else if (results.length === 0) {
      res.status(404).send('id not found in any data');
    } else {
      res.json(results);
    }
  });
};

const postValues = (req, res) => {
  const { title, content } = req.body || {};
  if (!title?.trim() || !content?.trim()) {
    return res.status(400).send('Title and content are required');
}
  const sql = 'INSERT INTO notes (title, content) VALUES (?, ?)';
  db.query(sql, [title, content], (err) => {
    if (err) {
      console.log(err);
      res.status(500).send('failed to insert into notes');
    } else {
      res.status(200).send('successfully inserted into notes');
    }
  });
};

const putNotes = (req, res) => {
  const { id } = req.params;
  const { title, content } = req.body || {};
  if (!title || !content) {
    return res.status(400).send('Title and content are required');
  }
  const sql = 'UPDATE notes SET title = ?, content = ? WHERE id = ?';
  db.query(sql, [title, content, id], (err, results) => {
    if (err) {
      console.log(err);
      res.status(500).send('failed updating this field');
    } else if (results.affectedRows === 0) {
      res.status(404).send('field not found');
    } else {
      res.status(200).send('successfully updated this field');
    }
  });
};

const deleteNote = (req, res) => {
  const { id } = req.params;
  const sql = 'DELETE FROM notes WHERE id = ?';
  db.query(sql, [id], (err, results) => {
    if (err) {
      console.log(err);
      res.status(500).send('failed deleting field');
    } else if (results.affectedRows === 0) {
      res.status(404).send('field not found');
    } else {
      res.status(200).send('field successfully deleted');
    }
  });
};

const countNotes = (req, res) =>{
     const sql ='SELECT COUNT(*) AS total from notes'
     db.query(sql, (err, results)=>{
      if(err){
        res.status(500).send('Failed fetching All')
      }else{
        res.json(results[0]) 
       }
     })
}

module.exports = { getNotes, getNotesid, postValues, putNotes, deleteNote, countNotes };