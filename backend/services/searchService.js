const { Client } = require('@elastic/elasticsearch');
const Home = require('../models/Home');

// Initialize Elasticsearch client
const esClient = process.env.ELASTICSEARCH_URL
  ? new Client({ node: process.env.ELASTICSEARCH_URL })
  : null;

const INDEX_NAME = 'listings';

// Initialize index
const initializeIndex = async () => {
  if (!esClient) {
    console.warn('Elasticsearch not configured');
    return;
  }

  try {
    const indexExists = await esClient.indices.exists({ index: INDEX_NAME });
    
    if (!indexExists) {
      await esClient.indices.create({
        index: INDEX_NAME,
        body: {
          mappings: {
            properties: {
              title: { type: 'text', analyzer: 'standard' },
              description: { type: 'text', analyzer: 'standard' },
              location: { type: 'geo_point' },
              city: { type: 'keyword' },
              state: { type: 'keyword' },
              country: { type: 'keyword' },
              spaceType: { type: 'keyword' },
              amenities: { type: 'keyword' },
              capacity: { type: 'integer' },
              pricePerDay: { type: 'float' },
              rating: { type: 'float' },
              reviewCount: { type: 'integer' },
              isAvailable: { type: 'boolean' },
              hostId: { type: 'keyword' },
              createdAt: { type: 'date' }
            }
          }
        }
      });
      console.log('Elasticsearch index created');
    }
  } catch (error) {
    console.error('Initialize Elasticsearch index error:', error);
  }
};

// Index listing
const indexListing = async (listing) => {
  if (!esClient) return null;

  try {
    const document = {
      id: listing._id.toString(),
      title: listing.title,
      description: listing.description,
      location: {
        lat: listing.location?.coordinates?.[1],
        lon: listing.location?.coordinates?.[0]
      },
      city: listing.address?.city,
      state: listing.address?.state,
      country: listing.address?.country,
      spaceType: listing.spaceType,
      amenities: listing.amenities || [],
      capacity: listing.capacity,
      pricePerDay: listing.pricing?.basePrice,
      rating: listing.rating || 0,
      reviewCount: listing.reviewCount || 0,
      isAvailable: listing.isAvailable !== false,
      hostId: listing.hostId?.toString(),
      createdAt: listing.createdAt
    };

    await esClient.index({
      index: INDEX_NAME,
      id: listing._id.toString(),
      body: document
    });

    return document;
  } catch (error) {
    console.error('Index listing error:', error);
    throw error;
  }
};

// Search listings
const searchListings = async (query, filters = {}, pagination = {}) => {
  if (!esClient) {
    // Fallback to MongoDB search
    return fallbackSearch(query, filters, pagination);
  }

  try {
    const {
      page = 1,
      limit = 20,
      sortBy = 'relevance'
    } = pagination;

    const from = (page - 1) * limit;

    // Build query
    const must = [];
    const filter = [];

    // Text search
    if (query) {
      must.push({
        multi_match: {
          query,
          fields: ['title^3', 'description^2', 'city', 'amenities'],
          fuzziness: 'AUTO'
        }
      });
    }

    // Filters
    if (filters.city) {
      filter.push({ term: { city: filters.city } });
    }

    if (filters.spaceType) {
      filter.push({ term: { spaceType: filters.spaceType } });
    }

    if (filters.minCapacity) {
      filter.push({ range: { capacity: { gte: filters.minCapacity } } });
    }

    if (filters.maxPrice) {
      filter.push({ range: { pricePerDay: { lte: filters.maxPrice } } });
    }

    if (filters.amenities && filters.amenities.length > 0) {
      filter.push({ terms: { amenities: filters.amenities } });
    }

    filter.push({ term: { isAvailable: true } });

    // Geolocation search
    if (filters.latitude && filters.longitude && filters.radius) {
      filter.push({
        geo_distance: {
          distance: `${filters.radius}km`,
          location: {
            lat: filters.latitude,
            lon: filters.longitude
          }
        }
      });
    }

    // Sorting
    const sort = [];
    switch (sortBy) {
      case 'price_asc':
        sort.push({ pricePerDay: 'asc' });
        break;
      case 'price_desc':
        sort.push({ pricePerDay: 'desc' });
        break;
      case 'rating':
        sort.push({ rating: 'desc' });
        break;
      case 'recent':
        sort.push({ createdAt: 'desc' });
        break;
      default:
        sort.push('_score');
    }

    // Execute search
    const response = await esClient.search({
      index: INDEX_NAME,
      body: {
        from,
        size: limit,
        query: {
          bool: { must, filter }
        },
        sort
      }
    });

    const hits = response.hits.hits.map(hit => ({
      ...hit._source,
      score: hit._score
    }));

    return {
      results: hits,
      total: response.hits.total.value,
      page,
      limit,
      totalPages: Math.ceil(response.hits.total.value / limit)
    };
  } catch (error) {
    console.error('Elasticsearch search error:', error);
    return fallbackSearch(query, filters, pagination);
  }
};

