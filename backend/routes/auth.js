const express = require('express');
const router = express.Router();

const dbReady = require('../middlewares/dbReady');
const { requireAuth } = require('../middlewares/auth');
const {
  doRegister,
  doLogin,
  doRequestReset,
  doResetPassword,
  doBecomeOwner
} = require('../controllers/authController');

// Ensure DB is ready for all auth routes
router.use(dbReady);

// Auth endpoints
router.post('/register', doRegister);
router.post('/login', doLogin);
router.post('/request-reset', doRequestReset);
router.post('/reset-password', doResetPassword);

// Vérification de la session utilisateur
router.get('/me', requireAuth, (req, res) => {
  res.json(req.user);
});

router.post('/become-owner', requireAuth, doBecomeOwner);

module.exports = router;