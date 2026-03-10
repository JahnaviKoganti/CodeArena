angular.module('CodeArena').service('AuthService', function() {

  var USERS_KEY   = 'codearena_users';
  var SESSION_KEY = 'codearena_session';

  function getUsers() {
    try { return JSON.parse(localStorage.getItem(USERS_KEY)) || []; }
    catch(e) { return []; }
  }
  function saveUsers(u) { localStorage.setItem(USERS_KEY, JSON.stringify(u)); }
  function getSession() {
    try { return JSON.parse(localStorage.getItem(SESSION_KEY)); }
    catch(e) { return null; }
  }

  (function seedDemo() {
    var users = getUsers();
    if (!users.find(function(u) { return u.email === 'demo@codearena.io'; })) {
      users.push({
        id: 1, name: 'DemoUser',
        email: 'demo@codearena.io', password: 'demo123',
        streak: 7, solvedProblems: [1, 3, 5],
        submissions: [
          { problemId: 1, title: 'Two Sum',           status: 'Accepted',     lang: 'Python',     runtime: 4,  memory: 14080, time: new Date(Date.now() - 3600000)   },
          { problemId: 3, title: 'Valid Parentheses',  status: 'Accepted',     lang: 'JavaScript', runtime: 8,  memory: 12800, time: new Date(Date.now() - 7200000)   },
          { problemId: 2, title: 'Buy Sell Stock',     status: 'Wrong Answer', lang: 'Python',     runtime: null, memory: null, time: new Date(Date.now() - 86400000)  },
          { problemId: 5, title: 'Climbing Stairs',    status: 'Accepted',     lang: 'Java',       runtime: 1,  memory: 9216,  time: new Date(Date.now() - 172800000) }
        ]
      });
      saveUsers(users);
    }
  })();

  return {
    getCurrentUser: function() {
      var s = getSession();
      if (!s) return null;
      return getUsers().find(function(u) { return u.id === s.userId; }) || null;
    },
    login: function(email, password) {
      var user = getUsers().find(function(u) {
        return u.email === email && u.password === password;
      });
      if (!user) return { success: false, error: 'Invalid email or password.' };
      localStorage.setItem(SESSION_KEY, JSON.stringify({ userId: user.id }));
      return { success: true, user: user };
    },
    register: function(name, email, password) {
      var users = getUsers();
      if (users.find(function(u) { return u.email === email; }))
        return { success: false, error: 'Email already registered.' };
      if (name.length < 3)
        return { success: false, error: 'Username must be at least 3 characters.' };
      if (password.length < 6)
        return { success: false, error: 'Password must be at least 6 characters.' };
      var newUser = {
        id: Date.now(), name: name, email: email, password: password,
        streak: 0, solvedProblems: [], submissions: []
      };
      users.push(newUser);
      saveUsers(users);
      localStorage.setItem(SESSION_KEY, JSON.stringify({ userId: newUser.id }));
      return { success: true, user: newUser };
    },
    logout: function() { localStorage.removeItem(SESSION_KEY); },
    addSubmission: function(userId, sub) {
      var users = getUsers();
      var user  = users.find(function(u) { return u.id === userId; });
      if (!user) return;
      user.submissions = user.submissions || [];
      user.submissions.unshift(sub);
      if (sub.status === 'Accepted' && user.solvedProblems.indexOf(sub.problemId) === -1)
        user.solvedProblems.push(sub.problemId);
      saveUsers(users);
    },
    isSolved: function(userId, problemId) {
      var user = getUsers().find(function(u) { return u.id === userId; });
      return user ? (user.solvedProblems || []).indexOf(problemId) !== -1 : false;
    },
    getSubmissions: function(userId, problemId) {
      var user = getUsers().find(function(u) { return u.id === userId; });
      return user ? (user.submissions || []).filter(function(s) { return s.problemId === problemId; }) : [];
    },
    getAllSubmissions: function(userId) {
      var user = getUsers().find(function(u) { return u.id === userId; });
      return user ? (user.submissions || []) : [];
    },
    getSolvedCount: function(userId) {
      var user = getUsers().find(function(u) { return u.id === userId; });
      return user ? (user.solvedProblems || []).length : 0;
    }
  };
});