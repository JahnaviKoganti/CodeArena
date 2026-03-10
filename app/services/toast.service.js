angular.module('CodeArena').service('ToastService', ['$rootScope', '$timeout', function($rootScope, $timeout) {
  $rootScope.toasts = [];

  function show(msg, type, ms) {
    var t = { message: msg, type: type || 'info', id: Date.now() };
    $rootScope.toasts.push(t);
    $timeout(function() {
      var i = $rootScope.toasts.indexOf(t);
      if (i !== -1) $rootScope.toasts.splice(i, 1);
    }, ms || 3000);
  }

  return {
    success: function(m) { show(m, 'success'); },
    error:   function(m) { show(m, 'error', 4000); },
    info:    function(m) { show(m, 'info'); }
  };
}]);