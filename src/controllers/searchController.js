import { extractFilters } from '../services/groqSearchService.js';
import { Product, Store } from '../models/index.js';
import { Op, fn, col, where as sqlWhere } from 'sequelize';

function buildWhereClause(filters) {
  const where = {};

  if (filters.category) {
    where.category = filters.category;
  }

  if (filters.price_max != null) {
    where.price = { [Op.lte]: filters.price_max };
  }

  if (Array.isArray(filters.tags) && filters.tags.length > 0) {
    where[Op.and] = filters.tags.map((tag) =>
      sqlWhere(fn('JSON_CONTAINS', col('Product.tags'), JSON.stringify(tag)), 1)
    );
  }

  return where;
}


export const searchController = async (req, res, next) => {
  try {
    const { query } = req.body;

    if (!query || typeof query !== 'string') {
      return res.status(400).json({ error: 'A non-empty "query" string is required' });
    }

    //Ask Groq to turn the query into filters
    const filters = await extractFilters(query);

    const where = buildWhereClause(filters);

    //Query your MySQL database
    const products = await Product.findAll({
      where,
      include: [{ model: Store, as: 'store' }],
      order: [['price', 'ASC']],
      limit: 20,
    });

    //Return everything (filters + results) for transparency
    return res.json({
      query,
      filters,
      count: products.length,
      products,
    });
  } catch (err) {
    next(err)
  }
}