const mongoose = require('mongoose');

const timelineSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    startYear: {
      type: Number,
      required: true
    },

    endYear: {
      type: Number,
      required: true
    },

    era: {
      type: String,
      enum: [
        'Antiquité',
        'Moyen Âge',
        'Renaissance',
        'Époque moderne',
        'Époque contemporaine',
        'Futur'
      ],
      required: true
    },

    description: {
      type: String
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


timelineSchema.pre('save', function (next) {
  if (this.startYear >= this.endYear) {
    return next(
      new Error('startYear doit être inférieur à endYear')
    );
  }
  next();
});


timelineSchema.index(
  { name: 1 },
  {
    unique: true,
    partialFilterExpression: { virtualLock: false }
  }
);

module.exports = mongoose.model('Timeline', timelineSchema);
