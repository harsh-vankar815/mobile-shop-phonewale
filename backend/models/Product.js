import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Product name is required'],
    trim: true,
  },
  brand: {
    type: String,
    required: [true, 'Brand is required'],
    trim: true,
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: 0,
  },
  originalPrice: {
    type: Number,
    required: [true, 'Original price is required'],
    min: 0,
  },
  image: {
    type: String,
    required: [true, 'Image URL is required'],
  },
  images: [{
    type: String,
  }],
  category: {
    type: String,
    enum: ['flagship', 'mid-range', 'budget', 'accessories'],
    default: 'flagship',
  },
  specs: [{
    type: String,
  }],
  detailedSpecs: {
    processor: String,
    ram: String,
    storage: String,
    display: String,
    battery: String,
    camera: String,
    os: String,
  },
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5,
  },
  numReviews: {
    type: Number,
    default: 0,
  },
  stock: {
    type: Number,
    required: true,
    default: 10,
    min: 0,
  },
  tag: {
    type: String,
    default: '',
  },
  isFeatured: {
    type: Boolean,
    default: false,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
}, {
  timestamps: true,
});

// Text index for search
productSchema.index({ name: 'text', brand: 'text', description: 'text' });

export default mongoose.model('Product', productSchema);
