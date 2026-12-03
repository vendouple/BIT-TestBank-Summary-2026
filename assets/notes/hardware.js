/* Module 1 · Computer Hardware — beginner-first notes. Section order must match the module's themes in data/meta.js. */
window.NOTES = window.NOTES || {};
window.NOTES.hardware = {
  icon: "🖥️",
  tagline: "What a computer physically is, how it stores everything as 0s and 1s, and how it runs a program.",
  sections: [

/* 0 */ { h: "1. The big picture", html: `
<p>Start here if you have never opened a computer. A computer is a machine that <b>follows instructions</b>, very fast and with no imagination. Everything in this module is about two questions: <i>what physical parts does it have</i>, and <i>how do those parts work together</i>?</p>

<h4>Hardware vs software</h4>
<p><b>Hardware</b> is every part you could physically touch: the processor chip, memory sticks, the drive, the screen, the keyboard. <b>Software</b> is the instructions those parts follow: Windows, a web browser, a game, Word. Software has no physical form; it is just information stored on hardware.</p>
<p class="tip">Exam check: "Which of these is software?" → a <b>web browser</b> (Chrome, Edge). A mouse, a monitor and a RAM stick are all hardware.</p>

<h4>The four jobs: Input → Process → Store → Output</h4>
<p>Every computer, from a phone to a supercomputer, does the same four things. Learn this table; most "classify the component" questions come from it.</p>
<table><tr><th>Job</th><th>What it means</th><th>Examples</th></tr>
<tr><td><b>Input</b></td><td>Gets information <i>into</i> the computer</td><td>keyboard, mouse, microphone, camera, scanner, sensors</td></tr>
<tr><td><b>Process</b></td><td>Does the actual work / calculation</td><td><b>CPU</b> (general-purpose "brain"), <b>GPU</b> (graphics and parallel maths)</td></tr>
<tr><td><b>Store</b></td><td>Holds data, short-term or long-term</td><td><b>RAM</b> (temporary working memory), <b>SSD / HDD</b> (permanent storage)</td></tr>
<tr><td><b>Output</b></td><td>Sends results <i>out</i> to people or the world</td><td>monitor, speakers, printer, LED, motor</td></tr></table>
<p>Some devices do two jobs. A <b>touchscreen</b> is both <b>input</b> (it senses your finger) and <b>output</b> (it shows the picture). So "a touchscreen performs only one role" is <b>false</b>.</p>

<h4>The main parts, explained with a kitchen</h4>
<p>Imagine a restaurant kitchen. It makes the parts easy to remember:</p>
<ul>
<li><b>CPU (Central Processing Unit)</b> = the <b>head chef</b>. It reads the recipe (program) one step at a time and does the work. Its job: <i>execute instructions and process data</i>.</li>
<li><b>RAM (Random Access Memory)</b> = the <b>kitchen counter</b>. Fast to reach, holds whatever you are working on <i>right now</i>, but it is wiped clean at closing time (when power goes off).</li>
<li><b>SSD / HDD (storage)</b> = the <b>pantry / fridge</b>. Big, keeps things for a long time even when the kitchen is closed, but slower to fetch from.</li>
<li><b>GPU (Graphics Processing Unit)</b> = a <b>team of hundreds of kitchen helpers</b> who all chop at once. Each one is simple, but together they do huge amounts of repetitive work in parallel: drawing game frames, or the matrix maths behind AI.</li>
<li><b>Motherboard</b> = the kitchen floor and corridors connecting everyone.</li>
</ul>

<h4>Following one action through the hardware</h4>
<div class="ex" data-t="double-clicking a photo">
<ol>
<li>The <b>mouse</b> (input) sends the double-click.</li>
<li>The <b>operating system</b> finds the photo on the <b>SSD</b> and copies it into <b>RAM</b>, because the CPU can only work on things in memory.</li>
<li>The <b>CPU</b> runs the photo app's instructions (decode the JPEG file).</li>
<li>The <b>GPU</b> turns the image into pixels for the screen.</li>
<li>The <b>monitor</b> (output) displays it.</li>
</ol>
<p>Order to remember: <b>Input → SSD → RAM → CPU → GPU → Monitor</b>. Wrong answers in the exam mix this up (e.g. "SSD renders pixels" or "RAM saves the photo permanently"). Those are wrong because the SSD only stores and RAM is temporary.</p>
</div>

<h4>Pictures: raster vs vector</h4>
<p>A <b>raster</b> image (JPEG, PNG, a photo) is a grid of coloured dots called <b>pixels</b>. Zoom in far enough and you see the squares. A <b>vector</b> image (SVG, a logo) stores <i>drawing instructions</i> such as "circle, centre (50,50), radius 20, red". Because it is recalculated at any size, it never gets blocky. Use raster for photos and vector for logos and icons that must scale.</p>

<h4>Where this fits in computing</h4>
<p><b>Applied computer science</b> means using computing to solve a real-world problem, for example a hospital system that flags patients at risk. Many questions also join several modules together: a robot uses <b>sensors</b> (input), <b>processing hardware</b> and <b>network communication</b>. A student running a robot-maze website uses CPU/RAM/SSD (hardware), DNS/IP/HTTPS (networks) and agent/state/reward/policy (behaviourist AI).</p>

<p class="checks-h">Check yourself</p>
<details class="check"><summary>Is a keyboard an input or an output device?</summary><div><p>Input. It sends your key presses to the CPU.</p></div></details>
<details class="check"><summary>Which part is best at doing thousands of simple calculations at the same time?</summary><div><p>The GPU. Its many small cores work in parallel, which is why it is used for graphics and AI.</p></div></details>`},

/* 1 */ { h: "2. Binary — how computers count", html: `
<p>Everything inside a computer (numbers, text, photos, music, programs) is stored as long strings of <b>0s and 1s</b>. This section teaches you to read and write them. Go slowly; the exam asks for actual conversions.</p>

<h4>Why only two digits?</h4>
<p>Inside a chip, a wire either has a <b>high voltage</b> (call it 1) or a <b>low voltage</b> (call it 0). Electricity is noisy: a "5 volt" signal might really be 4.6 V or 5.3 V. If the computer only has to decide "high or low?", a bit of noise does not matter. If it tried to use ten different voltage levels for 0–9, they would be packed so close together that noise would cause mistakes.</p>
<p class="tip">So binary is used because <b>two well-separated states are reliable and noise-tolerant</b>. It is <b>not</b> because 0 and 1 are easy for programmers to remember. That "programmer" answer is a classic false option.</p>

<h4>Bits, nibbles, bytes</h4>
<ul>
<li><b>bit</b> = one binary digit, a single 0 or 1 (short for <i>bi</i>nary dig<i>it</i>).</li>
<li><b>nibble</b> = 4 bits.</li>
<li><b>byte</b> = <b>8 bits</b>. (Not 4, not 16. The exam tries both.)</li>
<li>Bigger units: kilobyte (KB) ≈ 1,000 bytes, megabyte (MB) ≈ 1 million, gigabyte (GB) ≈ 1 billion, terabyte (TB) ≈ 1 trillion.</li>
</ul>

<h4>How place value works (the key idea)</h4>
<p>In normal decimal numbers, each place is worth 10 times the one to its right: ones, tens, hundreds. In <b>binary</b>, each place is worth <b>2 times</b> the one to its right:</p>
<pre>place value:  128  64  32  16   8   4   2   1</pre>
<p>To read a binary number, write it under those place values and <b>add up the values that have a 1 under them</b>.</p>
<div class="ex" data-t="binary → decimal">
<p>What is <code>0101</code>? Four places, so the values are 8, 4, 2, 1:</p>
<pre>value:  8  4  2  1
bit:    0  1  0  1   →  4 + 1 = 5</pre>
<p>What is <code>11111111</code> (eight 1s)? 128+64+32+16+8+4+2+1 = <b>255</b>. That is the biggest number one byte can hold.</p>
<p>What is <code>10110101</code>? 128 + 32 + 16 + 4 + 1 = <b>181</b>.</p>
</div>
<div class="ex" data-t="decimal → binary">
<p>Turn 13 into 4-bit binary. Go from the biggest place value down, and ask "does it fit?"</p>
<ol><li>8 fits into 13 → write <b>1</b>, 13 − 8 = 5 left.</li>
<li>4 fits into 5 → <b>1</b>, 1 left.</li>
<li>2 does not fit into 1 → <b>0</b>.</li>
<li>1 fits into 1 → <b>1</b>, 0 left.</li></ol>
<p>Answer: <code>1101</code>. Check: 8 + 4 + 1 = 13 ✓</p>
</div>
<p><b>Leading zeros do not change a value.</b> <code>110</code> and <code>0110</code> are both 6, just like 007 = 7. Writing 4 digits is simply a "full nibble".</p>

<h4>How many values can n bits hold? 2ⁿ</h4>
<p>Each extra bit doubles the number of patterns. 1 bit: 2 patterns (0, 1). 2 bits: 4 (00, 01, 10, 11). 3 bits: 8. So <b>n bits give 2ⁿ patterns</b>. 8 bits → 2⁸ = 256 patterns, which is the numbers <b>0 to 255</b> (256 values, because 0 counts as one of them).</p>
<p>Example: an IPv6 address is <b>128 bits</b> long (an IPv4 address is 32 bits), so there are 2¹²⁸ possible addresses, an astronomically large number.</p>

<h4>Negative numbers: two's complement</h4>
<p>To store negatives, computers use <b>two's complement</b>: the leftmost bit is given a <b>negative</b> place value. For 8 bits the place values become:</p>
<pre>-128  64  32  16   8   4   2   1</pre>
<div class="ex" data-t="two's complement">
<p><code>11111111</code> as a signed number = −128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 = −128 + 127 = <b>−1</b>.</p>
<p><code>10000000</code> = −128 (the most negative). <code>01111111</code> = +127 (the most positive).</p>
</div>
<table><tr><th>8-bit type</th><th>Range</th></tr>
<tr><td>Unsigned (no negatives)</td><td>0 to 255</td></tr>
<tr><td>Signed, two's complement</td><td>−128 to +127</td></tr></table>
<p>Both ranges hold 256 values; the signed one just shifts half of them below zero.</p>

<h4>Hexadecimal (base 16): binary shorthand</h4>
<p>Long binary strings are hard to read, so programmers use <b>hex</b>. It has 16 digits: <code>0 1 2 3 4 5 6 7 8 9 A B C D E F</code>, where A=10, B=11, C=12, D=13, E=14, F=15.</p>
<p><b>One hex digit = exactly 4 bits</b>, because 4 bits make 2⁴ = 16 patterns, exactly one per hex digit. (Three bits would give only 8; five bits would give 32.) Hex numbers are often written with a <code>0x</code> prefix.</p>
<div class="ex" data-t="hex ↔ decimal ↔ binary">
<p><b><code>0x1F</code> → decimal.</b> Hex places are worth 16 and 1. So 1×16 + F(15)×1 = <b>31</b>.</p>
<p><b>181 → hex.</b> Step 1, to binary: 181 = <code>1011 0101</code> (from the example above). Step 2, split into nibbles and convert each: <code>1011</code> = 11 = <b>B</b>, <code>0101</code> = 5. Answer: <b>B5</b>. Check: B(11)×16 + 5 = 176 + 5 = 181 ✓</p>
</div>
<p>IPv6 addresses are written in hex in 8 groups, and can be shortened: drop <b>leading zeros</b> in each group, and replace <b>one</b> run of all-zero groups with <code>::</code>.<br>
<code>2001:0db8:0000:0000:0000:0000:0a00:0001</code> → <code>2001:db8::a00:1</code></p>

<h4>Text: ASCII, Unicode, UTF-8</h4>
<p>Letters are stored as numbers using an agreed table. <b>ASCII</b> is the old table with 128 characters (English letters, digits, punctuation); "A" = 65. That was not enough for Chinese, Arabic, emoji and so on, so <b>Unicode</b> was created: it gives every character in every language a number called a <b>code point</b> (e.g. 中 = U+4E2D).</p>
<p><b>UTF-8</b> is a way of <i>encoding</i> those code points as bytes. So: Unicode = the list of characters and their numbers; UTF-8 = how those numbers are written into bytes. UTF-8 stores the first 128 characters with the <b>same single byte as ASCII</b>, which is why old ASCII files open fine as UTF-8.</p>

<h4>Pictures, sound and video</h4>
<ul>
<li><b>Images</b>: a grid of pixels; each pixel is a number for its colour (often 3 bytes: red, green, blue).</li>
<li><b>Sound</b> is a smooth wave. To store it, we measure it many times per second. The <b>sampling rate</b> is <i>how often</i> we measure (e.g. 44,100 times per second for CD audio). The <b>bit depth</b> is <i>how precisely</i> each measurement is stored (16 bits = 65,536 possible loudness levels). More of either = better quality, bigger file.</li>
<li><b>Video</b> = many images per second. Uncompressed, a 1080p video is 1920×1080 pixels × 3 bytes × 30 frames ≈ 187 MB <i>every second</i>. That is why video needs <b>compression</b>: it uses similarities within each frame and between neighbouring frames (most of the picture doesn't change).</li>
</ul>

<h4>Compression: lossless vs lossy</h4>
<p><b>Lossless</b> compression shrinks a file so that it can be restored <i>exactly</i> (ZIP, PNG). <b>Lossy</b> compression throws away detail people are unlikely to notice, giving much smaller files that can never be perfectly restored (JPEG, MP3, most video).</p>
<div class="ex" data-t="run-length encoding (RLE)">
<p>RLE replaces runs of repeated symbols with a count: <code>WWWWBBB</code> → <code>4W3B</code>. Unpacking <code>4W3B</code> gives back exactly <code>WWWWBBB</code>, so <b>RLE is lossless</b>, not lossy.</p>
</div>

<h4>Bits vs bytes in real life</h4>
<p>Internet speeds are in <b>bits</b> per second (Mbps); file sizes are in <b>bytes</b>. Divide by 8: a 100 Mbps connection downloads about 100 ÷ 8 = <b>12.5 MB per second</b>.</p>
<div class="ex" data-t="memory needed to train an AI model">
<p>Training a 7-billion-parameter model needs about 16 bytes per parameter. 7,000,000,000 × 16 = 112,000,000,000 bytes = <b>112 GB</b>.</p>
</div>

<p class="checks-h">Check yourself</p>
<details class="check"><summary>What is 1010 in decimal?</summary><div><p>8 + 2 = 10.</p></div></details>
<details class="check"><summary>What is the largest unsigned number in 8 bits, and the range of a signed 8-bit number?</summary><div><p>255; −128 to +127.</p></div></details>
<details class="check"><summary>Is a single camera able to measure the distance to every pixel?</summary><div><p>No. One camera only records colour and brightness; depth needs a second camera (stereo), LiDAR, radar or similar.</p></div></details>`},

/* 2 */ { h: "3. Logic gates", html: `
<p>Inside the CPU, billions of tiny switches (transistors) are wired into <b>logic gates</b>. A gate takes one or two input bits and produces one output bit according to a fixed rule. Every calculation a computer does is built from these.</p>
<p>A <b>truth table</b> lists every possible input and the output for each. With two inputs there are four rows: 00, 01, 10, 11.</p>

<table><tr><th>A</th><th>B</th><th>AND</th><th>OR</th><th>XOR</th><th>NAND</th><th>NOR</th></tr>
<tr><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td></tr>
<tr><td>0</td><td>1</td><td>0</td><td>1</td><td>1</td><td>1</td><td>0</td></tr>
<tr><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td><td>1</td><td>0</td></tr>
<tr><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td></tr></table>

<ul>
<li><b>AND</b>: output 1 only when <b>all</b> inputs are 1. Think "I go out if it's sunny AND I'm free." Inputs 1 and 0 → <b>0</b>.</li>
<li><b>OR</b>: output 1 when <b>at least one</b> input is 1, including when both are. ("AND gives TRUE when at least one input is TRUE" is false: that describes OR.)</li>
<li><b>NOT</b>: one input; it <b>flips</b> it. 0 → 1, 1 → 0.</li>
<li><b>XOR</b> (exclusive OR): output 1 when the inputs are <b>different</b>.</li>
<li><b>NAND</b> = NOT AND (the AND column flipped). <b>NOR</b> = NOT OR.</li>
</ul>
<p><b>NAND is a "universal gate"</b>: you can build every other gate (AND, OR, NOT, XOR…) using only NAND gates. For example, feed the same signal into both inputs of a NAND and you get NOT.</p>

<h4>Gates that do arithmetic: the half-adder</h4>
<p>Adding two single bits gives a <b>SUM</b> bit and a <b>CARRY</b> bit (like carrying a 1 in normal addition). 1 + 1 = 2, which in binary is <code>10</code>: sum 0, carry 1.</p>
<ul><li>SUM = A <b>XOR</b> B &nbsp; · &nbsp; CARRY = A <b>AND</b> B</li></ul>
<div class="ex" data-t="half-adder">
<p>A = 1, B = 1. SUM = 1 XOR 1 = <b>0</b>. CARRY = 1 AND 1 = <b>1</b>. Read together as <code>10</code> = 2 ✓</p>
</div>

<p class="checks-h">Check yourself</p>
<details class="check"><summary>Inputs 1 and 1 into an XOR gate give…?</summary><div><p>0, because the inputs are the same.</p></div></details>`},

/* 3 */ { h: "4. Inside the CPU", html: `
<p>The CPU (Central Processing Unit) is the part that <b>carries out program instructions</b>. This section explains what is inside it and the loop it runs billions of times per second.</p>

<h4>The stored-program idea (Von Neumann architecture)</h4>
<p>Very early computers like <b>ENIAC</b> (1940s) were "programmed" by physically <b>rewiring plugboards and flipping switches</b>. Changing the program took days.</p>
<p>John von Neumann's idea: store the <b>program's instructions in memory as binary numbers, in the same memory as the data</b>. To run a different program, you just load different numbers into memory. This is the <b>stored-program</b> concept, and almost every computer today works this way.</p>
<ul>
<li><b>Von Neumann architecture</b>: instructions and data share <b>one memory</b> and one path (bus) to the CPU. Simple, but the CPU sometimes waits because it can't fetch an instruction and data at the same time (the "Von Neumann bottleneck").</li>
<li><b>Harvard architecture</b>: <b>separate</b> memories/paths for instructions and data, so both can be fetched at once. This reduces the waiting problem. (Used in many microcontrollers and inside CPU caches.)</li>
</ul>
<p class="tip">A program <b>cannot run without being loaded into memory (RAM)</b> first. The CPU only fetches instructions from memory.</p>

<h4>The parts of a CPU</h4>
<table><tr><th>Part</th><th>Job</th><th>Kitchen analogy</th></tr>
<tr><td><b>ALU</b> (Arithmetic Logic Unit)</td><td>Does the maths (+ − × ÷) and logic (AND, OR, compare)</td><td>the hands doing the chopping</td></tr>
<tr><td><b>Control Unit (CU)</b></td><td>Reads and interprets each instruction and tells the other parts what to do; coordinates everything</td><td>the chef's brain reading the recipe</td></tr>
<tr><td><b>Registers</b></td><td>Tiny, extremely fast storage slots inside the CPU</td><td>what the chef holds in their hands</td></tr>
<tr><td><b>Cache</b></td><td>Small fast memory on the chip holding recently used data</td><td>a shelf right above the stove</td></tr></table>
<p>Important registers:</p>
<ul>
<li><b>Program Counter (PC)</b>: holds the <b>address of the next instruction</b> to fetch. It normally goes up by one each step, but a jump, branch or interrupt can change it.</li>
<li><b>Memory Address Register (MAR)</b>: holds the address the CPU wants to read or write.</li>
<li><b>Memory Data Register (MDR)</b>: holds the data just read from / about to be written to memory.</li>
<li><b>Instruction Register (IR)</b>: holds the <b>instruction currently being decoded</b> and executed.</li>
<li><b>Accumulator (ACC)</b>: holds the result of the ALU's latest calculation.</li>
</ul>

<h4>The fetch–decode–execute cycle</h4>
<p>The CPU repeats this loop forever, <b>one instruction at a time</b>, always in this order:</p>
<ol>
<li><b>Fetch</b>: get the next instruction from memory. In detail: the address in the <b>PC is copied into the MAR</b>; memory sends the instruction back via the MDR; it is copied into the <b>IR</b>; the PC is increased by one.</li>
<li><b>Decode</b>: the Control Unit works out what the instruction means ("add", "load", "jump"…).</li>
<li><b>Execute</b>: it is carried out, e.g. the ALU adds two numbers and puts the result in the accumulator.</li>
</ol>
<p>Then back to fetch. (Fetch always comes before decode, decode before execute.)</p>

<h4>Address and data signals</h4>
<p>When the CPU talks to memory it sends two things: an <b>address</b> (<i>which</i> memory location or device) and <b>data</b> (<i>the bits</i> actually being moved). Like an envelope: the address says where, the contents are the data.</p>

<h4>The Little Man Computer (LMC)</h4>
<p>The LMC is a teaching model of a CPU. Picture a little man in a room with 100 numbered <b>mailboxes</b> (0–99), a calculator, an in-tray and an out-tray.</p>
<ul><li><b>Mailboxes = RAM</b> (each holds one number). <b>Calculator = the accumulator</b> (the ALU's working register). The little man = the control unit. A counter on the wall = the program counter.</li></ul>
<table><tr><th>Instruction</th><th>Meaning</th></tr>
<tr><td><code>INP</code></td><td>Take a number from the <b>in-tray</b> (input) into the accumulator</td></tr>
<tr><td><code>OUT</code></td><td>Put the accumulator's value in the <b>out-tray</b> (output)</td></tr>
<tr><td><code>LDA 50</code></td><td><b>Load</b>: copy mailbox 50 <b>into</b> the accumulator</td></tr>
<tr><td><code>STA 50</code></td><td><b>Store</b>: copy the accumulator <b>into</b> mailbox 50</td></tr>
<tr><td><code>ADD 50</code> / <code>SUB 50</code></td><td>Add / subtract mailbox 50's value to/from the accumulator</td></tr>
<tr><td><code>BRA</code>, <code>BRZ</code>, <code>BRP</code></td><td>Branch (jump) always / if zero / if positive</td></tr>
<tr><td><code>HLT</code></td><td>Stop</td></tr></table>
<p class="tip"><code>STA 50</code> copies the accumulator <i>into</i> mailbox 50. "STA 50 copies mailbox 50 into the accumulator" is <b>false</b>; that's what LDA does. Memory aid: <b>L</b>DA = <b>L</b>oad into the calculator, <b>ST</b>A = <b>St</b>ore away.</p>
<div class="ex" data-t="an LMC program that adds two inputs">
<pre>INP        // read first number into accumulator
STA 90     // save it in mailbox 90
INP        // read second number
ADD 90     // accumulator = second + first
OUT        // show the total
HLT        // stop</pre>
</div>

<h4>Waiting areas: buffering</h4>
<p>When a video says "buffering…", the data is being loaded into a <b>buffer</b>, a waiting area in memory, so playback can continue smoothly even if the network briefly slows down.</p>

<p class="checks-h">Check yourself</p>
<details class="check"><summary>Which register holds the address of the next instruction?</summary><div><p>The Program Counter (PC).</p></div></details>
<details class="check"><summary>What's the difference between the ALU and the Control Unit?</summary><div><p>The ALU does arithmetic and logic. The Control Unit interprets instructions and directs/coordinates the rest of the processor.</p></div></details>`},

/* 4 */ { h: "5. Memory & storage", html: `
<p>Computers have several kinds of memory, each a trade-off between <b>speed</b>, <b>size</b>, <b>cost</b>, and whether it <b>keeps data without power</b>.</p>

<h4>Volatile vs non-volatile</h4>
<ul>
<li><b>Volatile</b> memory <b>loses everything when the power goes off</b>. RAM is volatile.</li>
<li><b>Non-volatile</b> memory <b>keeps its contents without power</b>. SSDs, HDDs, USB sticks and ROM are non-volatile.</li>
</ul>
<div class="ex" data-t="the power cut">
<p>Alex is typing an essay and the power cuts out before saving. After restart, the unsaved paragraphs are gone. Why? The open document was only in <b>RAM</b>, which is volatile. <b>Saving</b> copies it to the SSD, which is non-volatile. Keeping a document open in RAM is <b>not</b> the same as saving it.</p>
</div>

<h4>RAM vs storage: why you need both</h4>
<table><tr><th></th><th>RAM (main memory)</th><th>SSD / HDD (secondary storage)</th></tr>
<tr><td>Purpose</td><td>Working space for programs that are running <i>now</i></td><td>Keeps files and programs long-term</td></tr>
<tr><td>Speed</td><td>Very fast (nanoseconds)</td><td>Much slower (SSD: microseconds; HDD: milliseconds)</td></tr>
<tr><td>Typical size</td><td>8–32 GB</td><td>256 GB – several TB</td></tr>
<tr><td>Power off</td><td>Contents lost (volatile)</td><td>Contents kept (non-volatile)</td></tr></table>
<p>The two sizes are <b>independent</b>: a 1 TB SSD tells you nothing about how much RAM a laptop has.</p>
<p>When you open a big app, its program and data are <b>copied from storage into RAM</b>. In Task Manager / Activity Monitor you'll see <b>RAM use rise</b>, with brief spikes in CPU and disk activity. A program sitting idle (e.g. an editor while you think) shows almost <b>0% CPU</b> but still uses memory: it is holding your document in RAM and waiting for input.</p>
<p>Why can't an SSD just replace RAM? SSDs are much slower to access, are read and written in large blocks, and wear out with constant rewriting. RAM is built for fast, frequent, tiny accesses.</p>

<h4>RAM vs ROM</h4>
<p><b>ROM</b> (Read-Only Memory) is <b>non-volatile</b> and holds things that rarely change, such as the start-up firmware. RAM is volatile. That's the main difference.</p>

<h4>The memory hierarchy (fastest → slowest)</h4>
<pre>Registers → L1 cache → L2/L3 cache → RAM (DRAM) → SSD → HDD
  fastest, smallest, most expensive  ⟶  slowest, biggest, cheapest</pre>
<p><b>Cache</b> is small, very fast memory on the CPU chip that keeps copies of recently or soon-needed data. If the CPU finds what it needs there, that's a <b>cache hit</b>. A <b>cache miss</b> means the data is not in that cache level, so it must be fetched from a lower, slower level.</p>

<h4>Why DRAM is volatile and needs refreshing</h4>
<p>RAM is usually <b>DRAM</b> (Dynamic RAM). Each bit is stored as electric charge in a tiny <b>capacitor</b> (like a tiny bucket). The bucket slowly leaks, so the memory must <b>refresh</b> (re-fill) every bit many times per second. Turn the power off and the charges leak away, so the data is lost.</p>

<h4>Virtual memory, page faults and thrashing</h4>
<p>When RAM fills up, the operating system can move chunks of memory called <b>pages</b> out to the SSD and bring them back when needed. This is <b>virtual memory</b>.</p>
<ul>
<li>A <b>page fault</b> happens when a program touches a page that isn't currently mapped in RAM. A <b>soft</b> page fault is fixed without the disk (the page is already in RAM somewhere); a <b>hard</b> page fault requires reading from storage. So <b>not every page fault is a disk read</b>.</li>
<li><b>Thrashing</b>: the programs running need far more memory than the RAM has, so the computer spends almost all its time swapping pages back and forth, and real work crawls. Fix: <b>close programs or add more RAM</b>.</li>
</ul>

<h4>Saving isn't always instantly on disk</h4>
<p>When a program "writes" a file, the data may first sit in an OS or drive <b>cache</b> for speed. A successful <code>write()</code> doesn't guarantee it's physically on the SSD yet; for that, programs call a <b>flush/sync</b> operation.</p>

<h4>Cloud storage</h4>
<p><b>Cloud computing</b> means using computers in someone else's data centre over the internet, for example saving and accessing files with an <b>online storage service</b> (Google Drive, OneDrive).</p>

<p class="checks-h">Check yourself</p>
<details class="check"><summary>Order from fastest to slowest: SSD, L1 cache, DRAM, HDD, registers.</summary><div><p>Registers → L1 cache → DRAM → SSD → HDD.</p></div></details>
<details class="check"><summary>Is an SSD primary or secondary storage?</summary><div><p>Secondary storage (RAM is primary/main memory).</p></div></details>`},

/* 5 */ { h: "6. Start-up (boot) sequence", html: `
<p>When you press the power button, RAM is <b>empty</b> (it's volatile), so where does the very first instruction come from? The answer is <b>firmware</b>.</p>

<h4>Firmware</h4>
<p><b>Firmware</b> is low-level software stored in a <b>flash chip on the motherboard</b>. It's non-volatile, so it <b>stays there when power is off</b>. It can't live in RAM because RAM is blank at power-on. Modern PCs use <b>UEFI</b> firmware (older ones used <b>BIOS</b>). The CPU is wired to start executing at a fixed "reset" address that points into this firmware, so it can start before any operating system exists.</p>

<h4>The boot order (learn this sequence)</h4>
<ol>
<li><b>Power on</b>: the CPU starts running the firmware (UEFI).</li>
<li><b>POST</b> (Power-On Self-Test): the firmware checks and initialises hardware: is there RAM, a keyboard, a drive?</li>
<li><b>UEFI Boot Manager</b> picks which device/OS to start (from the boot order list).</li>
<li>The <b>bootloader</b> (e.g. Windows Boot Manager, GRUB for Linux) runs. It's OS-specific and knows how to load that OS. Bootloader files live on a small FAT-formatted partition called the <b>EFI System Partition</b>.</li>
<li>The bootloader loads the <b>kernel</b> (the core of the OS) into RAM.</li>
<li>The kernel starts drivers and services, then you see the login screen.</li>
</ol>
<p class="tip">Firmware → POST → bootloader → kernel. So "the kernel loads before UEFI" is false, and "the bootloader runs before POST" is false.</p>

<h4>Secure Boot</h4>
<p><b>Secure Boot</b> is a UEFI feature that only starts bootloaders and operating systems that carry a <b>trusted digital signature</b>, which blocks malware that tries to load before Windows. It does <b>not encrypt</b> your drive; disk encryption (e.g. BitLocker) is a separate thing.</p>

<p class="checks-h">Check yourself</p>
<details class="check"><summary>Boot Manager vs bootloader?</summary><div><p>The firmware's Boot Manager chooses and launches a boot option; the OS bootloader then does the OS-specific loading.</p></div></details>`},

/* 6 */ { h: "7. Buses, interrupts & DMA", html: `
<p>The parts of a computer need roads to send data to each other, and a way for devices to get the CPU's attention.</p>

<h4>Buses</h4>
<p>A <b>bus</b> is a set of parallel wires carrying signals between components. There are three kinds:</p>
<ul>
<li><b>Address bus</b>: carries <i>which</i> memory location to use.</li>
<li><b>Data bus</b>: carries the actual data.</li>
<li><b>Control bus</b>: carries commands like "read", "write", clock signals.</li>
</ul>
<p>The width of the address bus decides how much memory the CPU can address: <b>n address lines → 2ⁿ addresses</b>.</p>
<div class="ex" data-t="address bus size">
<p>A 20-bit address bus with byte-addressable memory (one byte per address): 2²⁰ = 1,048,576 addresses = <b>1 MB</b>. (Useful: 2¹⁰ ≈ 1 thousand = 1 KB, 2²⁰ ≈ 1 million = 1 MB, 2³⁰ ≈ 1 billion = 1 GB.)</p>
</div>

<h4>Polling vs interrupts</h4>
<p>How does the CPU know when you've pressed a key?</p>
<ul>
<li><b>Polling</b>: the CPU keeps asking every device, "anything new? anything new?" This wastes time when the answer is usually "no". Like checking your phone every 10 seconds.</li>
<li><b>Interrupts</b>: the device sends a signal, an <b>interrupt</b>, only when it has something. The CPU pauses, handles it, then continues. Like a phone that rings.</li>
</ul>
<p>Interrupts usually waste <b>less CPU time</b>, because the CPU only spends effort on a device when there is actually something to report.</p>

<h4>DMA (Direct Memory Access)</h4>
<p>Copying a big file from SSD to RAM byte by byte would keep the CPU busy carrying every piece. With <b>DMA</b>, a <b>DMA controller</b> moves the data directly between the device and RAM. The CPU only:</p>
<ol><li>sets up the transfer (from where, to where, how much),</li><li>runs other tasks meanwhile,</li><li>handles the "done!" <b>interrupt</b> at the end.</li></ol>
<p>The OS still controls which memory the device is allowed to touch. In the class role-play, the DMA controller saves the CPU from <b>carrying each piece of data from the SSD to RAM itself</b>.</p>

<p class="tip">Two misfiled questions live in this theme. "Every bus I took was late, so buses here are always late" is about reasoning (<b>induction</b>, from examples to a general rule; see Symbolic AI). "FNNs have a memory loop" is false; that describes recurrent networks (see Connectionist AI).</p>`},

/* 7 */ { h: "8. Hardware for AI", html: `
<p>Modern AI is mostly <b>huge amounts of simple multiplication and addition</b> (matrix maths). This section explains which chips do that well and how to calculate their speed.</p>

<h4>CPU vs GPU vs TPU vs NPU</h4>
<table><tr><th>Chip</th><th>Design</th><th>Best for</th></tr>
<tr><td><b>CPU</b></td><td>A few very powerful, flexible cores</td><td>Complex step-by-step logic, any general program</td></tr>
<tr><td><b>GPU</b></td><td>Thousands of simple cores doing the <b>same operation on many pieces of data at once</b> (SIMD-style parallelism)</td><td>Graphics (millions of pixels), training neural networks</td></tr>
<tr><td><b>TPU</b> (Google)</td><td>A <b>domain-specific architecture</b> built just for neural-network matrix maths</td><td>Large AI training and serving; <b>less flexible</b> than a CPU</td></tr>
<tr><td><b>NPU</b></td><td>Small, low-power AI accelerator inside phones and gadgets</td><td>On-device AI in battery-powered products, e.g. a smart speaker's voice assistant</td></tr></table>
<p>Why is a GPU good at matrices? A matrix multiplication breaks into millions of small, <b>independent, identical</b> multiply-add jobs, exactly the kind of work thousands of cores can do side by side. The same goes for processing millions of pixels.</p>

<h4>Counting work: MACs and FLOPs</h4>
<p>A <b>FLOP</b> is one floating-point operation (one multiply or one add). A <b>MAC</b> (multiply-accumulate) is "multiply two numbers and add to a running total", so <b>1 MAC = 2 FLOPs</b>. FLOP/s means FLOPs per second; 1 TFLOP/s = 10¹² per second.</p>
<p>Multiplying two n×n matrices takes n³ MACs. So doubling n multiplies the work by 2³ = <b>8×</b>.</p>
<div class="ex" data-t="GPU throughput (Kitchen Lab 1)">
<p>Ten 4,096×4,096 matrix multiplications ≈ 687 billion MACs, done in 0.25 s.</p>
<ol><li>FLOPs = 2 × 687×10⁹ = 1,374×10⁹.</li><li>Per second: 1,374×10⁹ ÷ 0.25 = 5,496×10⁹ ≈ <b>5.5 TFLOP/s</b>.</li></ol>
<p>The GPU's advantage is <b>bigger for big matrices</b> (4,096) than small ones (256): small jobs don't keep thousands of cores busy, and setup overhead dominates.</p>
</div>

<h4>Compute-bound vs memory-bound (the roofline idea)</h4>
<p>A chip can be slowed by two things: how fast it can <b>calculate</b> (FLOP/s) or how fast it can <b>fetch data from memory</b> (bytes/s). The <b>ridge point</b> = peak FLOP/s ÷ memory bandwidth tells you how many FLOPs a job must do per byte loaded to keep the maths units busy.</p>
<div class="ex" data-t="ridge point">
<p>10 TFLOP/s ÷ 500 GB/s = 10×10¹² ÷ 500×10⁹ = <b>20 FLOP/byte</b>. A job doing fewer than 20 FLOPs per byte is <b>memory-bound</b> (waiting on memory).</p>
</div>
<p>At <b>batch size 1</b> (one user), each weight is loaded and used just once, so large layers are usually <b>memory-bound</b>.</p>
<div class="ex" data-t="tokens per second">
<p>A 7 GB model (INT8 = 1 byte per weight) on a chip with 1 TB/s of memory bandwidth. Each new token needs every weight read once: 1,000 GB/s ÷ 7 GB ≈ <b>143 tokens/s</b> maximum for one user.</p>
</div>
<p><b>MFU</b> (model FLOPs utilisation) = how much of the chip's peak you actually use. It goes <b>up</b> when you fuse operations (less memory traffic), overlap communication with computation, or use a larger batch per chip.</p>
<p><b>Operation fusion</b>: three element-wise operations on a 2 MB tensor normally each read 2 MB and write 2 MB → 3 × 4 = 12 MB of traffic. Fused into one pass: read 2 MB once, write 2 MB once = <b>4 MB</b>.</p>

<h4>Amdahl's law: why 100 cooks don't make it 100× faster</h4>
<p>If only part of a job can be split up, the rest still runs one step at a time. With 90% parallel and 10% serial, even infinite workers can't beat 10× (the serial 10% remains). With 100 workers: speed-up = 1 ÷ (0.1 + 0.9/100) ≈ <b>9.2×</b>, nowhere near 100×.</p>

<p class="checks-h">Check yourself</p>
<details class="check"><summary>Is a TPU more flexible than a CPU?</summary><div><p>No. It's specialised for AI maths; the CPU is the general-purpose one.</p></div></details>`},

/* 8 */ { h: "9. Simple circuits & sensors", html: `
<p>Computers often read the physical world (sensors) and act on it (LEDs, motors). Many questions use small "learning circuit" labs.</p>

<h4>The input → process → output pattern again</h4>
<p>An <b>automatic night light</b> needs: a <b>light sensor</b> (input), a <b>microcontroller</b> (a tiny computer that runs the decision "if dark, turn on"), and an <b>LED</b> (output). A light sensor's job is to <i>measure light</i>, not to turn a motor.</p>
<p>Sensors produce a voltage. An <b>ADC</b> (analog-to-digital converter) turns that voltage into a <b>number</b> the program can use. Read the lab's rules carefully: if "a darker room gives a higher reading", then when the room gets darker, the reading should <b>increase</b>.</p>
<div class="ex" data-t="threshold rules (Flood Protocol)">
<p>A program sorts readings into states using thresholds, e.g. "distance to water above 8 cm = NORMAL, 4–8 cm = WARNING, below 4 cm = DANGER". A reading of 9 cm → <b>NORMAL</b>. Always compare the number against each rule in order.</p>
</div>

<h4>LED safety basics</h4>
<ul>
<li>An LED needs a <b>current-limiting resistor</b>. LEDs do <b>not</b> limit their own current; without the resistor, too much current flows and the LED burns out.</li>
<li>LEDs only work one way round (they have a + leg, the longer one, and a − leg).</li>
<li>If an LED doesn't light: <b>disconnect power first</b>, then check the wiring and the LED's direction.</li>
</ul>

<h4>Sensors for distance</h4>
<p>Some sensors measure distance <b>directly</b>: <b>LiDAR</b> (laser pulses), <b>radar</b> (radio waves) and <b>ultrasonic</b> (sound). A single ordinary camera does not; it only sees colour.</p>
<div class="ex" data-t="LiDAR time of flight">
<p>Light travels 3×10⁸ m/s. A pulse returns after 400 ns = 400×10⁻⁹ s. It went there <i>and back</i>, so distance = speed × time ÷ 2 = 3×10⁸ × 400×10⁻⁹ ÷ 2 = 120 ÷ 2 = <b>60 m</b>.</p>
</div>
<div class="ex" data-t="stereo camera depth">
<p>Two cameras a distance B apart see an object shifted by a few pixels (the <b>disparity</b> d). Depth Z = f × B ÷ d. With f = 1,000 px, B = 0.3 m, d = 6 px: Z = 1,000 × 0.3 ÷ 6 = <b>50 m</b>. Smaller disparity = farther away.</p>
</div>
<p><b>Radar</b> measures an object's <b>speed directly</b> using the <b>Doppler effect</b> (the returned wave's frequency shifts if the object moves).</p>
<p><b>Redundancy</b>: two sensors only help if they fail for <i>different</i> reasons. Two cameras that are both blinded by fog are no better than one in fog. A camera plus a radar (which sees through fog) is truly independent.</p>
<p>A phone lying still on a table does <b>not</b> read exactly 0 m/s² of acceleration even with gravity removed; real sensors always have small noise.</p>

<h4>Why binary suits digital circuits</h4>
<p>Circuits can tell two widely separated voltage ranges apart much more reliably than many closely spaced levels, which gives tolerance to noise and to small differences between components.</p>

<p class="tip">The "wolf, goat and cabbage" river puzzle sits in this theme. The safe first move is to <b>take the goat</b>, because wolf + cabbage can be left together safely. It's a problem-solving/state-search exercise (see Algorithms and Symbolic AI).</p>`},

/* 9 */ { h: "10. Putting it together (mixed questions)", html: `
<p>These questions don't fit neatly into one theme or borrow from other modules. Here is what you need for each.</p>

<h4>Servers, clients and the web</h4>
<p>A <b>server</b> is a computer that <b>provides services or resources to clients</b> (other computers that ask). Websites are fetched using <b>HTTP</b> (HTTPS when encrypted). <b>Parallel processing</b> = doing multiple operations at the same time.</p>

<h4>Matrix-vector maths (systolic array)</h4>
<p>A TPU's <b>systolic array</b> is a grid of multiply-add cells that data flows through. To compute y = W·x, each output is a row of W multiplied element-by-element with x, then summed.</p>
<div class="ex">
<p>W = [[1, 2], [3, 4]], x = [5, 6].</p>
<ul><li>y₁ = 1×5 + 2×6 = 5 + 12 = <b>17</b></li><li>y₂ = 3×5 + 4×6 = 15 + 24 = <b>39</b></li></ul>
<p>y = <b>[17, 39]</b></p>
</div>

<h4>Data centres and big training jobs</h4>
<ul>
<li><b>PUE</b> (Power Usage Effectiveness) = total facility energy ÷ computing equipment energy. <b>PUE 1.0</b> is perfect: no energy at all goes to cooling, lighting etc.</li>
<li><b>Ring all-reduce</b>: chips arranged in a ring share their results so all end up with the sum. Each chip sends about <b>2 × S</b> of data (S = size of the data) as the number of chips grows. That is efficient, because it doesn't grow with the number of chips.</li>
</ul>

<h4>Borrowed from other modules</h4>
<ul>
<li><b>Number conversions</b>: 181 = <b>B5</b> in hex; <code>0x1F</code> = 31; IPv6 <code>2001:0db8:0000:…:0a00:0001</code> → <code>2001:db8::a00:1</code> (see section 2).</li>
<li><b>Half-adder</b> 1 + 1: SUM 0, CARRY 1 (see section 3).</li>
<li><b>Abstract data type</b>: describes <i>what</i> operations do, not <i>how</i> the data is stored (Data Structures).</li>
<li><b>DSU path compression</b>: when finding a set's representative, make every element you pass point <b>directly to the root</b>, so future look-ups are faster (Data Structures).</li>
<li><b>Scheduler</b>: picks runnable <b>threads</b> to run on CPU cores; a process is a container of resources, and its threads are what actually get scheduled (Software).</li>
<li><b>DHCP's DORA</b>: Discover, Offer, Request, Acknowledge. An address starting <code>169.254.</code> is <b>self-assigned</b>, a clue the device did <b>not</b> get settings from DHCP (Networks).</li>
<li><b>Read-only network commands</b>: <code>ipconfig</code>/<code>ip addr</code> (my IP settings), <code>ping</code> (can I reach it?), <code>nslookup</code> (DNS), <code>tracert</code>/<code>traceroute</code> (the path) (Networks).</li>
<li><b>Confidentiality vs integrity</b>: confidentiality = others can't <i>read</i> it; integrity = it hasn't been <i>changed</i> (Networks).</li>
<li><b>TTFB</b> (time to first byte) in browser DevTools = time from sending the request until the first byte of the reply arrives: server thinking time + network round trip.</li>
<li><b>P(s′ | s, a)</b> = probability of ending in state s′ after taking action a in state s; <b>ε is reduced over time</b> because the agent should explore early and exploit its knowledge later; in a hybrid system the <b>fixed safety rule (shield)</b> has the final say (Behaviorist AI).</li>
</ul>`}
  ],

  traps: [
    "Binary is used because two voltage levels are reliable and noise-tolerant — NOT because 0/1 are easy for programmers.",
    "1 byte = 8 bits (not 4, not 16). 4 bits = a nibble. One hex digit = 4 bits.",
    "n bits give 2ⁿ values: 8 bits → 256 values, 0 to 255. Signed 8-bit is −128 to +127.",
    "11111111 is 255 unsigned but −1 in two's complement.",
    "RLE (4W3B) is LOSSLESS. JPEG and MP3 are lossy.",
    "OR outputs 1 when at least one input is 1 (including both). AND needs ALL inputs to be 1.",
    "Von Neumann = ONE shared memory for instructions and data. Harvard = separate.",
    "STA stores the accumulator INTO a mailbox; LDA loads a mailbox INTO the accumulator.",
    "Fetch: PC → MAR. The PC holds the address of the NEXT instruction; the IR holds the CURRENT one.",
    "RAM is volatile (lost at power-off); SSD/HDD/ROM/firmware are non-volatile. An open document is not a saved one.",
    "SSD size says nothing about RAM size.",
    "Boot order: firmware (UEFI) → POST → bootloader → kernel. Secure Boot checks signatures; it does NOT encrypt.",
    "A touchscreen is both input and output.",
    "A TPU is less flexible than a CPU. A GPU wins most on BIG matrices.",
    "1 MAC = 2 FLOPs. Doubling matrix size → 8× the FLOPs.",
    "90% parallel with 100 workers ≈ 9× speed-up, not 100× (Amdahl).",
    "LEDs need a current-limiting resistor; always disconnect power before fixing a circuit.",
    "LiDAR distance = speed × time ÷ 2 (there and back)."
  ],

  glossary: [["Hardware","The physical parts of a computer"],["Software","Instructions/programs that tell hardware what to do"],["CPU","Central Processing Unit: executes program instructions"],["GPU","Many simple cores doing parallel maths (graphics, AI)"],["RAM","Fast, volatile working memory"],["SSD / HDD","Non-volatile long-term storage"],["ROM","Non-volatile read-only memory"],["Bit / byte","One 0 or 1 / eight bits"],["Hexadecimal","Base-16; one digit = 4 bits"],["Two's complement","Signed binary where the top bit is negative"],["Unicode / UTF-8","Character numbering / a byte encoding of it"],["Lossless / lossy","Exact restore / detail thrown away"],["Logic gate","Circuit giving an output bit from input bits"],["NAND","Universal gate: can build all others"],["ALU","Does arithmetic and logic in the CPU"],["Control Unit","Interprets instructions and directs the CPU"],["Program Counter","Address of the next instruction"],["Instruction Register","Holds the instruction being decoded"],["Accumulator","Register holding the ALU's result"],["Von Neumann","Instructions and data share one memory"],["Cache","Small fast memory near the CPU"],["Cache miss","Data not in cache; fetch from a slower level"],["Volatile","Loses contents when power is off"],["Page fault","Access to a page not currently mapped in RAM"],["Thrashing","Constant swapping because RAM is too small"],["Firmware / UEFI","Start-up software on a motherboard flash chip"],["POST","Power-On Self-Test"],["Bootloader","Loads the operating system kernel"],["Secure Boot","Only runs signed, trusted boot software"],["Bus","Wires carrying address, data or control signals"],["Interrupt","A device's signal asking for CPU attention"],["DMA","Device ↔ RAM transfer without the CPU copying each byte"],["TPU / NPU","AI-specific chips (data-centre / low-power device)"],["FLOP / MAC","One operation / multiply-add = 2 FLOPs"],["Memory-bound","Limited by data movement, not maths speed"],["ADC","Turns a sensor voltage into a number"]]
};
