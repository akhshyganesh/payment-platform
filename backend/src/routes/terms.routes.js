const express = require('express');
const termsController = require('../controllers/terms.controller');
const { protect, restrictTo } = require('../middlewares/auth');

const router = express.Router();

// Public route to get active terms
router.get('/active', termsController.getActiveTerms);

// All other routes require authentication
router.use(protect);

router.get('/', termsController.getAllTerms);
router.get('/:id', termsController.getTermsById);

// Only admin can create, update, delete terms
router.use(restrictTo('admin'));
router.post('/', termsController.createTerms);
router.patch('/:id', termsController.updateTerms);
router.delete('/:id', termsController.deleteTerms);

module.exports = router;
