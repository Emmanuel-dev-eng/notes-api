const express=require('express');
const router=express.Router();
const db = require('../config/db');
const { 
    
    getNotes, 
    getNotesid,
    postValues 
    ,putNotes ,
    deleteNote,
    countNotes
    
    } = require('../controllers/notesController');

router.get('/', getNotes);

 router.get('/count' , countNotes)

router.get('/:id', getNotesid);

router.post('/' , postValues);

router.put('/:id' ,  putNotes)

router.delete('/:id' , deleteNote ) 
  
module.exports = router  