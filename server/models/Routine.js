import mongoose from 'mongoose';

const routineSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      minlength: [1, 'Title cannot be empty'],
      maxlength: [100, 'Title cannot exceed 100 characters']
    },
    description: {
      type: String,
      trim: true,
      default: '',
      maxlength: [500, 'Description cannot exceed 500 characters']
    },
    category: {
      type: String,
      enum: ['study', 'health', 'work', 'personal', 'other'],
      default: 'personal',
      lowercase: true
    },
    priority: {
      type: String,
      enum: ['low', 'medium', 'high'],
      default: 'medium',
      lowercase: true
    },
    time: {
      type: String,
      required: true,
      validate: {
        validator: function(v) {
          return /^([01]\d|2[0-3]):([0-5]\d)$/.test(v);
        },
        message: 'Time must be in HH:MM format'
      }
    },
    completed: {
      type: Boolean,
      default: false
    },
    completedDate: {
      type: Date,
      default: null
    }
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
);

// Virtual for checking if completed today
routineSchema.virtual('completedToday').get(function() {
  if (!this.completedDate) return false;
  const today = new Date();
  return this.completedDate.toDateString() === today.toDateString();
});

// Index for faster queries
routineSchema.index({ category: 1, createdAt: -1 });
routineSchema.index({ priority: 1 });

export default mongoose.model('Routine', routineSchema);
