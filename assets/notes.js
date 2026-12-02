/* Beginner study notes for each module. Condensed from all teams' study guides & test banks. */
window.NOTES = {

hardware: {
  icon: "🖥️",
  tagline: "What a computer physically is, how it stores numbers, and how it runs a program.",
  sections: [
    { h: "1. The big picture", html: `
<p><b>Hardware</b> = the physical parts you can touch (CPU, RAM, SSD, keyboard). <b>Software</b> = the instructions that tell the hardware what to do (apps, the operating system).</p>
<p>Every computer does four things: <b>Input → Process → Store → Output</b>.</p>
<table><tr><th>Job</th><th>Examples</th></tr>
<tr><td>Input</td><td>keyboard, mouse, microphone, camera, sensors</td></tr>
<tr><td>Process</td><td>CPU (general work), GPU (graphics / AI maths)</td></tr>
<tr><td>Store</td><td>RAM (temporary), SSD / HDD (permanent)</td></tr>
<tr><td>Output</td><td>monitor, speaker, printer, LED, motor</td></tr></table>
<p class="tip">A touchscreen is <b>both</b> input and output.</p>`},
    { h: "2. Binary — how computers count", html: `
<p>Computers only use two states, <b>0 and 1</b> (off/on, low/high voltage). Two well-separated states are easy to tell apart even with electrical noise — that is <i>why</i> binary is used (not because it's easy for programmers).</p>
<ul><li><b>bit</b> = one 0 or 1 &nbsp;·&nbsp; <b>nibble</b> = 4 bits &nbsp;·&nbsp; <b>byte</b> = 8 bits</li>
<li>Place values (8-bit): <code>128 64 32 16 8 4 2 1</code></li>
<li><code>0101</code> = 4 + 1 = <b>5</b> &nbsp;·&nbsp; <code>11111111</code> = <b>255</b></li>
<li>n bits give <b>2ⁿ</b> different values (8 bits → 256 values: 0–255).</li></ul>
<p><b>Hexadecimal</b> (base 16, digits 0–9 A–F): one hex digit = exactly 4 bits, because 16 = 2⁴.<br>
<code>0x1F</code> = 1×16 + 15 = <b>31</b> &nbsp;·&nbsp; 181 = <code>1011 0101</code> = <b>B5</b></p>
<p><b>Negative numbers</b> use two's complement: signed 8-bit range is −128 to +127, and <code>11111111</code> = −1.</p>
<p><b>Text</b>: ASCII (128 characters) → Unicode (every language). UTF-8 stores ASCII characters with the same single byte, so old ASCII files open fine.</p>
<p><b>Images</b> = grids of pixels (each pixel a colour number). <b>Sound</b> = samples: <i>sampling rate</i> (samples per second) and <i>bit depth</i> (bits per sample).<br>
<b>Compression</b>: lossless (nothing lost, e.g. RLE <code>WWWWBBB → 4W3B</code>, ZIP) vs lossy (throws detail away, e.g. JPEG, MP3).</p>
<p class="tip">Network speeds use bits: 100 Mbps ÷ 8 ≈ 12.5 MB/s.</p>`},
    { h: "3. Logic gates", html: `
<table><tr><th>Gate</th><th>Output is 1 when…</th></tr>
<tr><td>AND</td><td><b>all</b> inputs are 1</td></tr>
<tr><td>OR</td><td><b>at least one</b> input is 1 (also when both are 1)</td></tr>
<tr><td>NOT</td><td>input is 0 (it flips the bit)</td></tr>
<tr><td>XOR</td><td>inputs are <b>different</b></td></tr>
<tr><td>NAND</td><td>NOT AND — every other gate can be built from NAND alone ("universal gate")</td></tr></table>
<p>A truth table with n inputs has <b>2ⁿ rows</b>.</p>`},
    { h: "4. Inside the CPU", html: `
<ul><li><b>ALU</b> (Arithmetic Logic Unit) — does maths (+, −) and comparisons/logic.</li>
<li><b>Control Unit</b> — directs everything; decodes instructions and sends control signals.</li>
<li><b>Registers</b> — tiny, super-fast storage inside the CPU:
 <b>PC</b> (Program Counter: address of the <i>next</i> instruction), <b>MAR</b> (address being read/written), <b>MDR</b> (data just read/written), <b>IR</b> (current instruction), <b>Accumulator</b> (working result).</li></ul>
<p><b>Fetch → Decode → Execute</b> cycle (one instruction at a time):</p>
<ol><li><b>Fetch</b>: PC → MAR; memory sends the instruction to MDR → IR; PC increases by 1.</li>
<li><b>Decode</b>: control unit works out what the instruction means.</li>
<li><b>Execute</b>: ALU / memory / I/O carries it out. Repeat.</li></ol>
<p><b>Von Neumann architecture</b> ("stored-program"): instructions <b>and</b> data live in the <b>same</b> memory. That's why a computer can run any program you load (ENIAC before it had to be rewired).</p>
<p><b>Little Man Computer (LMC)</b> — teaching model: mailboxes = RAM, accumulator = the working register.<br>
<code>INP</code> read input · <code>OUT</code> output · <code>LDA x</code> load mailbox x <i>into</i> the accumulator · <code>STA x</code> <b>store</b> the accumulator <i>into</i> mailbox x · <code>ADD</code>/<code>SUB</code> · <code>HLT</code> stop · <code>DAT</code> a data box.</p>
<p class="tip">Example: <code>INP, STA A, INP, ADD A, OUT</code> with inputs 5 then 8 outputs <b>13</b>. The first input must be STA-ed because the accumulator only holds one number.</p>`},
    { h: "5. Memory & storage", html: `
<p><b>Memory hierarchy</b> (fastest/smallest → slowest/biggest):<br>
<b>Registers → Cache (L1, L2, L3) → RAM → SSD → HDD</b></p>
<table><tr><th></th><th>Volatile? (lost when power off)</th><th>Use</th></tr>
<tr><td>RAM (DRAM)</td><td><b>Yes</b></td><td>working memory for running programs & open files</td></tr>
<tr><td>Cache</td><td>Yes</td><td>copies of data the CPU will likely need soon</td></tr>
<tr><td>ROM / flash firmware</td><td>No</td><td>start-up code (BIOS/UEFI)</td></tr>
<tr><td>SSD / HDD</td><td><b>No</b> (non-volatile)</td><td>saved files and installed programs</td></tr></table>
<ul><li>Unsaved work only in RAM is lost in a power cut; <b>saving</b> copies it to the SSD.</li>
<li>DRAM stores bits as charge in tiny capacitors that leak, so it must be <b>refreshed</b>.</li>
<li><b>Cache hit</b> = data found in cache; <b>miss</b> = must fetch from slower memory.</li>
<li>When RAM is full the OS swaps pages to disk (virtual memory). Constant swapping = <b>thrashing</b> (fix: close programs / add RAM).</li>
<li>Program on disk = <b>program</b>; that program running in RAM with its own memory/PID = <b>process</b>.</li></ul>`},
    { h: "6. Start-up (boot) sequence", html: `
<ol><li>Power on → CPU runs <b>firmware</b> (UEFI/BIOS) from a flash chip on the motherboard (RAM is empty at power-on, so firmware can't live there).</li>
<li><b>POST</b> (Power-On Self-Test) checks the hardware.</li>
<li>Firmware finds the <b>bootloader</b> (on UEFI, in the EFI System Partition). Secure Boot checks it is signed.</li>
<li>Bootloader loads the <b>kernel</b> (core of the OS) into RAM.</li>
<li>OS starts services and the login screen.</li></ol>
<p class="tip">A successful POST does <b>not</b> prove the OS loaded — the kernel comes later. "No boot device" = hardware OK, no bootable drive found.</p>`},
    { h: "7. Buses, interrupts & DMA", html: `
<ul><li><b>Bus</b> = shared wires between parts. <b>Address bus</b> = <i>where</i>, <b>data bus</b> = <i>what</i>, <b>control bus</b> = <i>which operation / when</i>. Modern PCs use point-to-point links (PCIe, NVMe, USB, SATA).</li>
<li><b>Polling</b> = CPU keeps asking "anything new?" (wastes time). <b>Interrupt</b> = the device signals the CPU only when it needs attention (like a doorbell).</li>
<li><b>DMA</b> (Direct Memory Access) = a device copies data straight into RAM without the CPU moving every byte. The CPU only sets it up and handles the "done" interrupt.</li></ul>`},
    { h: "8. Hardware for AI", html: `
<ul><li><b>CPU</b>: few powerful cores, flexible for any program.</li>
<li><b>GPU</b>: thousands of simple cores doing the <i>same</i> operation on lots of data at once (SIMD parallelism) — perfect for pixels and neural-network matrix maths.</li>
<li><b>TPU / NPU</b>: chips specialised for AI. NPUs give the most work per watt (phones, smart speakers); TPUs are less flexible than CPUs.</li>
<li><b>1 MAC</b> (multiply-accumulate) = <b>2 FLOPs</b>. Neuron output with weights [2,−1,0.5] and inputs [1,4,6] = 2 − 4 + 3 = 1.</li>
<li><b>Ridge point</b> = peak FLOP/s ÷ memory bandwidth (e.g. 10 TFLOP/s ÷ 500 GB/s = 20 FLOP/byte). Below it a job is <b>memory-bound</b> (batch size 1 usually is), above it <b>compute-bound</b>.</li>
<li><b>Amdahl's law</b>: speed-up = 1 / ((1−p) + p/n). If 90% can be parallelised, even 100 cores give only ≈9×, never more than 10×.</li></ul>`},
    { h: "9. Simple circuits & sensors", html: `
<ul><li>Sensor (light, temperature) → <b>ADC</b> turns the analog voltage into a digital number → <b>microcontroller</b> runs the program → actuator/output (LED, motor).</li>
<li>An LED needs a <b>resistor</b> to limit current; a motor needs a driver because it draws more current than a pin can give.</li>
<li>Safe troubleshooting: disconnect power first, then check wiring and LED direction.</li></ul>`}
  ],
  traps: [
    "1 byte = 8 bits (not 16). 4 bits = a nibble = one hex digit.",
    "RAM is volatile (loses data without power); SSD/HDD/ROM are non-volatile.",
    "Von Neumann = instructions and data in the SAME memory.",
    "STA stores the accumulator INTO memory; LDA loads memory INTO the accumulator.",
    "AND needs ALL inputs 1; OR is true when at least one (including both) is 1.",
    "A bigger SSD does not mean more RAM — they are separate parts.",
    "The bootloader runs AFTER the firmware/POST, and loads the kernel.",
    "Interrupts usually waste less CPU time than polling."
  ],
  glossary: [["ALU","Part of the CPU that does arithmetic and logic"],["Register","Tiny fast storage inside the CPU"],["Program Counter","Register holding the address of the next instruction"],["Cache","Small fast memory holding recently/likely used data"],["Volatile","Loses its contents when power is off"],["Firmware","Low-level software stored on a chip (UEFI/BIOS)"],["POST","Power-On Self-Test of the hardware"],["Kernel","The core of the operating system"],["Interrupt","Signal from a device asking for the CPU's attention"],["DMA","Device copies data to RAM without the CPU moving each byte"],["GPU","Processor with many cores for parallel maths"],["Two's complement","Way to store negative binary numbers"]]
},

networks: {
  icon: "🌐",
  tagline: "How devices connect, find each other, and send data safely across the internet.",
  sections: [
    { h: "1. Kinds of networks", html: `
<ul><li><b>LAN</b> (Local Area Network): one home, lab or campus building, run by one organisation. Devices on the same LAN can talk (e.g. print) <b>without</b> the internet.</li>
<li><b>WAN</b> (Wide Area Network): connects LANs over long distances — the internet is the biggest WAN.</li>
<li><b>WLAN</b> = wireless LAN (Wi-Fi). Wi-Fi connects you to the local network; internet access needs a working router/ISP link too.</li>
<li><b>Topologies</b>: star (everything to a central switch — most common), bus, ring, mesh (many paths → still works if one link fails).</li></ul>`},
    { h: "2. Network devices", html: `
<table><tr><th>Device</th><th>Job</th></tr>
<tr><td>NIC</td><td>network card in each device; has a MAC address</td></tr>
<tr><td><b>Switch</b></td><td>connects devices <b>inside one LAN</b>, forwards frames by <b>MAC address</b></td></tr>
<tr><td><b>Router</b></td><td>connects <b>different networks</b>, forwards packets by <b>IP address</b></td></tr>
<tr><td>Access point</td><td>lets Wi-Fi devices join the wired LAN</td></tr>
<tr><td>Modem / ISP</td><td>links your home network to your internet provider</td></tr></table>
<p class="tip">A home "Wi-Fi router" box usually contains a router + switch + access point (+ modem).</p>`},
    { h: "3. Addresses: MAC, IP, port", html: `
<ul><li><b>MAC address</b> — fixed hardware ID of a network card, used only on the <b>local link</b>.</li>
<li><b>IP address</b> — logical address used to <b>route</b> across networks. IPv4 = 32 bits (e.g. 192.168.1.10), IPv6 = 128 bits.</li>
<li><b>Port</b> — which program/service on the device (80 = HTTP, 443 = HTTPS, 53 = DNS).</li>
<li><b>Subnet mask</b> tells which part of the IP is the network. Same network → deliver directly; different → send to the router (default gateway).</li>
<li><b>Private IPs</b> (192.168.x.x, 10.x.x.x) can't be used on the internet, so the home router uses <b>NAT</b> to share one public IP.</li>
<li><code>169.254.x.x</code> = self-assigned address → the device <b>did not get settings from DHCP</b>.</li></ul>
<p class="tip">On every router hop the <b>MAC</b> addresses change; the <b>IP</b> addresses stay the same end-to-end (apart from NAT).</p>`},
    { h: "4. The helper protocols: DHCP, DNS, ARP", html: `
<ul><li><b>DHCP</b> gives a new device its IP settings automatically: <b>D</b>iscover, <b>O</b>ffer, <b>R</b>equest, <b>A</b>cknowledge (DORA).</li>
<li><b>DNS</b> = the internet's phone book: turns names (example.com) into IP addresses. It does <b>not</b> send the webpage itself.</li>
<li><b>ARP</b> finds the MAC address for an IP on the local network.</li></ul>`},
    { h: "5. Packets, TCP & UDP, layers", html: `
<p>Data is split into <b>packets</b> that may take different routes and are reassembled (packet switching — links are shared, traffic can route around failures, only lost packets are resent).</p>
<table><tr><th>TCP</th><th>UDP</th></tr>
<tr><td>connection first (3-way handshake)</td><td>no connection, just send</td></tr>
<tr><td><b>reliable</b>, in order, resends lost data</td><td>no guarantee of delivery or order</td></tr>
<tr><td>web, email, file download</td><td>live video, voice calls, games, DNS</td></tr></table>
<p><b>TCP/IP layers</b> (each adds its own header = encapsulation): Application (HTTP, DNS) → Transport (TCP/UDP, ports) → Internet (IP, routing) → Link (Ethernet/Wi-Fi, MAC).</p>
<p><b>HTTP</b> = web requests/responses. <b>HTTPS</b> = HTTP + <b>TLS</b>, which gives <b>confidentiality</b> (encryption), <b>integrity</b> (tamper detection) and <b>authentication</b> (certificate proves the server's identity).</p>`},
    { h: "6. Speed: bandwidth vs latency", html: `
<ul><li><b>Bandwidth</b> = how <i>much</i> data per second (Mbps) — width of the motorway.</li>
<li><b>Latency</b> = how <i>long</i> one trip takes (ms) — the delay. Online games care most about <b>low latency</b>.</li>
<li><b>Throughput</b> = what you actually get (usually less than bandwidth).</li>
<li>Higher bandwidth does <b>not</b> automatically mean lower delay. More hops / longer distance → higher latency.</li></ul>`},
    { h: "7. What happens when you open a website", html: `
<ol><li>DHCP has already given your laptop an IP.</li>
<li><b>DNS</b> lookup: name → IP (cached next time).</li>
<li><b>TCP handshake</b> with the server's IP and port 443.</li>
<li><b>TLS handshake</b> — certificate check, keys agreed.</li>
<li><b>HTTP request</b> → server → <b>response</b> (HTML, images) → browser draws the page.</li></ol>
<p><b>Tools</b>: <code>ipconfig</code>/<code>ip addr</code> (my settings, <code>/all</code> shows MAC) · <code>ping</code> (reachable? round-trip time) · <code>tracert</code>/<code>traceroute</code> (each router hop) · <code>nslookup</code> (DNS answer).</p>`},
    { h: "8. Security & firewalls", html: `
<ul><li>A <b>firewall</b> allows/blocks traffic using rules on 5 fields: source IP, destination IP, source port, destination port, protocol. Rules are checked top-down — <b>first match wins</b>; usually a final "deny all".</li>
<li><b>Stateful</b> firewall remembers outgoing connections and lets only matching replies back in.</li>
<li>Host firewall = protects one device; network firewall = protects a whole network at its edge.</li>
<li>Firewalls <b>cannot</b> stop phishing, stolen passwords, or malware in allowed downloads.</li>
<li>Protect home Wi-Fi: strong password (WPA2/WPA3), update router firmware, change default admin password.</li>
<li>Security goals: <b>Confidentiality</b> (others can't read), <b>Integrity</b> (data not changed), <b>Availability</b> (works when needed).</li></ul>`}
  ],
  traps: [
    "Switch = inside a LAN (MAC). Router = between networks (IP).",
    "DNS translates names to IP addresses — it does not deliver the web page.",
    "UDP does NOT guarantee delivery or order; TCP does.",
    "Bandwidth (how much) ≠ latency (how long).",
    "IP and MAC addresses do different jobs; the MAC changes at every hop.",
    "Wi-Fi bars = connected to the local network, not necessarily the internet.",
    "Devices in one LAN can communicate without the internet."
  ],
  glossary: [["LAN","Local network in one building/site"],["WAN","Network over a wide area; the internet"],["Router","Forwards packets between networks using IP"],["Switch","Connects devices in one LAN using MAC"],["IP address","Logical address used for routing"],["MAC address","Hardware address of a network card"],["DNS","Turns domain names into IP addresses"],["DHCP","Automatically gives devices IP settings"],["NAT","Lets many private devices share one public IP"],["TCP","Reliable, ordered transport protocol"],["UDP","Fast, connectionless, no delivery guarantee"],["Latency","Delay of one trip, in ms"],["Bandwidth","Maximum data per second"],["TLS","Encryption + integrity + authentication for HTTPS"]]
},

software: {
  icon: "💾",
  tagline: "Operating systems, programming basics, building software, and databases.",
  sections: [
    { h: "1. Kinds of software", html: `
<ul><li><b>System software</b> runs the computer: operating system (Windows, Android, Linux), device <b>drivers</b> (e.g. printer driver), firmware, utilities.</li>
<li><b>Application software</b> does tasks for the user: browser, WeChat, games, calculator.</li></ul>
<p class="tip">Layers: <b>Hardware → (HAL) → Operating system → Applications</b>. When you tap Play: the app asks → the OS manages the request → the hardware plays the sound.</p>`},
    { h: "2. What the operating system does", html: `
<ul><li><b>Process management</b> — shares CPU time between programs.</li>
<li><b>Memory management</b> — gives each program its own RAM.</li>
<li><b>File management</b>, <b>device management</b> (via drivers), <b>security</b> (users, permissions), <b>user interface</b>.</li></ul>
<p><b>Kernel</b> = core of the OS, runs in privileged <b>kernel mode</b>. Apps run in <b>user space</b> and must ask the kernel via <b>system calls</b> to use hardware (an app can't write to the disk directly). <b>Monolithic</b> kernel = drivers inside the kernel; <b>microkernel</b> = drivers run outside, so a crashing driver is less likely to crash everything.</p>`},
    { h: "3. Processes & scheduling", html: `
<p>A <b>process</b> = a running program. States: <b>New → Ready → Running → Waiting/Blocked</b> (e.g. waiting for the disk) <b>→ Ready …→ Terminated</b>. Each has a <b>PCB</b> (Process Control Block) storing its state.</p>
<p><b>Context switch</b>: the OS saves the running process's state in its PCB and loads the next one's.</p>
<ul><li><b>FCFS</b> — first come, first served.</li>
<li><b>SJF</b> — shortest job first.</li>
<li><b>Round Robin</b> — each process gets a <b>time slice</b> in turn. If the slice is longer than every job, it behaves like FCFS.</li></ul>
<p><b>Deadlock</b> happens only when all four are true: mutual exclusion, hold and wait, no preemption, circular wait. Remove any one → no deadlock.</p>`},
    { h: "4. Programming basics", html: `
<ul><li><b>Machine code</b> = binary the CPU runs. <b>High-level languages</b> (Python, C, Java) are easier for people.</li>
<li><b>Compiler</b> translates the <b>whole program first</b> (C). <b>Interpreter</b> translates and runs <b>line by line</b> (Python).</li>
<li>A computer follows instructions <b>exactly, top to bottom</b> — it never guesses what you meant.</li>
<li>Three building blocks: <b>sequence</b> (in order), <b>selection</b> (<code>if / else</code> — else runs when the condition is False), <b>iteration</b> (loops: <code>for</code>, <code>while</code>).</li></ul>
<pre>price = 20.00
tip = price * 10 / 100     # 2.0
total = price + tip
print("Total:", total)     # Total: 22.0
for i in range(2):
    print("Hi")            # prints Hi twice</pre>
<p><b>Errors</b>: <b>syntax error</b> (breaks the language rules — won't run), <b>runtime error</b> (crashes while running, e.g. <code>NameError</code> using a variable before it exists), <b>logic error</b> (runs but gives the wrong answer, e.g. <code>&gt;</code> instead of <code>&gt;=</code>).</p>
<p>Python data: <b>list</b> (changeable, can mix types), <b>tuple</b> (unchangeable), <b>dict</b> (key → value), <b>set</b> (unique items). Strings can't be changed character-by-character.</p>`},
    { h: "5. Algorithms, pseudocode & flowcharts", html: `
<p>An <b>algorithm</b> is the step-by-step method; a <b>program</b> is that method written in a programming language. An algorithm does not have to be written in Python — pseudocode, flowcharts or precise English are fine. Pseudocode is for people; a computer can't run it directly.</p>
<table><tr><th>Flowchart shape</th><th>Meaning</th></tr>
<tr><td>Oval</td><td>Start / End</td></tr><tr><td>Rectangle</td><td>Process step</td></tr>
<tr><td>Diamond</td><td>Yes/No decision (two arrows out)</td></tr><tr><td>Parallelogram</td><td>Input / Output</td></tr></table>`},
    { h: "6. Software engineering", html: `
<p><b>Software Development Life Cycle</b>: <b>Requirements → Design → Implementation → Testing → Deployment → Maintenance</b>.</p>
<ul><li><b>Waterfall</b> — one stage after another; good when requirements are fixed (e.g. rules set by law).</li>
<li><b>Agile</b> — short cycles called <b>sprints</b>, show users the result, adapt; good when requirements change often.</li>
<li><b>Testing</b>: unit (one part), integration (parts together), system, user acceptance. Always test <b>edge cases</b> (empty list, 0, boundary values like exactly 60).</li>
<li><b>Version control</b> (Git) tracks changes and lets teams work together.</li></ul>`},
    { h: "7. Databases & SQL", html: `
<p>A relational database stores <b>tables</b>: rows = <b>records</b>, columns = <b>fields</b>. A <b>primary key</b> uniquely identifies each row (use a student ID, not a name — names repeat). A <b>foreign key</b> links to another table's primary key.</p>
<pre>SELECT * FROM Bricks WHERE colour = 'red';
SELECT name, price FROM Bricks WHERE stock &gt; 0 ORDER BY price;
UPDATE Bricks SET stock = 50 WHERE id = 2;   -- always add WHERE!
INSERT INTO Bricks VALUES (5, 'Tile', 'white', 0.10, 80);
DELETE FROM Bricks WHERE stock = 0;</pre>`}
  ],
  traps: [
    "An OS and a phone battery: the OS is software, the battery is hardware.",
    "A program on disk ≠ a process (the running instance in RAM).",
    "Compiler = whole program first; interpreter = line by line.",
    "In if/else, else runs when the condition is FALSE.",
    "An algorithm does not need to be written in a programming language.",
    "UPDATE without WHERE changes every row.",
    "Agile works in short sprints; Waterfall is one long sequence of stages."
  ],
  glossary: [["Operating system","System software that manages hardware and runs apps"],["Driver","Software that lets the OS use a device"],["Kernel","Core of the OS, runs in privileged mode"],["System call","An app's request to the kernel"],["Process","A program that is running"],["Context switch","Saving one process's state and loading another's"],["Compiler","Translates the whole program before running"],["Interpreter","Translates and runs code line by line"],["Syntax error","Code breaks the language's rules"],["Logic error","Program runs but gives the wrong result"],["Primary key","Field that uniquely identifies each row"],["Sprint","A short Agile work cycle"]]
},

algorithms: {
  icon: "🧮",
  tagline: "Step-by-step methods, how fast they are (Big-O), searching, sorting, recursion and graph search.",
  sections: [
    { h: "1. What is an algorithm?", html: `
<p>A finite, ordered list of precise steps that solves a problem. Five properties:</p>
<ul><li><b>Input</b> (zero or more) &nbsp;·&nbsp; <b>Output</b> (at least one)</li>
<li><b>Finiteness</b> — must stop. A loop that runs forever breaks this.</li>
<li><b>Definiteness</b> — each step is exact. "Add salt to taste" or "a bit to the right" is <i>not</i> definite.</li>
<li><b>Effectiveness</b> — each step is actually doable ("scoop from a closed jar" isn't).</li></ul>
<p>Speed is <b>not</b> one of the five properties. <b>Computational thinking</b>: decomposition (split the problem), pattern recognition, abstraction (keep only what matters), algorithm design. Test <b>edge cases</b> such as an empty list.</p>`},
    { h: "2. Big-O — how work grows", html: `
<p>Big-O describes how the number of steps <b>grows</b> as the input size n grows — not exact seconds. Keep the fastest-growing term, drop constants: <code>4n² + 10n + 2</code> → <b>O(n²)</b>; <code>3n + 50</code> → <b>O(n)</b>.</p>
<table><tr><th>Big-O</th><th>Name</th><th>Example</th></tr>
<tr><td>O(1)</td><td>constant</td><td>read array[i]</td></tr>
<tr><td>O(log n)</td><td>logarithmic</td><td>binary search</td></tr>
<tr><td>O(n)</td><td>linear</td><td>linear search, one loop</td></tr>
<tr><td>O(n log n)</td><td>linearithmic</td><td>merge sort</td></tr>
<tr><td>O(n²)</td><td>quadratic</td><td>bubble/selection sort, nested loops</td></tr>
<tr><td>O(2ⁿ)</td><td>exponential</td><td>trying every subset</td></tr></table>
<p>Order: log n &lt; n &lt; n log n &lt; n². If work = cn², <b>doubling n quadruples</b> the work. On tiny inputs an O(n²) algorithm may still be faster than O(n) — Big-O is about large n. <b>Space complexity</b> = extra memory needed.</p>`},
    { h: "3. Searching", html: `
<ul><li><b>Linear search</b>: check items one by one. O(n). Works on <b>unsorted</b> lists.</li>
<li><b>Binary search</b>: only on a <b>sorted</b> list. Look at the middle (<code>mid = (low+high)//2</code>); if target is smaller go left, else right; halve each time. O(log n).<br>1,000 items → ~10 checks (2¹⁰ = 1,024); 1,000,000 → ~20 checks.</li></ul>`},
    { h: "4. Sorting", html: `
<table><tr><th>Algorithm</th><th>Idea</th><th>Big-O</th></tr>
<tr><td><b>Bubble</b></td><td>compare neighbours, swap if out of order; after each pass the <b>largest</b> value "bubbles" to the end. Stops early if a pass makes no swaps.</td><td>O(n²) (best O(n))</td></tr>
<tr><td><b>Selection</b></td><td>find the <b>smallest</b> in the unsorted part and swap it to the front. Makes the same number of comparisons even if already sorted.</td><td>O(n²)</td></tr>
<tr><td><b>Insertion</b></td><td>take the next item and insert it into the sorted part on the left. Already sorted → only n−1 comparisons.</td><td>O(n²) (best O(n))</td></tr>
<tr><td><b>Merge</b></td><td>divide in half, sort each half, merge. Stable, needs extra memory.</td><td>O(n log n) always</td></tr>
<tr><td><b>Quick</b></td><td>pick a pivot, put smaller left / bigger right, recurse.</td><td>avg O(n log n), worst O(n²)</td></tr></table>
<p>Example bubble pass on <code>[5,1,4]</code>: 5&gt;1 swap → [1,5,4]; 5&gt;4 swap → <b>[1,4,5]</b>. A <b>stable</b> sort keeps equal items in their original order.</p>`},
    { h: "5. Recursion", html: `
<p>A function that <b>calls itself</b> on a smaller version of the problem. It needs:</p>
<ul><li><b>Base case</b> — when to stop (without it, it never ends → stack overflow error).</li>
<li><b>Recursive case</b> — calls itself, moving towards the base case.</li></ul>
<pre>def factorial(n):
    if n == 0:            # base case
        return 1
    return n * factorial(n - 1)   # recursive case
# factorial(4) = 4*3*2*1 = 24</pre>
<p>Each call waits on the <b>call stack</b> until the deeper call returns.</p>`},
    { h: "6. Problem-solving strategies", html: `
<ul><li><b>Brute force</b> — try every possibility. Simple, slow.</li>
<li><b>Divide and conquer</b> — divide, conquer (solve parts), combine (merge sort, binary search).</li>
<li><b>Greedy</b> — take the best-looking choice at each step. Fast but <b>not always optimal</b> (Dijkstra is greedy and is correct for non-negative weights).</li>
<li><b>Dynamic programming</b> — store answers to sub-problems so you never solve the same one twice.</li>
<li><b>Backtracking</b> — build a solution step by step; undo a step as soon as it breaks a rule.</li>
<li>A <b>counterexample</b> = one input that proves an algorithm/claim wrong.</li></ul>`},
    { h: "7. Graph search: BFS, DFS, Dijkstra", html: `
<ul><li><b>BFS</b> (breadth-first) explores level by level using a <b>queue</b>. Finds the route with the <b>fewest steps</b> in an unweighted graph.</li>
<li><b>DFS</b> (depth-first) goes as deep as possible then backtracks, using a <b>stack</b> (or recursion). Does <b>not</b> guarantee the shortest route.</li>
<li><b>Dijkstra</b>: cheapest path in a <b>weighted</b> graph with non-negative weights. Repeatedly "settle" the closest unsettled node and update neighbours.</li>
<li><b>Topological sort</b>: order tasks so each comes after its prerequisites — only possible on a DAG (directed acyclic graph).</li></ul>`}
  ],
  traps: [
    "Binary search needs a SORTED list; linear search doesn't.",
    "Big-O is about growth, not exact seconds; O(n) isn't always faster on tiny inputs.",
    "BFS uses a queue; DFS uses a stack.",
    "Greedy algorithms do not always find the best solution.",
    "Recursion without a base case never stops (stack overflow).",
    "Selection sort doesn't get faster on an already-sorted list; insertion/bubble (with early exit) do.",
    "An algorithm must finish (finiteness) and every step must be exact (definiteness)."
  ],
  glossary: [["Algorithm","Finite, precise steps to solve a problem"],["Big-O","How steps grow with input size"],["Binary search","Halve a sorted list each step, O(log n)"],["Stable sort","Keeps equal items in original order"],["Base case","The stopping condition of recursion"],["Divide and conquer","Split, solve parts, combine"],["Greedy","Best-looking choice each step"],["Dynamic programming","Reuse stored sub-problem answers"],["BFS","Level-by-level search with a queue"],["DFS","Deep-first search with a stack"],["Dijkstra","Cheapest path, non-negative weights"]]
},

datastructures: {
  icon: "🗂️",
  tagline: "Ways to organise data so programs can find and change it efficiently.",
  sections: [
    { h: "1. Why data structures?", html: `
<p>A <b>data structure</b> organises and stores data so it can be accessed and changed efficiently. Choosing the wrong one makes programs slower. An <b>ADT</b> (abstract data type) describes <i>what</i> operations are allowed (e.g. a queue's enqueue/dequeue) without saying <i>how</i> it's built.</p>
<p><b>Linear</b> structures (one after another): array, linked list, stack, queue. <b>Non-linear</b> (one item can link to many): tree, graph.</p>`},
    { h: "2. Arrays vs linked lists", html: `
<table><tr><th></th><th>Array</th><th>Linked list</th></tr>
<tr><td>Storage</td><td>one contiguous block</td><td>nodes anywhere, each with a <b>pointer</b> to the next</td></tr>
<tr><td>Read item i</td><td><b>O(1)</b> (address = start + i × size)</td><td><b>O(n)</b> — must walk from the head</td></tr>
<tr><td>Insert at front</td><td>O(n) (shift everything)</td><td><b>O(1)</b></td></tr></table>
<p>Indexes start at <b>0</b>.</p>`},
    { h: "3. Stacks & queues", html: `
<ul><li><b>Stack</b> = <b>LIFO</b> (Last In, First Out). <code>push</code> on top, <code>pop</code> from top. Uses: undo, browser Back button, the call stack, DFS.<br>
Example: push 1, push 2, push 3, pop, push 4, pop → <b>[1, 2]</b>, top = 2.</li>
<li><b>Queue</b> = <b>FIFO</b> (First In, First Out). <code>enqueue</code> at back, <code>dequeue</code> from front. Uses: printer jobs, BFS, task lines.</li>
<li><b>Deque</b> — add/remove at <b>both</b> ends. <b>Priority queue</b> — highest priority out first (usually built with a heap).</li></ul>
<p class="tip">Python: stack = <code>list.append()</code> / <code>list.pop()</code>; queue = <code>collections.deque</code> with <code>append()</code> / <code>popleft()</code>.</p>`},
    { h: "4. Hash tables", html: `
<p>A <b>hash function</b> turns a key into an index (e.g. <code>key mod 10</code>), so lookups are <b>O(1) on average</b>. Python's <code>dict</code> is a hash table.</p>
<p>Two different keys can land in the same bucket — a <b>collision</b>. Handle it with <b>chaining</b> (a list per bucket) or <b>open addressing</b> (try the next free slot).</p>`},
    { h: "5. Trees", html: `
<p>Hierarchy: <b>root</b> at top, <b>parent/child</b>, <b>leaf</b> = no children, <b>height</b> = longest root-to-leaf path (in edges). Example: computer folders.</p>
<ul><li><b>Binary tree</b>: each node has at most <b>2</b> children.</li>
<li><b>Binary search tree (BST)</b>: everything in the <b>left</b> subtree is <b>smaller</b>, right is larger. Search is O(log n) when balanced. Inserting already-sorted keys (1,2,3,4,5) makes a <b>straight line</b> (unbalanced, O(n)).</li>
<li><b>Traversals</b>: preorder (root, left, right) · <b>inorder</b> (left, root, right → gives sorted order in a BST) · postorder (left, right, root). <br>Keys 8,4,12,2,6 → preorder 8,4,2,6,12; inorder 2,4,6,8,12.</li>
<li><b>Heap</b>: complete binary tree where each parent ≤ children (min-heap) — the smallest is always at the root.</li></ul>`},
    { h: "6. Graphs", html: `
<p><b>Vertices</b> (nodes) joined by <b>edges</b>. Edges can be <b>directed</b> (one-way) or <b>undirected</b> (both ways), and <b>weighted</b> (distance/cost) or not. Example: a metro map, social network.</p>
<p>Stored as an <b>adjacency list</b> (each node lists its neighbours — good for sparse graphs) or an <b>adjacency matrix</b> (grid of 0/1 or weights).</p>`},
    { h: "7. Which structure fits?", html: `
<table><tr><th>Need</th><th>Use</th></tr>
<tr><td>Undo / Back button</td><td>Stack</td></tr><tr><td>Printer jobs, waiting line</td><td>Queue</td></tr>
<tr><td>Fast lookup by name/ID</td><td>Hash table (dict)</td></tr><tr><td>Folders, family tree</td><td>Tree</td></tr>
<tr><td>Maps, networks, friends</td><td>Graph</td></tr><tr><td>Fast access by position</td><td>Array</td></tr>
<tr><td>Always take the most urgent</td><td>Priority queue / heap</td></tr><tr><td>Unique items only</td><td>Set</td></tr></table>`}
  ],
  traps: [
    "Stack = LIFO; Queue = FIFO (not the other way round).",
    "Array index access is O(1); linked-list access is O(n).",
    "Two different keys CAN collide in a hash table.",
    "In a BST, left subtree values are SMALLER than the node.",
    "Inserting sorted keys into a BST gives an unbalanced (line-shaped) tree.",
    "Tuples are immutable; lists are mutable.",
    "In an undirected graph edges work both ways."
  ],
  glossary: [["Array","Contiguous block, O(1) index access"],["Linked list","Nodes connected by pointers"],["Stack","LIFO: push/pop at the top"],["Queue","FIFO: enqueue back, dequeue front"],["Hash table","Key → index via hash function"],["Collision","Two keys hash to the same bucket"],["BST","Left smaller, right larger"],["Leaf","Tree node with no children"],["Heap","Tree with min (or max) at the root"],["Graph","Vertices connected by edges"],["ADT","Behaviour/operations without implementation"]]
},

symbolic: {
  icon: "🧩",
  tagline: "AI built from human-readable symbols, logic and IF-THEN rules.",
  sections: [
    { h: "1. The idea", html: `
<p><b>Symbolic AI</b> ("good old-fashioned AI") represents knowledge as readable symbols and rules written by people, then <b>reasons</b> with them. Opposite of connectionist AI, which <b>learns</b> patterns from data.</p>
<p>The <b>physical symbol system hypothesis</b> (Newell & Simon) says symbol manipulation is enough for intelligence — it is a <i>hypothesis</i>, still debated, not a fact.</p>
<p class="tip">Symbols are matched exactly: "it is raining" and "It is raining" are different strings to a simple program.</p>`},
    { h: "2. Logic", html: `
<table><tr><th>P</th><th>Q</th><th>P AND Q</th><th>P OR Q</th><th>P → Q (IF P THEN Q)</th></tr>
<tr><td>T</td><td>T</td><td>T</td><td>T</td><td>T</td></tr><tr><td>T</td><td>F</td><td>F</td><td>T</td><td><b>F</b></td></tr>
<tr><td>F</td><td>T</td><td>F</td><td>T</td><td>T</td></tr><tr><td>F</td><td>F</td><td>F</td><td>F</td><td>T</td></tr></table>
<ul><li>NOT flips. An implication is false <b>only</b> when the condition is true and the result false.</li>
<li>Truth table rows = 2ⁿ (3 facts → <b>8</b> rows). 20 yes/no facts → over a million situations (<b>combinatorial explosion</b>).</li>
<li><b>Deduction</b>: general rule → certain conclusion. <b>Induction</b>: a few examples → general rule (may be wrong: "every bus today was late, so buses are always late"). <b>Abduction</b>: best explanation.</li>
<li>Fallacy: "If it rains the ground is wet. The ground is wet. So it rained." ✗ (affirming the consequent — a sprinkler could do it).</li></ul>`},
    { h: "3. Knowledge representation", html: `
<ul><li><b>Rules</b>: IF conditions THEN conclusion.</li>
<li><b>Frames</b>: an object with named <b>slots</b> and values (Frame: Pip — is-a: brick, colour: yellow, studs: 1). Slots can hold defaults.</li>
<li><b>Semantic networks</b>: nodes linked by labelled arrows (is_a, has). Properties are <b>inherited</b> along is_a links (penguin is_a bird → has feathers).</li>
<li>When a default and an exception disagree, the <b>more specific exception wins</b> ("penguins can't fly" beats "birds fly").</li>
<li><b>Class</b> = a group (Brick, Character); <b>instance</b> = one specific member (Pip, Stacky).</li>
<li><b>Data → information → knowledge</b>: raw numbers → numbers with meaning → rules you can act on.</li></ul>`},
    { h: "4. Expert / rule-based systems", html: `
<table><tr><th>Part</th><th>Job</th></tr>
<tr><td><b>Knowledge base</b></td><td>stores the IF-THEN <b>rules</b> (and fixed facts) from human experts</td></tr>
<tr><td><b>Working memory</b></td><td>holds the <b>facts of the current case</b></td></tr>
<tr><td><b>Inference engine</b></td><td><b>applies the rules to the facts</b> to produce new facts</td></tr>
<tr><td>Explanation facility</td><td>shows which rules fired ("why?")</td></tr>
<tr><td>User interface</td><td>asks questions, shows answers</td></tr></table>
<p>Famous example: <b>MYCIN</b> (1970s, ~600 rules for blood infections). Problem: the <b>knowledge acquisition bottleneck</b> — getting rules out of experts is slow and hard.</p>`},
    { h: "5. Forward vs backward chaining", html: `
<ul><li><b>Forward chaining</b> (data-driven): start from <b>known facts</b>, fire every rule whose conditions are all known and whose conclusion is new; repeat in rounds until nothing new is added. A fact added in round 1 can be used in round 2. Good for monitoring (factory alarm watching sensors).</li>
<li><b>Backward chaining</b> (goal-driven): start from a <b>goal</b> and work back to check the facts needed. Good for diagnosis of one illness. Prolog works this way.</li></ul>
<p>Example rules: R1 IF a THEN b; R2 IF b AND c THEN d. Only fact <i>a</i> → R1 gives b; R2 needs c (unknown), so it stops with {a, b}.</p>
<p>When several rules match, <b>conflict resolution</b> picks one (rule order, most specific, etc.).</p>`},
    { h: "6. Prolog", html: `
<pre>parent(tunde, kemi).            % fact
grandparent(G, C) :- parent(G, P), parent(P, C).   % rule</pre>
<ul><li><code>:-</code> means <b>"if"</b>; comma means AND.</li>
<li>Names starting with an <b>Uppercase</b> letter are <b>variables</b>; lowercase are fixed atoms.</li>
<li><b>Closed-world assumption</b>: anything Prolog can't prove is answered <code>false</code> (it doesn't mean "proved false").</li></ul>`},
    { h: "7. Search & planning", html: `
<ul><li>Problems as a <b>state space</b>: states + moves (river-crossing puzzle: wolf, goat, cabbage).</li>
<li>BFS finds the fewest moves; a visited list stops going round in circles.</li>
<li><b>Heuristic</b> = an informed guess of distance to the goal. <b>A*</b> picks the state with the lowest <b>f(n) = g(n) + h(n)</b> (cost so far + estimated cost left). g=4, h=3 → f=7.</li>
<li><b>Planning</b> (e.g. STRIPS): actions with preconditions and effects; find a sequence to the goal.</li>
<li><b>Minimax</b> for games: Deep Blue beat Kasparov (1997) with search + hand-tuned evaluation, <b>not</b> learning.</li></ul>`},
    { h: "8. Symbolic NLP & chatbots", html: `
<ul><li><b>ELIZA</b> (1966) used keyword <b>pattern matching</b> and reply templates — it had <b>no understanding</b>, yet people felt understood (ELIZA effect).</li>
<li>Keyword bots fail on ambiguity: keyword "open" fires for "How do I <i>open</i> an account?".</li>
<li><b>Grammars</b> (S → NP VP) and <b>parsing</b> check if a sentence fits the rules: "builds Pip tower" fails because a sentence must start with a noun phrase.</li></ul>`},
    { h: "9. Strengths, weaknesses, hybrids", html: `
<table><tr><th>Strengths</th><th>Weaknesses</th></tr>
<tr><td>Explainable (can show the chain of rules) · predictable · needs little data · easy to correct one rule</td><td>Brittle outside its rules · every rule written by hand · combinatorial explosion · bad with messy input (photos, voice)</td></tr></table>
<p><b>Neuro-symbolic</b> systems combine both: e.g. a neural network gives a score, a threshold turns it into a symbolic fact, then rules reason with it. Finite-state machines (game guard: Wander → Attack → Flee) are also rule-based.</p>`}
  ],
  traps: [
    "Symbolic AI does NOT learn its rules from examples — people write them.",
    "Working memory holds the facts of the case; the knowledge base holds the rules.",
    "The inference engine applies rules to facts.",
    "Forward chaining starts from facts; backward chaining starts from a goal.",
    "A OR B is TRUE when both are true.",
    "IF P THEN Q is false only when P is true and Q is false.",
    "ELIZA did not understand anything.",
    "The more specific exception beats the general default."
  ],
  glossary: [["Knowledge base","Stored rules and fixed facts"],["Working memory","Facts about the current case"],["Inference engine","Applies rules to facts"],["Forward chaining","Facts → conclusions"],["Backward chaining","Goal → check supporting facts"],["Frame","Object with named slots"],["Semantic network","Concepts linked by labelled relations"],["Closed-world assumption","Unprovable = false"],["Heuristic","Estimated cost to the goal"],["A*","Search using f = g + h"],["Deduction","Certain conclusion from general rules"],["Induction","General rule from examples"]]
},

connectionist: {
  icon: "🧠",
  tagline: "Machine learning and neural networks: AI that learns patterns from data.",
  sections: [
    { h: "1. The idea", html: `
<p><b>Connectionist AI</b> is inspired by the brain: many simple units (neurons) working in parallel, connected with adjustable strengths. Instead of rules written by people, the system <b>learns from examples</b>.</p>
<p><b>AI ⊃ Machine Learning ⊃ Deep Learning</b> (deep learning = neural networks with many layers). ML is <i>one part</i> of AI, not all of it.</p>
<p><b>Traditional programming</b>: rules + data → answers. <b>Machine learning</b>: data + answers (labels) → the rules (a <b>model</b>).</p>`},
    { h: "2. Kinds of learning", html: `
<ul><li><b>Supervised</b>: learn from <b>labelled</b> examples (email + "spam"/"not spam"). Two jobs: <b>classification</b> (pick a category) and <b>regression</b> (predict a number).</li>
<li><b>Unsupervised</b>: no labels — find groups/patterns (clustering customers).</li>
<li><b>Reinforcement</b>: learn from rewards by trial and error (see Behaviorist module).</li></ul>
<p><b>Training</b> = changing the model using data. <b>Inference</b> = using the trained model on new data (one prediction doesn't change the model).</p>`},
    { h: "3. The artificial neuron", html: `
<p><b>z = w₁x₁ + w₂x₂ + … + b</b> (weighted sum + bias), then an <b>activation function</b> gives the output.</p>
<ul><li><b>Weights</b> = how important each input is. <b>Bias</b> = shifts the threshold (it is <i>added</i>, not multiplied by an input).</li>
<li><b>Step</b> (perceptron): output 1 if z ≥ 0 else 0.</li>
<li><b>ReLU</b>(z) = max(0, z) — negative → 0, positive stays.</li>
<li><b>Sigmoid</b> squashes z into (0, 1), like a probability.</li></ul>
<p class="tip">Example: inputs [1, 3], weights [0.5, −0.5], bias 0.2 → z = 0.5 − 1.5 + 0.2 = −0.8 → ReLU = <b>0</b>.</p>
<p>A single perceptron can only draw one straight line, so it <b>cannot learn XOR</b> — you need hidden layers.</p>`},
    { h: "4. Neural networks", html: `
<ul><li><b>Input layer</b> (receives the data) → <b>hidden layers</b> (find features) → <b>output layer</b> (the prediction).</li>
<li><b>Parameters</b> = all weights + biases. A dense layer with 4 inputs and 2 neurons: 4×2 weights + 2 biases = <b>10</b>.</li>
<li><b>Forward propagation</b>: data flows input → output to make a guess.</li>
<li><b>CNNs</b> for images (spot edges, shapes); <b>RNNs / Transformers</b> for sequences and text.</li></ul>`},
    { h: "5. How a network learns", html: `
<ol><li><b>Forward pass</b> → prediction.</li>
<li><b>Loss</b> measures how wrong it is (e.g. squared error = (prediction − target)²).</li>
<li><b>Backpropagation</b> works out how much each weight caused the error.</li>
<li><b>Gradient descent</b>: nudge each weight downhill: w ← w − learning rate × gradient.</li>
<li>Repeat for many <b>epochs</b> (passes over the data).</li></ol>
<p><b>Learning rate</b>: too large → jumps around / never settles; too small → learns very slowly.</p>`},
    { h: "6. Data, testing & overfitting", html: `
<ul><li>Split data into <b>training</b> (learn), <b>validation</b> (tune), <b>test</b> (final check on data the model <b>never trained on</b>) — to see if it works on <b>unseen</b> data.</li>
<li><b>Overfitting</b>: memorises training data — training loss very low, <b>test loss much higher</b>. Fix: more data, simpler model, stop earlier, regularisation.</li>
<li><b>Underfitting</b>: too simple — bad on both. Fix: bigger model, train longer.</li>
<li><b>Data leakage</b>: test information sneaks into training → falsely good results.</li>
<li>Garbage in, garbage out: biased or unrepresentative data → biased model. A model is reliable mainly on data like its training data (e.g. trained on a white wall, fails in a dim bookshelf room).</li></ul>`},
    { h: "7. Generative AI & LLMs", html: `
<ul><li><b>Generative AI</b> creates new content (text, images). It is one kind of machine learning — not the same thing as ML.</li>
<li><b>LLMs</b> (like ChatGPT) are trained on huge text to <b>predict the next token</b> (word piece).</li>
<li>They can <b>hallucinate</b> — produce fluent but false statements — so verify facts in independent sources.</li></ul>`}
  ],
  traps: [
    "AI is NOT a subset of ML — ML is a subset of AI.",
    "Connectionist AI learns from data; it doesn't rely on hand-written rules.",
    "The input layer receives data; the OUTPUT layer gives the prediction.",
    "Low training loss + high test loss = overfitting.",
    "Inference uses a trained model; it doesn't retrain it.",
    "Bias is added to the weighted sum, not multiplied by an input.",
    "ReLU outputs 0 for negative inputs.",
    "Supervised learning needs labelled data."
  ],
  glossary: [["Neuron","Weighted sum + bias → activation"],["Weight","Strength of an input's influence"],["Bias","Value added to shift the output"],["Activation function","Turns z into the neuron's output (ReLU, sigmoid)"],["Hidden layer","Layer between input and output"],["Loss","How wrong the prediction is"],["Backpropagation","Works out each weight's share of the error"],["Gradient descent","Adjust weights to reduce loss"],["Learning rate","Size of each weight update"],["Overfitting","Memorises training data, fails on new data"],["Supervised learning","Learning from labelled examples"],["LLM","Large language model predicting next tokens"]]
},

behaviorist: {
  icon: "🤖",
  tagline: "Learning by doing: rewards, agents, and reinforcement learning.",
  sections: [
    { h: "1. Behaviourism (the psychology)", html: `
<ul><li>Studies <b>observable behaviour</b> — responses to <b>stimuli</b> (a stimulus is what triggers a response), not inner thoughts.</li>
<li><b>Thorndike's Law of Effect</b>: actions followed by satisfying results become more likely to be repeated.</li>
<li><b>Skinner box</b> / operant conditioning: rewards (reinforcement) increase a behaviour, punishment decreases it.</li></ul>
<p><b>Behaviorist AI</b> = agents that learn what to do from <b>rewards and feedback</b> while interacting with an environment → <b>reinforcement learning (RL)</b>.</p>`},
    { h: "2. The RL vocabulary", html: `
<table><tr><th>Term</th><th>Meaning (robot vacuum example)</th></tr>
<tr><td><b>Agent</b></td><td>the learner / decision-maker (the robot)</td></tr>
<tr><td><b>Environment</b></td><td>the world it acts in (the room, the floor)</td></tr>
<tr><td><b>State</b> / observation</td><td>the current situation (position, dirt-sensor reading)</td></tr>
<tr><td><b>Action</b></td><td>a choice (move left, clean, return to dock)</td></tr>
<tr><td><b>Reward</b></td><td>a number after each action (+10 dirt cleaned, −1 per step)</td></tr>
<tr><td><b>Policy</b></td><td>its strategy: which action to take in each state</td></tr>
<tr><td><b>Episode</b></td><td>one run from start to a <b>terminal state</b> (goal reached, crashed)</td></tr>
<tr><td><b>Return</b></td><td>total (cumulative) reward — what the agent tries to <b>maximise</b></td></tr></table>
<p><b>Agent loop</b>: observe state → choose action → environment gives reward + new state → update → repeat.</p>
<p>Nobody tells the agent the correct action (that's supervised learning) — it learns from rewards by trial and error.</p>`},
    { h: "3. MDPs and the discount factor", html: `
<p>A <b>Markov Decision Process</b> = states S, actions A, transition probabilities <b>P(s′ | s, a)</b> (chance of reaching s′ after action a in s), rewards R, and discount <b>γ</b>. "Markov" = the next state depends only on the current state and action.</p>
<p><b>Discount factor γ</b> (0–1): γ near 0 = short-sighted (cares about immediate reward); γ near 1 = far-sighted (cares about future reward). Grabbing the biggest immediate reward can lead to big penalties later.</p>
<p class="tip">Grid example: 4 moves at −1 each + goal +20 = <b>+16</b>; through a +10 pit = −4 + 10 + 20 = <b>+26</b> → the better policy changes.</p>`},
    { h: "4. Exploration vs exploitation", html: `
<ul><li><b>Exploit</b> = take the action you currently think is best.</li>
<li><b>Explore</b> = try something less known to gather experience (might be better!).</li>
<li>Pure exploitation can get stuck and <b>never discover</b> a better route.</li>
<li><b>ε-greedy</b>: with probability ε explore (random action), otherwise exploit. ε is usually <b>reduced over time</b> — explore early, exploit once estimates are good.</li></ul>`},
    { h: "5. Q-learning", html: `
<p><b>Q(s, a)</b> = the expected return from taking action a in state s and then acting well. Update after each step:</p>
<p style="text-align:center"><b>new Q = old Q + α × (r + γ × max Q(s′) − old Q)</b></p>
<p>α = learning rate, r = reward, max Q(s′) = best value of the next state.</p>
<p class="tip">Example: old Q = 0.5, α = 0.2, r = 1, γ = 0.9, max Q(s′) = 0.5 → target = 1 + 0.45 = 1.45 → new Q = 0.5 + 0.2 × (1.45 − 0.5) = <b>0.69</b>.</p>
<p>Value only flows back <b>one step per update</b>, so many episodes are needed before the start state "knows" the way.</p>`},
    { h: "6. Designing rewards", html: `
<ul><li><b>Sparse</b> reward = only at rare moments (reaching the goal). <b>Dense</b> = frequent feedback along the way.</li>
<li>A small <b>step penalty</b> (−1 per step) encourages shorter routes.</li>
<li><b>Reward hacking</b>: the agent finds a way to get lots of reward <b>without doing the intended task</b> (the CoastRunners boat circling to collect points).</li>
<li><b>Sim-to-real gap</b>: success in simulation is <b>not guaranteed</b> on a real floor.</li>
<li>Humans still decide the states, actions, rewards and safety limits. "The agent wants reward" is loose talk — it just follows an update rule.</li></ul>`},
    { h: "7. Rules vs learning agents", html: `
<ul><li>A <b>reactive/rule-based</b> controller (automatic door, thermostat, "IF battery low THEN return to dock") follows fixed rules — switching modes is <b>not</b> learning.</li>
<li>A <b>learning agent</b> updates its estimates from experience (e.g. updates an action value after a reward). Showing a score alone isn't learning if nothing is updated.</li>
<li>Rule strengths: predictable, explainable. Weakness: fails in situations nobody wrote rules for.</li>
<li><b>Hybrid</b>: a learning agent + a fixed safety rule (shield) that has the final say.</li>
<li>Uses: games (exact rules, perfect simulators — AlphaGo), robotics, recommendation (<b>bandits</b>, e.g. choosing thumbnails). Risky in medicine: exploration could harm patients.</li></ul>`}
  ],
  traps: [
    "In RL nobody tells the agent the correct action — it learns from rewards.",
    "The agent maximises TOTAL (cumulative) reward, not just the next reward.",
    "Pure exploitation can miss better options.",
    "A rule-following robot switching modes has not 'learned'.",
    "Success in simulation does not guarantee success in the real world.",
    "Policy = strategy mapping states to actions; reward = the number received.",
    "Reward hacking = high reward without doing the real task."
  ],
  glossary: [["Agent","The learner that takes actions"],["Environment","Everything the agent interacts with"],["State","The current situation"],["Reward","Numeric feedback after an action"],["Policy","Rule for choosing actions in each state"],["Return","Total (discounted) reward"],["Discount γ","How much future rewards count"],["Exploration","Trying less-known actions"],["Exploitation","Using the best-known action"],["Q-value","Expected return of an action in a state"],["MDP","States, actions, transitions, rewards, γ"],["Reward hacking","Gaming the reward instead of doing the task"]]
},

aioverview: {
  icon: "🌍",
  tagline: "What AI is, its history, its types, and how to use it responsibly.",
  sections: [
    { h: "1. What is AI?", html: `
<p><b>Artificial Intelligence</b> = computer systems that do tasks that normally need human intelligence: recognising faces, understanding speech, making decisions, translating. The key idea: an AI system <b>infers</b> a good output for inputs it may never have seen. A calculator is <i>not</i> AI — it follows one fixed procedure.</p>
<p>Most AI is <b>software with no body</b> — AI and robots are not the same thing.</p>
<p>Typical AI outputs: <b>prediction</b>, <b>classification</b> (spam / not spam), <b>recommendation</b> (ranked suggestions for you), <b>content generation</b>, <b>decision</b> (unlocking a phone).</p>
<p><b>AI effect</b>: once something works reliably (route finding, chess, reading postcodes) people stop calling it AI.</p>`},
    { h: "2. The three big approaches", html: `
<table><tr><th>Approach</th><th>How it gets knowledge</th><th>Example</th></tr>
<tr><td><b>Symbolic</b></td><td>rules & logic written by people</td><td>expert systems, MYCIN, Prolog</td></tr>
<tr><td><b>Connectionist</b></td><td>learns patterns from lots of data</td><td>neural networks, face unlock, LLMs</td></tr>
<tr><td><b>Behaviorist</b></td><td>learns from rewards by acting</td><td>reinforcement learning, AlphaGo</td></tr></table>`},
    { h: "3. Short history", html: `
<table><tr><th>Year</th><th>Event</th></tr>
<tr><td>1950</td><td>Alan Turing proposes the <b>Turing test</b></td></tr>
<tr><td>1956</td><td><b>Dartmouth workshop</b> — the term "artificial intelligence" is coined</td></tr>
<tr><td>1966</td><td><b>ELIZA</b> chatbot (pattern matching, no understanding)</td></tr>
<tr><td>1970s–80s</td><td>Expert systems (MYCIN); <b>AI winters</b> after over-promising (e.g. Lighthill report 1973) — funding cut</td></tr>
<tr><td>1997</td><td><b>Deep Blue</b> beats Kasparov at chess (search, not deep learning)</td></tr>
<tr><td>2012</td><td><b>AlexNet</b> wins an image competition by a big margin → deep-learning boom</td></tr>
<tr><td>2016</td><td><b>AlphaGo</b> beats Lee Sedol at Go (deep learning + RL + self-play)</td></tr>
<tr><td>2022</td><td><b>ChatGPT</b> brings LLMs to the public</td></tr></table>`},
    { h: "4. Types of AI", html: `
<p><b>By capability</b>: <b>ANI</b> (narrow — one task; <b>every AI today</b>) · <b>AGI</b> (general, human-level — hypothetical) · <b>ASI</b> (superintelligence — hypothetical).</p>
<p><b>By functionality</b>: <b>Reactive</b> (no memory, e.g. Deep Blue) · <b>Limited memory</b> (uses recent data — most modern AI, self-driving cars) · <b>Theory of mind</b> (understands beliefs/feelings — doesn't exist yet) · <b>Self-aware</b> (hypothetical).</p>
<p><b>Self-driving levels 0–5</b>: 0 no automation … at levels 3–5 the system drives under certain conditions; level 5 drives everywhere with no human driver.</p>`},
    { h: "5. Ethics & risks", html: `
<ul><li><b>Bias & fairness</b>: models learn bias from data (Gender Shades study: face systems had far higher error rates for darker-skinned women than lighter-skinned men).</li>
<li><b>Privacy</b>: collect only what is needed (data minimisation) and use it only for its stated purpose (<b>purpose limitation</b>).</li>
<li><b>Transparency / explainability</b>: people should know when AI is used and why it decided something.</li>
<li><b>Accountability</b>: a human/organisation stays responsible; keep a <b>human in the loop</b> for important decisions.</li>
<li><b>Safety, misinformation, deepfakes, jobs</b>.</li>
<li><b>Regulation</b>: <b>EU AI Act</b> (risk-based: unacceptable / high / limited / minimal risk), OECD AI Principles, UNESCO Recommendation on AI Ethics.</li></ul>`},
    { h: "6. Myths & limitations", html: `
<ul><li>AI is <b>not always right</b>; LLMs can hallucinate.</li>
<li>AI doesn't "understand" or "want" things the way people do.</li>
<li>More data isn't automatically better data; models work best on data like their training data.</li>
<li>Check AI output: split the claim → prioritise → <b>verify in independent sources</b> → keep, correct or label as unverified. Asking the same chatbot again is not an independent check.</li></ul>`}
  ],
  traps: [
    "Every AI system today is narrow AI (ANI); AGI and ASI are hypothetical.",
    "Theory-of-mind AI does not exist yet.",
    "Generative AI and machine learning are NOT the same thing.",
    "Deep Blue (1997) used search, not deep learning; AlexNet (2012) started the deep-learning boom.",
    "In traditional programming people write the rules; in ML the rules are learned.",
    "AI and robots are not the same — most AI has no body."
  ],
  glossary: [["ANI","Narrow AI — one task (all AI today)"],["AGI","Human-level general AI (hypothetical)"],["Turing test","Can a machine's replies pass as human?"],["AI winter","Period of cut funding after over-promising"],["Hallucination","Confident but false AI output"],["Purpose limitation","Use data only for the stated purpose"],["Human in the loop","A person checks/approves AI decisions"],["EU AI Act","EU law regulating AI by risk level"],["AI effect","Solved problems stop being called AI"]]
}
};
