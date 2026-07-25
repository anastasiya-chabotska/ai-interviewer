import { Problem } from '../types';
import { BLIND_75_PROBLEMS } from './blind75';

export { BLIND_75_PROBLEMS };

export const BASE_CODING_PROBLEMS: Problem[] = [
  {
    id: 'lru-cache',
    mode: 'coding',
    title: 'LRU Cache Design',
    category: 'Data Structures',
    difficulty: 'Medium',
    description: `Design a data structure that follows the constraints of a **Least Recently Used (LRU) Cache**.

Implement the \`LRUCache\` class:
- \`LRUCache(int capacity)\`: Initialize the LRU cache with positive size \`capacity\`.
- \`int get(int key)\`: Return the value of the \`key\` if the key exists, otherwise return \`-1\`.
- \`void put(int key, int value)\`: Update the value of the \`key\` if the \`key\` exists. Otherwise, add the key-value pair to the cache. If the number of keys exceeds the \`capacity\` from this operation, **evict** the least recently used key.

The functions \`get\` and \`put\` must each run in **O(1)** average time complexity.`,
    constraints: [
      '1 <= capacity <= 3000',
      '0 <= key <= 10^4',
      '0 <= value <= 10^5',
      'At most 2 * 10^5 calls will be made to get and put.'
    ],
    examples: [
      {
        input: '["LRUCache", "put", "put", "get", "put", "get", "put", "get", "get", "get"]\n[[2], [1, 1], [2, 2], [1], [3, 3], [2], [4, 4], [1], [3], [4]]',
        output: '[null, null, null, 1, null, -1, null, -1, 3, 4]',
        explanation: 'LRUCache lRUCache = new LRUCache(2);\nlRUCache.put(1, 1); // cache is {1=1}\nlRUCache.put(2, 2); // cache is {1=1, 2=2}\nlRUCache.get(1);    // return 1\nlRUCache.put(3, 3); // evicts key 2, cache is {1=1, 3=3}\nlRUCache.get(2);    // returns -1 (not found)\nlRUCache.put(4, 4); // evicts key 1, cache is {4=4, 3=3}\nlRUCache.get(1);    // return -1 (not found)\nlRUCache.get(3);    // return 3\nlRUCache.get(4);    // return 4'
      }
    ],
    starterCode: {
      python: `class LRUCache:
    def __init__(self, capacity: int):
        self.capacity = capacity
        # Write your initialization here

    def get(self, key: int) -> int:
        # Return value or -1 if missing
        pass

    def put(self, key: int, value: int) -> None:
        # Add/update key-value pair and evict if needed
        pass`,
      javascript: `class LRUCache {
  /**
   * @param {number} capacity
   */
  constructor(capacity) {
    this.capacity = capacity;
  }

  /** 
   * @param {number} key
   * @return {number}
   */
  get(key) {

  }

  /** 
   * @param {number} key 
   * @param {number} value
   * @return {void}
   */
  put(key, value) {

  }
}`,
      typescript: `class LRUCache {
  private capacity: number;

  constructor(capacity: number) {
    this.capacity = capacity;
  }

  get(key: number): number {
    return -1;
  }

  put(key: number, value: number): void {

  }
}`
    },
    optimalComplexity: {
      time: 'O(1) for get and put',
      space: 'O(capacity)'
    },
    commonEdgeCases: [
      'Capacity = 1',
      'Updating existing key value should refresh its LRU order',
      'Querying a non-existent key should not alter LRU order',
      'Cache filled to capacity then evicted repeatedly'
    ],
    escalationPrompts: [
      'What if this cache needs to be thread-safe for highly concurrent multi-threaded access?',
      'How would you add an Expiration Time (TTL) for keys alongside LRU eviction?',
      'What if key sizes or values vary drastically in memory footprint (e.g. byte-weighted eviction)?'
    ]
  },
  {
    id: 'two-sum',
    mode: 'coding',
    title: 'Two Sum with Sorted & Unsorted Arrays',
    category: 'Arrays & Hash Maps',
    difficulty: 'Easy',
    description: `Given an array of integers \`nums\` and an integer \`target\`, return *indices of the two numbers such that they add up to \`target\`*.

You may assume that each input would have **exactly one solution**, and you may not use the same element twice.

You can return the answer in any order.`,
    constraints: [
      '2 <= nums.length <= 10^4',
      '-10^9 <= nums[i] <= 10^9',
      '-10^9 <= target <= 10^9',
      'Only one valid answer exists.'
    ],
    examples: [
      {
        input: 'nums = [2, 7, 11, 15], target = 9',
        output: '[0, 1]',
        explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].'
      },
      {
        input: 'nums = [3, 2, 4], target = 6',
        output: '[1, 2]'
      }
    ],
    starterCode: {
      python: `def twoSum(nums: list[int], target: int) -> list[int]:
    # Your code here
    pass`,
      javascript: `function twoSum(nums, target) {
  // Your code here
}`,
      typescript: `function twoSum(nums: number[], target: number): number[] {
  // Your code here
  return [];
}`
    },
    optimalComplexity: {
      time: 'O(N)',
      space: 'O(N)'
    },
    commonEdgeCases: [
      'Duplicate numbers in array (e.g., [3,3] target 6)',
      'Negative numbers in array (e.g., [-1, -3] target -4)',
      'Large numbers near 32-bit integer boundaries'
    ],
    escalationPrompts: [
      'What if the input array is already sorted? Can you do it in O(1) extra space?',
      'What if we need to return all unique quadruplets (4Sum) that sum to target?',
      'What if the data is too large to fit in memory and is streamed from disk?'
    ]
  },
  {
    id: 'merge-k-sorted-lists',
    mode: 'coding',
    title: 'Merge K Sorted Lists',
    category: 'Heaps & Linked Lists',
    difficulty: 'Hard',
    description: `You are given an array of \`k\` linked-lists \`lists\`, each linked-list is sorted in ascending order.

*Merge all the linked-lists into one sorted linked-list and return it.*`,
    constraints: [
      'k == lists.length',
      '0 <= k <= 10^4',
      '0 <= lists[i].length <= 500',
      '-10^4 <= lists[i][j] <= 10^4',
      'lists[i] is sorted in ascending order.',
      'The sum of lists[i].length will not exceed 10^4.'
    ],
    examples: [
      {
        input: 'lists = [[1,4,5],[1,3,4],[2,6]]',
        output: '[1,1,2,3,4,4,5,6]',
        explanation: 'The linked-lists are:\n[\n  1->4->5,\n  1->3->4,\n  2->6\n]\nmerging them into one sorted list:\n1->1->2->3->4->4->5->6'
      }
    ],
    starterCode: {
      python: `# Definition for singly-linked list.
# class ListNode:
#     def __init__(self, val=0, next=None):
#         self.val = val
#         self.next = next

class Solution:
    def mergeKLists(self, lists: list[Optional[ListNode]]) -> Optional[ListNode]:
        pass`,
      javascript: `function mergeKLists(lists) {
  // Your implementation here
}`,
      typescript: `function mergeKLists(lists: (ListNode | null)[]): ListNode | null {
  return null;
}`
    },
    optimalComplexity: {
      time: 'O(N log k) where N is total nodes, k is number of lists',
      space: 'O(k) for Min-Heap or O(1) for iterative divide & conquer'
    },
    commonEdgeCases: [
      'lists array is empty ([])',
      'lists contains null or empty linked lists ([[], [1,2], []])',
      'k = 1',
      'Lists with duplicate values'
    ],
    escalationPrompts: [
      'Compare Min-Heap approach vs Divide & Conquer merge sort approach. Which is faster in practice and why?',
      'What if these k sorted lists were k massive 10GB files on S3 instead of in-memory linked lists?',
      'How would you distribute this computation across a cluster of 10 worker nodes?'
    ]
  },
  {
    id: 'subarray-sum-k',
    mode: 'coding',
    title: 'Subarray Sum Equals K',
    category: 'Prefix Sums',
    difficulty: 'Medium',
    description: `Given an array of integers \`nums\` and an integer \`k\`, return *the total number of subarrays whose sum equals to \`k\`*.

A subarray is a contiguous non-empty sequence of elements within an array.`,
    constraints: [
      '1 <= nums.length <= 2 * 10^4',
      '-1000 <= nums[i] <= 1000',
      '-10^7 <= k <= 10^7'
    ],
    examples: [
      {
        input: 'nums = [1,1,1], k = 2',
        output: '2'
      },
      {
        input: 'nums = [1,2,3], k = 3',
        output: '2'
      }
    ],
    starterCode: {
      python: `def subarraySum(nums: list[int], k: int) -> int:
    # Your solution here
    pass`,
      javascript: `function subarraySum(nums, k) {
  // Your code here
}`,
      typescript: `function subarraySum(nums: number[], k: number): number {
  return 0;
}`
    },
    optimalComplexity: {
      time: 'O(N)',
      space: 'O(N)'
    },
    commonEdgeCases: [
      'Negative numbers in nums (prevents simple sliding window)',
      'Zeros in nums (multiple prefix sum collisions)',
      'k = 0',
      'Entire array sums to k'
    ],
    escalationPrompts: [
      'Why does standard 2-pointer / sliding window fail when negative numbers are present?',
      'What if we wanted the longest subarray that sums to k instead of total count?',
      'What if array elements are continuously streamed in real-time?'
    ]
  },
  {
    id: 'course-schedule-ii',
    mode: 'coding',
    title: 'Course Schedule II (Topological Sort)',
    category: 'Graphs',
    difficulty: 'Medium',
    description: `There are a total of \`numCourses\` courses you have to take, labeled from \`0\` to \`numCourses - 1\`. You are given an array \`prerequisites\` where \`prerequisites[i] = [a_i, b_i]\` indicates that you **must** take course \`b_i\` first if you want to take course \`a_i\`.

Return *the ordering of courses you should take to finish all courses*. If there are many valid answers, return **any** of them. If it is impossible to finish all courses, return **an empty array**.`,
    constraints: [
      '1 <= numCourses <= 2000',
      '0 <= prerequisites.length <= numCourses * (numCourses - 1)',
      'prerequisites[i].length == 2',
      '0 <= a_i, b_i < numCourses',
      'a_i != b_i',
      'All the pairs [a_i, b_i] are distinct.'
    ],
    examples: [
      {
        input: 'numCourses = 2, prerequisites = [[1,0]]',
        output: '[0,1]',
        explanation: 'To take course 1 you must have finished course 0. So the correct course order is [0,1].'
      },
      {
        input: 'numCourses = 4, prerequisites = [[1,0],[2,0],[3,1],[3,2]]',
        output: '[0,1,2,3]',
        explanation: 'There are a total of 4 courses. To take 3 you should have finished 1 and 2. Both 1 and 2 should be taken after 0. So [0,1,2,3] or [0,2,1,3] are valid.'
      }
    ],
    starterCode: {
      python: `def findOrder(numCourses: int, prerequisites: list[list[int]]) -> list[int]:
    # Your graph solution here
    pass`,
      javascript: `function findOrder(numCourses, prerequisites) {
  // Your code here
}`,
      typescript: `function findOrder(numCourses: number, prerequisites: number[][]): number[] {
  return [];
}`
    },
    optimalComplexity: {
      time: 'O(V + E) where V = numCourses, E = prerequisites.length',
      space: 'O(V + E) for adjacency list and indegree / visited array'
    },
    commonEdgeCases: [
      'Cyclic dependency (e.g. [[1,0], [0,1]]) - impossible to finish',
      'No prerequisites provided (prerequisites = [])',
      'Disconnected graph components',
      'Self-loops or dense dependency graphs'
    ],
    escalationPrompts: [
      'How does Kahn\'s BFS algorithm compare with DFS Cycle Detection for topological sort?',
      'What if courses have weights/durations and we want to find the parallel execution time (Critical Path Method)?',
      'How would you scale this to build a massive build engine like Bazel or Webpack for 500k source files?'
    ]
  },
  {
    id: 'valid-parenthesis-string',
    mode: 'coding',
    title: 'Valid Parenthesis String with Wildcards',
    category: 'Greedy / DP',
    difficulty: 'Medium',
    description: `Given a string \`s\` containing only three types of characters: \`'('\`, \`')'\` and \`'*'\`, return \`true\` *if* \`s\` *is valid*.

The following rules define a valid string:
- Any left parenthesis \`'('\` must have a corresponding right parenthesis \`')'\`.
- Any right parenthesis \`')'\` must have a corresponding left parenthesis \`'('\`.
- Left parenthesis \`'('\` must go before the corresponding right parenthesis \`')'\`.
- \`'*'\` could be treated as a single right parenthesis \`')'\` or a single left parenthesis \`'('\` or an empty string \`""\`.`,
    constraints: [
      '1 <= s.length <= 100',
      's[i] is \'(\', \')\' or \'*\' governance'
    ],
    examples: [
      {
        input: 's = "(*)"',
        output: 'true'
      },
      {
        input: 's = "(*))"',
        output: 'true'
      }
    ],
    starterCode: {
      python: `def checkValidString(s: str) -> bool:
    # Your greedy/stack approach
    pass`,
      javascript: `function checkValidString(s) {
  // Your code here
}`,
      typescript: `function checkValidString(s: string): boolean {
  return false;
}`
    },
    optimalComplexity: {
      time: 'O(N) time',
      space: 'O(1) space using min/max open count greedy range'
    },
    commonEdgeCases: [
      'All wildcards (e.g. "****")',
      'Mismatched closing bracket early (e.g. ")(")',
      'Trailing open brackets without wildcards (e.g. "(((")',
      'Empty or single character'
    ],
    escalationPrompts: [
      'Can you explain why keeping track of [min_open, max_open] bounds works in O(1) space?',
      'What if we added square brackets "[" and "]" or curly braces "{" and "}" into the wildcard string?',
      'How would you return the exact reconstructed valid string with minimum wildcard conversions?'
    ]
  }
];

