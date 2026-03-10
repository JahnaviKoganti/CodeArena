angular.module('CodeArena').controller('HomeController', ['$scope','$interval', function($scope, $interval) {

  $scope.stats = { problems:0, users:0, submissions:0 };

  var targets = { problems:10, users:4800, submissions:32000 };
  var steps = 40, i = 0;
  var ticker = $interval(function() {
    i++; var t = i/steps;
    $scope.stats.problems    = Math.round(targets.problems    * t);
    $scope.stats.users       = Math.round(targets.users       * t);
    $scope.stats.submissions = Math.round(targets.submissions * t);
    if (i >= steps) $interval.cancel(ticker);
  }, 30);

  $scope.features = [
    { icon:'⚡', title:'Real-time Execution',    desc:'Run code instantly with runtime and memory stats.' },
    { icon:'🎯', title:'10+ Curated Problems',   desc:'Easy to Hard — arrays, graphs, DP, backtracking and more.' },
    { icon:'🏆', title:'Global Leaderboard',     desc:'Compete worldwide. Track rank, score and streak daily.' },
    { icon:'💡', title:'Progressive Hints',      desc:'Unlock guided hints without spoiling the full solution.' },
    { icon:'🌐', title:'Multi-Language Support', desc:'Solve in Python, JavaScript, Java, C++, and more.' },
    { icon:'📊', title:'Progress Dashboard',     desc:'Visualize solved counts, streaks, and submission history.' }
  ];

  $scope.languages = [
    { name:'Python',     color:'#3b82f6' }, { name:'JavaScript', color:'#eab308' },
    { name:'Java',       color:'#f97316' }, { name:'C++',        color:'#a855f7' },
    { name:'Go',         color:'#06b6d4' }, { name:'Rust',       color:'#ef4444' },
    { name:'TypeScript', color:'#3b82f6' }, { name:'Kotlin',     color:'#a855f7' },
    { name:'Swift',      color:'#f97316' }, { name:'C#',         color:'#22c55e' }
  ];

  $scope.heroCode = [
    'def twoSum(nums, target):',
    '    seen = {}',
    '    for i, num in enumerate(nums):',
    '        complement = target - num',
    '        if complement in seen:',
    '            return [seen[complement], i]',
    '        seen[num] = i',
    '',
    '# ✓ Accepted  |  Runtime: 4ms  |  100%'
  ].join('\n');
}]);