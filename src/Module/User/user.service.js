import { User } from '../../DB/Models/associations.js';
import { hashPassword } from '../../DB/Models/user.model.js';

// A1. Create a new user (using build and save), make sure the email does not
// exist before, and handle validation errors.
// POST /users/signup
export async function signup(req, res) {
  const { name, email, password } = req.body;
  const existingUser = email ? await User.findOne({ where: { email } }) : null;

  if (existingUser) {
    return res.status(409).json({ message: 'Email already exists.' });
  }

  const user = User.build({ name, email, password });
  await user.save();
  return res.status(201).json({ message: 'User added successfully.' });
}

// A2. Create or update based on PK and use skip validation option.
// PUT /users/:id
export async function upsertUser(req, res) {
  const id = Number(req.params.id);
  if (!Number.isSafeInteger(id) || id <= 0) {
    return res.status(400).json({ message: 'Invalid user ID.' });
  }

  const existingUser = await User.findByPk(id);
  const { name, email, password, role } = req.body;
  if (!existingUser && (name === undefined || email === undefined || password === undefined)) {
    return res.status(400).json({ message: 'Name, email and password are required for a new user.' });
  }
  if (password !== undefined && typeof password !== 'string') {
    return res.status(400).json({ message: 'Password must be a string.' });
  }

  // Merge existing values because upsert must also be able to insert.
  // The assignment intentionally disables Sequelize validations here.
  // Database constraints (e.g. unique email) still apply.
  await User.upsert({
    id,
    name: name ?? existingUser?.name,
    email: email ?? existingUser?.email,
    password: password === undefined ? existingUser?.password : hashPassword(password),
    role: role ?? existingUser?.role ?? 'user',
  }, { validate: false });

  return res.json({ message: 'User created or updated successfully' });
}

// A3. Write an API endpoint to find a user by their email address.
// GET /users/by-email?email=user1@gmail.com
export async function getUserByEmail(req, res) {
  const { email } = req.query;
  if (typeof email !== 'string' || !email) {
    return res.status(400).json({ message: 'Email is required.' });
  }

  const user = await User.findOne({
    where: { email },
    attributes: { exclude: ['password'] },
  });

  if (!user) return res.status(404).json({ message: 'no user found' });
  return res.json({ user });
}

// A4. Retrieve a user by their PK, excluding the "role" field from the response.
// GET /user/:id
export async function getUserById(req, res) {
  const user = await User.findByPk(req.params.id, {
    attributes: { exclude: ['role', 'password'] },
  });

  if (!user) return res.status(404).json({ message: 'no user found' });
  return res.json(user);
}
