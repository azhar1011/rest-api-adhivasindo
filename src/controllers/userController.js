const bcrypt = require('bcryptjs');
const db = require('../config/database');

const getAllUsers = async (req, res) => {
  try {
    const result = await db.query('SELECT id, name, email, role, created_at, updated_at FROM users');
    return res.status(200).json({ RC: 200, RCM: 'OK', message: 'Data user berhasil diambil.', data: result.rows });
  } catch (error) {
    return res.status(500).json({ RC: 500, RCM: 'Internal Server Error', message: error.message });
  }
};

const getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await db.query('SELECT id, name, email, role, created_at, updated_at FROM users WHERE id = $1', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ RC: 404, RCM: 'Not Found', message: 'User tidak ditemukan.' });
    }
    return res.status(200).json({ RC: 200, RCM: 'OK', message: 'Data user ditemukan.', data: result.rows[0] });
  } catch (error) {
    return res.status(500).json({ RC: 500, RCM: 'Internal Server Error', message: error.message });
  }
};

const createUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ RC: 400, RCM: 'Bad Request', message: 'Name, email, dan password wajib diisi.' });
    }

    const existing = await db.query('SELECT id FROM users WHERE email = $1', [email]);
    if (existing.rows.length > 0) {
      return res.status(409).json({ RC: 409, RCM: 'Conflict', message: 'Email sudah digunakan.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const userRole = role === 'admin' ? 'admin' : 'user';

    const result = await db.query(
      'INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING id, name, email, role',
      [name, email, hashedPassword, userRole]
    );

    return res.status(201).json({ RC: 201, RCM: 'Created', message: 'User berhasil dibuat.', data: result.rows[0] });
  } catch (error) {
    return res.status(500).json({ RC: 500, RCM: 'Internal Server Error', message: error.message });
  }
};

const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, password, role } = req.body;

    const existing = await db.query('SELECT * FROM users WHERE id = $1', [id]);
    if (existing.rows.length === 0) {
      return res.status(404).json({ RC: 404, RCM: 'Not Found', message: 'User tidak ditemukan.' });
    }

    const fields = [];
    const values = [];
    let counter = 1;

    if (name)     { fields.push(`name = $${counter++}`);     values.push(name); }
    if (email)    { fields.push(`email = $${counter++}`);    values.push(email); }
    if (password) { fields.push(`password = $${counter++}`); values.push(await bcrypt.hash(password, 10)); }
    if (role)     { fields.push(`role = $${counter++}`);     values.push(role === 'admin' ? 'admin' : 'user'); }

    if (fields.length === 0) {
      return res.status(400).json({ RC: 400, RCM: 'Bad Request', message: 'Tidak ada field yang diupdate.' });
    }

    values.push(id);
    const result = await db.query(
      `UPDATE users SET ${fields.join(', ')} WHERE id = $${counter} RETURNING id, name, email, role`,
      values
    );

    return res.status(200).json({ RC: 200, RCM: 'OK', message: 'User berhasil diupdate.', data: result.rows[0] });
  } catch (error) {
    return res.status(500).json({ RC: 500, RCM: 'Internal Server Error', message: error.message });
  }
};

const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const existing = await db.query('SELECT id FROM users WHERE id = $1', [id]);
    if (existing.rows.length === 0) {
      return res.status(404).json({ RC: 404, RCM: 'Not Found', message: 'User tidak ditemukan.' });
    }
    if (parseInt(id) === req.user.id) {
      return res.status(400).json({ RC: 400, RCM: 'Bad Request', message: 'Tidak bisa menghapus akun sendiri.' });
    }
    await db.query('DELETE FROM users WHERE id = $1', [id]);
    return res.status(200).json({ RC: 200, RCM: 'OK', message: `User dengan ID ${id} berhasil dihapus.` });
  } catch (error) {
    return res.status(500).json({ RC: 500, RCM: 'Internal Server Error', message: error.message });
  }
};

module.exports = { getAllUsers, getUserById, createUser, updateUser, deleteUser };