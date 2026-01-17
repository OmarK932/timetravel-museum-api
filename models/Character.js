const mongoose = require('mongoose');

const characterSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    role: {
      type: String,
      required: true,
      trim: true
    },

    birthYear: {
      type: Number
    },

    deathYear: {
      type: Number
    },

    timeline: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Timeline',
      required: true
    },

    importanceScore: {
      type: Number,
      default: 50,
      min: 0,
      max: 100
    },

   
    virtualLock: {
      type: Boolean,
      default: false
    },


    isActive: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);


characterSchema.pre('save', function (next) {
  if (
    this.birthYear !== undefined &&
    this.deathYear !== undefined &&
    this.deathYear < this.birthYear
  ) {
    return next(new Error('deathYear ne peut pas être inférieur à birthYear'));
  }
  next();
});

module.exports = mongoose.model('Character', characterSchema);
