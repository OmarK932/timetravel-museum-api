const mongoose = require('mongoose');

const artefactSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String
    },

    discoveryYear: {
      type: Number,
      required: true
    },

    century: {
      type: Number
    },

    originCharacter: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Character',
      required: true
    },

    timeline: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Timeline',
      required: true
    },

    isActive: {
      type: Boolean,
      default: true
    },

    virtualLock: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true
  }
);

artefactSchema.pre('save', function (next) {
  const currentYear = new Date().getFullYear();

  if (this.discoveryYear > currentYear) {
    return next(new Error('discoveryYear ne peut pas être dans le futur'));
  }

  this.century = Math.ceil(this.discoveryYear / 100);

  next();
});


artefactSchema.index({ discoveryYear: -1 });

module.exports = mongoose.model('Artefact', artefactSchema);
