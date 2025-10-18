// routes/userRoutes.js
import express from 'express';
import { registerUser, loginUser } from '../controllers/userController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

// 👉 Inscription et Connexion
router.post('/register', registerUser);
router.post('/login', loginUser);

// 🔒 Route protégée (test profil)
router.get('/profile', authMiddleware, (req, res) => {
  res.json({
    message: `Bienvenue ${req.user.email}, vous êtes authentifié ✅`,
    user: req.user,
  });
});

export default router;
