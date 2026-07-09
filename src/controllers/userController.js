let users = [
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com"
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane@example.com"
  }
];

let nextId = 3;

const getAllUsers = (req, res) => {
  res.status(200).json({
    message: "Users fetched successfully",
    data: users
  });
};

const getUserById = (req, res) => {
  const id = Number(req.params.id);
  const user = users.find((currentUser) => currentUser.id === id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  return res.status(200).json({
    message: "User fetched successfully",
    data: user
  });
};

const createUser = (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ message: "Name and email are required" });
  }

  const newUser = {
    id: nextId,
    name,
    email
  };

  nextId += 1;
  users.push(newUser);

  return res.status(201).json({
    message: "User created successfully",
    data: newUser
  });
};

const updateUser = (req, res) => {
  const id = Number(req.params.id);
  const { name, email } = req.body;
  const user = users.find((currentUser) => currentUser.id === id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  if (name) {
    user.name = name;
  }

  if (email) {
    user.email = email;
  }

  return res.status(200).json({
    message: "User updated successfully",
    data: user
  });
};

const deleteUser = (req, res) => {
  const id = Number(req.params.id);
  const userExists = users.some((currentUser) => currentUser.id === id);

  if (!userExists) {
    return res.status(404).json({ message: "User not found" });
  }

  users = users.filter((currentUser) => currentUser.id !== id);

  return res.status(200).json({ message: "User deleted successfully" });
};

module.exports = {
  createUser,
  deleteUser,
  getAllUsers,
  getUserById,
  updateUser
};
