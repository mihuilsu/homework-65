import express from 'express';
import { isAuthenticated } from '../middleware/isAuthenticated.js';
import Item from '../models/Item.js';

const router = express.Router();

/**
 * GET /data
 * Protected route — requires authentication.
 * Fetches all documents from the "items" collection in MongoDB Atlas
 * and passes them to the data view for rendering.
 */
router.get('/data', isAuthenticated, async (req, res, next) => {
  try {
    // Query all items, sorted by newest first
    const items = await Item.find({}).sort({ createdAt: -1 });
    res.render('data', { items });
  } catch (error) {
    console.error('Error fetching data from MongoDB:', error.message);
    next(error);
  }
});

/**
 * GET /data/:id
 * Protected route — returns a single item by its MongoDB _id.
 */
router.get('/data/:id', isAuthenticated, async (req, res, next) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) {
      return res.status(404).render('error', { message: 'Item not found', status: 404 });
    }
    res.render('item', { item });
  } catch (error) {
    console.error('Error fetching item:', error.message);
    next(error);
  }
});

export default router;
