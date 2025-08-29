const mongoose = require('mongoose');

const addressSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  type: {
    type: String,
    enum: ['billing', 'shipping'],
    required: true
  },
  fullName: {
    type: String,
    required: [true, 'Please provide a full name'],
    trim: true,
    maxlength: [100, 'Name cannot be more than 100 characters']
  },
  addressLine1: {
    type: String,
    required: [true, 'Please provide address line 1'],
    trim: true,
    maxlength: [255, 'Address line 1 cannot be more than 255 characters']
  },
  addressLine2: {
    type: String,
    trim: true,
    maxlength: [255, 'Address line 2 cannot be more than 255 characters']
  },
  city: {
    type: String,
    required: [true, 'Please provide a city'],
    trim: true,
    maxlength: [100, 'City cannot be more than 100 characters']
  },
  state: {
    type: String,
    required: [true, 'Please provide a state'],
    trim: true,
    maxlength: [100, 'State cannot be more than 100 characters']
  },
  postalCode: {
    type: String,
    required: [true, 'Please provide a postal code'],
    trim: true,
    maxlength: [20, 'Postal code cannot be more than 20 characters']
  },
  country: {
    type: String,
    required: [true, 'Please provide a country'],
    default: 'India',
    trim: true,
    maxlength: [100, 'Country cannot be more than 100 characters']
  },
  isDefault: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Ensure only one default address per type per user
addressSchema.pre('save', async function(next) {
  if (this.isDefault) {
    await this.constructor.updateMany(
      { 
        user: this.user, 
        type: this.type, 
        _id: { $ne: this._id } 
      },
      { isDefault: false }
    );
  }
  next();
});

module.exports = mongoose.model('Address', addressSchema);