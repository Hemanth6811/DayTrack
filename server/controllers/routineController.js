import Routine from '../models/Routine.js';

// Get all routines
export const getAllRoutines = async (req, res, next) => {
  try {
    const { category, priority, completed } = req.query;

    let query = {};
    if (category) query.category = category.toLowerCase();
    if (priority) query.priority = priority.toLowerCase();
    if (completed !== undefined) query.completed = completed === 'true';

    const routines = await Routine.find(query).sort({ time: 1, priority: -1 });
    res.json(routines);
  } catch (error) {
    next(error);
  }
};

// Get single routine by ID
export const getRoutineById = async (req, res, next) => {
  try {
    const routine = await Routine.findById(req.params.id);
    if (!routine) {
      return res.status(404).json({ error: 'Routine not found' });
    }
    res.json(routine);
  } catch (error) {
    next(error);
  }
};

// Create new routine
export const createRoutine = async (req, res, next) => {
  try {
    const { title, description, category, priority, time } = req.body;

    // Validation
    if (!title || !time) {
      return res.status(400).json({
        error: 'Title and time are required'
      });
    }

    const routine = new Routine({
      title,
      description,
      category: category?.toLowerCase() || 'personal',
      priority: priority?.toLowerCase() || 'medium',
      time
    });

    const savedRoutine = await routine.save();
    res.status(201).json(savedRoutine);
  } catch (error) {
    next(error);
  }
};

// Update routine
export const updateRoutine = async (req, res, next) => {
  try {
    const { title, description, category, priority, time, completed } = req.body;

    let routine = await Routine.findById(req.params.id);
    if (!routine) {
      return res.status(404).json({ error: 'Routine not found' });
    }

    // Update fields if provided
    if (title !== undefined) routine.title = title;
    if (description !== undefined) routine.description = description;
    if (category) routine.category = category.toLowerCase();
    if (priority) routine.priority = priority.toLowerCase();
    if (time !== undefined) routine.time = time;
    if (completed !== undefined) {
      routine.completed = completed;
      routine.completedDate = completed ? new Date() : null;
    }

    const updatedRoutine = await routine.save();
    res.json(updatedRoutine);
  } catch (error) {
    next(error);
  }
};

// Delete routine
export const deleteRoutine = async (req, res, next) => {
  try {
    const routine = await Routine.findByIdAndDelete(req.params.id);
    if (!routine) {
      return res.status(404).json({ error: 'Routine not found' });
    }
    res.json({ message: 'Routine deleted successfully', routine });
  } catch (error) {
    next(error);
  }
};

// Get daily analytics
export const getDailyAnalytics = async (req, res, next) => {
  try {
    const routines = await Routine.find();
    
    const total = routines.length;
    const completed = routines.filter(r => r.completedToday).length;
    const completionRate = total === 0 ? 0 : Math.round((completed / total) * 100);

    // Group by category
    const byCategory = {};
    routines.forEach(r => {
      if (!byCategory[r.category]) {
        byCategory[r.category] = { total: 0, completed: 0 };
      }
      byCategory[r.category].total++;
      if (r.completedToday) {
        byCategory[r.category].completed++;
      }
    });

    res.json({
      total,
      completed,
      completionRate,
      byCategory
    });
  } catch (error) {
    next(error);
  }
};

// Reset today's progress
export const resetDailyProgress = async (req, res, next) => {
  try {
    const result = await Routine.updateMany(
      { completed: true },
      {
        $set: {
          completed: false,
          completedDate: null
        }
      }
    );
    res.json({
      message: 'Daily progress reset successfully',
      modifiedCount: result.modifiedCount
    });
  } catch (error) {
    next(error);
  }
};
