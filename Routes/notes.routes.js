const router = require("express").Router();
const {allNotes,addNotes} = require("../Controllers/notes.controllers");

router.get('/',allNotes);
router.post('/',addNotes);




module.exports = router;