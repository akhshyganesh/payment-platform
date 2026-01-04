const mongoose = require('mongoose');

const retailerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Retailer name is required'],
      trim: true,
      maxlength: [100, 'Retailer name cannot exceed 100 characters'],
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required'],
      unique: true,
    },
    status: {
      type: String,
      enum: ['active', 'inactive'],
      default: 'active',
      required: true,
    },
    approvalStatus: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending',
      required: true,
    },
    approvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    approvedAt: {
      type: Date,
    },
    rejectionReason: {
      type: String,
      trim: true,
    },
    businessDetails: {
      businessName: {
        type: String,
        trim: true,
      },
      businessType: {
        type: String,
        trim: true,
      },
      registrationNumber: {
        type: String,
        trim: true,
      },
      address: {
        street: String,
        city: String,
        state: String,
        postalCode: String,
        country: String,
      },
      contactPerson: {
        name: String,
        email: String,
        phone: String,
      },
      taxId: {
        type: String,
        trim: true,
      },
    },
    apiKey: {
      type: String,
      unique: true,
      sparse: true,
    },
    commissionRate: {
      type: Number,
      default: 2.5,
      min: 0,
      max: 100,
    },
    isDeleted: {
      type: Boolean,
      default: false,
      select: false,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
retailerSchema.index({ userId: 1 });
retailerSchema.index({ status: 1 });
retailerSchema.index({ name: 1 });
retailerSchema.index({ approvalStatus: 1 });

// Hide deleted retailers
retailerSchema.pre(/^find/, function (next) {
  this.find({ isDeleted: { $ne: true } });
  next();
});

const Retailer = mongoose.model('Retailer', retailerSchema);

module.exports = Retailer;
