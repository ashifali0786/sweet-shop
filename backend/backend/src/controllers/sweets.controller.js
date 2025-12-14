const express = require('express');
const router = express.Router();
const sweets = require('../services/sweets.service');
const authService = require('../services/auth.service');

function requireAuth(req, res, next) {
  const token = req.cookies.accessToken;
  const payload = authService.verifyToken(token);
  if (!payload) return res.status(401).json({ error: 'unauthorized' });
  req.user = payload;
  next();
}
function requireAdmin(req,res,next){
  if (req.user && req.user.role === 'admin') return next();
  return res.status(403).json({ error: 'forbidden' });
}

router.get('/', requireAuth, async (req, res) => {
  const list = await sweets.listSweets(req.query);
  res.json(list);
});

router.get('/:id', requireAuth, async (req, res) => {
  const s = await sweets.getSweet(req.params.id);
  if (!s) return res.status(404).json({ error: 'not found' });
  res.json(s);
});

router.post('/', requireAuth, requireAdmin, async (req, res) => {
  const s = await sweets.createSweet(req.body);
  res.json(s);
});

router.put('/:id', requireAuth, requireAdmin, async (req, res) => {
  const s = await sweets.updateSweet(req.params.id, req.body);
  res.json(s);
});

router.delete('/:id', requireAuth, requireAdmin, async (req, res) => {
  await sweets.deleteSweet(req.params.id);
  res.json({ ok: true });
});

router.post('/:id/purchase', requireAuth, async (req, res) => {
  try {
    const result = await sweets.purchaseSweet(req.user.id, req.params.id, parseInt(req.body.quantity || '1'));
    res.json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
