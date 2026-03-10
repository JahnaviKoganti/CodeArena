angular.module('CodeArena').controller('AppController', [
  '$scope', '$rootScope', '$timeout', 'AuthService', 'ToastService',
  function($scope, $rootScope, $timeout, AuthService, ToastService) {

    $scope.currentPage      = 'home';
    $scope.activeModal      = null;
    $scope.isScrolled       = false;
    $scope.isMobileMenuOpen = false;
    $scope.currentUser      = AuthService.getCurrentUser();

    $scope.navigateTo = function(page) {
      if (page === 'dashboard' && !$scope.currentUser) {
        $scope.showModal('login');
        ToastService.info('Please log in to view your dashboard.');
        return;
      }
      $scope.currentPage = page;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    $scope.showModal  = function(type) { $scope.activeModal = type; };
    $scope.closeModal = function()     { $scope.activeModal = null; };

    $scope.logout = function() {
      AuthService.logout();
      $scope.currentUser = null;
      if ($scope.currentPage === 'dashboard') $scope.currentPage = 'home';
      ToastService.success('Logged out successfully.');
    };

    $scope.toggleMobileMenu = function() {
      $scope.isMobileMenuOpen = !$scope.isMobileMenuOpen;
    };

    window.addEventListener('scroll', function() {
      $timeout(function() { $scope.isScrolled = window.scrollY > 10; });
    });

    $rootScope.$on('userLoggedIn', function(evt, user) {
      $scope.currentUser = user;
      $scope.closeModal();
    });
  }
]);