// Fallback MongoDB search
const fallbackSearch = async (query, filters = {}, pagination = {}) => {
  try {
    const {
      page = 1,
      limit = 20,
      sortBy = 'relevance'
    } = pagination;

    const mongoQuery = { isAvailable: true };

    if (query) {
      mongoQuery.$text = { $search: query };
    }

    if (filters.city) {
      mongoQuery['address.city'] = new RegExp(filters.city, 'i');
    }

    if (filters.spaceType) {
      mongoQuery.spaceType = filters.spaceType;
    }

    if (filters.minCapacity) {
      mongoQuery.capacity = { $gte: filters.minCapacity };
    }

    if (filters.maxPrice) {
      mongoQuery['pricing.basePrice'] = { $lte: filters.maxPrice };
    }

    if (filters.amenities && filters.amenities.length > 0) {
      mongoQuery.amenities = { $in: filters.amenities };
    }

    let sort = {};
    switch (sortBy) {
      case 'price_asc':
        sort = { 'pricing.basePrice': 1 };
        break;
      case 'price_desc':
        sort = { 'pricing.basePrice': -1 };
        break;
      case 'rating':
        sort = { rating: -1 };
        break;
      case 'recent':
        sort = { createdAt: -1 };
        break;
      default:
        sort = query ? { score: { $meta: 'textScore' } } : { createdAt: -1 };
    }

    const total = await Home.countDocuments(mongoQuery);
    const results = await Home.find(mongoQuery)
      .sort(sort)
      .skip((page - 1) * limit)
      .limit(limit)
      .populate('hostId', 'name profilePicture');

    return {
      results,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit)
    };
  } catch (error) {
    console.error('Fallback search error:', error);
    throw error;
  }
};

// Get search suggestions
const getSearchSuggestions = async (query) => {
  if (!esClient) return [];

  try {
    const response = await esClient.search({
      index: INDEX_NAME,
      body: {
        suggest: {
          title_suggest: {
            prefix: query,
            completion: {
              field: 'title',
              size: 5,
              fuzzy: { fuzziness: 'AUTO' }
            }
          }
        }
      }
    });

    return response.suggest.title_suggest[0].options.map(opt => opt.text);
  } catch (error) {
    console.error('Search suggestions error:', error);
    return [];
  }
};

// Delete from index
const deleteFromIndex = async (listingId) => {
  if (!esClient) return;

  try {
    await esClient.delete({
      index: INDEX_NAME,
      id: listingId
    });
  } catch (error) {
    console.error('Delete from index error:', error);
  }
};

// Bulk index listings
const bulkIndexListings = async () => {
  if (!esClient) return;

  try {
    const listings = await Home.find({ isAvailable: true });
    
    const body = listings.flatMap(listing => [
      { index: { _index: INDEX_NAME, _id: listing._id.toString() } },
      {
        id: listing._id.toString(),
        title: listing.title,
        description: listing.description,
        location: {
          lat: listing.location?.coordinates?.[1],
          lon: listing.location?.coordinates?.[0]
        },
        city: listing.address?.city,
        state: listing.address?.state,
        country: listing.address?.country,
        spaceType: listing.spaceType,
        amenities: listing.amenities || [],
        capacity: listing.capacity,
        pricePerDay: listing.pricing?.basePrice,
        rating: listing.rating || 0,
        reviewCount: listing.reviewCount || 0,
        isAvailable: listing.isAvailable !== false,
        hostId: listing.hostId?.toString(),
        createdAt: listing.createdAt
      }
    ]);

    const { body: bulkResponse } = await esClient.bulk({ body });

    if (bulkResponse.errors) {
      console.error('Bulk index errors:', bulkResponse.errors);
    } else {
      console.log(`Bulk indexed ${listings.length} listings`);
    }

    return { success: true, count: listings.length };
  } catch (error) {
    console.error('Bulk index error:', error);
    throw error;
  }
};

module.exports = {
  initializeIndex,
  indexListing,
  searchListings,
  getSearchSuggestions,
  deleteFromIndex,
  bulkIndexListings
};
