angular.module('CodeArena').controller('ProblemsController', [
  '$scope','DataService','AuthService',
  function($scope, DataService, AuthService) {

    var all = DataService.getProblems();
    $scope.difficulties       = ['All','Easy','Medium','Hard'];
    $scope.selectedDifficulty = 'All';
    $scope.tags               = DataService.getTags();
    $scope.selectedTag        = '';
    $scope.searchQuery        = '';
    $scope.filteredProblems   = all;

    $scope.difficultyColor = function(d) {
      return d==='Easy'?'#22c55e': d==='Medium'?'#eab308': d==='Hard'?'#ef4444':'inherit';
    };

    $scope.selectDifficulty = function(d) {
      $scope.selectedDifficulty = d;
      $scope.filterProblems();
    };

    $scope.filterProblems = function() {
      $scope.filteredProblems = all.filter(function(p) {
        var diffOk = $scope.selectedDifficulty==='All' || p.difficulty===$scope.selectedDifficulty;
        var tagOk  = !$scope.selectedTag || p.tags.indexOf($scope.selectedTag)!==-1;
        return diffOk && tagOk;
      });
    };

    $scope.isSolved = function(id) {
      var user = AuthService.getCurrentUser();
      return user ? AuthService.isSolved(user.id, id) : false;
    };

    $scope.openProblem = function(p) {
      $scope.$parent.navigateTo('editor');
      setTimeout(function() {
        window.dispatchEvent(new CustomEvent('loadProblem', { detail: p }));
      }, 150);
    };
  }
]);