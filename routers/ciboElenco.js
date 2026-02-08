const express = require('express')
const router = express.Router();

router.get('/', function (req, res) {
    res.send('Lista dei cibi');
});
// show
router.get('/:id', function (req, res) {
    res.send('Dettagli del cibo ' + req.params.id);
});
// store
router.post('/', function (req, res) {
    res.send('Creazione nuovo cibo');
});
// update
router.put('/:id', function (req, res) {
    res.send('Modifica integrale del cibo ' + req.params.id);
});
// modify
router.patch('/:id', function (req, res) {
    res.send('Modifica parziale del cibo ' + req.params.id);
});
// destroy
router.delete('/:id', function (req, res) {
    res.send('Eliminazione del cibo ' + req.params.id);
});


module.exports = router;