const mongoose = require('mongoose');

const termsSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [200, 'Title cannot exceed 200 characters'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
    },
    version: {
      type: String,
      required: [true, 'Version is required'],
      unique: true,
      trim: true,
    },
    isActive: {
      type: Boolean,
      default: false,
    },
    effectiveDate: {
      type: Date,
      default: Date.now,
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

// Only one active version at a time
termsSchema.pre('save', async function (next) {
  if (this.isActive && this.isModified('isActive')) {
    await mongoose.model('Terms').updateMany(
      { _id: { $ne: this._id } },
      { isActive: false }
    );
  }
  next();
});

// Indexes
termsSchema.index({ version: 1 });
termsSchema.index({ isActive: 1 });

const Terms = mongoose.model('Terms', termsSchema);

module.exports = Terms;
