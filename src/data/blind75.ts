import { Problem } from '../types';

export const BLIND_75_PROBLEMS: Problem[] = [
  // --- ARRAYS & HASHING ---
  {
    id: 'two-sum',
    mode: 'coding',
    title: 'Two Sum',
    category: 'Arrays & Hashing',
    difficulty: 'Easy',
    description: `Given an array of integers \`nums\` and an integer \`target\`, return *indices of the two numbers such that they add up to \`target\`*.

You may assume that each input would have ***exactly one solution***, and you may not use the same element twice.

You can return the answer in any order.`,
    constraints: [
      '2 <= nums.length <= 10^4',
      '-10^9 <= nums[i] <= 10^9',
      '-10^9 <= target <= 10^9',
      'Only one valid answer exists.'
    ],
    examples: [
      { input: 'nums = [2,7,11,15], target = 9', output: '[0,1]', explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].' },
      { input: 'nums = [3,2,4], target = 6', output: '[1,2]' }
    ],
    starterCode: {
      python: `def twoSum(nums: list[int], target: int) -> list[int]:
    # Write your solution here
    pass`,
      javascript: `function twoSum(nums, target) {
  // Write your solution here
}`,
      typescript: `function twoSum(nums: number[], target: number): number[] {
  return [];
}`
    },
    optimalComplexity: { time: 'O(N)', space: 'O(N)' },
    commonEdgeCases: ['Negative numbers in nums', 'Target is 0 or negative', 'Duplicate values in nums'],
    escalationPrompts: [
      'What if the input array is already sorted? Can you do it in O(1) extra space?',
      'How would you return all unique pairs that sum up to target if duplicates exist?'
    ]
  },
  {
    id: 'best-time-stock',
    mode: 'coding',
    title: 'Best Time to Buy and Sell Stock',
    category: 'Arrays & Hashing',
    difficulty: 'Easy',
    description: `You are given an array \`prices\` where \`prices[i]\` is the price of a given stock on the \`i\`-th day.

You want to maximize your profit by choosing a **single day** to buy one stock and choosing a **different day in the future** to sell that stock.

Return *the maximum profit you can achieve from this transaction*. If you cannot achieve any profit, return \`0\`.`,
    constraints: [
      '1 <= prices.length <= 10^5',
      '0 <= prices[i] <= 10^4'
    ],
    examples: [
      { input: 'prices = [7,1,5,3,6,4]', output: '5', explanation: 'Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6-1 = 5.' }
    ],
    starterCode: {
      python: `def maxProfit(prices: list[int]) -> int:
    pass`,
      javascript: `function maxProfit(prices) {
}`,
      typescript: `function maxProfit(prices: number[]): number {
  return 0;
}`
    },
    optimalComplexity: { time: 'O(N)', space: 'O(1)' },
    commonEdgeCases: ['Prices in strictly decreasing order', 'Single day price', 'All prices equal'],
    escalationPrompts: [
      'What if you are allowed to complete as many transactions as you like (Buy and Sell Stock II)?',
      'What if there is a transaction fee for every sell operation?'
    ]
  },
  {
    id: 'contains-duplicate',
    mode: 'coding',
    title: 'Contains Duplicate',
    category: 'Arrays & Hashing',
    difficulty: 'Easy',
    description: `Given an integer array \`nums\`, return \`true\` if any value appears **at least twice** in the array, and return \`false\` if every element is distinct.`,
    constraints: ['1 <= nums.length <= 10^5', '-10^9 <= nums[i] <= 10^9'],
    examples: [{ input: 'nums = [1,2,3,1]', output: 'true' }],
    starterCode: {
      python: `def containsDuplicate(nums: list[int]) -> bool:
    pass`,
      javascript: `function containsDuplicate(nums) {
}`,
      typescript: `function containsDuplicate(nums: number[]): boolean {
  return false;
}`
    },
    optimalComplexity: { time: 'O(N)', space: 'O(N)' },
    commonEdgeCases: ['Single element array', 'All elements identical'],
    escalationPrompts: ['What if memory is severely constrained and you cannot use extra space (hash set)?']
  },
  {
    id: 'product-array-except-self',
    mode: 'coding',
    title: 'Product of Array Except Self',
    category: 'Arrays & Hashing',
    difficulty: 'Medium',
    description: `Given an integer array \`nums\`, return *an array \`answer\` such that \`answer[i]\` is equal to the product of all the elements of \`nums\` except \`nums[i]\`*.

The product of any prefix or suffix of \`nums\` is **guaranteed** to fit in a 32-bit integer.

You must write an algorithm that runs in **O(n)** time and without using the division operation.`,
    constraints: ['2 <= nums.length <= 10^5', '-30 <= nums[i] <= 30'],
    examples: [{ input: 'nums = [1,2,3,4]', output: '[24,12,8,6]' }],
    starterCode: {
      python: `def productExceptSelf(nums: list[int]) -> list[int]:
    pass`,
      javascript: `function productExceptSelf(nums) {
}`,
      typescript: `function productExceptSelf(nums: number[]): number[] {
  return [];
}`
    },
    optimalComplexity: { time: 'O(N)', space: 'O(1) extra space' },
    commonEdgeCases: ['Array containing one zero', 'Array containing multiple zeros', 'Negative values'],
    escalationPrompts: ['How do prefix and suffix product passes allow you to solve this in O(1) auxiliary space?']
  },
  {
    id: 'maximum-subarray',
    mode: 'coding',
    title: 'Maximum Subarray (Kadane\'s Algorithm)',
    category: 'Arrays & Hashing',
    difficulty: 'Medium',
    description: `Given an integer array \`nums\`, find the subarray with the largest sum, and return *its sum*.`,
    constraints: ['1 <= nums.length <= 10^5', '-10^4 <= nums[i] <= 10^4'],
    examples: [{ input: 'nums = [-2,1,-3,4,-1,2,1,-5,4]', output: '6', explanation: 'Subarray [4,-1,2,1] has the largest sum 6.' }],
    starterCode: {
      python: `def maxSubArray(nums: list[int]) -> int:
    pass`,
      javascript: `function maxSubArray(nums) {
}`,
      typescript: `function maxSubArray(nums: number[]): number {
  return 0;
}`
    },
    optimalComplexity: { time: 'O(N)', space: 'O(1)' },
    commonEdgeCases: ['All elements are negative', 'Single element array'],
    escalationPrompts: ['How would you implement a Divide and Conquer approach for this problem?']
  },
  {
    id: 'maximum-product-subarray',
    mode: 'coding',
    title: 'Maximum Product Subarray',
    category: 'Arrays & Hashing',
    difficulty: 'Medium',
    description: `Given an integer array \`nums\`, find a subarray that has the largest product, and return *the product*.`,
    constraints: ['1 <= nums.length <= 2 * 10^4', '-10 <= nums[i] <= 10'],
    examples: [{ input: 'nums = [2,3,-2,4]', output: '6' }],
    starterCode: {
      python: `def maxProduct(nums: list[int]) -> int:
    pass`,
      javascript: `function maxProduct(nums) {
}`,
      typescript: `function maxProduct(nums: number[]): number {
  return 0;
}`
    },
    optimalComplexity: { time: 'O(N)', space: 'O(1)' },
    commonEdgeCases: ['Zeros in array', 'Odd number of negative elements', 'Even number of negative elements'],
    escalationPrompts: ['Why must we keep track of both minimum and maximum product at each step?']
  },
  {
    id: 'three-sum',
    mode: 'coding',
    title: '3Sum',
    category: 'Two Pointers',
    difficulty: 'Medium',
    description: `Given an integer array nums, return all the triplets \`[nums[i], nums[j], nums[k]]\` such that \`i != j\`, \`i != k\`, and \`j != k\`, and \`nums[i] + nums[j] + nums[k] == 0\`.

Notice that the solution set must not contain duplicate triplets.`,
    constraints: ['3 <= nums.length <= 3000', '-10^5 <= nums[i] <= 10^5'],
    examples: [{ input: 'nums = [-1,0,1,2,-1,-4]', output: '[[-1,-1,2],[-1,0,1]]' }],
    starterCode: {
      python: `def threeSum(nums: list[int]) -> list[list[int]]:
    pass`,
      javascript: `function threeSum(nums) {
}`,
      typescript: `function threeSum(nums: number[]): number[][] {
  return [];
}`
    },
    optimalComplexity: { time: 'O(N^2)', space: 'O(1) extra space (ignoring output)' },
    commonEdgeCases: ['All elements are zero', 'No valid triplets exist', 'Duplicate triplets in input'],
    escalationPrompts: ['How do you avoid duplicate triplets without using a Hash Set?']
  },
  {
    id: 'container-with-most-water',
    mode: 'coding',
    title: 'Container With Most Water',
    category: 'Two Pointers',
    difficulty: 'Medium',
    description: `You are given an integer array \`height\` of length \`n\`. There are \`n\` vertical lines drawn such that the two endpoints of the \`i\`-th line are \`(i, 0)\` and \`(i, height[i])\`.

Find two lines that together with the x-axis form a container, such that the container contains the most water.

Return *the maximum amount of water a container can store*.`,
    constraints: ['n == height.length', '2 <= n <= 10^5', '0 <= height[i] <= 10^4'],
    examples: [{ input: 'height = [1,8,6,2,5,4,8,3,7]', output: '49' }],
    starterCode: {
      python: `def maxArea(height: list[int]) -> int:
    pass`,
      javascript: `function maxArea(height) {
}`,
      typescript: `function maxArea(height: number[]): number {
  return 0;
}`
    },
    optimalComplexity: { time: 'O(N)', space: 'O(1)' },
    commonEdgeCases: ['All heights equal', 'Strictly increasing heights'],
    escalationPrompts: ['Prove why moving the pointer pointing to the shorter line is optimal.']
  },
  {
    id: 'search-rotated-sorted-array',
    mode: 'coding',
    title: 'Search in Rotated Sorted Array',
    category: 'Binary Search',
    difficulty: 'Medium',
    description: `There is an integer array \`nums\` sorted in ascending order (with **distinct** values).

Prior to being passed to your function, \`nums\` is **possibly rotated** at an unknown pivot index \`k\`.

Given the array \`nums\` after the possible rotation and an integer \`target\`, return *the index of \`target\` if it is in \`nums\`, or \`-1\` if it is not in \`nums\`*.

You must write an algorithm with **O(log n)** runtime complexity.`,
    constraints: ['1 <= nums.length <= 5000', '-10^4 <= nums[i] <= 10^4'],
    examples: [{ input: 'nums = [4,5,6,7,0,1,2], target = 0', output: '4' }],
    starterCode: {
      python: `def search(nums: list[int], target: int) -> int:
    pass`,
      javascript: `function search(nums, target) {
}`,
      typescript: `function search(nums: number[], target: number): number {
  return -1;
}`
    },
    optimalComplexity: { time: 'O(log N)', space: 'O(1)' },
    commonEdgeCases: ['Array is not rotated', 'Target not found', 'Single element array'],
    escalationPrompts: ['What if duplicates are allowed in the array (Search in Rotated Sorted Array II)?']
  },

  // --- SLIDING WINDOW & STRINGS ---
  {
    id: 'longest-substring-no-repeat',
    mode: 'coding',
    title: 'Longest Substring Without Repeating Characters',
    category: 'Sliding Window',
    difficulty: 'Medium',
    description: `Given a string \`s\`, find the length of the **longest substring** without repeating characters.`,
    constraints: ['0 <= s.length <= 5 * 10^4', 's consists of English letters, digits, symbols and spaces.'],
    examples: [{ input: 's = "abcabcbb"', output: '3', explanation: 'The answer is "abc", with the length of 3.' }],
    starterCode: {
      python: `def lengthOfLongestSubstring(s: str) -> int:
    pass`,
      javascript: `function lengthOfLongestSubstring(s) {
}`,
      typescript: `function lengthOfLongestSubstring(s: string): number {
  return 0;
}`
    },
    optimalComplexity: { time: 'O(N)', space: 'O(min(N, M))' },
    commonEdgeCases: ['Empty string', 'All characters identical', 'String with spaces and symbols'],
    escalationPrompts: ['How do you optimize character index lookups using an array of size 128/256?']
  },
  {
    id: 'minimum-window-substring',
    mode: 'coding',
    title: 'Minimum Window Substring',
    category: 'Sliding Window',
    difficulty: 'Hard',
    description: `Given two strings \`s\` and \`t\` of lengths \`m\` and \`n\` respectively, return *the **minimum window substring** of \`s\` such that every character in \`t\` (including duplicates) is included in the window*. If there is no such substring, return the empty string \`""\`.`,
    constraints: ['1 <= m, n <= 10^5', 's and t consist of uppercase and lowercase English letters.'],
    examples: [{ input: 's = "ADOBECODEBANC", t = "ABC"', output: '"BANC"' }],
    starterCode: {
      python: `def minWindow(s: str, t: str) -> str:
    pass`,
      javascript: `function minWindow(s, t) {
}`,
      typescript: `function minWindow(s: string, t: string): string {
  return "";
}`
    },
    optimalComplexity: { time: 'O(M + N)', space: 'O(M + N)' },
    commonEdgeCases: ['t is longer than s', 'No valid window exists', 's and t are identical'],
    escalationPrompts: ['How do you manage matching counts efficiently using a single frequency deficit counter?']
  },
  {
    id: 'valid-anagram',
    mode: 'coding',
    title: 'Valid Anagram',
    category: 'Strings',
    difficulty: 'Easy',
    description: `Given two strings \`s\` and \`t\`, return \`true\` if \`t\` is an anagram of \`s\`, and \`false\` otherwise.`,
    constraints: ['1 <= s.length, t.length <= 5 * 10^4'],
    examples: [{ input: 's = "anagram", t = "nagaram"', output: 'true' }],
    starterCode: {
      python: `def isAnagram(s: str, t: str) -> bool:
    pass`,
      javascript: `function isAnagram(s, t) {
}`,
      typescript: `function isAnagram(s: string, t: string): boolean {
  return false;
}`
    },
    optimalComplexity: { time: 'O(N)', space: 'O(1) (fixed 26 chars)' },
    commonEdgeCases: ['Different length strings', 'Unicode inputs'],
    escalationPrompts: ['What if the inputs contain Unicode characters? How does that change your space complexity?']
  },
  {
    id: 'group-anagrams',
    mode: 'coding',
    title: 'Group Anagrams',
    category: 'Strings',
    difficulty: 'Medium',
    description: `Given an array of strings \`strs\`, group the anagrams together. You can return the answer in any order.`,
    constraints: ['1 <= strs.length <= 10^4', '0 <= strs[i].length <= 100'],
    examples: [{ input: 'strs = ["eat","tea","tan","ate","nat","bat"]', output: '[["bat"],["nat","tan"],["ate","eat","tea"]]' }],
    starterCode: {
      python: `def groupAnagrams(strs: list[str]) -> list[list[str]]:
    pass`,
      javascript: `function groupAnagrams(strs) {
}`,
      typescript: `function groupAnagrams(strs: string[]): string[][] {
  return [];
}`
    },
    optimalComplexity: { time: 'O(N * K)', space: 'O(N * K)' },
    commonEdgeCases: ['Array of empty strings', 'Single string input'],
    escalationPrompts: ['Compare frequency character array tuple keys vs sorted string keys for hash map grouping.']
  },
  {
    id: 'valid-parentheses',
    mode: 'coding',
    title: 'Valid Parentheses',
    category: 'Stack',
    difficulty: 'Easy',
    description: `Given a string \`s\` containing just the characters \`'('\`, \`')'\`, \`'{'\`, \`'}'\`, \`'['\` and \`']'\`, determine if the input string is valid.`,
    constraints: ['1 <= s.length <= 10^4'],
    examples: [{ input: 's = "()[]{}"', output: 'true' }],
    starterCode: {
      python: `def isValid(s: str) -> bool:
    pass`,
      javascript: `function isValid(s) {
}`,
      typescript: `function isValid(s: string): boolean {
  return false;
}`
    },
    optimalComplexity: { time: 'O(N)', space: 'O(N)' },
    commonEdgeCases: ['Odd length string', 'Starts with closing bracket', 'Only opening brackets'],
    escalationPrompts: ['How do you adapt this to find the minimum number of parentheses additions required to make a string valid?']
  },

  // --- TREES & GRAPHS ---
  {
    id: 'invert-binary-tree',
    mode: 'coding',
    title: 'Invert Binary Tree',
    category: 'Trees',
    difficulty: 'Easy',
    description: `Given the root of a binary tree, invert the tree, and return *its root*.`,
    constraints: ['The number of nodes in the tree is in the range [0, 100].'],
    examples: [{ input: 'root = [4,2,7,1,3,6,9]', output: '[4,7,2,9,6,3,1]' }],
    starterCode: {
      python: `# class TreeNode:
#     def __init__(self, val=0, left=None, right=None):
#         self.val = val
#         self.left = left
#         self.right = right

def invertTree(root):
    pass`,
      javascript: `function invertTree(root) {
}`,
      typescript: `function invertTree(root: any): any {
  return null;
}`
    },
    optimalComplexity: { time: 'O(N)', space: 'O(H)' },
    commonEdgeCases: ['Empty tree (root == null)', 'Single node tree', 'Unbalanced skewed tree'],
    escalationPrompts: ['How do you implement this iteratively using BFS queue or DFS stack?']
  },
  {
    id: 'number-of-islands',
    mode: 'coding',
    title: 'Number of Islands',
    category: 'Graphs',
    difficulty: 'Medium',
    description: `Given an \`m x n\` 2D binary grid \`grid\` which represents a map of \`'1'\`s (land) and \`'0'\`s (water), return *the number of islands*.

An **island** is surrounded by water and is formed by connecting adjacent lands horizontally or vertically.`,
    constraints: ['m == grid.length', 'n == grid[i].length', '1 <= m, n <= 300'],
    examples: [{ input: 'grid = [["1","1","1","1","0"],["1","1","0","1","0"],["1","1","0","0","0"],["0","0","0","0","0"]]', output: '1' }],
    starterCode: {
      python: `def numIslands(grid: list[list[str]]) -> int:
    pass`,
      javascript: `function numIslands(grid) {
}`,
      typescript: `function numIslands(grid: string[][]): number {
  return 0;
}`
    },
    optimalComplexity: { time: 'O(M * N)', space: 'O(M * N)' },
    commonEdgeCases: ['Grid with all 0s', 'Grid with all 1s', '1x1 grid'],
    escalationPrompts: ['How would you solve this using Union-Find (Disjoint Set Union)?']
  },
  {
    id: 'course-schedule',
    mode: 'coding',
    title: 'Course Schedule (Cycle Detection / Topo Sort)',
    category: 'Graphs',
    difficulty: 'Medium',
    description: `There are a total of \`numCourses\` courses you have to take, labeled from \`0\` to \`numCourses - 1\`. You are given an array \`prerequisites\` where \`prerequisites[i] = [a, b]\` indicates that you **must** take course \`b\` first if you want to take course \`a\`.

Return \`true\` if you can finish all courses. Otherwise, return \`false\`.`,
    constraints: ['1 <= numCourses <= 2000', '0 <= prerequisites.length <= 5000'],
    examples: [{ input: 'numCourses = 2, prerequisites = [[1,0]]', output: 'true' }],
    starterCode: {
      python: `def canFinish(numCourses: int, prerequisites: list[list[int]]) -> bool:
    pass`,
      javascript: `function canFinish(numCourses, prerequisites) {
}`,
      typescript: `function canFinish(numCourses: number, prerequisites: number[][]): boolean {
  return false;
}`
    },
    optimalComplexity: { time: 'O(V + E)', space: 'O(V + E)' },
    commonEdgeCases: ['Self loop in prerequisites', 'Disconnected subgraphs', 'No prerequisites'],
    escalationPrompts: ['Compare Kahn\'s Algorithm (BFS indegree) vs DFS color-marking for topological sort.']
  },

  // --- DYNAMIC PROGRAMMING ---
  {
    id: 'climbing-stairs',
    mode: 'coding',
    title: 'Climbing Stairs',
    category: 'Dynamic Programming',
    difficulty: 'Easy',
    description: `You are climbing a staircase. It takes \`n\` steps to reach the top.

Each time you can either climb \`1\` or \`2\` steps. In how many distinct ways can you climb to the top?`,
    constraints: ['1 <= n <= 45'],
    examples: [{ input: 'n = 3', output: '3', explanation: '1+1+1, 1+2, 2+1' }],
    starterCode: {
      python: `def climbStairs(n: int) -> int:
    pass`,
      javascript: `function climbStairs(n) {
}`,
      typescript: `function climbStairs(n: number): number {
  return 0;
}`
    },
    optimalComplexity: { time: 'O(N)', space: 'O(1)' },
    commonEdgeCases: ['n = 1', 'n = 2'],
    escalationPrompts: ['What if you can climb anywhere from 1 to k steps at a time?']
  },
  {
    id: 'coin-change',
    mode: 'coding',
    title: 'Coin Change',
    category: 'Dynamic Programming',
    difficulty: 'Medium',
    description: `You are given an integer array \`coins\` representing coins of different denominations and an integer \`amount\` representing a total amount of money.

Return *the fewest number of coins that you need to make up that amount*. If that amount of money cannot be made up by any combination of the coins, return \`-1\`.`,
    constraints: ['1 <= coins.length <= 12', '1 <= coins[i] <= 2^31 - 1', '0 <= amount <= 10^4'],
    examples: [{ input: 'coins = [1,2,5], amount = 11', output: '3', explanation: '11 = 5 + 5 + 1' }],
    starterCode: {
      python: `def coinChange(coins: list[int], amount: int) -> int:
    pass`,
      javascript: `function coinChange(coins, amount) {
}`,
      typescript: `function coinChange(coins: number[], amount: number): number {
  return -1;
}`
    },
    optimalComplexity: { time: 'O(Amount * N)', space: 'O(Amount)' },
    commonEdgeCases: ['amount = 0', 'Impossible amount', 'Coin larger than target amount'],
    escalationPrompts: ['How would you solve this with BFS on an implicit state graph?']
  },
  {
    id: 'longest-increasing-subsequence',
    mode: 'coding',
    title: 'Longest Increasing Subsequence',
    category: 'Dynamic Programming',
    difficulty: 'Medium',
    description: `Given an integer array \`nums\`, return *the length of the longest **strictly increasing subsequence***.`,
    constraints: ['1 <= nums.length <= 2500', '-10^4 <= nums[i] <= 10^4'],
    examples: [{ input: 'nums = [10,9,2,5,3,7,101,18]', output: '4', explanation: 'The longest increasing subsequence is [2,3,7,101], length 4.' }],
    starterCode: {
      python: `def lengthOfLIS(nums: list[int]) -> int:
    pass`,
      javascript: `function lengthOfLIS(nums) {
}`,
      typescript: `function lengthOfLIS(nums: number[]): number {
  return 0;
}`
    },
    optimalComplexity: { time: 'O(N log N) with Binary Search Patience Sorting', space: 'O(N)' },
    commonEdgeCases: ['Strictly decreasing sequence', 'All elements identical', 'Single element'],
    escalationPrompts: ['Explain how Patient Sorting with Binary Search improves O(N^2) DP to O(N log N).']
  },

  // --- INTERVALS & LINKED LISTS ---
  {
    id: 'merge-intervals',
    mode: 'coding',
    title: 'Merge Intervals',
    category: 'Intervals',
    difficulty: 'Medium',
    description: `Given an array of \`intervals\` where \`intervals[i] = [start_i, end_i]\`, merge all overlapping intervals, and return *an array of the non-overlapping intervals that cover all the intervals in the input*.`,
    constraints: ['1 <= intervals.length <= 10^4', 'intervals[i].length == 2'],
    examples: [{ input: 'intervals = [[1,3],[2,6],[8,10],[15,18]]', output: '[[1,6],[8,10],[15,18]]' }],
    starterCode: {
      python: `def merge(intervals: list[list[int]]) -> list[list[int]]:
    pass`,
      javascript: `function merge(intervals) {
}`,
      typescript: `function merge(intervals: number[][]): number[][] {
  return [];
}`
    },
    optimalComplexity: { time: 'O(N log N)', space: 'O(N)' },
    commonEdgeCases: ['Single interval', 'Intervals already sorted vs unsorted', 'One interval completely contains another'],
    escalationPrompts: ['What if the intervals are supplied as a real-time data stream?']
  },
  {
    id: 'reverse-linked-list',
    mode: 'coding',
    title: 'Reverse Linked List',
    category: 'Linked List',
    difficulty: 'Easy',
    description: `Given the \`head\` of a singly linked list, reverse the list, and return *the reversed list*.`,
    constraints: ['The number of nodes in the list is the range [0, 5000].'],
    examples: [{ input: 'head = [1,2,3,4,5]', output: '[5,4,3,2,1]' }],
    starterCode: {
      python: `# class ListNode:
#     def __init__(self, val=0, next=None):
#         self.val = val
#         self.next = next

def reverseList(head):
    pass`,
      javascript: `function reverseList(head) {
}`,
      typescript: `function reverseList(head: any): any {
  return null;
}`
    },
    optimalComplexity: { time: 'O(N)', space: 'O(1) iterative' },
    commonEdgeCases: ['Empty list (head == null)', 'Single node list'],
    escalationPrompts: ['Show both Iterative and Recursive solutions. Compare stack overhead.']
  },
  {
    id: 'merge-k-sorted-lists',
    mode: 'coding',
    title: 'Merge k Sorted Lists',
    category: 'Heap / Priority Queue',
    difficulty: 'Hard',
    description: `You are given an array of \`k\` linked-lists \`lists\`, each linked-list is sorted in ascending order.

*Merge all the linked-lists into one sorted linked-list and return it.*`,
    constraints: ['k == lists.length', '0 <= k <= 10^4', '0 <= lists[i].length <= 500'],
    examples: [{ input: 'lists = [[1,4,5],[1,3,4],[2,6]]', output: '[1,1,2,3,4,4,5,6]' }],
    starterCode: {
      python: `def mergeKLists(lists: list) -> list:
    pass`,
      javascript: `function mergeKLists(lists) {
}`,
      typescript: `function mergeKLists(lists: any[]): any {
  return null;
}`
    },
    optimalComplexity: { time: 'O(N log K)', space: 'O(K)' },
    commonEdgeCases: ['k = 0', 'lists containing empty linked lists'],
    escalationPrompts: ['Compare Min-Heap approach vs Divide and Conquer (Pairwise Merge) approach.']
  }
];
