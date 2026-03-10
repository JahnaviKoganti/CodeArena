angular.module('CodeArena').controller('EditorController', [
  '$scope','$timeout','DataService','AuthService','ToastService',
  function($scope, $timeout, DataService, AuthService, ToastService) {

    var cm;
    $scope.panelCollapsed   = false;
    $scope.activeTab        = 'description';
    $scope.tcTab            = 'input';
    $scope.customInput      = '';
    $scope.isRunning        = false;
    $scope.runResult        = null;
    $scope.lineCount        = 1;
    $scope.openHints        = {};
    $scope.editorTheme      = 'dracula';
    $scope.selectedLanguage = 'python';
    $scope.userSubmissions  = [];
    $scope.activeProblem    = DataService.getProblemById(1);

    $scope.supportedLanguages = [
      { label:'Python 3',   value:'python',     cm:'python' },
      { label:'JavaScript', value:'javascript', cm:'javascript' },
      { label:'Java',       value:'java',       cm:'text/x-java' },
      { label:'C++',        value:'cpp',        cm:'text/x-c++src' }
    ];

    $timeout(function() {
      var ta = document.getElementById('code-editor');
      if (!ta) return;
      cm = CodeMirror.fromTextArea(ta, {
        mode: 'python', theme: 'dracula',
        lineNumbers: true, indentUnit: 4, tabSize: 4,
        autoCloseBrackets: true, matchBrackets: true,
        extraKeys: { 'Tab': function(cm){ cm.replaceSelection('    '); } }
      });
      cm.setValue($scope.activeProblem.starterCode.python);
      cm.on('change', function(){ $timeout(function(){ $scope.lineCount = cm.lineCount(); }); });
    }, 200);

    window.addEventListener('loadProblem', function(e) {
      $timeout(function() {
        $scope.activeProblem   = e.detail;
        $scope.activeTab       = 'description';
        $scope.runResult       = null;
        $scope.openHints       = {};
        var user = AuthService.getCurrentUser();
        $scope.userSubmissions = user ? AuthService.getSubmissions(user.id, e.detail.id) : [];
        if (cm && e.detail.starterCode) {
          var code = e.detail.starterCode[$scope.selectedLanguage] || e.detail.starterCode.python || '';
          cm.setValue(code);
          var langObj = $scope.supportedLanguages.find(function(l){ return l.value===$scope.selectedLanguage; });
          if (langObj) cm.setOption('mode', langObj.cm);
        }
      });
    });

    $scope.changeLanguage = function() {
      if (!cm) return;
      var l = $scope.supportedLanguages.find(function(l){ return l.value===$scope.selectedLanguage; });
      if (l) { cm.setOption('mode', l.cm); }
      var code = ($scope.activeProblem.starterCode||{})[$scope.selectedLanguage];
      if (code) { cm.setValue(code); ToastService.info('Switched to ' + l.label); }
    };

    $scope.changeTheme = function() { if (cm) cm.setOption('theme', $scope.editorTheme); };

    $scope.resetCode = function() {
      if (!cm) return;
      var code = ($scope.activeProblem.starterCode||{})[$scope.selectedLanguage] || '';
      cm.setValue(code);
      ToastService.info('Code reset.');
    };

    $scope.copyCode = function() {
      if (!cm) return;
      navigator.clipboard.writeText(cm.getValue())
        .then(function(){ ToastService.success('Copied to clipboard!'); })
        .catch(function(){ ToastService.error('Clipboard access denied.'); });
    };

    $scope.toggleHint = function(i) { $scope.openHints[i] = !$scope.openHints[i]; };

    $scope.runCode = function() {
      if (!cm) return;
      $scope.isRunning = true;
      $scope.tcTab     = 'output';
      $scope.runResult = null;
      var code = cm.getValue().trim();
      $timeout(function() {
        $scope.isRunning = false;
        if (!code) { $scope.runResult = { status:'error', message:'No code to run.', output:'Write some code first.' }; return; }
        var ok = code.length > 80;
        $scope.runResult = ok
          ? { status:'accepted', message:'Ran Successfully', output: simulateOut($scope.activeProblem, $scope.customInput), runtime: Math.floor(Math.random()*20)+2, memory: Math.floor(Math.random()*5000)+10000 }
          : { status:'rejected', message:'Wrong Answer', output: 'Expected: ' + (($scope.activeProblem.examples[0])||{}).output + '\nGot: null' };
      }, 800 + Math.random()*500);
    };

    function simulateOut(p, input) {
      if (input && input.trim()) return '→ ' + input.trim() + '\n(simulated output)';
      var ex = (p.examples||[])[0];
      return ex ? '→ ' + ex.output : '→ output';
    }

    $scope.submitCode = function() {
      var user = AuthService.getCurrentUser();
      if (!user) { ToastService.error('Please log in to submit.'); $scope.$parent.showModal('login'); return; }
      if (!cm) return;
      var code = cm.getValue().trim();
      if (!code) { ToastService.error('Write code before submitting!'); return; }
      $scope.isRunning = true; $scope.tcTab = 'output'; $scope.runResult = null;
      $timeout(function() {
        $scope.isRunning = false;
        var passed   = code.length > 100;
        var runtime  = Math.floor(Math.random()*50)+2;
        var memory   = Math.floor(Math.random()*8000)+10000;
        var langLabel = ($scope.supportedLanguages.find(function(l){ return l.value===$scope.selectedLanguage; })||{}).label || $scope.selectedLanguage;
        $scope.runResult = passed
          ? { status:'accepted', message:'Accepted ✓ — All test cases passed!', runtime:runtime, memory:memory }
          : { status:'rejected', message:'Wrong Answer — Some test cases failed.' };
        AuthService.addSubmission(user.id, {
          problemId: $scope.activeProblem.id,
          title:     $scope.activeProblem.title,
          status:    passed ? 'Accepted' : 'Wrong Answer',
          lang:      langLabel,
          runtime:   passed ? runtime : null,
          memory:    passed ? memory  : null,
          time:      new Date()
        });
        $scope.userSubmissions = AuthService.getSubmissions(user.id, $scope.activeProblem.id);
        if (passed) ToastService.success('🎉 Accepted! Great work!');
        else        ToastService.error('Wrong answer — check your logic.');
      }, 1200 + Math.random()*800);
    };
  }
]);