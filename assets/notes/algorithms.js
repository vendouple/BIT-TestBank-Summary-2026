/* Module 4 · Algorithms — beginner-first notes. Section order must match the module's themes in data/meta.js. */
window.NOTES = window.NOTES || {};
window.NOTES.algorithms = {
  icon: "🧮",
  tagline: "Step-by-step methods for solving problems, and how to tell a fast one from a slow one.",
  sections: [

/* 0 */ { h: "1. What is an algorithm?", html: `
<p>An <b>algorithm</b> is a <b>finite, ordered set of precise steps that solves a problem</b>. A recipe, the directions to a friend's house, and the method you learned for long division are all algorithms. "Take two numbers, compare them, display the larger one" is an algorithm because it gives a <b>defined procedure for solving a problem</b>.</p>

<h4>Algorithm vs program</h4>
<p>A <b>program</b> is an algorithm <b>written in a programming language</b> so a computer can run it. So every program contains algorithms, but an algorithm is not automatically a program: it can be written in English, pseudocode or a flowchart. "An algorithm must be written in Python / a programming language" is <b>false</b>, and "every algorithm is a program" is false.</p>

<h4>The five properties of an algorithm</h4>
<table><tr><th>Property</th><th>Meaning</th><th>Broken by…</th></tr>
<tr><td><b>Finiteness</b></td><td>It must <b>stop</b> after a finite number of steps</td><td><code>count = 1; while count &gt; 0: count = count + 1</code> (count only grows, so it never stops)</td></tr>
<tr><td><b>Definiteness</b></td><td>Every step is <b>precise and unambiguous</b></td><td>"Draw a line a bit to the right" (different robots draw different lengths); "add salt to taste"</td></tr>
<tr><td><b>Input</b></td><td>Zero or more inputs. <b>Zero is allowed</b> (e.g. "print the first 10 primes")</td><td>—</td></tr>
<tr><td><b>Output</b></td><td>At least one result</td><td>—</td></tr>
<tr><td><b>Effectiveness</b></td><td>Every step can <b>actually be carried out</b></td><td>"Scoop peanut butter" when the jar is closed</td></tr></table>
<p><b>Speed</b> is <b>not</b> one of the five properties: a slow algorithm is still an algorithm. Running forever is not allowed, even if each step is clear. An algorithm that never terminates isn't correct, even if it would produce the right output.</p>

<h4>Computational thinking</h4>
<ul>
<li><b>Decomposition</b>: breaking a big problem into <b>smaller parts</b>. A registration app split into account management, course selection, payment and timetabling; "deliver a book" split into validate, locate, plan route, hand over.</li>
<li><b>Abstraction</b>: <b>removing unnecessary details</b> and keeping only what matters. A campus route planner needs distances and paths, not the <b>colour of each building</b>.</li>
<li><b>Pattern recognition</b>: spotting similarities with problems you've solved.</li>
<li><b>Algorithm design</b>: writing the steps.</li>
</ul>
<p>Decomposition and abstraction are <b>different ideas</b>, not two names for the same thing.</p>
<p><b>Edge cases</b> are unusual inputs at the extremes, e.g. testing with an <b>empty list</b>, a single item, or the largest allowed value. Good testing always includes them.</p>

<h4>Tracing an algorithm by hand: a mini recommender</h4>
<div class="ex" data-t="who has the most similar taste?">
<table><tr><th>User</th><th>A</th><th>B</th><th>C</th><th>D</th></tr><tr><td>Rosa</td><td>4</td><td>1</td><td>5</td><td>–</td></tr><tr><td>Ben</td><td>5</td><td>1</td><td>4</td><td>2</td></tr><tr><td>Cara</td><td>1</td><td>5</td><td>2</td><td>5</td></tr></table>
<p>Add up the differences on films both rated (ignore minus signs). Rosa vs Ben: |4−5| + |1−1| + |5−4| = 1 + 0 + 1 = <b>2</b>. Rosa vs Cara: 3 + 4 + 3 = <b>10</b>. Ben is much more similar, and Ben rated Film D only 2, so <b>don't recommend D to Rosa</b>.</p>
</div>
<p>(Also here: <b>Kruskal's algorithm</b> builds a minimum spanning tree by sorting edges from lightest to heaviest and adding each one unless it would create a cycle.)</p>`},

/* 1 */ { h: "2. Big-O — how work grows", html: `
<p>Two algorithms can solve the same problem but take wildly different amounts of time on big inputs. <b>Big-O notation</b> describes <b>how the work (or memory) grows as the input size n grows</b>, usually in the worst case. It does <b>not</b> give an exact number of seconds; that depends on the computer.</p>

<h4>The common growth rates</h4>
<table><tr><th>Big-O</th><th>Name</th><th>Meaning</th><th>Example</th></tr>
<tr><td><b>O(1)</b></td><td>constant</td><td>Same time no matter how big n is</td><td>Reading <code>array[5]</code> by index</td></tr>
<tr><td><b>O(log n)</b></td><td>logarithmic</td><td>Each step <b>halves</b> the problem</td><td>Binary search</td></tr>
<tr><td><b>O(n)</b></td><td>linear</td><td>Time grows <b>in proportion</b> to n (10 items → 10 steps, 100 → 100)</td><td>Linear search; one loop over the list</td></tr>
<tr><td><b>O(n log n)</b></td><td>"n log n"</td><td>A bit more than linear</td><td>Merge sort</td></tr>
<tr><td><b>O(n²)</b></td><td>quadratic</td><td>Double n → <b>4×</b> the work</td><td>Two nested loops; bubble/selection/insertion sort; comparing every item with every other</td></tr></table>
<p>From least work to most (for large n): <b>O(1) &lt; O(log n) &lt; O(n) &lt; O(n log n) &lt; O(n²)</b>.</p>
<div class="ex" data-t="feel the difference at n = 1,000,000">
<ul><li>O(log n): about 20 steps</li><li>O(n): 1,000,000 steps</li><li>O(n log n): about 20,000,000 steps</li><li>O(n²): 1,000,000,000,000 steps (a trillion)</li></ul>
</div>

<h4>How to work out Big-O</h4>
<p>Keep only the <b>biggest term</b> and drop constants, because for huge n they don't matter.</p>
<div class="ex" data-t="simplifying">
<ul><li>4n² + 10n + 2 → <b>O(n²)</b></li><li>3n + 50 → <b>O(n)</b></li></ul>
<pre>def count_pairs(items):
    pairs = 0
    for first in items:        # n times
        for second in items:   #   × n times
            pairs += 1
    return pairs               # → O(n²)</pre>
</div>
<div class="ex" data-t="predicting time">
<p>An O(n²) program takes 2 s for n = 1,000. Doubling n multiplies work by 2² = 4, so n = 2,000 takes about <b>8 s</b>. (So if T(n) = cn², doubling n does <b>not</b> double the work; it quadruples it.)</p>
</div>

<h4>Big-O is about large inputs, not every input</h4>
<p>An O(n²) algorithm is <b>not always</b> slower than an O(n) or O(n log n) one. On a list of 3 items, constants and implementation details can make the "worse" one faster. Big-O says that <b>for sufficiently large inputs</b>, the better growth rate wins. So any statement with "always … regardless of input size" is false.</p>

<h4>Time vs space complexity</h4>
<p><b>Time complexity</b> = how the number of basic operations grows. <b>Space complexity</b> = how much <b>extra (auxiliary) memory</b> the algorithm needs beyond the input itself. Choosing a good <b>data structure</b> can improve both.</p>`},

/* 2 */ { h: "3. Searching", html: `
<h4>Linear search</h4>
<p>Check each item <b>one by one from the start</b> until you find the target or run out of items.</p>
<ul>
<li>Works on <b>unsorted</b> lists (and sorted ones). It does <b>not</b> need sorting.</li>
<li>Best case: target is the <b>first item</b> (1 comparison). Worst case: <b>n comparisons</b>. So it's <b>O(n)</b>.</li>
</ul>
<div class="ex">
<p>Find 24 in [18, 7, 24, 12, 31]: compare 18 (no), 7 (no), 24 (yes) → <b>3 comparisons</b>.</p>
</div>
<p>Searching an <b>unsorted</b> list or a <b>linked list</b> is O(n). Reading the k-th item of a linked list is also O(n), because you must walk from the head.</p>

<h4>Binary search</h4>
<p>Like finding a word in a dictionary: open in the middle, decide which half the word is in, and throw the other half away. Repeat.</p>
<p><b>It only works on a sorted list.</b> The whole trick is that sorted order tells you which half can be safely discarded. On an unsorted list it can discard the half that contains the target and wrongly report "missing".</p>
<pre>low = 0, high = len(items) - 1
while low &lt;= high:
    mid = (low + high) // 2           # // rounds down
    if items[mid] == target: found!
    elif items[mid] &lt; target: low = mid + 1    # go RIGHT
    else: high = mid - 1                       # go LEFT
report missing (low has passed high)</pre>
<p>If the middle value is <b>smaller</b> than the target, the target must be to the <b>right</b> (in an ascending list).</p>
<div class="ex" data-t="tracing binary search">
<p>Find 25 in [3, 8, 12, 19, 25, 31, 40] (indexes 0–6).</p>
<ol><li>low 0, high 6 → mid 3 → <b>19</b>. 19 &lt; 25 → low = 4.</li>
<li>low 4, high 6 → mid 5 → <b>31</b>. 31 &gt; 25 → high = 4.</li>
<li>low 4, high 4 → mid 4 → <b>25</b>. Found!</li></ol>
<p>Values read: <b>19, 31, 25</b>.</p>
</div>
<div class="ex" data-t="even-length list">
<p>Find 14 in [2, 4, 6, 8, 10, 12, 14, 16], taking the lower middle. mid = (0+7)//2 = 3 → <b>8</b> (go right, low 4). mid = (4+7)//2 = 5 → <b>12</b> (go right, low 6). mid = 6 → <b>14</b>. Checked: <b>8, 12, 14</b>.</p>
<p>Find 18 in [3, 6, 9, 12, 15, 18, 21]: first mid = (0+6)//2 = index <b>3</b> (value 12). 12 &lt; 18, so new bounds are <b>low = 4, high = 6</b>.</p>
</div>

<h4>How many checks does binary search need?</h4>
<p>Each check halves the range. Count how many times you can halve n until 1 is left: that's log₂ n.</p>
<ul>
<li>1,024 items: 1024 → 512 → … → 1 is <b>10 halvings</b> (2¹⁰ = 1,024). Worst case <b>11 comparisons</b> (the 10 halvings plus checking the last item), so "never more than 10 comparisons" is false.</li>
<li>1,000 items → about <b>10</b> checks. 1,000,000 items → about <b>20</b> (2²⁰ ≈ 1 million).</li>
</ul>
<p>That's why binary search is O(log n): a million items, only ~20 checks.</p>

<h4>Is sorting first worth it?</h4>
<div class="ex">
<p>Scanning costs 8 per search. Sorting once costs 20, then each binary search costs 4. For k searches: scan = 8k; sort-first = 20 + 4k. Sort-first is cheaper when 20 + 4k ≤ 8k → 20 ≤ 4k → <b>k ≥ 5</b> (equal at 5; strictly cheaper from <b>k ≥ 6</b>).</p>
</div>

<p class="tip">Also in this theme: <b>balanced binary search trees</b> keep the tree's height small so searches stay fast. Merging [2, 5, 9] and [1, 6, 7] gives [1, 2, 5, 6, 7, 9]. BFS finds the solution with the fewest moves. Quick sort picks a <b>pivot</b>, splits values into smaller/larger groups, then sorts the groups. (More in Sorting below.)</p>`},

/* 3 */ { h: "4. Sorting", html: `
<p>A <b>sorting algorithm</b> arranges data in a particular order (e.g. smallest to largest). You must be able to <b>do one pass by hand</b> for each of these.</p>

<h4>Bubble sort</h4>
<p>Walk through the list comparing <b>neighbouring pairs</b>; <b>swap</b> them if they're in the wrong order. After the first full pass, the <b>largest value has "bubbled" to the end</b>, its final position. Repeat.</p>
<div class="ex" data-t="one pass of bubble sort">
<p>[5, 2, 4, 1]:</p>
<pre>compare 5,2 → swap → [2, 5, 4, 1]
compare 5,4 → swap → [2, 4, 5, 1]
compare 5,1 → swap → [2, 4, 1, 5]   ← 5 is now in place</pre>
<p>Other first passes: [5, 1, 4] → [1, 4, 5]; [5, 1, 4, 2] → [1, 4, 2, 5]. The very first comparison on [7, 3, 5] gives [3, 7, 5].</p>
</div>
<p><b>Early exit</b>: if a pass makes <b>no swaps</b>, the list is sorted, so stop. On an already-sorted list that's just <b>one pass</b>: n − 1 comparisons (7 items → <b>6 comparisons</b>). Worst case O(n²).</p>

<h4>Selection sort</h4>
<p>Find the <b>smallest</b> value in the unsorted part and <b>swap it into the next position</b>. After the first pass, the <b>smallest</b> value is first.</p>
<div class="ex">
<p>[4, 3, 1, 2]: smallest is 1 → swap with the first item (4) → <b>[1, 3, 4, 2]</b>.</p>
</div>
<p>Selection sort <b>always scans the whole unsorted part</b>, so it makes the <b>same number of comparisons</b> whether the list is sorted, reversed or random. It does <b>not</b> get faster on sorted input.</p>

<h4>Insertion sort</h4>
<p>Like sorting playing cards in your hand: keep a <b>sorted part at the start</b>, take the next item, and <b>insert it into its correct place</b> in the sorted part.</p>
<div class="ex" data-t="insertion sort step by step">
<p>[5, 2, 4, 1]: insert 2 → [2, 5, 4, 1]; insert 4 → <b>[2, 4, 5, 1]</b>; insert 1 → [1, 2, 4, 5].</p>
<p>Sorted part [2, 5, 8], next value 4 → [2, 4, 5, 8].</p>
<p>[40, 72, 85, 29]: to insert 29, compare with 85, 72, 40 → <b>3 comparisons</b>.</p>
</div>
<p>On an <b>already-sorted</b> list each new item needs just one comparison: <b>n − 1</b> in total. So insertion sort is the <b>best choice for nearly-sorted lists</b> (e.g. a sorted list with one new item added at the end).</p>

<h4>Merge sort (divide and conquer)</h4>
<p><b>Divide</b> the list in half again and again until each piece has one item, then <b>merge</b> sorted pieces back together. (It does <b>not</b> swap neighbours; that's bubble sort.)</p>
<div class="ex" data-t="merging two sorted lists">
<p>[2, 5, 9] and [1, 6, 7]: repeatedly take the smaller front item: 1, 2, 5, 6, 7, 9 → <b>[1, 2, 5, 6, 7, 9]</b>.</p>
</div>
<p>Merge sort is <b>O(n log n)</b> even in the worst case, so for long lists it scales far better than O(n²) sorts. With only 8 cards the difference is tiny (17 vs 18 comparisons); the gap widens as n grows.</p>

<h4>Quick sort</h4>
<p>Pick a <b>pivot</b>, divide the values into "smaller than pivot" and "larger than pivot", then sort each group the same way.</p>

<h4>Summary</h4>
<table><tr><th>Sort</th><th>Idea</th><th>Worst case</th><th>Sorted input?</th></tr>
<tr><td>Bubble</td><td>Swap neighbours; largest to the end</td><td>O(n²)</td><td>1 pass with early exit</td></tr>
<tr><td>Selection</td><td>Find smallest, move to front</td><td>O(n²)</td><td>No faster</td></tr>
<tr><td>Insertion</td><td>Insert each item into sorted part</td><td>O(n²)</td><td>n − 1 comparisons, great</td></tr>
<tr><td>Merge</td><td>Split, sort halves, merge</td><td>O(n log n)</td><td>—</td></tr>
<tr><td>Quick</td><td>Pivot, split into groups</td><td>O(n²) (usually n log n)</td><td>—</td></tr></table>
<p>A <b>stable</b> sort keeps items with <b>equal keys in their original relative order</b>.</p>

<p class="tip">Bonus questions here: a search should keep a <b>list of visited states</b> so it doesn't go round in circles. With threshold 0.80, camera scores pedestrian 0.62 and red_light 0.91 → only <b>red_light</b> passes. Knowing Ahmed <i>studies</i> Mathematics doesn't prove he <i>passed</i> it.</p>`},

/* 4 */ { h: "5. Recursion", html: `
<p>A <b>recursive</b> function is one that <b>calls itself</b> on a <b>smaller version</b> of the same problem. Like Russian dolls: to open the whole set, open one doll, then do the same thing to the smaller doll inside, until you reach the tiny solid one.</p>
<p>Every recursive function needs two parts:</p>
<ul>
<li><b>Base case</b>: the simplest case, answered <b>directly with no further calls</b>. It <b>stops</b> the recursion. (The tiny solid doll.)</li>
<li><b>Recursive case</b>: calls the same function with a <b>smaller or simpler input</b>, moving towards the base case.</li>
</ul>
<pre>def countdown(n):
    if n == 0:              # BASE CASE
        print("Liftoff!")
        return
    print(n)
    countdown(n - 1)        # RECURSIVE CASE (smaller n)</pre>

<h4>Tracing factorial</h4>
<p>Factorial: 4! = 4 × 3 × 2 × 1 = 24, and 0! = 1.</p>
<pre>def factorial(n):
    if n == 0: return 1
    return n * factorial(n - 1)</pre>
<div class="ex">
<pre>factorial(3) = 3 * factorial(2)
             = 3 * 2 * factorial(1)
             = 3 * 2 * 1 * factorial(0)
             = 3 * 2 * 1 * 1 = 6</pre>
<p>factorial(3) = <b>6</b>. How many calls does <code>factorial(4)</code> make? factorial(4), (3), (2), (1), (0) = <b>5 calls</b> (don't forget the base-case call).</p>
</div>

<h4>No base case → crash</h4>
<p>Without a base case, the function keeps calling itself; each call uses memory on the <b>call stack</b> until it runs out: a <b>stack overflow</b> error. It doesn't return an answer, no matter how small the input.</p>
<p>Recursion is <b>not</b> "repeating with a while loop"; it repeats by the function calling itself.</p>

<h4>The three control structures</h4>
<p>Every algorithm can be built from just three structures:</p>
<ul><li><b>Sequence</b>: instructions one after another.</li><li><b>Selection</b>: choosing an action based on a condition (if/else).</li><li><b>Iteration</b>: repeating (loops). Iteration does <b>not</b> mean every instruction runs exactly once.</li></ul>`},

/* 5 */ { h: "6. Problem-solving strategies", html: `
<p>There are a few classic "styles" of algorithm. Exam questions describe one and ask you to name it, or ask which one is guaranteed to be correct.</p>

<h4>Brute force</h4>
<p><b>Try every possible candidate</b> and check each. It <b>always finds a correct answer</b>, but can take far too long on big problems (e.g. trying every possible password).</p>

<h4>Greedy</h4>
<p>At each step, take the option that <b>looks best right now</b>, and never reconsider. Fast and simple, but it <b>does not always give the best overall answer</b>.</p>
<div class="ex" data-t="greedy fails on coins">
<p>Make 6 with coins 1, 3, 4. Greedy takes the largest that fits: 4, then 1, then 1 → <b>4 + 1 + 1 = 3 coins</b>. But <b>3 + 3 = 2 coins</b> is better.</p>
<p>Make 8 with coins 1, 4, 5. Greedy: 5, 1, 1, 1 = <b>4 coins</b>. Best: 4 + 4 = <b>2 coins</b>.</p>
</div>
<p>A delivery robot that always drives to the <b>closest</b> undelivered parcel is greedy; its weakness is it can <b>miss the best overall order</b>. Dijkstra's algorithm is a greedy algorithm that <i>does</i> happen to be correct. Proving a greedy choice is safe uses an <b>exchange argument</b> (swapping part of an optimal solution for the greedy choice doesn't make it worse). A single <b>counterexample</b> is enough to prove a claim or algorithm wrong.</p>

<h4>Divide and conquer</h4>
<p>Three steps: <b>divide</b> the problem into smaller parts, <b>conquer</b> (solve) each part, <b>combine</b> the answers. <b>Merge sort</b> is the classic example; binary search and quick sort also use the idea.</p>

<h4>Dynamic programming (DP)</h4>
<p>Solve small sub-problems first, <b>store their answers in a table</b>, and reuse them so each is <b>worked out only once</b>. Useful when the problem has <b>overlapping subproblems</b> (the same small question comes up again and again) and <b>optimal substructure</b> (the best answer is built from best answers to smaller parts).</p>
<div class="ex" data-t="DP for the coin problem (coins 1, 3, 4, make 6)">
<table><tr><th>Amount</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr><tr><td>Fewest coins</td><td>0</td><td>1</td><td>2</td><td>1</td><td>1</td><td>2</td><td><b>2</b></td></tr></table>
<p>Each entry = 1 + the best of (amount−1), (amount−3), (amount−4). For 6: min(5→2, 3→1, 2→2) + 1 = <b>2</b>. Brute force and DP are always correct here; greedy isn't.</p>
</div>

<h4>Backtracking</h4>
<p>Build a solution step by step; as soon as a partial solution <b>breaks a rule</b>, abandon it and go back. Cutting off a branch that can't lead to a valid answer is called <b>pruning</b>. Backtracking does <b>not</b> keep exploring after a rule is violated.</p>

<p class="tip">Also tested: computer science is <b>broader than operating computers</b>; it studies computation, algorithms, information and problem-solving.</p>`},

/* 6 */ { h: "7. Graph search: BFS, DFS, Dijkstra", html: `
<p>A <b>graph</b> is a set of <b>nodes</b> (places, people, stations) joined by <b>edges</b> (roads, friendships, lines). Edges can have <b>weights</b> (costs, like distance). Many problems, such as mazes, maps and social networks, are "find a path in a graph".</p>

<h4>BFS: breadth-first search</h4>
<p>Explore <b>level by level</b>: first every node 1 step away, then every node 2 steps away, and so on. Like ripples spreading in a pond. It uses a <b>queue</b> (first in, first out).</p>
<ul>
<li>In an <b>unweighted</b> graph (every move costs 1), the first time BFS reaches a node is along a path with the <b>fewest edges</b>. So BFS finds the <b>shortest path by number of steps</b>.</li>
<li>If BFS labels the start 0 and each new cell "parent's label + 1", the label is the cell's <b>number of steps from the start along a shortest route</b>.</li>
<li>BFS does <b>not</b> find the cheapest route when edges have <b>different weights</b>.</li>
</ul>

<h4>DFS: depth-first search</h4>
<p>Go <b>as deep as possible</b> down one path before <b>backtracking</b> and trying the next. Like exploring a maze by always keeping your hand on one wall. It uses a <b>stack</b> (or recursion). DFS does <b>not</b> always find the route with the fewest steps.</p>
<p class="tip">BFS = <b>queue</b>, level by level. DFS = <b>stack</b>, deep first. ("BFS uses a stack and DFS a queue" is backwards.)</p>
<div class="ex" data-t="BFS vs DFS order on a tree">
<pre>        A
      /   \\
     B     C
    / \\     \\
   D   E     F</pre>
<p><b>BFS</b> (level by level): <b>A, B, C, D, E, F</b>.<br><b>DFS</b> (deep first, left first): <b>A, B, D, E, C, F</b>.</p>
</div>
<div class="ex" data-t="DFS on a graph">
<p>Edges A–B, A–C, B–D, C–D, D–E; neighbours taken in listed order. Start A → first neighbour B → B's first unvisited neighbour D → D's first unvisited neighbour C (B is visited) → C has no unvisited neighbours, back to D → E. Order: <b>A, B, D, C, E</b>.</p>
</div>
<div class="ex" data-t="BFS shortest route">
<p>Nicky–Darren, Nicky–Neil, Neil–Glen, Darren–Glen. From Nicky: level 1 = Darren, Neil; level 2 = Glen. Shortest route = <b>2 edges</b>.</p>
</div>

<h4>Dijkstra's algorithm: cheapest path with weights</h4>
<p>For <b>weighted</b> graphs with <b>non-negative</b> edge weights. It repeatedly picks the unvisited node with the <b>lowest known total cost</b> from the start, and updates its neighbours' costs.</p>
<div class="ex" data-t="Dijkstra">
<p>Edges S–A (2), A–G (11), S–B (3), B–C (4), C–G (3).</p>
<ul><li>Route via A: 2 + 11 = 13.</li><li>Route via B, C: 3 + 4 + 3 = <b>10</b>.</li></ul>
<p>Cheapest cost S → G = <b>10</b>. (It has more edges but lower total cost, which is exactly what BFS would miss.)</p>
</div>
<table><tr><th>Need</th><th>Use</th></tr>
<tr><td>Fewest edges, unweighted graph</td><td><b>BFS</b></td></tr>
<tr><td>Cheapest path, non-negative weights</td><td><b>Dijkstra</b></td></tr>
<tr><td>Explore everything / mazes / backtracking</td><td><b>DFS</b></td></tr></table>

<h4>Other graph facts</h4>
<ul>
<li><b>Topological sort</b> (ordering tasks so each comes after its prerequisites) is only possible on a <b>DAG</b>: a directed graph with no cycles.</li>
<li>The <b>diameter</b> of a 16×16×16 torus (a grid that wraps around in each direction) = longest shortest path = 8 + 8 + 8 = <b>24 hops</b> (in a wrapped ring of 16 you never need more than 8 steps per dimension).</li>
</ul>`},

/* 7 */ { h: "8. Putting it together (mixed questions)", html: `
<ul>
<li><b>A program is an algorithm written in a programming language.</b> They are not the same thing; algorithms don't need a programming language.</li>
<li>An algorithm is the <i>method</i>; a <b>model</b> is what's learned. ("An algorithm is what the computer learned and a model is the method" is backwards.)</li>
<li>Binary search with inclusive bounds reports "missing" when <b>low becomes greater than high</b>.</li>
<li><b>Every algorithm can be built from sequence, selection and iteration.</b></li>
<li>A <b>trie</b> stores words with each character as a step along a path from the root.</li>
<li>The <b>Rete</b> algorithm speeds up rule matching by remembering earlier partial matches.</li>
</ul>
<h4>Quick calculations</h4>
<div class="ex" data-t="running mean">
<p>Mean of 5 values is 6, so their total is 30. Add 12 → total 42 over 6 values → new mean <b>7</b>. (Formula: new mean = old mean + (new value − old mean) ÷ new count = 6 + 6/6 = 7.)</p>
</div>
<div class="ex" data-t="precision and recall">
<p>A recommender shows 5 films; 2 are relevant. The user has 4 relevant films in total.</p>
<ul><li><b>Precision@5</b> = relevant shown ÷ shown = 2/5 = <b>0.4</b> (how many predicted positives are actually positive)</li><li><b>Recall@5</b> = relevant shown ÷ all relevant = 2/4 = <b>0.5</b></li></ul>
</div>
<div class="ex" data-t="cosine similarity">
<p>A = [3, 4, 0], B = [4, 3, 0]. Dot product = 12 + 12 + 0 = 24. Lengths: |A| = √(9+16) = 5, |B| = 5. Cosine = 24 ÷ 25 = <b>0.96</b> (very similar).</p>
</div>
<ul>
<li>A 28 × 28 colour (RGB) image has 28 × 28 × 3 = <b>2,352</b> input values.</li>
<li>A well-calibrated <b>P90 forecast</b>: actual demand is at or below it about <b>90%</b> of the time.</li>
<li><b>Data minimisation</b>: collect only the personal data needed for the stated purpose.</li>
<li>Biology: <b>dendrites</b> carry signals <i>into</i> the cell body; the <b>axon</b> carries them away.</li>
</ul>`}
  ],

  traps: [
    "Speed is NOT one of the five properties (finiteness, definiteness, input, output, effectiveness).",
    "An algorithm can have zero inputs, but it must finish. 'Add salt to taste' breaks definiteness.",
    "Algorithms don't need a programming language; a program is an algorithm written in one.",
    "Decomposition (split into parts) ≠ abstraction (drop irrelevant detail).",
    "Big-O is growth, not seconds. Drop constants and smaller terms: 4n² + 10n + 2 → O(n²).",
    "O(n²) is NOT always slower than O(n) — only for large enough n.",
    "Doubling n with O(n²) → 4× the work.",
    "Binary search ONLY works on sorted lists. Middle smaller than target → go RIGHT.",
    "1,024 items = 10 halvings, but up to 11 comparisons. ~20 checks for 1,000,000 items.",
    "Linear search works on unsorted lists; worst case n comparisons.",
    "Bubble sort first pass → largest at the end. Selection sort first pass → smallest at the front.",
    "Selection sort is no faster on sorted input; insertion sort is (n − 1 comparisons).",
    "Merge sort merges; it does not swap neighbours. It's O(n log n) even in the worst case.",
    "Count the base-case call: factorial(4) makes 5 calls.",
    "Greedy does NOT always give the best answer (coins 1, 3, 4 for 6 → greedy 3 coins, best 2).",
    "BFS = queue, level by level, fewest edges. DFS = stack, deep first.",
    "BFS does not find the cheapest weighted path — use Dijkstra (non-negative weights)."
  ],

  glossary: [["Algorithm","Finite, ordered, precise steps that solve a problem"],["Finiteness","Must stop after finite steps"],["Definiteness","Each step is precise and unambiguous"],["Effectiveness","Each step can actually be done"],["Decomposition","Breaking a problem into smaller parts"],["Abstraction","Keeping only relevant details"],["Edge case","Extreme or unusual input, e.g. empty list"],["Big-O","How work grows with input size"],["O(1)","Constant time"],["O(log n)","Halving each step"],["O(n²)","Nested loops; doubling n → 4× work"],["Space complexity","Extra memory beyond the input"],["Linear search","Check items one by one; O(n)"],["Binary search","Halve a sorted list each step; O(log n)"],["Bubble sort","Swap neighbours; largest bubbles to end"],["Selection sort","Move the smallest to the front each pass"],["Insertion sort","Insert each item into the sorted part"],["Merge sort","Divide, sort, merge; O(n log n)"],["Quick sort","Split around a pivot"],["Stable sort","Keeps equal items in original order"],["Recursion","A function calling itself on a smaller input"],["Base case","Stops recursion; answered directly"],["Stack overflow","Out of call-stack memory (e.g. no base case)"],["Brute force","Try every candidate"],["Greedy","Best-looking choice each step"],["Divide and conquer","Divide, conquer, combine"],["Dynamic programming","Store and reuse sub-problem answers"],["Backtracking / pruning","Abandon partial solutions that break rules"],["BFS","Level-by-level search using a queue"],["DFS","Deep-first search using a stack"],["Dijkstra","Cheapest path, non-negative weights"],["DAG","Directed acyclic graph"],["Precision / recall","Correct ÷ predicted / correct ÷ all relevant"]]
};
