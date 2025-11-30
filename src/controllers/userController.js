const User = require('../models/user');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const register = (req, res) => {
  const { email, username, password } = req.body;
  if (!email || !username || !password) return res.status(400).json({ message: 'Sva polja su obavezna.' });
  
  User.findByEmail(email, async (err, user) => {
    if (err) return res.status(500).json({ message: 'Greška na serveru.' });
    if (user) return res.status(400).json({ message: 'Email već postoji.' });
    const password_hash = await bcrypt.hash(password, 10);
    User.create({ email, username, password_hash }, (err, result) => {
      if (err) return res.status(500).json({ message: 'Greška pri kreiranju korisnika.' });
      res.status(201).json({ message: 'Korisnik uspješno registrovan.' });
    });
  });
};

const login = (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: 'Sva polja su obavezna.' });
  User.findByEmail(email, async (err, user) => {
    if (err) return res.status(500).json({ message: 'Greška na serveru.' });
    if (!user) return res.status(400).json({ message: 'Pogrešan email ili lozinka.' });
    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) return res.status(400).json({ message: 'Pogrešan email ili lozinka.' });
    const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, { expiresIn: '24h' });
    res.json({ token });
  });
};

module.exports = { register, login };
