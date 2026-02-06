const Redis = require('ioredis');
const NodeCache = require('node-cache');

// Initialize Redis client only if URL is provided
const redisClient = process.env.REDIS_URL ? new Redis(process.env.REDIS_URL, {
  retryStrategy: (times) => {
    if (times > 3) {
      console.warn('Redis unavailable, using memory cache fallback');
      return null; // Stop retrying
    }
    const delay = Math.min(times * 50, 2000);
    return delay;
  },
  maxRetriesPerRequest: 3,
  enableOfflineQueue: false
}) : null;

// Initialize in-memory cache as fallback
const memoryCache = new NodeCache({ 
  stdTTL: 600, // 10 minutes default
  checkperiod: 120 
});

if (redisClient) {
  redisClient.on('error', (err) => {
    if (!err.message.includes('ECONNREFUSED')) {
      console.error('Redis error:', err.message);
    }
  });

  redisClient.on('connect', () => {
    console.log('✅ Redis connected successfully');
  });
} else {
  console.log('ℹ️  Redis not configured, using memory cache only');
}

// Cache service functions
const cacheService = {
  // Get from cache
  async get(key) {
    try {
      if (!redisClient) {
        return memoryCache.get(key) || null;
      }
      const value = await redisClient.get(key);
      return value ? JSON.parse(value) : null;
    } catch (error) {
      return memoryCache.get(key) || null;
    }
  },

  // Set in cache
  async set(key, value, ttl = 600) {
    try {
      if (redisClient) {
        await redisClient.setex(key, ttl, JSON.stringify(value));
      }
      memoryCache.set(key, value, ttl);
      return true;
    } catch (error) {
      return memoryCache.set(key, value, ttl);
    }
  },

  // Delete from cache
  async del(key) {
    try {
      await redisClient.del(key);
      memoryCache.del(key);
      return true;
    } catch (error) {
      console.error('Cache delete error:', error);
      return memoryCache.del(key);
    }
  },

  // Delete multiple keys
  async delPattern(pattern) {
    try {
      const keys = await redisClient.keys(pattern);
      if (keys.length > 0) {
        await redisClient.del(...keys);
      }
      return true;
    } catch (error) {
      console.error('Cache delete pattern error:', error);
      return false;
    }
  },

  // Check if key exists
  async exists(key) {
    try {
      return await redisClient.exists(key) === 1;
    } catch (error) {
      console.error('Cache exists error:', error);
      return memoryCache.has(key);
    }
  },

  // Increment counter
  async incr(key, ttl = null) {
    try {
      const value = await redisClient.incr(key);
      if (ttl && value === 1) {
        await redisClient.expire(key, ttl);
      }
      return value;
    } catch (error) {
      console.error('Cache incr error:', error);
      return null;
    }
  },

  // Get with function (cache or fetch)
  async getOrFetch(key, fetchFn, ttl = 600) {
    try {
      let value = await this.get(key);
      
      if (value === null) {
        value = await fetchFn();
        if (value !== null && value !== undefined) {
          await this.set(key, value, ttl);
        }
      }
      
      return value;
    } catch (error) {
      console.error('Cache getOrFetch error:', error);
      return null;
    }
  },

  // Hash operations
  async hset(key, field, value) {
    try {
      await redisClient.hset(key, field, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error('Cache hset error:', error);
      return false;
    }
  },

  async hget(key, field) {
    try {
      const value = await redisClient.hget(key, field);
      return value ? JSON.parse(value) : null;
    } catch (error) {
      console.error('Cache hget error:', error);
      return null;
    }
  },

  async hgetall(key) {
    try {
      const values = await redisClient.hgetall(key);
      const parsed = {};
      for (const [field, value] of Object.entries(values)) {
        parsed[field] = JSON.parse(value);
      }
      return parsed;
    } catch (error) {
      console.error('Cache hgetall error:', error);
      return {};
    }
  },

  // List operations
  async lpush(key, ...values) {
    try {
      const serialized = values.map(v => JSON.stringify(v));
      return await redisClient.lpush(key, ...serialized);
    } catch (error) {
      console.error('Cache lpush error:', error);
      return 0;
    }
  },

  async lrange(key, start, stop) {
    try {
      const values = await redisClient.lrange(key, start, stop);
      return values.map(v => JSON.parse(v));
    } catch (error) {
      console.error('Cache lrange error:', error);
      return [];
    }
  }
};

// Cache middleware for Express routes
const cacheMiddleware = (duration = 600) => {
  return async (req, res, next) => {
    if (req.method !== 'GET') {
      return next();
    }

    const key = `cache:${req.originalUrl || req.url}`;
    
    try {
      const cachedResponse = await cacheService.get(key);
      
      if (cachedResponse) {
        return res.json(cachedResponse);
      }

      // Store original res.json
      const originalJson = res.json.bind(res);
      
      // Override res.json
      res.json = (body) => {
        cacheService.set(key, body, duration).catch(console.error);
        return originalJson(body);
      };

      next();
    } catch (error) {
      console.error('Cache middleware error:', error);
      next();
    }
  };
};

module.exports = {
  cacheService,
  cacheMiddleware,
  redisClient
};
