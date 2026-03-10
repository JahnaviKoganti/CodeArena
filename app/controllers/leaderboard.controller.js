// --- LEADERBOARD ---
angular.module('CodeArena').controller('LeaderboardController', [
  '$scope','DataService','AuthService',
  function($scope, DataService, AuthService) {

    $scope.filters      = ['This Month','All Time','This Week'];
    $scope.activeFilter = 'This Month';
    $scope.currentUser  = AuthService.getCurrentUser() || { name:'' };

    var base = DataService.getLeaderboard().slice();
    var user = AuthService.getCurrentUser();
    if (user) {
      var alreadyIn = base.find(function(u){ return u.name===user.name; });
      if (!alreadyIn) {
        var solved = AuthService.getSolvedCount(user.id);
        base.push({ name:user.name, score:solved*200+(user.streak||0)*50, solved:solved, streak:user.streak||0, badge:null, avatarColor:'#7c3aed' });
      }
    }
    $scope.leaderboardData = base;

    $scope.setFilter = function(f) {
      $scope.activeFilter = f;
      var factor = f==='This Week'?0.3: f==='This Month'?0.7: 1;
      $scope.leaderboardData = base.map(function(u) {
        return angular.extend({}, u, { score: Math.round(u.score*factor+Math.random()*100), solved: Math.round(u.solved*factor) });
      });
    };
  }
]);

// --- DASHBOARD ---
angular.module('CodeArena').controller('DashboardController', [
  '$scope','AuthService','DataService',
  function($scope, AuthService, DataService) {

    var user = AuthService.getCurrentUser();
    $scope.currentUser = user;
    if (!user) return;

    var allSubs  = AuthService.getAllSubmissions(user.id);
    var solved   = AuthService.getSolvedCount(user.id);
    var accepted = allSubs.filter(function(s){ return s.status==='Accepted'; });

    $scope.dashStats = [
      { icon:'✅', label:'Problems Solved',  value: solved,                                                color:'rgba(34,197,94,0.2)'  },
      { icon:'📤', label:'Total Submissions', value: allSubs.length,                                       color:'rgba(124,58,237,0.2)' },
      { icon:'🎯', label:'Acceptance Rate',   value: allSubs.length ? Math.round(accepted.length/allSubs.length*100)+'%' : '0%', color:'rgba(6,182,212,0.2)' },
      { icon:'🔥', label:'Current Streak',    value: (user.streak||0)+' days',                             color:'rgba(249,115,22,0.2)' }
    ];

    $scope.recentActivity = allSubs.slice(0,8).map(function(s) {
      var d = new Date(s.time);
      return angular.extend({}, s, { time: isNaN(d)?'just now': d.toLocaleDateString() });
    });

    var allProblems  = DataService.getProblems();
    var totals       = { Easy:0, Medium:0, Hard:0 };
    allProblems.forEach(function(p){ totals[p.difficulty]++; });
    var solvedByDiff = { Easy:0, Medium:0, Hard:0 };
    (user.solvedProblems||[]).forEach(function(id) {
      var p = DataService.getProblemById(id);
      if (p) solvedByDiff[p.difficulty]++;
    });

    $scope.progressData = [
      { label:'Easy',   solved:solvedByDiff.Easy,   pct: totals.Easy   ? solvedByDiff.Easy/totals.Easy*100   : 0, color:'#22c55e' },
      { label:'Medium', solved:solvedByDiff.Medium, pct: totals.Medium ? solvedByDiff.Medium/totals.Medium*100: 0, color:'#eab308' },
      { label:'Hard',   solved:solvedByDiff.Hard,   pct: totals.Hard   ? solvedByDiff.Hard/totals.Hard*100   : 0, color:'#ef4444' }
    ];
  }
]);

// --- AUTH ---
angular.module('CodeArena').controller('AuthController', [
  '$scope','$rootScope','AuthService','ToastService',
  function($scope, $rootScope, AuthService, ToastService) {

    $scope.loginForm    = { email:'', password:'' };
    $scope.registerForm = { name:'', email:'', password:'' };
    $scope.authError    = '';

    $scope.login = function() {
      $scope.authError = '';
      if (!$scope.loginForm.email || !$scope.loginForm.password) { $scope.authError='Please fill in all fields.'; return; }
      var r = AuthService.login($scope.loginForm.email, $scope.loginForm.password);
      if (r.success) {
        $rootScope.$emit('userLoggedIn', r.user);
        ToastService.success('Welcome back, ' + r.user.name + '!');
        $scope.loginForm = { email:'', password:'' };
      } else { $scope.authError = r.error; }
    };

    $scope.register = function() {
      $scope.authError = '';
      if (!$scope.registerForm.name || !$scope.registerForm.email || !$scope.registerForm.password) { $scope.authError='Please fill in all fields.'; return; }
      var r = AuthService.register($scope.registerForm.name, $scope.registerForm.email, $scope.registerForm.password);
      if (r.success) {
        $rootScope.$emit('userLoggedIn', r.user);
        ToastService.success('Welcome to CodeArena, ' + r.user.name + '!');
        $scope.registerForm = { name:'', email:'', password:'' };
      } else { $scope.authError = r.error; }
    };
  }
]);