const fs = require('fs');
const path = require('path');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');
const { SECRET_KEY, EXPIRES_IN } = require('../config/jwtConfig');

const DB_PATH = path.join(__dirname, '../model/user.json');

// Helper: Read users from JSON file
const readUsers = () => {
  const data = fs.readFileSync(DB_PATH, 'utf-8');
  return JSON.parse(data);
};

// Helper: Write users to JSON file
const writeUsers = (users) => {
  fs.writeFileSync(DB_PATH, JSON.stringify(users, null, 2));
};

// POST /api/users/login
const loginUser = (req, res) => {
  try {
    const { useremail, password } = req.body;

    if (!useremail || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    const users = readUsers();
    const user = users.find(
      (u) => u.useremail === useremail && u.password === password
    );

    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const token = jwt.sign(
      { id: user.id, useremail: user.useremail, username: user.username },
      SECRET_KEY,
      { expiresIn: EXPIRES_IN }
    );

    return res.status(200).json({ message: 'Login successful.', token });
  } catch (err) {
    return res.status(500).json({ message: 'Server error.', error: err.message });
  }
};

// POST /api/users
const createUser = (req, res) => {
  try {
    const { username, useremail, password, address, mobile } = req.body;

    if (!username || !useremail || !password || !address || !mobile) {
      return res.status(400).json({ message: 'All fields are required.' });
    }

    const users = readUsers();

    const emailExists = users.find((u) => u.useremail === useremail);
    if (emailExists) {
      return res.status(400).json({ message: 'Email already exists.' });
    }

    const newUser = {
      id: uuidv4(),
      username,
      useremail,
      password,
      address,
      mobile
    };

    users.push(newUser);
    writeUsers(users);

    return res.status(201).json({ message: 'User created successfully.', user: newUser });
  } catch (err) {
    return res.status(500).json({ message: 'Server error.', error: err.message });
  }
};

// GET /api/users
const getAllUsers = (req, res) => {
  try {
    const users = readUsers();
    return res.status(200).json({ message: 'Users fetched successfully.', users });
  } catch (err) {
    return res.status(500).json({ message: 'Server error.', error: err.message });
  }
};

// GET /api/users/:id
const getUserById = (req, res) => {
  try {
    const { id } = req.params;
    const users = readUsers();
    const user = users.find((u) => u.id === id);

    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    return res.status(200).json({ message: 'User fetched successfully.', user });
  } catch (err) {
    return res.status(500).json({ message: 'Server error.', error: err.message });
  }
};

// PUT /api/users/:id
const updateUser = (req, res) => {
  try {
    const { id } = req.params;
    const { username, useremail, password, address, mobile } = req.body;

    const users = readUsers();
    const index = users.findIndex((u) => u.id === id);

    if (index === -1) {
      return res.status(404).json({ message: 'User not found.' });
    }

    // Check email uniqueness if changing email
    if (useremail && useremail !== users[index].useremail) {
      const emailExists = users.find((u) => u.useremail === useremail);
      if (emailExists) {
        return res.status(400).json({ message: 'Email already in use by another user.' });
      }
    }

    users[index] = {
      ...users[index],
      ...(username && { username }),
      ...(useremail && { useremail }),
      ...(password && { password }),
      ...(address && { address }),
      ...(mobile && { mobile })
    };

    writeUsers(users);

    return res.status(200).json({ message: 'User updated successfully.', user: users[index] });
  } catch (err) {
    return res.status(500).json({ message: 'Server error.', error: err.message });
  }
};

// DELETE /api/users/:id
const deleteUser = (req, res) => {
  try {
    const { id } = req.params;
    const users = readUsers();
    const index = users.findIndex((u) => u.id === id);

    if (index === -1) {
      return res.status(404).json({ message: 'User not found.' });
    }

    users.splice(index, 1);
    writeUsers(users);

    return res.status(200).json({ message: 'User deleted successfully.' });
  } catch (err) {
    return res.status(500).json({ message: 'Server error.', error: err.message });
  }
};

module.exports = {
  loginUser,
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser
};
