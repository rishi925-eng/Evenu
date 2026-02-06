const sharp = require('sharp');
const { v4: uuidv4 } = require('uuid');
const path = require('path');
const fs = require('fs').promises;

// Image optimization settings
const SIZES = {
  thumbnail: { width: 200, height: 200 },
  small: { width: 400, height: 300 },
  medium: { width: 800, height: 600 },
  large: { width: 1200, height: 900 },
  original: { width: 2000, height: 1500 }
};

const QUALITY = {
  webp: 85,
  jpeg: 85,
  png: 90
};

// Optimize and resize image
const optimizeImage = async (inputBuffer, options = {}) => {
  try {
    const {
      size = 'medium',
      format = 'webp',
      quality = QUALITY[format] || 85,
      fit = 'cover'
    } = options;

    const dimensions = SIZES[size] || SIZES.medium;

    let pipeline = sharp(inputBuffer)
      .resize(dimensions.width, dimensions.height, { fit })
      .rotate(); // Auto-rotate based on EXIF

    // Apply format-specific optimizations
    switch (format) {
      case 'webp':
        pipeline = pipeline.webp({ quality });
        break;
      case 'jpeg':
      case 'jpg':
        pipeline = pipeline.jpeg({ quality, progressive: true });
        break;
      case 'png':
        pipeline = pipeline.png({ quality, compressionLevel: 9 });
        break;
      default:
        pipeline = pipeline.webp({ quality });
    }

    const optimizedBuffer = await pipeline.toBuffer();

    return {
      buffer: optimizedBuffer,
      metadata: await sharp(optimizedBuffer).metadata()
    };
  } catch (error) {
    console.error('Image optimization error:', error);
    throw error;
  }
};

// Process and save image in multiple sizes
const processAndSaveImage = async (inputBuffer, uploadDir = 'uploads/images') => {
  try {
    const imageId = uuidv4();
    const results = {};

    // Ensure upload directory exists
    await fs.mkdir(uploadDir, { recursive: true });

    // Process each size
    for (const [sizeName, dimensions] of Object.entries(SIZES)) {
      const { buffer, metadata } = await optimizeImage(inputBuffer, {
        size: sizeName,
        format: 'webp'
      });

      const filename = `${imageId}-${sizeName}.webp`;
      const filepath = path.join(uploadDir, filename);
      
      await fs.writeFile(filepath, buffer);

      results[sizeName] = {
        url: `/uploads/images/${filename}`,
        width: metadata.width,
        height: metadata.height,
        size: buffer.length
      };
    }

    return {
      imageId,
      images: results
    };
  } catch (error) {
    console.error('Process and save image error:', error);
    throw error;
  }
};

// Generate responsive image URLs for CDN
const generateResponsiveUrls = (imageId, cdnUrl = process.env.CDN_URL) => {
  if (!cdnUrl) {
    cdnUrl = process.env.FRONTEND_URL || 'http://localhost:3000';
  }

  const urls = {};
  for (const size of Object.keys(SIZES)) {
    urls[size] = `${cdnUrl}/uploads/images/${imageId}-${size}.webp`;
  }

  return urls;
};

// Create thumbnail from video (requires ffmpeg)
const createVideoThumbnail = async (videoPath, outputPath, timestamp = '00:00:01') => {
  try {
    const { execSync } = require('child_process');
    
    execSync(
      `ffmpeg -i "${videoPath}" -ss ${timestamp} -vframes 1 -vf "scale=400:300" "${outputPath}"`,
      { stdio: 'ignore' }
    );

    // Optimize the thumbnail
    const buffer = await fs.readFile(outputPath);
    const { buffer: optimizedBuffer } = await optimizeImage(buffer, {
      size: 'small',
      format: 'webp'
    });

    await fs.writeFile(outputPath, optimizedBuffer);

    return outputPath;
  } catch (error) {
    console.error('Video thumbnail error:', error);
    throw error;
  }
};

// Validate image
const validateImage = async (buffer, options = {}) => {
  try {
    const {
      maxSizeBytes = 10 * 1024 * 1024, // 10MB
      allowedFormats = ['jpeg', 'jpg', 'png', 'webp'],
      minWidth = 100,
      minHeight = 100
    } = options;

    // Check file size
    if (buffer.length > maxSizeBytes) {
      throw new Error(`Image size exceeds maximum of ${maxSizeBytes / 1024 / 1024}MB`);
    }

    // Check format and dimensions
    const metadata = await sharp(buffer).metadata();
    
    if (!allowedFormats.includes(metadata.format)) {
      throw new Error(`Invalid image format. Allowed: ${allowedFormats.join(', ')}`);
    }

    if (metadata.width < minWidth || metadata.height < minHeight) {
      throw new Error(`Image dimensions too small. Minimum: ${minWidth}x${minHeight}`);
    }

    return {
      valid: true,
      metadata
    };
  } catch (error) {
    return {
      valid: false,
      error: error.message
    };
  }
};

// Delete image files
const deleteImages = async (imageId, uploadDir = 'uploads/images') => {
  try {
    const files = await fs.readdir(uploadDir);
    const imagesToDelete = files.filter(file => file.startsWith(imageId));

    for (const file of imagesToDelete) {
      await fs.unlink(path.join(uploadDir, file));
    }

    return { success: true, deletedCount: imagesToDelete.length };
  } catch (error) {
    console.error('Delete images error:', error);
    throw error;
  }
};

// Watermark image
const addWatermark = async (inputBuffer, watermarkText) => {
  try {
    const svgWatermark = Buffer.from(`
      <svg width="300" height="50">
        <text x="50%" y="50%" 
          font-family="Arial" 
          font-size="20" 
          fill="rgba(255,255,255,0.5)" 
          text-anchor="middle" 
          dominant-baseline="middle">
          ${watermarkText}
        </text>
      </svg>
    `);

    const watermarked = await sharp(inputBuffer)
      .composite([{
        input: svgWatermark,
        gravity: 'southeast'
      }])
      .toBuffer();

    return watermarked;
  } catch (error) {
    console.error('Watermark error:', error);
    throw error;
  }
};

module.exports = {
  optimizeImage,
  processAndSaveImage,
  generateResponsiveUrls,
  createVideoThumbnail,
  validateImage,
  deleteImages,
  addWatermark,
  SIZES,
  QUALITY
};
