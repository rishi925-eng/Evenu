const express = require('express');
const router = express.Router();
const listingController = require('../controllers/listingController');
const { authMiddleware } = require('../middleware/authMiddleware');

router.get('/', listingController.getAllListings);
router.get('/search', listingController.searchListings);
router.get('/my-listings', authMiddleware, listingController.getMyListings);
router.get('/:id', listingController.getListingById);
router.post('/', authMiddleware, listingController.createListing);
router.put('/:id', authMiddleware, listingController.updateListing);
router.delete('/:id', authMiddleware, listingController.deleteListing);

module.exports = router;
