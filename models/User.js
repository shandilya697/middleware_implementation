let users = [];
let id = 1;

export const createUser = (username, password) => {
  const user = { id: id++, username, password };
  users.push(user);
  return user;
};

export const findUserByUsername = (username) => {
  return users.find(u => u.username === username);
};

export const findUserById = (id) => {
  return users.find(u => u.id === id);
};