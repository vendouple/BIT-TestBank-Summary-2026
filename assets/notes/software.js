/* Module 3 · Software, OS & Programming — beginner-first notes. Section order must match the module's themes in data/meta.js. */
window.NOTES = window.NOTES || {};
window.NOTES.software = {
  icon: "💾",
  tagline: "The instructions that make hardware useful: operating systems, programs, code and databases.",
  sections: [

/* 0 */ { h: "1. Kinds of software", html: `
<p><b>Software</b> is a set of <b>instructions and files that tell hardware what to do</b>. You can't touch it; it's information. <b>Hardware</b> is anything physical: a phone's speaker, a battery, a keyboard, a screen.</p>
<div class="ex" data-t="hardware or software?">
<ul><li>A phone's <b>speaker</b>, <b>battery</b>, a <b>keyboard</b> → hardware.</li>
<li><b>Android</b> (an operating system), <b>tip.py</b> (a Python program file), a web browser → software.</li>
<li><b>Machine learning</b> → software too. "It learns by itself" doesn't change that: a trained model is still a program plus data, running on hardware.</li></ul>
<p>"A phone's battery and its OS are both software" → false (battery = hardware). "Android is hardware" → false.</p>
</div>

<h4>System software vs application software</h4>
<table><tr><th>Type</th><th>Purpose</th><th>Examples</th></tr>
<tr><td><b>System software</b></td><td>Runs and manages the computer itself</td><td>Operating systems (<b>Linux</b>, Windows, Android, macOS), device <b>drivers</b>, firmware (UEFI)</td></tr>
<tr><td><b>Application software</b></td><td>Helps the <b>user</b> do a task</td><td><b>Web browser</b>, Word, games, Spotify, VS Code</td></tr></table>
<p>A <b>device driver</b> is small software that lets the OS talk to a particular device. A <b>printer driver</b> lets the computer work with that printer. When you plug in a new device, the OS needs its driver.</p>

<h4>The layers: from hardware up to you</h4>
<pre>  You
  Application      (the music app)
  Operating system (Android, Windows)
  HAL              (Hardware Abstraction Layer: hides chip differences)
  Hardware         (CPU, memory, speaker)</pre>
<p>From closest to the hardware to closest to the user: <b>Hardware → HAL → operating system → application</b>. When you tap Play, the request flows <b>down</b>: <b>app → operating system → hardware</b> (the speaker).</p>
<p>When you switch the computer on, the first thing that runs is the <b>UEFI firmware</b> (see Hardware, start-up sequence).</p>

<h4>A bonus question here: minimax</h4>
<p>One game-tree question sits in this theme. In a two-player game, MAX wants a high score and MIN (the opponent) wants a low one. MAX should assume MIN will reply perfectly.</p>
<div class="ex" data-t="minimax">
<p>After move L, MIN can leave MAX with 4 or 6 → MIN picks <b>4</b>. After move R, MIN can leave 3 or 8 → MIN picks <b>3</b>. MAX compares the guaranteed results 4 vs 3 and chooses <b>L, guaranteed 4</b>. (Don't be tempted by the 8: MIN will never allow it.)</p>
</div>

<p class="checks-h">Check yourself</p>
<details class="check"><summary>Is Linux system software or application software?</summary><div><p>System software: it's an operating system.</p></div></details>`},

/* 1 */ { h: "2. What the operating system does", html: `
<p>The <b>operating system (OS)</b> is the manager of the computer. Its main job: <b>manage the hardware and share it between apps</b>. Without it, every app would need to know how to control every kind of chip and drive.</p>

<h4>The OS's jobs</h4>
<ul>
<li><b>Process management</b>: starts and stops programs, and gives each a fair share of <b>CPU time</b>.</li>
<li><b>Memory management</b>: gives each running app its own part of RAM and keeps them from trampling on each other.</li>
<li><b>File management</b>: organises files in folders. A <b>file path</b> (e.g. <code>C:\\Users\\Ana\\essay.docx</code>) is like an address telling the OS where a file is.</li>
<li><b>Device management</b>: uses <b>drivers</b> to control screen, sound, printers, etc.</li>
<li><b>Security</b>: user accounts, permissions.</li>
<li><b>User interface</b>: the desktop, windows, touch screen.</li>
</ul>
<div class="ex" data-t="you open a game">
<p>The OS: loads the game's files from storage, gives it memory, schedules it on the CPU, and controls the screen and sound for it. Any two of these answer "name two jobs the OS does".</p>
</div>
<p>If <b>only one app freezes</b> while everything else works normally, the cause is most likely a <b>fault in that app</b>, not the OS or hardware.</p>

<h4>Kernel, user mode and system calls</h4>
<p>The <b>kernel</b> is the core of the OS. It runs in a privileged <b>kernel mode</b> where it can touch hardware directly. Normal apps run in restricted <b>user mode</b> (user space) and are <b>not allowed to touch hardware directly</b>, not even if the user clicks "Allow".</p>
<p>So how does an app save a file? It makes a <b>system call</b>: a controlled request to the kernel ("please write these bytes to this file"). The kernel checks it's allowed, then does the work in kernel mode. Like a bank customer (app) asking the teller (kernel) instead of walking into the vault.</p>
<div class="ex" data-t="a music app saves a song">
<p>The app (user space) makes a <b>system call</b> → the CPU switches to kernel mode → the <b>kernel saves the file</b> via the disk driver → control returns to the app.</p>
</div>

<h4>Kernel designs</h4>
<ul>
<li><b>Monolithic kernel</b>: drivers, file systems etc. all run <i>inside</i> the kernel. Fast, but one buggy driver can crash everything.</li>
<li><b>Microkernel</b>: drivers and file systems run <b>outside</b> the kernel as separate programs. A crashed driver can be restarted without bringing down the OS; the cost is slightly lower speed (more messages passed).</li>
</ul>

<h4>Program vs process</h4>
<p>A <b>program</b> is instructions stored on disk (a recipe in a book). A <b>process</b> is a program that's <b>running</b>, with its own memory (address space), resources and at least one <b>thread</b> (someone actually cooking from the recipe). Open the same app twice → <b>two processes</b> from one program.</p>
<p><b>Electron apps</b> (e.g. many chat apps, VS Code) are built with web technology and carry <b>their own copy of the Chromium browser</b>, which runs as several processes. That's why Task Manager shows them using far more memory than a native app like Notepad. They do <b>not</b> share a built-in browser engine, so they usually need <b>more</b> memory, not less.</p>
<p><b>VS Code</b>'s main role: an editor that <b>helps you write and edit source code</b>.</p>
<p>Four ways to build an app, from lightest to heaviest on memory:</p>
<table><tr><th>Approach</th><th>What it is</th><th>Trade-off</th></tr>
<tr><td><b>Web app</b></td><td>Opened inside the browser you already have</td><td>Nothing to install; shares that browser</td></tr>
<tr><td><b>Native app</b></td><td>Written for one platform (Swift for iPhone, Kotlin for Android)</td><td>Fastest, but one codebase per platform</td></tr>
<tr><td><b>Cross-platform</b> (Flutter, React Native)</td><td>One codebase that builds real apps for Android <i>and</i> iPhone</td><td>Close to native speed, no browser engine shipped</td></tr>
<tr><td><b>Electron</b></td><td>Web code plus its own copy of Chromium</td><td>Easy to build, uses the most memory</td></tr></table>

<h4>Boot order (again)</h4>
<p><b>POST → bootloader → kernel loads → system services start → login screen</b>. The <b>bootloader</b> is a small program whose only job is to load the kernel; the <b>kernel</b> keeps running and manages hardware, memory and processes. A successful POST does <b>not</b> prove the kernel has loaded: POST is stage 2, the kernel is stage 4.</p>

<h4>Bonus questions in this theme</h4>
<ul>
<li><b>SAE driving automation levels</b>: at Levels <b>0–2</b> the human is <b>always the driver</b> (Level 2 can steer and brake but needs constant supervision). From Level 3 the system drives in some conditions.</li>
<li><b>Which systems use AI?</b> Ones that learn patterns from data and handle new cases: a photo app finding "my dog" from new angles, next-word suggestions, a navigation app predicting your destination or traffic.</li>
<li><b>Help-desk rule system</b> (backward chaining): it tries goals in order and only asks questions it needs. Goal "replace cable" needs "does not charge" (Q1: yes) and "cable damaged", which needs "visible cut" (Q2: no) → fails. Next goal "switch on socket" needs "does not charge" (already known) and "socket light off" (Q3: yes). Total: <b>3 questions</b>.</li>
</ul>`},

/* 2 */ { h: "3. Processes & scheduling", html: `
<p><b>Program execution</b> = loading program instructions into memory and carrying them out. A computer with one CPU core can only truly run one thing at a time, yet you have dozens of apps open. The OS fakes it by switching between processes very quickly.</p>

<h4>Process states</h4>
<pre>  New → Ready ⇄ Running → Terminated
               ↖       ↓
                 Waiting</pre>
<ul>
<li><b>Ready</b>: could run, waiting for its turn on the CPU.</li>
<li><b>Running</b>: on the CPU right now.</li>
<li><b>Waiting</b> (blocked): waiting for something slow, like a disk read or a key press.</li>
</ul>
<div class="ex" data-t="reading a big file">
<p>A running process asks to read a large file. It can't do anything until the data arrives, so it goes <b>Running → Waiting</b>. When the read finishes, it goes <b>Waiting → Ready</b> (not straight to Running; it must wait for its turn again).</p>
</div>

<h4>Context switch</h4>
<p>To switch from one process to another, the OS <b>saves the running process's state</b> (register values, program counter…) in its <b>PCB</b> (Process Control Block) and <b>loads the next process's saved state</b>. Like putting a bookmark in one book before picking up another.</p>

<h4>Scheduling algorithms</h4>
<ul>
<li><b>FCFS</b> (First Come, First Served): run each process to completion in arrival order.</li>
<li><b>Round Robin (RR)</b>: each process gets a <b>short turn</b> (a <b>time slice</b> or quantum), then goes to the back of the queue and the next process goes.</li>
</ul>
<p>If the time slice is <b>longer than every job</b>, every job finishes in its first turn, so Round Robin becomes the <b>same as FCFS</b>.</p>
<div class="ex" data-t="Round Robin, time slice 2">
<p>Arrival order P1 (needs 3), P2 (needs 4), P3 (needs 1).</p>
<pre>time 0-2: P1 runs 2  (1 left)  → back of queue
time 2-4: P2 runs 2  (2 left)  → back of queue
time 4-5: P3 runs 1  → FINISHED (1st)
time 5-6: P1 runs 1  → FINISHED (2nd)
time 6-8: P2 runs 2  → FINISHED (3rd)</pre>
<p>Finish order: <b>P3, P1, P2</b>.</p>
</div>

<h4>Deadlock</h4>
<p>A <b>deadlock</b> is when processes wait for each other forever. Two people each holding one pen and each waiting for the other's pen. A deadlock can only happen when <b>all four conditions</b> hold at once:</p>
<ol>
<li><b>Mutual exclusion</b>: a resource can only be used by one at a time.</li>
<li><b>Hold and wait</b>: a process holds one resource while waiting for another.</li>
<li><b>No preemption</b>: you can't forcibly take a resource away.</li>
<li><b>Circular wait</b>: A waits for B, B waits for A (a cycle).</li>
</ol>
<p>Break any one and deadlock is impossible. In Lab 1.3 Round 3, "pick up <b>both pens in one move, or neither</b>" removes <b>hold and wait</b>. A rule like "request <b>every device you need before you start</b>" also removes hold and wait.</p>

<h4>Starvation and aging</h4>
<p><b>Starvation</b> is different from deadlock. In a deadlock a group of processes block <i>each other</i> and nobody moves. In starvation the system keeps working, but <b>one low-priority process never gets its turn</b> because higher-priority work keeps arriving. The fix is <b>aging</b>: slowly raise the priority of a process the longer it waits, so eventually it must run.</p>

<h4>Cores, threads and logical processors</h4>
<p>A process can have several <b>threads</b> (lines of work). At any single instant, each <b>logical processor</b> runs at most one thread. An 8-core CPU with hyper-threading shows <b>16 logical processors</b>, so at most <b>16 threads run at the same instant</b>, even if 400 processes exist. The rest are Ready or Waiting.</p>

<h4>Thrashing (again)</h4>
<p>Dozens of tabs, RAM completely full, disk light on constantly, everything crawling: that's <b>thrashing</b>. Pages are moving constantly between RAM and disk. Best first fix: <b>close programs</b>.</p>

<p class="tip">A bonus rules question lives here: if a rule is rewritten as <code>water_level &gt; 10 AND water_level &lt; 30</code>, the value <b>10</b> is excluded (strictly greater than), so if no other rule covers exactly 10, it gets no state. Always check boundary values.</p>`},

/* 3 */ { h: "4. Programming basics", html: `
<p>A <b>program</b> is a list of instructions written in a <b>programming language</b> (Python, C, Java…). A programming language helps people write instructions for a computer in a precise form.</p>
<p>Two big facts about how computers follow programs:</p>
<ul>
<li>They run instructions <b>top to bottom</b>, in order, unless the program says otherwise (an <code>if</code>, a loop, a function call).</li>
<li>They are <b>completely literal</b>. A small typing mistake is <b>not</b> "guessed"; it causes an error.</li>
</ul>

<h4>Variables and assignment</h4>
<p>A <b>variable</b> is a named box holding a value. In Python, <code>age = 17</code> means "<b>put 17 into the box called age</b>". It's an instruction, <b>not</b> a maths statement that "age equals 17". (That's why <code>x = x + 1</code> makes sense in code: take x, add 1, store it back in x.) To <i>compare</i>, Python uses <code>==</code>.</p>
<div class="ex" data-t="tracing a program">
<pre>price = 20.00
tip_percent = 10
tip = price * tip_percent / 100     # 20.00 * 10 / 100 = 2.0
total = price + tip                 # 22.0
print("Total:", total)</pre>
<p>Prints <code>Total: 22.0</code>. But if <code>total = price + tip</code> came <b>before</b> the line that creates <code>tip</code>, Python would crash with an error (tip doesn't exist yet). Order matters.</p>
</div>
<div class="ex" data-t="variables change over time">
<pre>x = 4
y = x * 3     # y = 12
x = x + 1     # x becomes 5, y is NOT recalculated</pre>
<p>y is still <b>12</b>. Assignment copies a value at that moment; it doesn't create a permanent link.</p>
</div>

<h4>Data types</h4>
<ul>
<li><b>int</b> (whole number: 5), <b>float</b> (decimal: 5.0, 22.0), <b>str</b> (text: "hello"), <b>bool</b> (True/False).</li>
<li>In Python, <code>10 / 2</code> gives the float <b>5.0</b> (normal division always gives a float); <code>10 // 2</code> gives the integer <b>5</b> (floor division). The exam swaps them, so watch out.</li>
<li>A <b>list</b> <code>[6, 2, 3]</code> can hold mixed types and is <b>mutable</b> (changeable). A <b>tuple</b> <code>(6, 2, 3)</code> is <b>immutable</b>, so "lists and tuples are both mutable" is false.</li>
</ul>

<h4>Decisions: if / else</h4>
<p>The <code>if</code> part runs when the condition is <b>True</b>; the <code>else</code> part runs when it's <b>False</b>.</p>
<p>Comparison operators: <code>&lt;</code> less than, <code>&gt;</code> greater than, <code>&lt;=</code> less or equal, <code>&gt;=</code> <b>greater than or equal</b>, <code>==</code> equal, <code>!=</code> not equal. <b>Watch the boundary</b>: is the edge value included?</p>
<div class="ex" data-t="boundaries in if / else">
<ul>
<li><code>if temperature &gt;= 25: "iced tea" else "hot tea"</code>, with temperature 25 → 25 ≥ 25 is True → <b>iced tea</b>.</li>
<li><code>if score &gt;= 60: "Pass"</code> with score 60 → <b>Pass</b>.</li>
<li><code>IF T &gt; 5 THEN alarm ON ELSE OFF</code> at 4, 5, 6 °C → OFF, <b>OFF</b> (5 is not greater than 5), ON.</li>
<li>Ticket machine: <code>IF age &lt; 18 → 5; ELSE IF age &gt;= 65 → 3; ELSE 10</code>. Ages 17, 64, 65 → <b>5, 10, 3</b>.</li>
</ul>
</div>

<h4>Loops</h4>
<p>A <b>loop</b> is the building block that <b>repeats</b> code. <code>for</code> repeats once per item; <code>while</code> repeats <b>while a condition is true</b>.</p>
<div class="ex" data-t="a loop that adds up">
<pre>def fits(prices, budget):
    total = 0
    for price in prices:
        total += price          # 6, then 8, then 11
    return total &lt;= budget       # 11 &lt;= 10 → False</pre>
<p>With prices [6, 2, 3] and budget 10: total = <b>11</b>, returns <b>False</b>.</p>
</div>
<div class="ex" data-t="the classic bug: resetting inside the loop">
<pre>FOR x IN [2, 4, 1]:
    SET total ← 0          ← wrong place!
    SET total ← total + x
OUTPUT total</pre>
<p>Prints <b>1</b>: total is reset to 0 at the start of every repetition, so only the last item survives. The reset belongs <i>before</i> the loop.</p>
</div>
<p>A <b>function</b> receives information through <b>parameters</b> and gives back a result with <code>return</code>. In C, <code>printf("%d", 4 * 3);</code> prints <b>12</b>, and a C program starts running in the <code>main</code> function.</p>

<h4>Python facts the tests love</h4>
<ul>
<li><code>range(1, 5)</code> gives <b>1, 2, 3, 4</b>: the end number is <b>not</b> included.</li>
<li><code>17 // 5</code> is <b>3</b> (how many whole times 5 fits) and <code>17 % 5</code> is <b>2</b> (the remainder).</li>
<li><b>print is not return.</b> A function that only <code>print</code>s gives back <code>None</code>, so after <code>value = double(4)</code> the screen shows 8 but <code>value</code> holds <b>None</b>.</li>
<li>A <b>default parameter</b> is used only when you leave that argument out: with <code>def final_price(price, tax=0.1)</code>, <code>final_price(50)</code> is 55.0 and <code>final_price(20, 0.5)</code> is 30.0.</li>
<li>Tuples are immutable: <code>point = (3, 4)</code> then <code>point[0] = 5</code> raises a <b>TypeError</b>.</li>
<li>A <b>set</b> keeps only one copy of each value: <code>len({4, 2, 4, 2, 7})</code> is <b>3</b>.</li>
<li>A <b>dictionary</b> adds a new key when you assign to it: <code>stock["bag"] = 5</code> works even if "bag" wasn't there; only <i>reading</i> a missing key gives a KeyError.</li>
<li>List methods: <code>append(x)</code> adds at the end, <code>pop(0)</code> removes the <b>first</b> item, <code>pop()</code> removes the last.</li>
</ul>

<h4>Errors</h4>
<table><tr><th>Error</th><th>What happens</th><th>Example</th></tr>
<tr><td><b>Syntax error</b></td><td>Code breaks the language's grammar; it <b>won't run / won't compile</b></td><td><code>print("hi"</code> (missing bracket), or misspelling a variable name: <code>nmu</code> instead of <code>num</code></td></tr>
<tr><td><b>Logic error</b></td><td>Program <b>runs</b> but gives the <b>wrong answer</b></td><td>Using + instead of −; resetting total inside a loop</td></tr>
<tr><td><b>Runtime error</b></td><td>Crashes while running</td><td>Dividing by zero</td></tr></table>
<p>A logic error does <b>not</b> stop a program from starting. <b>Debugging</b> = finding and fixing errors.</p>

<h4>Compilers vs interpreters</h4>
<p>The CPU only understands <b>machine code</b>, so it can't run Python source code directly; a translator is always needed.</p>
<ul>
<li><b>Compiler</b>: translates the <b>whole program into machine code before it runs</b>. If there's any error, you get no output at all. <b>C</b> is compiled. (Lab 1.5: changing <code>num</code> to <code>nmu</code> gave an error and <b>no assembly</b>, because the compiler checks the whole program first.)</li>
<li><b>Interpreter</b>: translates and runs the program <b>step by step</b>, line by line. <b>Python</b> is interpreted.</li>
</ul>

<p class="tip">Bonus facts in this theme: a program claiming dolphins live on land because its exception list only contains whales is the <b>closed-world</b> limit (anything not written down is assumed false). The <b>Gender Shades</b> study (2018) found commercial gender classifiers had error rates up to <b>34.7%</b> for darker-skinned women vs at most <b>0.8%</b> for lighter-skinned men: an example of AI bias.</p>`},

/* 4 */ { h: "5. Algorithms, pseudocode & flowcharts", html: `
<p>An <b>algorithm</b> is a precise, step-by-step method for solving a problem. A recipe is an algorithm. It does <b>not</b> have to be written in a programming language: it can be in English, pseudocode or a flowchart. Every program follows the pattern <b>Input → steps (processing) → Output</b>.</p>

<h4>Pseudocode</h4>
<p><b>Pseudocode</b> describes an algorithm in structured, code-like English <b>without needing the exact syntax</b> of any programming language. It's for humans to read and plan with; it <b>can't be run</b> by a computer directly.</p>
<pre>SET highest ← 0
FOR EACH score IN scores
    IF score > highest THEN
        SET highest ← score
OUTPUT highest</pre>

<h4>Flowcharts</h4>
<p>A <b>flowchart</b> is a diagram of an algorithm. It's a plan, <b>not</b> a program a computer can run.</p>
<table><tr><th>Shape</th><th>Meaning</th></tr>
<tr><td>Oval (rounded)</td><td>Start / End</td></tr>
<tr><td>Rectangle</td><td>A process step ("add 1 to count")</td></tr>
<tr><td>Parallelogram</td><td>Input / output</td></tr>
<tr><td><b>Diamond</b></td><td>A <b>yes/no decision</b> ("Is score > highest?"), with <b>two arrows leaving it</b> (Yes and No)</td></tr></table>
<p>A decision drawn as a rectangle? False: decisions are <b>diamonds</b>.</p>`},

/* 5 */ { h: "6. Software engineering", html: `
<p>Software engineering is building software <b>carefully and as a team</b>: planning, testing and maintaining it, not just writing code.</p>

<h4>The Software Development Life Cycle (SDLC)</h4>
<ol><li><b>Requirements</b>: find out what users need (always first).</li><li><b>Design</b>: plan how it will work.</li><li><b>Implementation</b>: write the code.</li><li><b>Testing</b>: check it works.</li><li><b>Deployment</b>: release it to users.</li><li><b>Maintenance</b>: fix bugs and update it.</li></ol>

<h4>Waterfall vs Agile</h4>
<ul>
<li><b>Waterfall</b>: do each stage once, in order, like water flowing down steps. Good when requirements are <b>fixed</b>, e.g. a bridge sensor whose rules are set by law.</li>
<li><b>Agile</b>: build in <b>short cycles called sprints</b> (1–4 weeks), showing users working software each time and adjusting. Good when requirements <b>change often</b>, e.g. a student app with new requests every week.</li>
</ul>

<h4>Testing and boundary values</h4>
<p>Passing one test does <b>not</b> prove a program is error-free; tests can only show bugs exist, never that none exist. Bugs hide most often at the <b>boundaries</b> (edges) of conditions, so <b>boundary values</b> are the inputs most likely to reveal a bug.</p>
<div class="ex" data-t="picking boundary tests">
<ul><li>Rule: "if age <code>&lt;=</code> 12 the ticket is free". Best single boundary test: <b>12</b> (the edge). Also good: 13 (just outside).</li>
<li>Condition <code>temperature &gt;= 25</code>: the tests that check its edge are <b>24 and 25</b> (just below and exactly on it).</li></ul>
</div>
<p>Logic reminders: an <b>AND</b> condition needs <b>both</b> parts true. In Python, <code>age = 17</code> is assignment, not a maths statement of equality.</p>

<p class="tip">Bonus: an "unknown" fine status does <b>not</b> mean "no fines" (assuming so is the closed-world assumption). A parser that finds a valid sentence structure still <b>doesn't</b> automatically know who "she" refers to; that's a separate, hard problem.</p>`},

/* 6 */ { h: "7. Databases & SQL", html: `
<p>A <b>database</b> stores data in an organised way so it can be searched and updated quickly. A <b>relational database</b> stores data in <b>tables</b>, like spreadsheets.</p>
<ul>
<li>Each <b>row</b> = one <b>record</b> (e.g. one book, one student).</li>
<li>Each <b>column</b> = one <b>field</b> (e.g. title, price).</li>
<li>The <b>primary key</b> is a field that is <b>unique for every row</b>, so each record can be identified. Two rows can <b>never</b> share a primary key.</li>
</ul>
<p>Two students with the same name? Names aren't unique, so use a <b>unique student ID</b> as the key.</p>

<h4>SQL: talking to the database</h4>
<p>SQL (Structured Query Language) is the language for asking databases questions. Example table <code>Bricks(id, name, colour, price, stock)</code>:</p>
<table><tr><th>Command</th><th>Does</th><th>Example</th></tr>
<tr><td><code>SELECT</code></td><td><b>Reads</b> / shows records (does NOT remove anything)</td><td><code>SELECT * FROM Bricks WHERE colour = 'red';</code> (every column <code>*</code>, red bricks only)</td></tr>
<tr><td><code>INSERT</code></td><td>Adds a new record</td><td><code>INSERT INTO Bricks VALUES (5, 'Arch', 'blue', 2, 10);</code></td></tr>
<tr><td><code>UPDATE</code></td><td>Changes records</td><td><code>UPDATE Bricks SET stock = 50 WHERE id = 2;</code></td></tr>
<tr><td><code>DELETE</code></td><td>Removes records</td><td><code>DELETE FROM Bricks WHERE stock = 0;</code></td></tr></table>
<p class="tip">Always add a <code>WHERE</code> to UPDATE and DELETE. Without it, <b>every row</b> changes or disappears.</p>
<div class="ex" data-t="filtering">
<p>Marks are 55, 72, 90. <code>WHERE mark &gt;= 70</code> keeps <b>72 and 90</b>.</p>
</div>

<h4>Transactions</h4>
<p>A <b>transaction</b> groups several changes so they happen all together or not at all (e.g. take money from one account AND add it to another). <code>COMMIT</code> <b>accepts/saves</b> the changes; <code>ROLLBACK</code> cancels them.</p>`},

/* 7 */ { h: "8. Putting it together (mixed questions)", html: `
<h4>Boolean logic</h4>
<p>Boolean values are <b>TRUE and FALSE</b>, often written <b>1 and 0</b>.</p>
<ul>
<li><b>A AND B</b>: true only if both are true.</li>
<li><b>A OR B</b>: true if at least one is true, <b>including when both are</b>. (So "A OR B is false when both are true" is false.)</li>
<li><b>NOT A</b>: flips it.</li>
<li><b>P → Q</b> ("IF P THEN Q", implication): false <b>only when P is true and Q is false</b>. If P is false, the rule hasn't been broken, so it counts as true.</li>
</ul>
<div class="ex" data-t="evaluating expressions">
<p>P = true, Q = true, R = false.</p>
<ul><li>P AND R = <b>F</b></li><li>P OR R = <b>T</b></li><li>NOT R = <b>T</b></li><li>R → P = <b>T</b> (R is false, so the implication holds)</li><li>(P AND Q) → R = T → F = <b>F</b></li></ul>
<p><code>has_ticket AND NOT ticket_expired</code> with both True → True AND False = <b>False</b>.</p>
</div>

<h4>Rules firing in rounds (forward chaining)</h4>
<div class="ex">
<p>R1 IF a THEN b. R2 IF b AND c THEN d. R3 IF d THEN e. Facts: a, c.</p>
<p>Round 1: R1 fires → b. Round 2: R2 fires (b and c) → d. Round 3: R3 fires → <b>e</b>. Answer: <b>round 3</b>.</p>
</div>

<h4>More quick facts</h4>
<ul>
<li><b>C is compiled; Python is interpreted.</b> A Python function takes <b>parameters</b> and <b>returns</b> a result. In Python <code>&gt;=</code> means greater than or equal.</li>
<li>A recursive function that never stops is missing a <b>base case</b>.</li>
<li>A <code>WHILE</code> loop is <b>not</b> guaranteed to stop just because it contains an IF; the condition must eventually become false.</li>
<li><b>Authentication</b> = proving <i>who you are</i> (typing your password). <b>Authorization</b> = what you're <i>allowed</i> to do. So typing a password is authentication, not authorization.</li>
<li>In LMC addition, <code>STA 99</code> comes before the second <code>INP</code> because the accumulator holds only one number; the first input must be saved before the second overwrites it.</li>
<li><b>In Prolog</b>, words starting with a capital letter (e.g. <code>Pingu</code>) are <b>variables</b>.</li>
<li>Adding one digit (0–9) to a code lock multiplies the possible codes by <b>10</b>.</li>
<li><b>MTBF</b>: with 4,096 chips each failing on average every 43,800 hours, the system as a whole fails about every 43,800 ÷ 4,096 ≈ <b>10.7 hours</b>.</li>
<li>The first call of a <code>jax.jit</code> function is slow because <b>XLA compiles it</b>; later calls reuse the compiled code.</li>
<li>Minimax assumes the opponent always picks the reply that's best <b>for the opponent</b>. Wolf–goat–cabbage: take the <b>goat</b> first.</li>
<li>"Can new knowledge be added easily?" = <b>acquisitional efficiency</b> of a knowledge representation.</li>
<li>Success in a <b>simulation</b> doesn't guarantee success on a real floor (friction, noise, sensors differ). Opening a food app doesn't prove an order reached the restaurant. A messaging app without camera access can still accept typed messages: each feature depends on different things.</li>
<li>SAE J3016: steers and brakes but needs constant supervision = <b>Level 2</b>.</li>
</ul>`}
  ],

  traps: [
    "Software = instructions/files; batteries, speakers and keyboards are hardware. ML is still software.",
    "Operating systems and drivers are system software; browsers and games are application software.",
    "Apps in user space can't touch hardware directly; they make a system call and the kernel does it.",
    "Program (stored on disk) ≠ process (running instance). Opening an app twice = two processes.",
    "Electron apps use MORE memory: each carries its own Chromium.",
    "Running → Waiting on a disk read, then Waiting → Ready (not straight to Running).",
    "Round Robin with a time slice longer than every job = FCFS.",
    "Deadlock needs ALL four conditions; 'take both or neither' removes hold and wait.",
    "Compiler translates the whole program first (C); interpreter runs line by line (Python).",
    "Logic error = runs but gives the wrong answer. Syntax error = won't run.",
    "age = 17 is assignment, not equality. else runs when the condition is FALSE.",
    "10 / 2 = 5.0 (float); 10 // 2 = 5 (int). Lists are mutable, tuples are not.",
    "Check boundaries: >= includes the edge, > doesn't.",
    "Algorithms, pseudocode and flowcharts don't need a programming language and can't be run directly.",
    "Flowchart decision = diamond with two exits.",
    "Requirements come first in the SDLC. Agile = short sprints.",
    "Passing one test proves nothing about being bug-free.",
    "Primary key = unique for every row. SELECT reads, it does not delete. COMMIT accepts a transaction.",
    "P → Q is false only when P is true and Q is false.",
    "Authentication = who you are; authorization = what you may do."
  ],

  glossary: [["Software","Instructions and files that tell hardware what to do"],["System software","Runs the computer: OS, drivers, firmware"],["Application software","Helps the user do a task"],["Driver","Lets the OS use a specific device"],["HAL","Hardware abstraction layer between OS and hardware"],["Operating system","Manages hardware and shares it between apps"],["Kernel","Core of the OS, runs in privileged mode"],["System call","An app's controlled request to the kernel"],["Microkernel","Drivers/file systems run outside the kernel"],["Process","A running instance of a program"],["Thread","The unit the scheduler actually runs"],["Context switch","Save one process's state, load another's"],["PCB","Process Control Block: a process's saved state"],["Round Robin","Each process gets a short time slice in turn"],["Deadlock","Processes waiting on each other forever"],["Thrashing","Constant swapping between RAM and disk"],["Variable","Named box holding a value"],["Loop","Repeats code (for / while)"],["Function","Named block with parameters and a return value"],["Syntax error","Breaks the language's rules; won't run"],["Logic error","Runs but gives the wrong result"],["Compiler","Translates the whole program before running"],["Interpreter","Translates and runs line by line"],["Algorithm","Precise steps to solve a problem"],["Pseudocode","Code-like English without exact syntax"],["Flowchart","Diagram of an algorithm; diamond = decision"],["SDLC","Requirements → Design → Implementation → Testing → Deployment → Maintenance"],["Agile / sprint","Short iterative cycles"],["Boundary value","Input at the edge of a condition"],["Primary key","Field unique for every row"],["SQL","Language for querying databases"],["COMMIT","Accepts a transaction's changes"],["Authentication","Proving who you are"],["Authorization","What you're allowed to do"]]
};
