// Mock database (in production, use MongoDB)
let users = [];
let profiles = {};
let userCounter = 1;

export const db = {
  // User operations
  findUserByEmail: (email) => users.find((u) => u.email === email),
  findUserById: (id) => users.find((u) => u.id === id),
  createUser: (username, email, hashedPassword) => {
    const user = { id: userCounter++, username, email, password: hashedPassword };
    users.push(user);
    return { id: user.id, username: user.username, email: user.email };
  },

  // Profile operations
  getProfile: (userId) => profiles[userId] || null,
  updateProfile: (userId, data) => {
    profiles[userId] = { ...profiles[userId], ...data, updatedAt: new Date() };
    return profiles[userId];
  },

  // Skills and career data
  setCareerGoal: (userId, goal, experienceLevel) => {
    profiles[userId] = profiles[userId] || {};
    profiles[userId].careerGoal = goal;
    profiles[userId].experienceLevel = experienceLevel;
    return profiles[userId];
  },

  getCareerGoal: (userId) => {
    const profile = profiles[userId];
    return profile ? { careerGoal: profile.careerGoal, experienceLevel: profile.experienceLevel } : null;
  },
};
