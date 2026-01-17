const mongoose = require('mongoose');

const voyageSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
      trim: true
    },

    timeline: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Timeline',
      required: true
    },

    character: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Character',
      required: true
    },

    travelDate: {
      type: Date,
      required: true
    },

    status: {
      type: String,
      enum: ['Confirmé', 'Annulé'],
      default: 'Confirmé'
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


voyageSchema.pre('save', function (next) {
  const now = new Date();
  if (this.travelDate < now) {
    return next(new Error('travelDate doit être dans le futur'));
  }
  next();
});

voyageSchema.index({ userId: 1, travelDate: 1 });

module.exports = mongoose.model('Voyage', voyageSchema);