export const SYSTEM_DESIGN_PROBLEMS: Problem[] = [
  {
    id: 'url-shortener',
    mode: 'system_design',
    title: 'Design a Global URL Shortener (TinyURL)',
    category: 'Distributed Systems',
    difficulty: 'Medium',
    description: `Design a scalable URL shortener service (like bit.ly or TinyURL) that converts long web links into short 7-character aliases.

### Functional Requirements:
1. Given a long URL, return a unique short URL alias (e.g., \`https://tiny.url/7aB9x2\`).
2. When a user accesses a short URL, redirect them to the original long URL with sub-100ms latency.
3. Users can optionally set a custom short alias and an expiration time (TTL).
4. System provides analytics metrics (total clicks, referrer, geo-location).

### Scale & Non-Functional Requirements:
- **Traffic**: 100M new URLs created per month (100:1 read to write ratio -> 10B redirects/month).
- **QPS**: ~40 writes/sec, ~4,000 reads/sec (peak 10,000 reads/sec).
- **Latency**: Sub-50ms redirect, highly available (99.99% uptime).
- **Storage**: 500 bytes per record * 100M * 12 months * 5 years = ~300 GB total storage.`,
    constraints: [
      'High read-to-write ratio (100:1)',
      'Sub-50ms redirect latency',
      'No key collisions under concurrent requests',
      'Graceful handles for expired links'
    ],
    examples: [],
    scaleMetrics: {
      qps: '40 Write QPS, 4,000 Read QPS (10k peak)',
      storage: '~300 GB over 5 years',
      latency: '< 50 ms redirect'
    },
    keyComponents: [
      'API Gateway / Load Balancer',
      'Key Generation Service (KGS) / Base62 Encoder',
      'Distributed Cache (Redis Cluster)',
      'NoSQL Storage (DynamoDB / Cassandra)',
      'Async Analytics Worker & Message Queue (Kafka)'
    ],
    commonEdgeCases: [
      'KGS key depletion or single point of failure',
      'Cache stampede on hot viral URLs',
      'Malicious user spamming short link creation',
      'Database partition rebalancing'
    ],
    escalationPrompts: [
      'What happens if a celebrity tweets a short link and you get 500,000 QPS on a single URL instantly?',
      'How do you prevent two concurrent key generation requests from getting the exact same Base62 hash?',
      'How would you handle custom domain alias requests (e.g., nyt.ms/xyz)?'
    ]
  },
  {
    id: 'collaborative-editor',
    mode: 'system_design',
    title: 'Design Real-Time Collaborative Editor (Google Docs)',
    category: 'Real-Time / WebSockets',
    difficulty: 'Hard',
    description: `Design a real-time collaborative document editing system (like Google Docs or Figma text engine) that allows hundreds of concurrent users to edit the same document simultaneously.

### Functional Requirements:
1. Multi-user concurrent editing with sub-100ms synchronization across clients.
2. Conflict resolution (no lost updates or text duplication when users type at the exact same position).
3. Live presence indicator (user cursors, selections, active avatar list).
4. Full document version history with revert capabilities.

### Scale & Non-Functional Requirements:
- **Active Users**: 10 Million DAU, 50,000 concurrent active documents.
- **Latency**: Sub-50ms keystroke broadcast latency.
- **Consistency**: Strong eventual consistency across all connected clients.`,
    constraints: [
      'Operational Transformation (OT) vs CRDT trade-offs',
      'WebSocket stateful connection management',
      'Document snapshotting vs event log compaction',
      'Offline edit queueing & reconnection catch-up'
    ],
    examples: [],
    scaleMetrics: {
      qps: '500k active WebSockets, 50k operations/sec',
      storage: 'Document delta log + S3 periodic snapshots',
      latency: '< 50 ms keystroke propagation'
    },
    keyComponents: [
      'WebSocket Gateway / Proxy Layer',
      'Document Server Worker (Stateful OT Coordinator)',
      'CRDT / OT Algorithm Engine',
      'Redis Pub/Sub for Inter-node Communication',
      'Time-Series Delta Log Store + Object Storage Snapshots'
    ],
    commonEdgeCases: [
      'Client loses network connection for 30 seconds while typing and reconnects',
      '100 users type simultaneously on the same line',
      'WebSocket connection drops during server pod failover'
    ],
    escalationPrompts: [
      'Why choose Operational Transformation (OT) vs Conflict-free Replicated Data Types (CRDTs)?',
      'What happens if the Document Server pod handling document #402 crashes mid-keystroke?',
      'How do you handle giant documents with 100,000 lines without sending the entire document over WebSocket on every update?'
    ]
  },
  {
    id: 'distributed-rate-limiter',
    mode: 'system_design',
    title: 'Design High-Throughput Distributed Rate Limiter',
    category: 'Security & Infrastructure',
    difficulty: 'Medium',
    description: `Design a distributed API Rate Limiter system that protects microservices from abuse, DDoS, and overwhelming traffic spikes.

### Functional Requirements:
1. Limit requests based on IP address, User ID, or API Key (e.g. max 100 requests / minute).
2. Return standard HTTP 429 Too Many Requests with \`Retry-After\` headers when threshold exceeded.
3. Configurable rules per client tier (Free tier vs Enterprise tier vs Route path).
4. Low overhead (< 5ms latency addition to requests).

### Scale & Non-Functional Requirements:
- **Throughput**: 1 Million requests per second across global edge regions.
- **Accuracy**: Soft rate limiting or hard token bucket with minimal cross-datacenter sync lag.`,
    constraints: [
      'Sub-5ms evaluation latency',
      'Race conditions on counter increments in distributed cluster',
      'Memory footprint on Redis or memory store',
      'Fallback strategy if rate limiter cluster goes down'
    ],
    examples: [],
    scaleMetrics: {
      qps: '1,000,000 QPS global evaluation',
      storage: 'In-memory distributed Redis cluster with TTL',
      latency: '< 2-5 ms per evaluation'
    },
    keyComponents: [
      'API Gateway Middleware Filter',
      'Rules Config Service (etcd / Consul)',
      'Redis Distributed Counter Store (Lua Scripts / Sliding Window)',
      'Local Edge In-Memory Cache (L1 cache)',
      'Asynchronous Audit Logger'
    ],
    commonEdgeCases: [
      'Redis cluster failover or network partition between API gateway and Redis',
      'Race conditions on sliding window log under 10k requests/sec from same IP',
      'Rule updates propagating across regions'
    ],
    escalationPrompts: [
      'Compare Token Bucket vs Leaky Bucket vs Sliding Window Log vs Sliding Window Counter. Which would you use and why?',
      'How do you resolve memory expansion if you track 1 billion unique IP addresses in a sliding window log?',
      'Should the API gateway fail-open or fail-closed if the rate limiter backend cluster suffers a total outage?'
    ]
  },
  {
    id: 'video-streaming-pipeline',
    mode: 'system_design',
    title: 'Design Video Transcoding & Streaming System (YouTube)',
    category: 'Media Processing & Storage',
    difficulty: 'Hard',
    description: `Design an asynchronous media processing pipeline for video uploads and adaptive bitrate streaming (like YouTube or Netflix).

### Functional Requirements:
1. Users upload raw video files (up to 10GB).
2. Video processing pipeline validates, chunks, transcodes into multiple resolutions (1080p, 720p, 480p, 360p) and codecs (H.264, VP9, AV1).
3. Generate HLS/DASH manifest streams for adaptive playback.
4. Thumbnail generation, audio extraction, copyright/NSFW content moderation check.

### Scale & Non-Functional Requirements:
- **Uploads**: 500 hours of video uploaded per minute (~30,000 videos/hour).
- **Playback**: 1 Billion hours watched per day.
- **CDN**: High cache hit ratio for hot videos, cost-optimized tiered storage for cold videos.`,
    constraints: [
      'Resumable multi-part upload strategy',
      'Async queue processing with worker pools',
      'Cost efficiency on GPU/CPU transcoding nodes',
      'CDN caching strategy for HLS video segments'
    ],
    examples: [],
    scaleMetrics: {
      qps: '30,000 uploads/hr, 5M playback streams concurrent',
      storage: 'Petabytes per day (S3 standard -> S3 Glacier)',
      latency: 'Upload to playable < 5 mins'
    },
    keyComponents: [
      'Pre-Signed S3 Upload Service',
      'Message Queue (Kafka / RabbitMQ)',
      'Distributed Transcoding Worker Fleet (Auto-scaling K8s GPUs)',
      'Blob Storage (S3 / Cloud Storage)',
      'CDN (Cloudflare / CloudFront) with Byte-Range Requests'
    ],
    commonEdgeCases: [
      'Transcoding worker crashes halfway through a 2-hour 4K video file',
      'Duplicate upload processing',
      'Upload interrupted at 99% due to mobile client network disconnect'
    ],
    escalationPrompts: [
      'How do you split a massive 10GB video file into chunks to process parallelly across 50 transcoding workers?',
      'How do you optimize CDN egress costs for videos with only 2 views per year vs viral videos?',
      'How would you handle live stream transcoding with sub-2 second glass-to-glass latency?'
    ]
  }
];

// Deduplicate base coding problems and Blind 75
const codingMap = new Map<string, Problem>();
BASE_CODING_PROBLEMS.forEach((p) => codingMap.set(p.id, p));
BLIND_75_PROBLEMS.forEach((p) => codingMap.set(p.id, p));

export const CODING_PROBLEMS: Problem[] = Array.from(codingMap.values());

export const ALL_PROBLEMS = [...CODING_PROBLEMS, ...SYSTEM_DESIGN_PROBLEMS];
