/* Module 6 · Symbolic AI — beginner-first notes. Section order must match the module's themes in data/meta.js. */
window.NOTES = window.NOTES || {};
window.NOTES.symbolic = {
  icon: "🧩",
  tagline: "AI built from human-written facts and IF-THEN rules: logic, expert systems, Prolog, search.",
  sections: [

/* 0 */ { h: "1. The idea", html: `
<p><b>Symbolic AI</b> (also called "good old-fashioned AI" or rule-based AI) tries to make computers intelligent by giving them <b>knowledge written as readable symbols</b>: facts like <code>borrowed(Sara, book)</code> and rules like <code>IF raining THEN take_umbrella</code>. A separate program, the <b>inference engine</b>, decides which rule to apply and works out new conclusions.</p>
<p>Compare the other big approach, <b>connectionist AI</b> (neural networks), which <b>learns patterns from lots of examples</b> using networks of connected units, and stores its knowledge as numbers (weights), not readable rules.</p>
<table><tr><th></th><th>Symbolic AI</th><th>Connectionist AI (neural networks)</th></tr>
<tr><td>Knowledge comes from</td><td><b>People write the rules</b></td><td><b>Learned from data</b></td></tr>
<tr><td>Needs training data?</td><td><b>No</b></td><td>Yes, usually lots of labelled examples</td></tr>
<tr><td>Can explain itself?</td><td><b>Yes</b>: shows the rules that fired</td><td>Hard: knowledge is hidden in weights</td></tr>
<tr><td>Fixing a mistake</td><td>Often change <b>one rule</b></td><td>Retrain with more/better data</td></tr>
<tr><td>Good at</td><td>Clear written rules, law, eligibility, explanation</td><td>Messy perception: images, speech, handwriting</td></tr>
<tr><td>Weakness</td><td><b>Brittle</b> outside its rules; people must write all rules; can't learn by itself</td><td>Black box; needs data; can be biased</td></tr></table>
<div class="ex" data-t="which kind of AI fits?">
<ul><li>A bank must tell a customer <b>exactly why</b> a loan was refused, using published criteria → <b>symbolic</b> (it can show the rules).</li>
<li>Checking a written school rule and explaining why → <b>symbolic</b>.</li>
<li>Recognising <b>handwritten digits</b>, spotting <b>defects in camera images</b> → <b>machine learning</b> (e.g. a CNN).</li></ul>
<p>Banks and hospitals still use rules because <b>decisions can be explained and checked</b>.</p>
</div>

<h4>What makes it "AI" and not just a program?</h4>
<p>Not every IF-THEN program is AI. A program counts as <b>symbolic AI</b> when it <b>stores knowledge as readable rules</b> and an <b>engine chooses which rule to apply</b> and chains conclusions together. Not every AI system is machine learning either; symbolic AI is AI <b>without</b> learning. An automatic door that opens by a fixed rule works without learning, but that alone isn't really AI.</p>

<h4>Symbols are exact</h4>
<p>To a computer, symbols are just exact strings. <code>"it is raining"</code> and <code>"It is raining"</code> are <b>different</b> symbols (capital I). A typo like <code>has_long_nek</code> won't match a rule that needs <code>has_long_neck</code>.</p>

<h4>Combinatorial explosion</h4>
<p>With n yes/no facts there are <b>2ⁿ</b> possible situations: 10 facts → 2¹⁰ = <b>1,024</b>; 20 facts → over <b>one million</b>. Rule writers can't foresee them all, which is one reason rule systems are brittle.</p>

<h4>Some history</h4>
<ul>
<li>The <b>physical symbol system hypothesis</b> (Newell &amp; Simon) claims symbol manipulation is all you need for intelligence. It's a <b>hypothesis that is disputed</b>, not an established fact.</li>
<li>An <b>AI winter</b> is a period when <b>funding and interest in AI fall sharply</b>, after promises outran results (≈1974–1980 and ≈1987–1993). See section 4 for causes.</li>
</ul>
<p class="tip">Privacy question in this theme: using patient data collected for <i>care</i> for <i>advertising</i> breaks <b>purpose limitation</b>. And an eye-screening AI that catches about 87% of patients with the disease misses about <b>13 in 100</b>.</p>`},

/* 1 */ { h: "2. Logic", html: `
<p>Logic is the maths of true and false. Symbolic AI uses it to reason.</p>

<h4>Connectives and truth tables</h4>
<table><tr><th>Symbol</th><th>Read as</th><th>True when…</th></tr>
<tr><td>¬P</td><td>NOT P</td><td>P is false</td></tr>
<tr><td>P ∧ Q</td><td>P AND Q</td><td>both are true</td></tr>
<tr><td>P ∨ Q</td><td>P OR Q</td><td>at least one is true (<b>including both</b>)</td></tr>
<tr><td>P → Q</td><td>IF P THEN Q</td><td>every case <b>except</b> P true and Q false</td></tr></table>
<p><b>P → Q is not false when P is false.</b> "If it rains, I take an umbrella": on a dry day I haven't broken the promise whatever I do, so the rule counts as true.</p>
<p>A truth table with n yes/no facts has <b>2ⁿ rows</b>: 3 facts → 8 rows (not 6).</p>
<p><b>De Morgan's law</b>: ¬(P ∧ Q) ≡ ¬P ∨ ¬Q. "Not (rich and famous)" = "not rich, or not famous".</p>

<h4>Valid reasoning vs a classic mistake</h4>
<p>Given the rule "IF Rain THEN WetGround":</p>
<ul>
<li><b>Modus ponens</b> (valid): it's raining → the ground is wet.</li>
<li><b>Modus tollens</b> (valid): the ground is <b>not</b> wet → it is <b>not</b> raining. (If P → Q is true and Q is false, P must be false.)</li>
<li><b>Affirming the consequent</b> (INVALID): the ground is wet → it rained. No! A sprinkler could have wet it. So "wet ground alone proves it rained" is false, and forward chaining from <code>ground_is_wet</code> does <b>not</b> conclude <code>raining</code> (rules only fire forwards, from IF to THEN).</li>
</ul>

<h4>Three kinds of reasoning</h4>
<table><tr><th>Type</th><th>Direction</th><th>Certain?</th><th>Example</th></tr>
<tr><td><b>Deduction</b></td><td>General rule → specific case</td><td><b>Certain</b> (if the rule is true)</td><td>All birds have feathers; Tweety is a bird → Tweety has feathers</td></tr>
<tr><td><b>Induction</b></td><td>Examples → general rule</td><td>Likely, not certain</td><td>The library was busy every Monday for 20 weeks → it'll be busy next Monday. Every bus today was late → buses here are always late.</td></tr>
<tr><td><b>Abduction</b></td><td>Observation → best explanation</td><td>A guess</td><td>The ground is wet → probably it rained</td></tr></table>

<h4>Fuzzy logic ≠ probability</h4>
<p><b>Probability</b> measures <b>how likely</b> something is (70% chance of rain). <b>Fuzzy logic</b> measures <b>how much</b> something is true (water at 38 °C is "warm" to degree 0.7). They're different ideas.</p>

<h4>Bayes' theorem: updating a belief with evidence</h4>
<p>Bayes' theorem turns "how often the evidence shows up when the idea is true" into "how likely the idea is, now that I've seen the evidence":</p>
<pre>P(H | E) = P(E | H) × P(H) ÷ P(E)</pre>
<p>Read <code>P(H | E)</code> as "probability of H <b>given</b> E".</p>
<div class="ex" data-t="a positive test result">
<p>2 in 100 people have a disease: P(H) = 0.02. The test is positive for 95% of people who have it: P(E|H) = 0.95. Overall 10 in 100 people test positive: P(E) = 0.10.</p>
<pre>P(H | E) = 0.95 × 0.02 ÷ 0.10 = 0.019 ÷ 0.10 = 0.19</pre>
<p>Only a <b>19%</b> chance of having the disease after a positive test. The disease is rare, so most positives are false alarms. Don't confuse P(E|H) = 0.95 with P(H|E).</p>
</div>

<h4>Predicate logic</h4>
<p>Adds objects and "for all / there exists". <b>∀x</b> = "for every x"; <b>∃x</b> = "there is some x". "Every professor has a staff ID" = <code>∀x (Professor(x) → HasStaffID(x))</code>.</p>

<p class="tip">Security bonus: a login page should show the <b>same message</b> for "unknown email" and "wrong password", <b>so attackers can't learn which emails have accounts</b>.</p>`},

/* 2 */ { h: "3. Knowledge representation", html: `
<p><b>Knowledge representation</b> is about <i>how</i> to write knowledge down so a computer can reason with it.</p>

<h4>Data → information → knowledge</h4>
<ul><li><b>Data</b>: raw values: <code>38.9</code>.</li><li><b>Information</b>: data with meaning: "The patient's temperature is 38.9 °C." (So this is <b>information</b>, not knowledge.)</li><li><b>Knowledge</b>: how to use information: "IF temperature &gt; 38 °C THEN the patient has a fever."</li></ul>

<h4>Facts and rules</h4>
<ul>
<li>A <b>fact</b> is something the system treats as known, often about one thing: "James is a library member", <code>borrowed(Sara, book)</code>.</li>
<li>A <b>rule</b> says what follows from what: "IF it is raining THEN take an umbrella". "IF GPA ≥ 3.5 THEN AcademicallyEligible" is a <b>rule</b>, not a fact.</li>
</ul>
<p>Format <code>predicate(subject, object)</code>: "Sara borrowed a book" with <code>borrowed(person, item)</code> → <code>borrowed(Sara, book)</code>.</p>

<h4>Triples</h4>
<p>A <b>triple</b> is (subject, predicate, object). In <code>(Kai, attends, North_College)</code>, "attends" is the <b>predicate</b>: the link between Kai and North_College. Many triples together form a <b>knowledge graph</b>.</p>

<h4>Semantic networks</h4>
<p>A diagram of <b>concepts linked by labelled arrows</b>. Best for "a penguin is a bird, a bird is an animal", using <b>is_a</b> links.</p>
<pre>Penguin --is_a--> Bird --is_a--> Animal
                   |
                   has--> feathers</pre>
<p>Properties are <b>inherited</b> along is_a links: a penguin inherits "has feathers" from Bird. If Student IS-A Person, Student inherits Person's properties, like having a Name.</p>

<h4>Frames</h4>
<p>A <b>frame</b> stores the typical properties of an object in <b>named slots</b>, like a form: Name, Subject, Result.</p>
<pre>Frame: Student            Frame: Alex (instance of Student)
  Name:  ?                  Name:  Alex
  Major: Undeclared         Major: Computer Science</pre>
<p><b>Defaults and exceptions</b>: Student's default Major is "Undeclared", but Alex's own frame says Computer Science. The <b>more specific value overrides the default</b>. (The general default does <b>not</b> win.) Same for "birds fly" vs "penguins don't".</p>
<p><b>Class vs instance</b>: "Brick" is a class (a kind of thing); in "Stacky is a Brick", Stacky is an <b>instance</b> (one particular thing).</p>

<h4>Ontology vs knowledge graph</h4>
<p>An <b>ontology</b> defines <b>which kinds of things can exist</b> in a domain and how they relate (Student, Course, "enrols in"). A <b>knowledge graph</b> stores facts about <b>individuals</b> ("Alex is a Student"). The exam question swapping these is false.</p>

<h4>Rules in Prolog form</h4>
<p><code>bird(X) :- has_feathers(X), lays_eggs(X).</code> means "X is a bird <b>IF</b> X has feathers <b>AND</b> X lays eggs". The <code>:-</code> means <b>IF</b>, and the comma means AND.</p>

<h4>A rule learned from examples (Mission 3.1)</h4>
<div class="ex">
<p>A rule like "IF links ≥ 2 THEN scam" can be tested on labelled messages by counting its mistakes (on the ten training messages it made <b>2</b>). Even the best threshold found (links ≥ 4) still made some mistakes on those messages. Choosing a threshold from data is learning, which hints at machine learning.</p>
</div>
<p>"Compare each number with the biggest so far and keep the larger" describes an <b>algorithm</b>.</p>`},

/* 3 */ { h: "4. Expert / rule-based systems", html: `
<p>An <b>expert system</b> captures a human expert's know-how as rules so non-experts can get advice.</p>

<h4>The parts</h4>
<table><tr><th>Part</th><th>Job</th></tr>
<tr><td><b>Knowledge base</b> (rule base)</td><td><b>Stores the rules</b> (and fixed facts). Stays the same between cases.</td></tr>
<tr><td><b>Working memory</b></td><td>Holds the <b>facts about the current case</b> (this patient, this printer). It does <b>not</b> hold the rules.</td></tr>
<tr><td><b>Inference engine</b></td><td><b>Applies the rules to the facts</b>: repeatedly finds rules whose IF part is true and fires them.</td></tr>
<tr><td><b>Agenda</b> (conflict set)</td><td>Where rules that are <b>ready to fire wait</b>.</td></tr>
<tr><td><b>User interface</b></td><td>Asks questions, shows answers and <b>explanations</b>.</td></tr></table>
<p>Simplest summary: <b>facts, rules and an inference engine</b>. Because the rules are kept separately, <b>adding knowledge means adding a rule</b>, without rewriting the engine.</p>

<h4>Explanations</h4>
<p>Because every conclusion comes from specific rules, the system can show <b>the facts and rules that support its advice</b> (e.g. a printer adviser that suggests resuming a paused queue should show the facts and rule behind that). Neural networks usually <b>can't</b> list such rules. This <b>explainability</b> is symbolic AI's biggest strength: pick it when people must be told <i>why</i> (a refused loan, a prescription warning).</p>

<h4>Certainty factors</h4>
<p>Real experts are rarely 100% sure, so systems like MYCIN attach a <b>certainty factor</b> (CF) to conclusions, from −1 (definitely false) to +1 (definitely true). A CF of <b>0.75</b> for "possible infection" means <b>fairly strong belief</b> in the conclusion. It is <b>not</b> a probability, so it does <b>not</b> mean "true in 75% of cases".</p>

<h4>The knowledge bottleneck</h4>
<p>The hardest part of building an expert system isn't the engine; it's <b>knowledge acquisition</b>: getting the rules out of experts' heads and writing and checking them. Tax experts needing months to write thousands of rules is the <b>knowledge bottleneck</b>. Rules also never update themselves: when the knowledge changes, a person must edit them.</p>

<h4>When things go wrong</h4>
<ul>
<li>A <b>wrong diagnosis</b> even though the engine applied every rule exactly → a rule in the knowledge base was <b>wrong, missing or out of date</b>. The engine is only as good as its rules.</li>
<li>Always giving the same answer doesn't make it <b>correct</b>; it's consistent, not necessarily right.</li>
<li><b>Brittleness</b>: the system fails on cases its rules don't cover. It does <b>not</b> work equally well there.</li>
<li>If <b>no rule fires</b>, that doesn't prove nothing is wrong; it might be a <b>gap</b>. Safe default: <b>send the case to a human</b>.</li>
<li>An expert system can't advise outside its knowledge area without new knowledge.</li>
<li>If it concludes an animal is <b>both a tiger and a zebra</b> (gives milk, eats meat, hooves, black stripes), the engine isn't broken: the <b>knowledge base contains a rule conflict</b>.</li>
</ul>

<h4>Famous expert systems</h4>
<ul>
<li><b>MYCIN</b> (Stanford, early 1970s): suggested treatments for <b>blood infections</b> using about <b>600 IF-THEN rules</b>, and could <b>explain</b> its reasoning when asked. Used backward chaining.</li>
<li><b>XCON</b>: configured DEC computers. It used <b>forward chaining</b>, not backward.</li>
</ul>

<h4>The AI winters</h4>
<p>Causes: promises much bigger than the technology could deliver; the <b>combinatorial explosion</b> (too many possibilities); expert systems that were <b>brittle</b> and <b>expensive to maintain</b>; and in the second winter (≈1987–1993) the market for <b>LISP machines collapsed</b>. AI research did <b>not</b> stop completely.</p>

<h4>Bonus: hybrids and others</h4>
<ul>
<li>A <b>hybrid</b> system can let a <b>network perceive and rules explain</b>. In <b>AlphaGeometry</b>, the <b>symbolic engine does the step-by-step proof</b> and the <b>language model suggests new constructions</b> (not the other way round).</li>
<li>In language processing, the <b>parser</b> uses grammar rules to work out how words fit together.</li>
<li>LMC Program A: <code>INP, STA FIRST, INP, SUB FIRST, OUT</code> with inputs 5 then 9 → 9 − 5 = <b>4</b>.</li>
<li>Help-desk rules: "does not charge = yes, visible cut = yes" → cable damaged → <b>replace the cable</b>. A backward chainer should <b>remember answers</b>, not ask the same question again.</li>
</ul>`},

/* 4 */ { h: "5. Forward vs backward chaining", html: `
<p>"Chaining" is how the inference engine links rules together. There are two directions.</p>

<h4>Forward chaining: facts → conclusions (data-driven)</h4>
<p>Start from the <b>known facts</b>. Find every rule whose conditions are all known, fire it to add its conclusion, and repeat <b>until nothing new can be added</b>. Like a detective writing down everything that follows from the clues.</p>
<p>A rule fires in a round when:</p>
<ol><li><b>all its conditions are known at the start of the round</b>, and</li><li><b>its conclusion is not known yet</b>.</li></ol>
<p>So a rule <b>doesn't fire again and again</b>; once its conclusion is known it stops. A fact added in Round 1 can be used in <b>Round 2</b>, but not later in Round 1 itself. The <b>order</b> of rules in the list doesn't change the final set of facts.</p>
<div class="ex" data-t="forward chaining in rounds">
<p>R1 IF a THEN b. R2 IF b AND c THEN d. R3 IF d THEN e.</p>
<ul><li>Facts a, c: Round 1 → b. Round 2 → d. Round 3 → e.</li>
<li>Only fact a: Round 1 → b. Round 2: R2 needs c, which is missing → stop. Known: <b>a and b</b>.</li></ul>
<p>R1 IF A THEN B; R2 IF B AND C THEN D; R3 IF D AND E THEN F; facts A, C → final facts <b>A, B, C, D</b> (no E, so F never comes).</p>
</div>
<div class="ex" data-t="counting rounds">
<p>R1 IF below 10°C THEN coat. R3 IF above 25°C AND sunny THEN sunglasses. Facts: above 25°C, sunny. Round 1: R3 fires. Round 2: nothing new → stop. <b>2 rounds</b> (counting the last empty one).</p>
<p>Facts below 10°C, raining; R4 IF coat AND raining THEN waterproof coat. Round 1: coat (and umbrella). Round 2: <b>waterproof coat</b>.</p>
</div>
<div class="ex" data-t="when a chain breaks">
<ul>
<li>Only fact "has a pump"; R1 needs "tyre is flat" → nothing fires → <b>nothing new</b>.</li>
<li>Toy box with wheels, seat, green plate but <b>no axles</b>: no car → every other rule needs "car" → <b>nothing can be built</b>.</li>
<li>Omar: GPA 3.49 (needs ≥ 3.5) → R1 (Eligible) doesn't fire → R2 and R3 can't either → <b>nothing</b>.</li>
<li>Loan applicant F: income unstable, no missed payments, small amount → R1 needs stable income → no low risk → R3 can't fire; R2 needs missed payments → <b>no rule fires</b>.</li>
<li>Penguin: R1 IF feathers THEN bird; R2 IF bird AND cannot fly AND swims THEN penguin. Facts feathers, <b>can</b> fly, swims → R1 fires, <b>R2 never fires</b>.</li>
<li>PC A with BeepsAtStart, ThreeBeeps, BlackScreen → R1 (POSTFailed) → R2 (SuspectRAM) → R4 (reseat RAM). Fires <b>R1, R2, R4</b>.</li>
<li>exam_soon → revision_needed → suggest_practice: derives <b>both</b>.</li>
</ul>
</div>

<h4>Backward chaining: goal → facts (goal-driven)</h4>
<p>Start from <b>one goal</b> ("is it an owl?"). Find a rule that concludes the goal, then try to prove each of <i>its</i> conditions, as sub-goals. If <b>no rule concludes</b> a needed fact, <b>ask the user</b>. Like a doctor testing one suspected illness.</p>
<div class="ex" data-t="which question is asked first?">
<p>Goal G. R1: IF A AND B THEN G. R2: IF C THEN A. Nothing concludes B or C. Check A first → A comes from R2 → needs C → nothing concludes C → ask <b>"Is C true?"</b></p>
<p>Goal "is an owl?", knowing only "has feathers" → it must ask <b>"Can it fly?" and "Does it hunt at night?"</b></p>
</div>
<table><tr><th>Use…</th><th>When</th><th>Example</th></tr>
<tr><td><b>Forward</b></td><td>Lots of incoming data; want everything that follows</td><td>A factory alarm watching sensors all day; XCON</td></tr>
<tr><td><b>Backward</b></td><td>One specific question; gathering facts is costly</td><td>A doctor bot checking one illness; MYCIN; <b>Prolog</b></td></tr></table>
<p>The same rules can behave differently depending on direction.</p>

<h4>Conflicts and conflict resolution</h4>
<p>A <b>conflict</b> is when rules (or facts) contradict, e.g. applicant E has both "no missed payments" and "has missed payments". A conflict is <b>not</b> the same as no rule firing. When several rules are ready, the engine picks with a <b>conflict-resolution strategy</b>:</p>
<ul>
<li><b>Specificity</b>: prefer the rule with <b>more conditions</b> / that applies to a <b>narrower</b> group. Facts raining + have_umbrella: R3 (raining AND umbrella → walk) beats R2 (raining → bus). "Suspended students" (Rule 2) beats "students" (Rule 1).</li>
<li><b>Rule order / priority</b>: first rule in the list wins. A robot that checks "battery low → dock" before "dirty → clean" <b>returns to the dock</b>.</li>
<li><b>Recency</b>: prefer rules using the newest facts.</li>
</ul>
<p>"Deleting all rules that match" is <b>not</b> a strategy.</p>`},

/* 5 */ { h: "6. Prolog", html: `
<p><b>Prolog</b> ("programming in logic") is a language where you write <b>facts and rules</b>, then ask <b>questions</b> (queries). Prolog answers by <b>backward chaining</b>: from the goal back to the facts that prove it.</p>

<h4>Syntax in 60 seconds</h4>
<table><tr><th>Write</th><th>Meaning</th></tr>
<tr><td><code>parent(ann, bob).</code></td><td>Fact: ann is a parent of bob. Lowercase names = <b>atoms</b>, fixed names for one thing.</td></tr>
<tr><td><code>X</code>, <code>Child</code>, <code>Pingu</code></td><td>Starts with a <b>capital</b> letter → a <b>variable</b> (Prolog fills it in)</td></tr>
<tr><td><code>:-</code></td><td><b>IF</b></td></tr>
<tr><td><code>,</code></td><td>AND</td></tr>
<tr><td><code>\\=</code></td><td>"is not equal to"</td></tr>
<tr><td><code>\\+</code></td><td>NOT (can't be proved)</td></tr>
<tr><td><code>?- query.</code></td><td>Ask a question</td></tr></table>

<div class="ex" data-t="grandparents">
<pre>parent(ann, bob).
parent(bob, cy).
grandparent(X, Z) :- parent(X, Y), parent(Y, Z).</pre>
<p><code>?- grandparent(ann, Z).</code> → Prolog needs parent(ann, Y): Y = bob. Then parent(bob, Z): Z = cy. Answer: <b>Z = cy</b>.</p>
<p>Same idea: parent(john, mary), parent(mary, alice) → John's grandchild is <b>alice</b>. A query can return several answers separated by <code>;</code>, e.g. <code>W = dave ; W = eve</code>.</p>
<p>To list all of ada's children: <code>?- parent(ada, Child).</code></p>
</div>
<p>Rules let Prolog answer things no fact states directly: <code>sibling(bob, carol)</code> can be <b>true</b> because the rule derives it from shared parents.</p>
<div class="ex" data-t="why X \\= Y matters">
<p><code>sibling(X, Y) :- parent(Z, X), parent(Z, Y), X \\= Y.</code> Delete <code>X \\= Y</code> and ask <code>sibling(ann, S)</code>: Prolog also answers <b>S = ann</b>, because ann shares parent tom with herself and nothing says siblings must differ.</p>
</div>

<h4>The closed-world assumption</h4>
<p>Prolog assumes <b>anything it can't prove is false</b>. That's the <b>closed-world assumption</b>. So <code>false</code> means "<b>not provable from what I know</b>", <b>not</b> "proved false in the real world".</p>
<ul>
<li><code>?- can_fly(rex).</code> → false doesn't prove rex can't fly; nobody told Prolog.</li>
<li><code>?- male(ada).</code> → false doesn't prove ada isn't male.</li>
<li>Typo <code>has_long_nek</code> → <code>is_a(gerald, giraffe)</code> returns <b>false</b>.</li>
<li><code>mother(X, Y) :- parent(X, Y), female(X).</code> → <code>mother(bob, dave)</code> is <b>false</b> (bob isn't female).</li>
</ul>
<div class="ex" data-t="negation as failure">
<p>Robot troubleshooter: gizmo has symptoms <code>squeaks</code> and <code>wont_power_on</code>. flat_battery needs wont_power_on <b>and</b> no_lights (gizmo lacks no_lights); loose_power_cable needs lights_on (missing); stuck_wheel needs drives_in_circles (no). So no fault is provable, and <code>\\+ fault(gizmo, _)</code> succeeds → <b>D = no_diagnosis</b>.</p>
</div>

<h4>Infinite loops</h4>
<p>Putting a recursive call first, as in <code>ancestor(X, Z) :- ancestor(X, Y), parent(Y, Z).</code>, makes a backward-chaining engine call ancestor again before checking any fact, so it <b>can loop forever</b>. Put the fact-checking goal first.</p>

<p class="tip">Fairness bonus: the <b>four-fifths rule</b> compares approval rates between groups. Ratio = lower ÷ higher. Below <b>0.80</b> is a <b>warning sign</b> needing investigation (not proof of discrimination). 47% ÷ 55% = <b>0.85</b>, so it's not a warning sign.</p>`},

/* 6 */ { h: "7. Search & planning", html: `
<p>Many AI problems are "get from a start state to a goal state". You describe <b>states</b> (situations), <b>actions</b> (moves) and a <b>goal</b>, then <b>search</b> through possible states. A navigation app (places + roads) and a river-crossing solver use the same basic idea.</p>
<p>(Remember: in <i>traditional</i> programming people write the rules; the computer doesn't find them from examples. And an algorithm is a list of clear steps that solves a problem.)</p>

<h4>The river-crossing puzzle</h4>
<p>A farmer must ferry a wolf, a goat and a cabbage across a river; the boat carries the farmer plus one item. Rules: <b>never leave the wolf alone with the goat</b>, and <b>never leave the goat alone with the cabbage</b>. Safe first move: <b>take the goat</b> (wolf + cabbage are fine together).</p>
<p>With 4 characters each on one of 2 banks there are 2⁴ = 16 arrangements; <b>10 are safe</b>.</p>

<h4>Uninformed search: BFS and DFS</h4>
<p><b>Breadth-first search</b> checks everything <b>one step away first, then two steps</b>, and so on. When every move costs the same, it finds a path with the <b>fewest moves</b> before any longer path. It keeps a <b>visited list</b> so it never adds the same state twice and can't go round in circles.</p>
<p>When moves cost <b>different amounts</b>, fewest moves isn't cheapest. <b>Uniform-cost search</b> (UCS) always expands the state with the <b>lowest total cost so far</b>, lowering a state's cost whenever it finds a cheaper way in. It's A* with no heuristic.</p>
<div class="ex" data-t="uniform-cost search on a campus map">
<p>Walking times: S–A 1, S–B 4, A–B 2, A–G 7, B–G 2.</p>
<pre>expand S (0):  A = 1, B = 4
expand A (1):  B = min(4, 1+2) = 3,  G = 1+7 = 8
expand B (3):  G = min(8, 3+2) = 5
expand G (5):  goal reached</pre>
<p>Route <b>S → A → B → G, 5 minutes</b>, even though S → A → G uses fewer steps.</p>
</div>

<h4>Informed search: A*</h4>
<p>A* picks the state with the lowest <b>f(n) = g(n) + h(n)</b>:</p>
<ul><li><b>g(n)</b>: actual cost so far from the start.</li><li><b>h(n)</b>: a <b>heuristic</b>, an estimate of the cost remaining to the goal (e.g. straight-line distance).</li></ul>
<p>Example: g = 4, h = 3 → f = <b>7</b>. If the heuristic <b>never overestimates</b> the true remaining cost (it's "admissible"), A* is <b>guaranteed to return the cheapest route</b>.</p>

<h4>Hill climbing</h4>
<p>Move to a neighbouring state only if it's <b>better</b>; stop when no neighbour is better. Simple, but it can get stuck on a <b>local maximum</b>.</p>
<div class="ex">
<p>Scores at positions 1–7: 3, 5, 7, 4, 6, 8, 10. Start at 1 (3) → 2 (5) → 3 (7) → neighbour 4 is only 4, worse → <b>stop at position 3 (score 7)</b>, even though 10 exists further on.</p>
</div>

<h4>Finite-state machines (game characters)</h4>
<p>A character is always in one <b>state</b> (Wander, Chase, Attack, Flee) and <b>transition rules</b> move it between states. If <b>no transition rule matches</b>, it <b>stays in its current state</b>.</p>

<h4>Planning under uncertainty: the newsvendor rule</h4>
<div class="ex">
<p>Running out of a cake loses 4; each leftover wastes 1. Stock to the quantile = shortage cost ÷ (shortage + waste) = 4 ÷ (4 + 1) = 0.8 → the <b>P80</b> forecast.</p>
</div>`},

/* 7 */ { h: "8. Symbolic NLP & chatbots", html: `
<h4>Keyword chatbots</h4>
<p>A simple chatbot checks <b>rules in order</b> and uses the <b>first rule whose keyword appears</b> in the message. It does <b>not understand meaning</b>; it just matches text.</p>
<div class="ex" data-t="first match wins">
<p>Rule 1 keywords "refund, money back"; Rule 2 "password, log in". Message: "I forgot my <b>password</b> and want a <b>refund</b>." Rule 1 is checked first and matches → <b>"Refunds take 5 days."</b></p>
<p>ELIZA-style rules in order: computer → sad → mother/father → otherwise "PLEASE GO ON". Input "I am <b>not sad</b> at all, I am happy about my mother's visit." "sad" is found before "mother" → <b>"I AM SORRY TO HEAR YOU ARE SAD."</b> (It can't see "not".)</p>
<p>"The weather is nice" matches no keyword → the <b>fallback</b> reply "Please go on."</p>
</div>
<p>Keyword matching goes wrong when a word has another meaning: a bot with keyword "open" gives the opening-hours reply to "How do I <b>open</b> an account?"</p>
<p>Fixes: use <b>longer phrases</b> ("are you open"), put <b>more specific rules before general ones</b>, and add a <b>fallback that hands over to a person</b>.</p>

<h4>ELIZA (1966)</h4>
<p>ELIZA mimicked a therapist by <b>matching patterns and copying the user's words into reply templates</b>: "I am a robot made of cheese" → "Do you know anyone else who is a robot made of cheese?" It <b>did not understand</b> meaning or feelings, even though some people became emotionally attached to it.</p>

<h4>Parsing: grammar rules</h4>
<ul>
<li>A <b>lexicon</b> is a dictionary telling the parser each word's type, e.g. that "borrowed" is a <b>verb</b>.</li>
<li>A <b>grammar</b> gives the allowed structures, e.g. <code>S → NP VP</code> (a sentence = noun phrase then verb phrase).</li>
<li>The <b>parser</b> checks how words fit the grammar. "builds Pip tower" is <b>rejected</b>: a sentence must start with an NP, but "builds" is a verb.</li>
<li>Finding a valid structure doesn't resolve who a pronoun like "she" refers to.</li>
</ul>

<h4>Checking AI answers</h4>
<p>A chatbot answer with a reference (author, title, page) is <b>not</b> good evidence by itself; AI can invent references. The four-step check: <b>split the answer into claims → prioritise the risky ones → verify them in independent sources → decide what to keep, correct or remove</b>.</p>
<p>Simple rule firing: GPA = 3.8 with "IF GPA ≥ 3.5 THEN academic_ok" → <b>academic_ok</b>. An automatic door can follow a fixed rule without learning.</p>`},

/* 8 */ { h: "9. Strengths, weaknesses, hybrids", html: `
<table><tr><th>Strengths of symbolic AI</th><th>Weaknesses</th></tr>
<tr><td>Explainable: each conclusion can be <b>traced to the facts and rules</b> that produced it</td><td><b>Brittle</b>: can fail on cases its rules didn't expect</td></tr>
<tr><td>Predictable and checkable</td><td>People must write (and maintain) every rule</td></tr>
<tr><td>Needs no training data</td><td>Can't learn by itself; poor at photos, voice and messy perception</td></tr>
<tr><td>Easy to fix one rule</td><td><b>Gaps</b> (no rule covers a case) and <b>conflicts</b></td></tr></table>
<p>A student whose card is expired gets <b>no answer at all</b> from the ticket rules → a <b>gap</b>: no rule covers it.</p>

<h4>Boundaries</h4>
<div class="ex">
<p>R14: IF risk &gt; 0.50 THEN deny. R15: IF risk ≤ 0.50 THEN approve. Score exactly 0.50 → <b>approve by R15</b>.</p>
</div>

<h4>Hybrid (neuro-symbolic) systems</h4>
<p>Combine a <b>neural network that perceives</b> (reads images, speech) with <b>rules that reason</b> and explain. Example: a camera network outputs "red_light: 0.91"; a <b>threshold</b> (e.g. ≥ 0.80) turns that score into a <b>fact</b> the rule engine uses.</p>
<ul><li>A neural network's error can be passed on as a <b>false fact</b> to the rule engine.</li><li>So hybrids still <b>need human checks</b>; the rules don't always correct the network.</li></ul>

<h4>Rule-based vs learning agents</h4>
<p>A <b>learning</b> agent can handle situations nobody wrote rules for and find better strategies; but it's less predictable/explainable, needs many trials, and can exploit its rewards. A <b>rule-based</b> agent is predictable and explainable but fails in unanticipated situations.</p>
<p>A game guard following rules G1–G4 in Wander, seeing the player with low health, moves to the state its matching rule says (in the lab: <b>Attack</b>). Always apply the rules exactly in their stated order.</p>`},

/* 9 */ { h: "10. Putting it together (mixed questions)", html: `
<ul>
<li>A <b>rule</b> looks like "IF it is raining THEN take an umbrella". A statement such as "IF GPA ≥ 3.5 THEN Eligible" is a rule, not a fact.</li>
<li>A rule needing <b>Dark AND Motion</b>, with Motion false, <b>does not fire</b>. When a condition is false, a backward chainer treats it as a dead end and <b>backtracks</b>.</li>
<li><code>has_card AND (is_student OR is_senior)</code>: someone with a card who is a senior (not a student) <b>gets</b> the price.</li>
<li><b>Specificity prefers MORE conditions</b>, not fewer. "Deleting all matching rules" is not a conflict-resolution strategy.</li>
<li>A*: f = g + h = 4 + 3 = <b>7</b>. River puzzle: <b>10</b> of 16 arrangements are safe.</li>
<li><code>∀x (Professor(x) → HasStaffID(x))</code> = "Every professor has a staff ID". <b>Modus tollens</b>: P → Q true and Q false → P false.</li>
<li>Boolean conditions are exactly true or false: <code>T &lt; 18</code>, <code>account_exists</code>.</li>
<li>Delivery rules F1 &lt; 5 km, F2 &gt; 5 and ≤ 10 km, F3 &gt; 10 km: <b>5 km</b> matches no rule, a gap.</li>
<li><code>access = account_exists OR password_matches</code> would let in someone who types a real email with a wrong password: should be AND.</li>
<li>Four-fifths rule: 47 ÷ 55 = <b>0.85</b> → not a warning sign.</li>
<li>A file path looks like <code>C:\\Users\\Sam\\Pictures\\cat.jpg</code>. A table row can represent one student.</li>
<li>Accuracy measured on the <b>training</b> examples is <b>not</b> a reliable estimate of accuracy on new data.</li>
</ul>`}
  ],

  traps: [
    "Symbolic AI does NOT learn rules from data and does NOT need training data — people write the rules.",
    "Not every IF-THEN program is AI, and not every AI is machine learning.",
    "Symbols must match exactly: 'It is raining' ≠ 'it is raining'.",
    "n yes/no facts → 2ⁿ situations (and 2ⁿ truth-table rows).",
    "P → Q is TRUE whenever P is false. It's false only for P true, Q false.",
    "Wet ground does NOT prove rain (affirming the consequent). Forward chaining only goes IF → THEN.",
    "Induction = examples → general rule (likely, not certain). Deduction = certain.",
    "Fuzzy logic (degree of truth) ≠ probability (likelihood).",
    "'Temperature is 38.9 °C' is information, not knowledge.",
    "The more specific value/rule overrides the default; specificity prefers MORE conditions.",
    "Knowledge base = rules; working memory = current case facts; inference engine = applies rules.",
    "No rule firing ≠ nothing wrong. A conflict ≠ no rule firing.",
    "Forward chaining: facts → conclusions; a rule fires once; new facts usable next round; rule order doesn't change the final facts.",
    "Backward chaining: goal → facts; asks the user only when no rule concludes the fact. Prolog and MYCIN = backward; XCON = forward.",
    "Prolog: capital letter = variable, lowercase = atom, :- = IF.",
    "Prolog 'false' = not provable (closed world), not proved false in reality.",
    "A* uses f = g + h; never-overestimating heuristic → cheapest route.",
    "Keyword chatbots and ELIZA do NOT understand meaning; the first matching rule wins.",
    "AI winters reduced funding; research did not stop completely."
  ],

  glossary: [["Symbolic AI","AI from human-written facts and rules"],["Connectionist AI","AI that learns patterns with neural networks"],["Fact","Something treated as known"],["Rule","IF conditions THEN conclusion"],["Knowledge base","Stores the rules (and fixed facts)"],["Working memory","Facts about the current case"],["Inference engine","Applies rules to facts"],["Agenda","Rules ready to fire (conflict set)"],["Expert system","Captures expert know-how as rules"],["Brittleness","Fails on cases the rules don't cover"],["Gap","A case no rule covers"],["Conflict","Rules or facts that contradict"],["Specificity","Prefer the rule with more conditions"],["Forward chaining","Facts → conclusions"],["Backward chaining","Goal → supporting facts"],["Deduction","Certain conclusion from general rules"],["Induction","General rule from examples"],["Abduction","Best explanation for an observation"],["Modus tollens","P→Q and not Q, so not P"],["Fuzzy logic","Degrees of truth between 0 and 1"],["Triple","(subject, predicate, object)"],["Semantic network","Concepts linked by labelled relations (is_a)"],["Frame","Object with named slots and defaults"],["Instance","One particular member of a class"],["Ontology","Defines what kinds of things exist"],["Knowledge graph","Facts about individuals as linked triples"],["Prolog","Logic language of facts, rules, queries"],["Closed-world assumption","Unprovable = false"],["Heuristic","Estimated cost to the goal, h(n)"],["A*","Search using f = g + h"],["Hill climbing","Move only to better neighbours; may get stuck"],["Finite-state machine","States + transition rules"],["ELIZA","1966 pattern-matching chatbot"],["Lexicon / parser","Word types / checks sentence structure"],["Neuro-symbolic","Network perceives, rules reason"],["MYCIN","1970s expert system for blood infections"],["AI winter","Period of sharply reduced AI funding"]]
};
