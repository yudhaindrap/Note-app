const express = require('express');
const router = express.Router();
const Note = require('../models/note');
const auth = require('../middleware/auth');

router.get('/', auth, async (req, res) => {
  try {
    const { search = '', view = 'all', sort = 'newest' } = req.query;
    const filter = { user: req.user.id };
    if (view === 'trash') filter.isDeleted = true;
    else { filter.isDeleted = false; if (view === 'archive') filter.isArchived = true; else filter.isArchived = false; if (view === 'pinned') filter.isPinned = true; }
    if (search.trim()) filter.$or = [{ title: { $regex: search.trim(), $options: 'i' } }, { content: { $regex: search.trim(), $options: 'i' } }, { tags: { $regex: search.trim(), $options: 'i' } }];
    const order = sort === 'oldest' ? { createdAt: 1 } : sort === 'title' ? { title: 1 } : { updatedAt: -1 };
    res.json(await Note.find(filter).sort(order));
  } catch (err) { res.status(500).json({ msg: 'Gagal mengambil data' }); }
});

router.post('/', auth, async (req, res) => {
  const { title, content = '', tags = [], color = 'mint' } = req.body;
  if (!title || !title.trim()) return res.status(400).json({ msg: 'Judul wajib diisi' });
  try { res.status(201).json(await Note.create({ user: req.user.id, title: title.trim(), content, tags, color })); }
  catch (err) { res.status(500).json({ msg: 'Gagal menambahkan catatan' }); }
});

router.put('/:id', auth, async (req, res) => {
  const allowed = ['title', 'content', 'tags', 'color', 'isPinned', 'isArchived', 'isDeleted'];
  const update = Object.fromEntries(Object.entries(req.body).filter(([key]) => allowed.includes(key)));
  if (update.title !== undefined) update.title = update.title.trim();
  try {
    const note = await Note.findOneAndUpdate({ _id: req.params.id, user: req.user.id }, update, { new: true, runValidators: true });
    if (!note) return res.status(404).json({ msg: 'Catatan tidak ditemukan' });
    res.json(note);
  } catch (err) { res.status(500).json({ msg: 'Gagal mengupdate catatan' }); }
});

router.delete('/:id', auth, async (req, res) => {
  try { const note = await Note.findOneAndUpdate({ _id: req.params.id, user: req.user.id }, { isDeleted: true }, { new: true }); if (!note) return res.status(404).json({ msg: 'Catatan tidak ditemukan' }); res.json(note); }
  catch (err) { res.status(500).json({ msg: 'Gagal menghapus' }); }
});

router.delete('/:id/permanent', auth, async (req, res) => {
  try { await Note.findOneAndDelete({ _id: req.params.id, user: req.user.id }); res.json({ msg: 'Catatan dihapus permanen' }); }
  catch (err) { res.status(500).json({ msg: 'Gagal menghapus permanen' }); }
});

module.exports = router;
