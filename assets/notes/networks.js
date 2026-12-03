/* Module 2 · Computer Networks — beginner-first notes. Section order must match the module's themes in data/meta.js. */
window.NOTES = window.NOTES || {};
window.NOTES.networks = {
  icon: "🌐",
  tagline: "How computers find each other and send data across a room, a city or the planet.",
  sections: [

/* 0 */ { h: "1. Kinds of networks", html: `
<p>A <b>network</b> is two or more devices connected so they can share data. Your phone talking to wireless earbuds is a network; so is the whole internet. Networks are grouped by <b>how big an area they cover</b>.</p>

<h4>PAN, LAN, WAN</h4>
<table><tr><th>Type</th><th>Size</th><th>Example</th></tr>
<tr><td><b>PAN</b> (Personal Area Network)</td><td>Around one person, a few metres</td><td>Bluetooth headphones paired to your laptop</td></tr>
<tr><td><b>LAN</b> (Local Area Network)</td><td>One room, building or campus, run by <b>one organisation</b></td><td>The computers in one classroom; a university lab; your home Wi-Fi</td></tr>
<tr><td><b>WAN</b> (Wide Area Network)</td><td>Cities, countries, the world</td><td>The <b>internet</b> is the biggest WAN</td></tr></table>
<p><b>Wi-Fi is not a size.</b> It is just a way of connecting <i>without cables</i>. Most Wi-Fi networks are <b>LANs</b>, so "every Wi-Fi network is a WAN" is false.</p>
<div class="ex" data-t="which networks does the data cross?">
<p>You watch a lecture streamed from a server in another city, on a laptop on campus Wi-Fi, wearing Bluetooth headphones.</p>
<ul><li>Server → across the internet to campus: <b>WAN</b></li><li>Campus router → Wi-Fi → your laptop: <b>LAN</b></li><li>Laptop → headphones over Bluetooth: <b>PAN</b></li></ul>
<p>Answer: all three, <b>PAN + LAN + WAN</b>.</p>
</div>

<h4>Local network ≠ internet</h4>
<p>This is the most tested idea in this section. Being connected to <b>Wi-Fi</b> only means you have joined the <b>local</b> network. It does <b>not</b> guarantee you can reach the internet, because the link from the router to your internet provider may be down.</p>
<ul>
<li>Devices on a working LAN can still talk to <b>each other</b> (e.g. print to a local printer, share files) even when the internet is down.</li>
<li>So if a laptop on campus Wi-Fi can't print to a printer on the same LAN, blaming "the router's internet" is a flawed argument: <b>local traffic between Wi-Fi access points and switches doesn't need the internet</b>.</li>
<li>A computer doesn't need the internet to start up: it loads the operating system from its own drive. Offline apps open without Wi-Fi because their code is already on local storage.</li>
<li><b>Cloud</b> sync, though, needs the whole chain: network card, connection, DNS/routing, sign-in, and a reachable remote server. Local saving can work while cloud sync fails.</li>
</ul>
<p><b>Cloud computing</b> = using computing resources (storage, servers, software) over the internet.</p>

<h4>Topologies (how devices are wired together)</h4>
<ul>
<li><b>Star</b>: every device connects to one central <b>switch</b>. Easy to manage, but if the switch loses power, the devices <b>can't communicate through it</b>.</li>
<li><b>Bus</b>: all devices share one main cable. A <b>single break in that cable can bring down the whole network</b>.</li>
<li><b>Ring</b>: each device connects to two neighbours in a loop.</li>
<li><b>Mesh</b>: devices have several links, so if one link fails, traffic goes another way.</li>
</ul>
<div class="ex" data-t="routing around a failure">
<p>Links A–B, B–C and A–C exist. A–C breaks. A can still reach C by going <b>A → B → C</b>. Having more than one path is what makes networks resilient.</p>
</div>

<h4>Cables: copper vs fibre</h4>
<p>Copper cables carry electrical signals; <b>fibre-optic</b> cables carry pulses of <b>light</b> through glass. Fibre suits long distances because light in glass loses very little strength and isn't affected by electrical interference.</p>`},

/* 1 */ { h: "2. Network devices", html: `
<p>Data travels in small chunks called <b>packets</b> (a packet = a small unit of data sent across a network, with addressing information attached, like an envelope). Two boxes move these packets around, and the exam constantly tests the difference between them.</p>

<h4>Switch vs router</h4>
<table><tr><th></th><th>Switch</th><th>Router</th></tr>
<tr><td>Connects</td><td>Devices <b>within the same LAN</b></td><td><b>Different networks</b> together (e.g. your home LAN to the internet)</td></tr>
<tr><td>Uses which address</td><td><b>MAC</b> address</td><td><b>IP</b> address</td></tr>
<tr><td>Calls the data</td><td>frames</td><td>packets</td></tr>
<tr><td>Analogy</td><td>A school's internal mail room, passing notes between classrooms</td><td>The post office, sending letters between towns</td></tr></table>
<p class="tip">"A router connects devices in the same room and a switch connects different networks" is backwards, so false. Switch = <b>same</b> network; router = <b>between</b> networks.</p>
<p>A home "router" box is usually several devices in one: a router, a small switch (the LAN ports), a Wi-Fi <b>access point</b>, and often a <b>modem</b> (which connects to your internet provider's line).</p>

<h4>Hops and traceroute</h4>
<p>On its way across the internet, a packet passes through many routers. Each router it passes through is one <b>hop</b>. The <code>traceroute</code> (Windows: <code>tracert</code>) command lists every hop on the path and the round-trip time to each. One extra hop in the output = <b>one more router</b> on the path.</p>`},

/* 2 */ { h: "3. Addresses: MAC, IP, port", html: `
<p>To deliver data, you need addresses, just like the post. Networks use three kinds, each for a different job.</p>

<table><tr><th>Address</th><th>Looks like</th><th>Identifies</th><th>Analogy</th></tr>
<tr><td><b>MAC address</b></td><td><code>3C:52:82:1A:9F:04</code></td><td>One network card (hardware), on the <b>local link</b></td><td>a person's name, useful within a household</td></tr>
<tr><td><b>IP address</b></td><td><code>192.168.1.20</code> (IPv4) or <code>2001:db8::1</code> (IPv6)</td><td>A device's location on an IP network; used for <b>routing</b> between networks</td><td>a street address</td></tr>
<tr><td><b>Port</b></td><td><code>443</code></td><td>Which <b>program/service</b> on that device</td><td>the flat number within the building</td></tr></table>
<p>The IP address's main purpose is to <b>identify a device on an IP network</b> so packets can be routed to it. The MAC and IP do <b>different</b> jobs.</p>

<h4>Why both MAC and IP?</h4>
<p>MAC addresses only work on the <b>local link</b> (one hop). When a packet crosses a router, the router puts it into a new frame with new MAC addresses for the next hop. So the <b>MAC address changes at every router</b>, while the <b>IP address stays the same</b> end to end. That's why a MAC address alone can't get a packet to a website in another country.</p>
<div class="ex" data-t="a packet's journey">
<p>Your laptop sends to a server abroad. The IP header says "from 192.168.1.20, to 93.184.216.34" the whole way (apart from NAT, below). The first frame is addressed MAC-laptop → MAC-home-router. The router re-wraps it: MAC-home-router → MAC-ISP-router. And so on at every hop.</p>
</div>

<h4>Subnets</h4>
<p>A <b>subnet</b> is a smaller logical division of an IP network, e.g. a university might give each building its own subnet. <b>Subnetting</b> = dividing a network into smaller networks, for organisation, security and less unnecessary traffic.</p>

<h4>Private addresses and NAT</h4>
<p>There aren't enough IPv4 addresses for every device in the world (IPv4 is only 32 bits, ~4.3 billion addresses). So homes use <b>private</b> addresses (like <code>192.168.x.x</code>) inside, which can't be used on the public internet. <b>NAT</b> (Network Address Translation) in the home router lets <b>many private devices share one public IPv4 address</b>: it swaps the private address for the public one on the way out and keeps track of which reply belongs to which device. IPv6 (128 bits) has so many addresses that NAT is far less needed.</p>`},

/* 3 */ { h: "4. The helper protocols: DHCP, DNS, ARP", html: `
<p>A <b>protocol</b> is an agreed set of rules for how devices talk, like the rules of a conversation. Three "helper" protocols do jobs in the background every time you go online.</p>

<h4>DHCP: getting an address automatically</h4>
<p>When your phone joins Wi-Fi, it needs an IP address, the router's address (default gateway) and a DNS server address. <b>DHCP</b> (Dynamic Host Configuration Protocol) hands these out automatically. Its four steps spell <b>DORA</b>:</p>
<ol><li><b>D</b>iscover: "Is there a DHCP server here?" (broadcast to everyone)</li><li><b>O</b>ffer: "Yes, you can have 192.168.1.20."</li><li><b>R</b>equest: "I'd like 192.168.1.20, please."</li><li><b>A</b>cknowledge: "Confirmed, it's yours for 24 hours."</li></ol>
<p class="tip">If a device shows an address starting <code>169.254.</code>, it <b>gave itself</b> that address (link-local) because <b>no DHCP server answered</b>. That's a big clue when troubleshooting.</p>

<h4>DNS: the internet's phone book</h4>
<p>Computers route by IP address, but people remember names. <b>DNS</b> (Domain Name System) <b>translates a name like <code>example.com</code> into an IP address</b> like <code>93.184.216.34</code>.</p>
<p>DNS only returns the <b>address</b>. It does <b>not</b> send you the web page; your browser then contacts that IP to get the page.</p>

<h4>ARP: from IP to MAC on the local network</h4>
<p>To send a frame on the LAN, your laptop needs the <b>MAC</b> address of the next device (e.g. the router). <b>ARP</b> (Address Resolution Protocol) shouts on the LAN: "Who has 192.168.1.1? Tell me your MAC." The router answers.</p>

<p class="tip">A misfiled question here: "In the Flood Protocol, a water level of exactly 30 cm gives WARNING" is <b>false</b>. The lesson is to apply each threshold rule exactly as written, paying attention to whether the boundary value is included.</p>`},

/* 4 */ { h: "5. Packets, TCP & UDP, layers", html: `
<h4>Packet switching vs circuit switching</h4>
<ul>
<li><b>Circuit switching</b> (old telephone network): a dedicated path is reserved for the whole call. Nobody else can use it, even during silence.</li>
<li><b>Packet switching</b> (the internet): data is split into <b>packets</b>, each labelled with the destination, and each may take a <b>different route</b>. They're reassembled at the end.</li>
</ul>
<p>So "in <i>circuit</i> switching, data is split into packets that take different routes" is false: that describes packet switching.</p>
<p>Advantages of packet switching: links are <b>shared fairly</b> between many users; traffic can be <b>rerouted around failures</b>; only <b>lost packets need resending</b>, not the whole message.</p>

<h4>Layers: the TCP/IP model</h4>
<p>Networking is split into layers; each layer does one job and relies on the one below, like how a letter is written, put in an envelope, sorted, and carried by a truck.</p>
<table><tr><th>Layer</th><th>Job</th><th>Examples</th></tr>
<tr><td><b>Application</b></td><td>What the program wants to say</td><td><b>HTTP</b> (web pages), <b>SMTP</b>/IMAP (email), <b>DNS</b></td></tr>
<tr><td><b>Transport</b></td><td>Getting data between the right programs, reliably or quickly</td><td><b>TCP</b>, <b>UDP</b> (use ports)</td></tr>
<tr><td><b>Internet</b></td><td>Routing packets across networks</td><td><b>IP</b></td></tr>
<tr><td><b>Link</b></td><td>Moving frames across one physical link</td><td>Ethernet, Wi-Fi (use MAC addresses)</td></tr></table>
<p>HTTP, SMTP and DNS all belong to the <b>Application</b> layer.</p>
<p>The <b>web</b> (pages over HTTP) is just one service running on the <b>internet</b>. <b>Email is not part of the World Wide Web</b>; it uses its own protocols (SMTP, IMAP), even if you read it in a browser.</p>

<h4>TCP vs UDP</h4>
<table><tr><th></th><th>TCP</th><th>UDP</th></tr>
<tr><td>Reliable?</td><td><b>Yes</b>: acknowledgements, retransmits lost packets</td><td><b>No</b> guarantee of delivery</td></tr>
<tr><td>In order?</td><td><b>Yes</b>, reorders packets</td><td><b>No</b></td></tr>
<tr><td>Connection?</td><td>Sets up a connection first (handshake)</td><td>Connectionless: just sends</td></tr>
<tr><td>Speed</td><td>More overhead</td><td>Faster, lighter</td></tr>
<tr><td>Used for</td><td>Web pages, email, file downloads, where every byte must be right</td><td>Live video calls, online games, DNS queries, where speed beats perfection</td></tr></table>
<p>An app chooses TCP when it needs <b>reliable, ordered delivery with error checks</b>. What TCP gives that UDP doesn't: <b>acknowledgements</b>, <b>in-order delivery</b>, <b>retransmission</b> of lost packets.</p>
<p><b>QUIC</b> is a newer protocol built <b>on top of UDP</b> that speeds up connection set-up for the web (used by HTTP/3).</p>

<h4>The TCP three-way handshake</h4>
<p>Before sending data, TCP sets up a connection in three messages:</p>
<ol><li>Client → server: <b>SYN</b> ("let's talk; synchronise")</li><li>Server → client: <b>SYN-ACK</b> ("OK, and I acknowledge you")</li><li>Client → server: <b>ACK</b> ("acknowledged, let's go")</li></ol>

<h4>Encryption and TLS</h4>
<p><b>Encryption</b> converts information into a protected, scrambled form that's unreadable without the right <b>key</b>. HTTPS = HTTP inside <b>TLS</b>. TLS provides three protections:</p>
<ul><li><b>Confidentiality</b>: encryption, so eavesdroppers can't <i>read</i> it.</li><li><b>Integrity</b>: tamper detection, so nobody can <i>change</i> it unnoticed.</li><li><b>Authentication</b>: a <b>certificate</b> proves you're really talking to that website.</li></ul>`},

/* 5 */ { h: "6. Speed: bandwidth vs latency", html: `
<p>"Fast internet" means two completely different things. Think of a motorway:</p>
<ul>
<li><b>Bandwidth</b> = how many lanes: the <b>maximum amount of data per second</b> (Mbps). Big bandwidth = big downloads finish quickly.</li>
<li><b>Latency</b> = how long one car takes to drive the route: the <b>delay</b> for one trip, in milliseconds (ms). Low latency = things respond quickly.</li>
</ul>
<p>They are <b>different quantities</b>, and higher bandwidth does <b>not</b> always mean lower delay. A 20-lane motorway is still 500 km long.</p>
<div class="ex" data-t="which feels more responsive?">
<p>Connection A: 100 Mbps, 200 ms latency. Connection B: 10 Mbps, 20 ms latency.</p>
<ul><li>A has <b>higher bandwidth</b> (better for downloading a huge file).</li><li>B has much <b>lower latency</b>, so for small interactive requests (clicking, gaming, chatting) <b>B feels more responsive</b>.</li></ul>
<p>For an online game, <b>low latency</b> matters more than bandwidth: it sends small updates constantly, so delay matters more than capacity.</p>
</div>

<h4>Bits vs bytes</h4>
<p>Speeds are in <b>bits</b>, files in <b>bytes</b>, and 1 byte = 8 bits. 100 Mbps ÷ 8 = <b>12.5 MB/s</b> at best; real downloads are slower because of protocol overhead and congestion.</p>

<h4>Measuring latency: ping and traceroute</h4>
<p><code>ping</code> sends a tiny packet and measures the <b>round-trip time</b> (there and back). <code>traceroute</code> measures round-trip latency and <b>lists each router hop</b> on the path.</p>
<div class="ex" data-t="speed-of-light limit (Kitchen Lab 2)">
<p>Signals in fibre travel about 1 km every 5 µs (one way). A ping round trip of 12 ms = 6 ms each way = 6,000 µs. 6,000 ÷ 5 = <b>1,200 km</b> maximum distance. (Real paths are slower, so the server is probably closer.)</p>
</div>

<h4>When latency is life-or-death: edge computing</h4>
<p>Sending data to a far-away cloud and back takes time. If a factory camera must stop a machine within <b>15 ms</b>, run the AI model <b>on or near the machine</b>, which is called <b>edge computing</b>.</p>
<div class="ex" data-t="distance travelled during a delay">
<p>A car at 100 km/h with 0.3 s of processing latency. 100 km/h = 100,000 m ÷ 3,600 s ≈ 27.8 m/s. 27.8 × 0.3 = <b>8.33 m</b> travelled before the system reacts.</p>
</div>
<p><b>Tail latency</b> = the latency of the <b>slowest small fraction</b> of requests (e.g. the slowest 1%). Averages can look fine while a few users wait a very long time.</p>`},

/* 6 */ { h: "7. What happens when you open a website", html: `
<p>This ties the whole module together. When you type <code>www.example.com</code> and press Enter:</p>
<ol>
<li><b>(Already done)</b> When you joined the network, <b>DHCP</b> gave your laptop its IP address, gateway and DNS server.</li>
<li><b>DNS lookup</b>: the browser asks DNS for <code>www.example.com</code>'s IP address. (It must do this first, because TCP connects to an <b>IP address and port</b>; the browser only knows a name until DNS answers.)</li>
<li><b>TCP handshake</b> with that IP on port 443: SYN → SYN-ACK → ACK.</li>
<li><b>TLS handshake</b>: the server shows its certificate; both agree on encryption keys.</li>
<li><b>HTTP request</b>: "GET / please".</li>
<li><b>HTTP response</b>: the server sends the HTML, then the browser requests images, CSS, scripts.</li>
<li>The browser <b>renders</b> the page.</li>
</ol>
<p>Simple version: <b>look up the address → send a request → receive a response</b>.</p>
<p><b>Second visit is faster</b>: the browser and OS <b>cache</b> the DNS answer, and the browser can <b>reuse</b> an existing secure connection, skipping DNS and TLS.</p>
<p><b>TTFB</b> (Time To First Byte) in browser DevTools = time from sending the request until the first byte of the response arrives: server processing time + network round trip.</p>

<h4>Troubleshooting: "full Wi-Fi bars but no web pages"</h4>
<p>Full bars only prove your link to the access point is fine. The problem could be the <b>router</b>, the <b>modem / internet provider link</b>, or <b>DNS settings</b> (DNS is a service, not a device). Useful read-only commands:</p>
<table><tr><th>Command</th><th>Tests</th></tr>
<tr><td><code>ipconfig</code> (Windows) / <code>ip addr</code> (Linux)</td><td>My IP settings. <code>ipconfig /all</code> also shows the <b>MAC</b> ("Physical Address")</td></tr>
<tr><td><code>ping</code></td><td>Can I reach that host? How long does it take?</td></tr>
<tr><td><code>nslookup</code></td><td>Does DNS resolve this name?</td></tr>
<tr><td><code>tracert</code> / <code>traceroute</code></td><td>Which path (hops) do packets take?</td></tr></table>`},

/* 7 */ { h: "8. Security & firewalls", html: `
<h4>Firewalls</h4>
<p>A <b>firewall</b> monitors and controls network traffic according to <b>security rules</b> (e.g. "block incoming connections except to port 443"). Think of a security guard at a door checking a list.</p>
<ul>
<li><b>Host firewall</b>: runs on <b>one device</b> and protects just that device (e.g. Windows Defender Firewall).</li>
<li><b>Network firewall</b>: sits at the <b>boundary</b> of a network and protects everything behind it.</li>
</ul>
<p>A <b>stateful</b> firewall remembers the outgoing connections it allowed (addresses, ports, state). When a packet comes in, it's only let in if it <b>matches one of those recorded connections</b>. So replies to your requests get in, but strangers can't start new connections.</p>
<p>Firewalls <b>can't</b> stop everything: malware inside an allowed download, phishing websites, stolen passwords, a device that's already infected inside the network, attacks over ports that are allowed.</p>

<h4>Encryption</h4>
<p>Encryption makes information <b>unreadable without the right key</b>. Even if someone intercepts it, they see scrambled data.</p>

<h4>Everyday protection</h4>
<ul>
<li>Home Wi-Fi: use a <b>strong Wi-Fi password</b> and <b>keep the router's software updated</b>.</li>
<li><b>Phishing</b> = fake messages that trick you into giving away passwords or installing malware. Warning signs: <b>urgency/threats</b> ("Your account will close in 1 hour!") and <b>asking you to type your password</b>. Real companies don't ask for your password by email.</li>
</ul>`},

/* 8 */ { h: "9. Putting it together (mixed questions)", html: `
<ul>
<li><b>Subnetting</b>: dividing a network into smaller networks.</li>
<li><b>Server</b>: provides services or resources to other computers called <b>clients</b>.</li>
<li><b>Cloud documents</b> can survive a power cut without pressing Save, because the app already <b>sent your changes over the network to a server</b>, which saved them on its own storage.</li>
<li><b>Sensors</b> matter in AI systems because they let a system <b>collect information from its surroundings</b>.</li>
<li><b>MEC</b> (multi-access edge computing) in 5G puts computing <b>close to the base station</b>, cutting latency for AI services.</li>
<li><b>From AI modules</b>: in TensorFlow Playground, switching on the features X1² and X2² is a person <b>adding knowledge by hand</b> (feature engineering), so true. A robot switching from CLEAN mode to RETURN mode does <b>not prove it has learned</b>; it could just be following a fixed rule (e.g. "if battery low, return").</li>
</ul>`}
  ],

  traps: [
    "Connected to Wi-Fi ≠ connected to the internet. Devices on a LAN can still talk to each other with the internet down.",
    "Wi-Fi is a connection method, not a network size. Most Wi-Fi networks are LANs.",
    "Switch = same LAN, uses MAC. Router = between networks, uses IP.",
    "The MAC address changes at every hop; the IP address stays the same end to end.",
    "DNS returns an IP address, NOT the web page.",
    "DHCP = DORA: Discover, Offer, Request, Acknowledge. 169.254.x.x means DHCP failed.",
    "TCP = reliable, ordered, acknowledged, retransmits. UDP = no guarantees, faster. QUIC runs on UDP.",
    "Handshake order: SYN → SYN-ACK → ACK.",
    "Packet switching splits data into packets that may take different routes; circuit switching reserves one path.",
    "HTTP, SMTP and DNS are Application-layer protocols. Email is not part of the web.",
    "Bandwidth (capacity) ≠ latency (delay). Games and interactive use need low latency.",
    "Mbps ÷ 8 = MB/s.",
    "TLS gives confidentiality, integrity and authentication.",
    "A bus topology fails if the main cable breaks; a star fails if the central switch fails.",
    "A firewall can't stop phishing, stolen passwords or malware in allowed traffic."
  ],

  glossary: [["Network","Connected devices that share data"],["PAN","Personal area network, e.g. Bluetooth"],["LAN","Local network in one building/campus"],["WAN","Wide area network; the internet"],["Topology","How devices are connected (star, bus, ring, mesh)"],["Packet","Small unit of data with addressing"],["Switch","Connects devices in one LAN using MAC addresses"],["Router","Forwards packets between networks using IP"],["Hop","One router on a packet's path"],["MAC address","Hardware address of a network card (local link)"],["IP address","Logical address used for routing"],["Port","Number identifying a program/service on a device"],["Subnet","Smaller division of an IP network"],["NAT","Many private devices share one public IP"],["Protocol","Agreed rules for communication"],["DHCP","Automatically gives devices IP settings (DORA)"],["DNS","Turns domain names into IP addresses"],["ARP","Finds the MAC for an IP on the LAN"],["TCP","Reliable, ordered transport with handshake"],["UDP","Fast connectionless transport, no guarantees"],["QUIC","Fast web transport built on UDP"],["TLS / HTTPS","Encryption + integrity + authentication for the web"],["Bandwidth","Maximum data per second"],["Latency","Delay of one trip (ms)"],["Tail latency","Latency of the slowest few requests"],["Edge computing","Processing near where data is produced"],["Firewall","Controls traffic using security rules"],["Stateful firewall","Lets in only replies to recorded connections"],["Phishing","Fake messages that steal credentials"]]
};
