const db =require('../config/db')

const getAllNotes =(callback)=>{

    db.query('SELECT * FROM notes' ,(callback));
}

const getAllNotesId =(id , callback)=>{
      const sql = 'SELECT * FROM notes WHERE id = ?';
       db.query(sql, [id], callback);
}
const postValue =(callback)=>{
    const sql = 'INSERT INTO notes (title, content) VALUES (?, ?)';
    db.query(sql , callback);

}

module.exports = {getAllNotes , getAllNotesId , postValue}; 