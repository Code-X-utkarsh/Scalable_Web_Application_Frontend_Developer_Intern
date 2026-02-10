import express from 'express';
import Goal from '../models/Goal.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Get all goals for the logged-in user
router.get('/', protect, async (req, res) => {
    const goals = await Goal.find({ user: req.user.id });
    res.status(200).json(goals);
});

// Create a goal
router.post('/', protect, async (req, res) => {
    if (!req.body.text) {
        return res.status(400).json({ message: 'Please add a text field' });
    }
    const goal = await Goal.create({
        text: req.body.text,
        user: req.user.id,
    });
    res.status(200).json(goal);
});

// Update a goal
router.put('/:id', protect, async (req, res) => {
    const goal = await Goal.findById(req.params.id);

    if (!goal) return res.status(400).json({ message: 'Goal not found' });

    // Check for user
    if (!req.user) return res.status(401).json({ message: 'User not found' });
    // Make sure the logged in user matches the goal user
    if (goal.user.toString() !== req.user.id) return res.status(401).json({ message: 'User not authorized' });

    const updatedGoal = await Goal.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json(updatedGoal);
});

// Delete a goal
router.delete('/:id', protect, async (req, res) => {
    const goal = await Goal.findById(req.params.id);

    if (!goal) return res.status(400).json({ message: 'Goal not found' });
    if (!req.user) return res.status(401).json({ message: 'User not found' });
    if (goal.user.toString() !== req.user.id) return res.status(401).json({ message: 'User not authorized' });

    await goal.deleteOne();
    res.status(200).json({ id: req.params.id });
});

export default router;