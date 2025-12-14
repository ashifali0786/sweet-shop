const express = require('express');
const router = express.Router();
const authService = require('../services/auth.service');

router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const user = await authService.register({ name, email, password });
    res.json({ user });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const result = await authService.login({ email, password });
    if (!result) return res.status(401).json({ error: 'invalid credentials' });
    res.cookie('accessToken', result.token, { httpOnly: true, sameSite: 'lax' });
    res.json({ user: result.user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/logout', (req, res) => {
  res.clearCookie('accessToken');
  res.json({ ok: true });
});

module.exports = router;
