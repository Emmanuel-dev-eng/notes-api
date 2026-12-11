const db =require('../config/db')

const getAllNotes =(callback)=>{

    db.query('SELECT * FROM notes' ,(callback));
}

const getAllNotesId =(id , callback)=>{
      const sql = 'SELECT * FROM notes WHERE id = ?';
       db.query(sql, [id], callback);
}
const postValue =(title, content, callback)=>{
    const sql = 'INSERT INTO notes (title, content) VALUES (?, ?)';
    db.query(sql ,[title, content] ,callback);

}
const putNote =(id, title, content,  callback)=>{
      const sql = 'UPDATE notes SET title = ?, content = ? WHERE id = ?';
    db.query(sql,[id, title, content],callback);
}
const deleteaNote=(id , callback)=>{
      const sql = 'DELETE FROM notes WHERE id = ?';
    db.query(sql, [id] , callback);
}



module.exports = {getAllNotes , getAllNotesId , postValue , putNote, deleteaNote}; 