angular.module('CodeArena').service('DataService', function() {

  var problems = [
    {
      id: 1, title: 'Two Sum', difficulty: 'Easy', acceptance: 49,
      tags: ['Array', 'Hash Table'],
      descriptionHtml: 'Given an array of integers <code>nums</code> and an integer <code>target</code>, return <strong>indices of the two numbers</strong> such that they add up to <code>target</code>.',
      examples: [
        { input: 'nums = [2,7,11,15], target = 9', output: '[0,1]', explanation: 'nums[0] + nums[1] == 9' },
        { input: 'nums = [3,2,4], target = 6', output: '[1,2]' }
      ],
      constraints: ['2 ≤ nums.length ≤ 10⁴', '-10⁹ ≤ nums[i] ≤ 10⁹', 'Only one valid answer exists.'],
      hints: ['Think about how a hash map can help.', 'Store the complement as you iterate.'],
      starterCode: {
        python:     'class Solution:\n    def twoSum(self, nums, target):\n        pass\n',
        javascript: 'var twoSum = function(nums, target) {\n    // Your code here\n};\n',
        java:       'class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        return new int[]{};\n    }\n}\n',
        cpp:        'class Solution {\npublic:\n    vector<int> twoSum(vector<int>& nums, int target) {\n        return {};\n    }\n};\n'
      }
    },
    {
      id: 2, title: 'Best Time to Buy and Sell Stock', difficulty: 'Easy', acceptance: 54,
      tags: ['Array', 'Dynamic Programming'],
      descriptionHtml: 'Given an array <code>prices</code> where <code>prices[i]</code> is the price of a stock on day <code>i</code>. Return the <strong>maximum profit</strong> you can achieve. If you cannot profit, return <code>0</code>.',
      examples: [
        { input: 'prices = [7,1,5,3,6,4]', output: '5', explanation: 'Buy day 2 (price=1), sell day 5 (price=6). Profit = 5.' },
        { input: 'prices = [7,6,4,3,1]', output: '0' }
      ],
      constraints: ['1 ≤ prices.length ≤ 10⁵', '0 ≤ prices[i] ≤ 10⁴'],
      hints: ['Track minimum price so far.', 'Compute profit at each step and update maximum.'],
      starterCode: {
        python:     'class Solution:\n    def maxProfit(self, prices):\n        pass\n',
        javascript: 'var maxProfit = function(prices) {\n    // Your code here\n};\n',
        java:       'class Solution {\n    public int maxProfit(int[] prices) {\n        return 0;\n    }\n}\n',
        cpp:        'class Solution {\npublic:\n    int maxProfit(vector<int>& prices) {\n        return 0;\n    }\n};\n'
      }
    },
    {
      id: 3, title: 'Valid Parentheses', difficulty: 'Easy', acceptance: 40,
      tags: ['String', 'Stack'],
      descriptionHtml: 'Given a string <code>s</code> containing only bracket characters, determine if the input string is <strong>valid</strong>. Open brackets must be closed by the same type of bracket in the correct order.',
      examples: [
        { input: 's = "()"', output: 'true' },
        { input: 's = "()[]{}"', output: 'true' },
        { input: 's = "(]"', output: 'false' }
      ],
      constraints: ['1 ≤ s.length ≤ 10⁴'],
      hints: ['Use a stack.', 'Push open brackets, pop and verify for close brackets.'],
      starterCode: {
        python:     'class Solution:\n    def isValid(self, s):\n        pass\n',
        javascript: 'var isValid = function(s) {\n    // Your code here\n};\n',
        java:       'class Solution {\n    public boolean isValid(String s) {\n        return false;\n    }\n}\n',
        cpp:        'class Solution {\npublic:\n    bool isValid(string s) {\n        return false;\n    }\n};\n'
      }
    },
    {
      id: 4, title: 'Maximum Subarray', difficulty: 'Medium', acceptance: 50,
      tags: ['Array', 'Dynamic Programming'],
      descriptionHtml: 'Given an integer array <code>nums</code>, find the <strong>subarray</strong> with the largest sum, and return its sum.',
      examples: [
        { input: 'nums = [-2,1,-3,4,-1,2,1,-5,4]', output: '6', explanation: 'Subarray [4,-1,2,1] has the largest sum 6.' },
        { input: 'nums = [1]', output: '1' }
      ],
      constraints: ['1 ≤ nums.length ≤ 10⁵', '-10⁴ ≤ nums[i] ≤ 10⁴'],
      hints: ["Try Kadane algorithm.", 'At each index, extend existing subarray or start new one.'],
      starterCode: {
        python:     'class Solution:\n    def maxSubArray(self, nums):\n        pass\n',
        javascript: 'var maxSubArray = function(nums) {\n    // Your code here\n};\n',
        java:       'class Solution {\n    public int maxSubArray(int[] nums) {\n        return 0;\n    }\n}\n',
        cpp:        'class Solution {\npublic:\n    int maxSubArray(vector<int>& nums) {\n        return 0;\n    }\n};\n'
      }
    },
    {
      id: 5, title: 'Climbing Stairs', difficulty: 'Easy', acceptance: 52,
      tags: ['Math', 'Dynamic Programming'],
      descriptionHtml: 'You are climbing a staircase of <code>n</code> steps. Each time you can climb <code>1</code> or <code>2</code> steps. In how many distinct ways can you climb to the top?',
      examples: [
        { input: 'n = 2', output: '2', explanation: '1+1 or 2.' },
        { input: 'n = 3', output: '3', explanation: '1+1+1, 1+2, 2+1.' }
      ],
      constraints: ['1 ≤ n ≤ 45'],
      hints: ['This is Fibonacci in disguise.'],
      starterCode: {
        python:     'class Solution:\n    def climbStairs(self, n):\n        pass\n',
        javascript: 'var climbStairs = function(n) {\n    // Your code here\n};\n',
        java:       'class Solution {\n    public int climbStairs(int n) {\n        return 0;\n    }\n}\n',
        cpp:        'class Solution {\npublic:\n    int climbStairs(int n) {\n        return 0;\n    }\n};\n'
      }
    },
    {
      id: 6, title: 'Binary Search', difficulty: 'Easy', acceptance: 56,
      tags: ['Array', 'Binary Search'],
      descriptionHtml: 'Given a sorted array <code>nums</code> and a <code>target</code>, return the index of target or <code>-1</code> if not found. Must run in <code>O(log n)</code>.',
      examples: [
        { input: 'nums = [-1,0,3,5,9,12], target = 9', output: '4' },
        { input: 'nums = [-1,0,3,5,9,12], target = 2', output: '-1' }
      ],
      constraints: ['1 ≤ nums.length ≤ 10⁴', 'All integers are unique.'],
      hints: ['Set left=0, right=n-1, compute mid each iteration.'],
      starterCode: {
        python:     'class Solution:\n    def search(self, nums, target):\n        pass\n',
        javascript: 'var search = function(nums, target) {\n    // Your code here\n};\n',
        java:       'class Solution {\n    public int search(int[] nums, int target) {\n            return -1;\n    }\n}\n',
        cpp:        'class Solution {\npublic:\n    int search(vector<int>& nums, int target) {\n        return -1;\n    }\n};\n'
      }
    },
    {
      id: 7, title: 'Number of Islands', difficulty: 'Medium', acceptance: 58,
      tags: ['Array', 'BFS', 'DFS', 'Graph'],
      descriptionHtml: 'Given an m x n grid of <code>1</code>s (land) and <code>0</code>s (water), return the number of islands. An island is surrounded by water and formed by connecting adjacent lands horizontally or vertically.',
      examples: [
        { input: 'grid = [["1","1","0"],["0","1","0"],["0","0","1"]]', output: '2' }
      ],
      constraints: ['1 ≤ m, n ≤ 300'],
      hints: ['Use DFS from each unvisited land cell.', 'Mark visited cells to avoid revisiting.'],
      starterCode: {
        python:     'class Solution:\n    def numIslands(self, grid):\n        pass\n',
        javascript: 'var numIslands = function(grid) {\n    // Your code here\n};\n',
        java:       'class Solution {\n    public int numIslands(char[][] grid) {\n        return 0;\n    }\n}\n',
        cpp:        'class Solution {\npublic:\n    int numIslands(vector<vector<char>>& grid) {\n        return 0;\n    }\n};\n'
      }
    },
    {
      id: 8, title: 'LRU Cache', difficulty: 'Medium', acceptance: 41,
      tags: ['Hash Table', 'Linked List', 'Design'],
      descriptionHtml: 'Design a data structure that follows the constraints of a <strong>Least Recently Used (LRU) cache</strong>. Implement <code>get</code> and <code>put</code>, both in <code>O(1)</code> time.',
      examples: [
        { input: 'LRUCache(2); put(1,1); put(2,2); get(1); put(3,3); get(2);', output: '1, -1' }
      ],
      constraints: ['1 ≤ capacity ≤ 3000'],
      hints: ['Use a HashMap + Doubly Linked List.', 'Python OrderedDict also works.'],
      starterCode: {
        python:     'class LRUCache:\n    def __init__(self, capacity):\n        pass\n    def get(self, key):\n        pass\n    def put(self, key, value):\n        pass\n',
        javascript: 'class LRUCache {\n    constructor(capacity) {}\n    get(key) {}\n    put(key, value) {}\n}\n',
        java:       'class LRUCache {\n    public LRUCache(int capacity) {}\n    public int get(int key) { return -1; }\n    public void put(int key, int value) {}\n}\n',
        cpp:        'class LRUCache {\npublic:\n    LRUCache(int capacity) {}\n    int get(int key) { return -1; }\n    void put(int key, int value) {}\n};\n'
      }
    },
    {
      id: 9, title: 'Word Search', difficulty: 'Medium', acceptance: 43,
      tags: ['Array', 'Backtracking', 'DFS'],
      descriptionHtml: 'Given an m x n grid of characters and a string <code>word</code>, return <code>true</code> if the word exists in the grid. The word can be constructed from sequentially adjacent cells horizontally or vertically.',
      examples: [
        { input: 'board = [["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], word = "ABCCED"', output: 'true' }
      ],
      constraints: ['1 ≤ m, n ≤ 6', '1 ≤ word.length ≤ 15'],
      hints: ['Backtracking DFS from each cell.', 'Mark cells as visited during traversal.'],
      starterCode: {
        python:     'class Solution:\n    def exist(self, board, word):\n        pass\n',
        javascript: 'var exist = function(board, word) {\n    // Your code here\n};\n',
        java:       'class Solution {\n    public boolean exist(char[][] board, String word) {\n        return false;\n    }\n}\n',
        cpp:        'class Solution {\npublic:\n    bool exist(vector<vector<char>>& board, string word) {\n        return false;\n    }\n};\n'
      }
    },
    {
      id: 10, title: 'Median of Two Sorted Arrays', difficulty: 'Hard', acceptance: 38,
      tags: ['Array', 'Binary Search', 'Divide & Conquer'],
      descriptionHtml: 'Given two sorted arrays <code>nums1</code> and <code>nums2</code>, return the <strong>median</strong> of the two sorted arrays. The overall run time complexity should be <code>O(log(m+n))</code>.',
      examples: [
        { input: 'nums1 = [1,3], nums2 = [2]', output: '2.00000' },
        { input: 'nums1 = [1,2], nums2 = [3,4]', output: '2.50000' }
      ],
      constraints: ['0 ≤ m, n ≤ 1000'],
      hints: ['Binary search on the smaller array.', 'Partition both arrays so left halves are less than or equal to right halves.'],
      starterCode: {
        python:     'class Solution:\n    def findMedianSortedArrays(self, nums1, nums2):\n        pass\n',
        javascript: 'var findMedianSortedArrays = function(nums1, nums2) {\n    // Your code here\n};\n',
        java:       'class Solution {\n    public double findMedianSortedArrays(int[] nums1, int[] nums2) {\n        return 0.0;\n    }\n}\n',
        cpp:        'class Solution {\npublic:\n    double findMedianSortedArrays(vector<int>& nums1, vector<int>& nums2) {\n        return 0.0;\n    }\n};\n'
      }
    }
  ];

  var leaderboardData = [
    { name: 'Arjun_Dev',    score: 9820, solved: 312, streak: 47, badge: '🔥 Hot',    avatarColor: '#7c3aed' },
    { name: 'priya_codes',  score: 9410, solved: 287, streak: 31, badge: '⚡ Fast',   avatarColor: '#2563eb' },
    { name: 'CodeNinja42',  score: 8970, solved: 265, streak: 22, badge: null,         avatarColor: '#059669' },
    { name: 'AlgoQueen',    score: 8540, solved: 251, streak: 18, badge: '👑 Elite',   avatarColor: '#d97706' },
    { name: 'ByteWizard',   score: 7880, solved: 234, streak: 14, badge: null,         avatarColor: '#dc2626' },
    { name: 'NullPointer',  score: 7210, solved: 198, streak: 9,  badge: null,         avatarColor: '#7c3aed' },
    { name: 'RecursiveRaj', score: 6440, solved: 171, streak: 12, badge: null,         avatarColor: '#16a34a' },
    { name: 'TechRookie99', score: 5120, solved: 134, streak: 7,  badge: '🌟 Rising',  avatarColor: '#ea580c' }
  ];

  return {
    getProblems:    function()    { return problems; },
    getProblemById: function(id)  { return problems.find(function(p){ return p.id===id; }); },
    getLeaderboard: function()    { return leaderboardData; },
    getTags: function() {
      var tags = {};
      problems.forEach(function(p){ p.tags.forEach(function(t){ tags[t]=1; }); });
      return Object.keys(tags).sort();
    }
  };
});