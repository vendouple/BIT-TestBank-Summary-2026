/* Module 9 · AI Foundations, History & Ethics — beginner-first notes. Section order must match the module's themes in data/meta.js. */
window.NOTES = window.NOTES || {};
window.NOTES.aioverview = {
  icon: "🤖",
  tagline: "What AI is (and isn't), where it came from, the kinds that exist, and how to use it responsibly.",
  sections: [

/* 0 */ { h: "1. What is AI?", html: `
<p><b>Artificial Intelligence (AI)</b> is the field of computer science that builds systems able to do <b>tasks that normally need human intelligence</b>: recognising faces, understanding speech, translating, recommending, planning.</p>
<p>Two things people often get wrong:</p>
<ul>
<li><b>Most AI is software with no body.</b> Robots are a small part of AI; a spam filter or a recommendation engine is AI too.</li>
<li><b>Input → output isn't enough to be AI.</b> A calculator takes numbers and gives an answer, but it follows fixed arithmetic rules. It is <b>not</b> AI.</li>
</ul>

<h4>The key word: "infers"</h4>
<p>The OECD's 2023 definition says an AI system <b>infers</b>, from the input it receives, how to generate outputs such as <b>predictions, content, recommendations or decisions</b>. "Infers" is what separates AI from ordinary fixed-rule software: the system works out its output rather than just looking it up.</p>
<table><tr><th>Output type</th><th>Example</th></tr>
<tr><td>Prediction</td><td>"This email is 97% likely spam"; arrival time</td></tr>
<tr><td>Content</td><td>A generated essay or image</td></tr>
<tr><td><b>Recommendation</b></td><td>A row titled "Because you watched Space Pups", ranked for you</td></tr>
<tr><td>Decision</td><td>Approving a payment automatically</td></tr></table>

<h4>The AI effect</h4>
<p>Once something works reliably and becomes ordinary (spell-check, route planning, chess engines), people <b>stop calling it "AI"</b>. That's the <b>AI effect</b>.</p>

<h4>Narrow AI</h4>
<p>A system trained only to recognise faces is <b>narrow AI</b>: very good at one task, useless outside it. More on types in section 4.</p>
<div class="ex" data-t="following links in a knowledge graph">
<p>Mei → studies → Artificial Intelligence → belongs to → Computing Faculty → part of → BIT. To answer "Which university is Mei's major part of?" you follow <b>3 links</b>.</p>
</div>`},

/* 1 */ { h: "2. The three big approaches", html: `
<p>Every AI module in this course belongs to one of three families. Knowing which is which answers many questions in other modules.</p>
<table><tr><th>Approach</th><th>Core idea</th><th>Knowledge comes from</th><th>Example</th><th>Module</th></tr>
<tr><td><b>Symbolic</b></td><td>Reason with human-written facts and IF-THEN rules</td><td>People write it</td><td>Expert systems, Prolog, route search</td><td>06</td></tr>
<tr><td><b>Connectionist</b></td><td>Neural networks learn patterns from examples</td><td>Learned from data (weights)</td><td>Face unlock, ChatGPT, image recognition</td><td>07</td></tr>
<tr><td><b>Behaviourist</b></td><td>An agent learns by trial and error from rewards</td><td>Learned from experience</td><td>Game-playing agents, robot control</td><td>08</td></tr></table>
<ul>
<li><b>Symbolic</b>: explainable, needs no data, but brittle and people must write every rule.</li>
<li><b>Connectionist</b>: great at messy perception (images, speech, language), but needs lots of data and is hard to explain.</li>
<li><b>Behaviourist</b>: can discover strategies nobody wrote, but needs many trials and can "hack" its reward.</li>
</ul>
<p><b>Hybrid</b> (neuro-symbolic) systems combine them, e.g. a network perceives and rules check safety. Real products mix approaches: a navigation app uses <b>search</b> (symbolic) for the route and <b>machine learning</b> to predict traffic.</p>
<p class="tip">There are no questions tagged to this theme alone, but this table is the backbone of the whole course. If a question asks "which kind of AI?", come back here.</p>`},

/* 2 */ { h: "3. Short history", html: `
<p>You need the order of events and what each one showed. Learn this timeline.</p>
<table><tr><th>Year</th><th>Event</th><th>Why it matters</th></tr>
<tr><td><b>1943</b></td><td>McCulloch &amp; Pitts</td><td>Simple artificial neurons can compute logic</td></tr>
<tr><td><b>1950</b></td><td>Turing, "Computing Machinery and Intelligence"</td><td>Proposes the <b>imitation game</b> (Turing test)</td></tr>
<tr><td><b>1955/56</b></td><td><b>Dartmouth</b> workshop</td><td>The term "artificial intelligence" first appears in the Aug 1955 proposal; the workshop is held in 1956</td></tr>
<tr><td><b>1958</b></td><td>Rosenblatt's <b>perceptron</b></td><td>A neural network that learns from examples</td></tr>
<tr><td>1966</td><td>ELIZA</td><td>Pattern-matching chatbot</td></tr>
<tr><td>1969</td><td>Minsky &amp; Papert, <i>Perceptrons</i></td><td>Single-layer perceptrons can't learn XOR</td></tr>
<tr><td><b>1973</b></td><td><b>Lighthill report</b> (UK)</td><td><b>Criticised</b> AI's unmet promises; UK funding cut → first AI winter (≈1974–80)</td></tr>
<tr><td>1970s–80s</td><td>Expert systems: MYCIN, <b>XCON</b></td><td>Rules boom in industry</td></tr>
<tr><td><b>1986</b></td><td>Rumelhart, Hinton &amp; Williams</td><td>Popularise <b>backpropagation</b></td></tr>
<tr><td>≈1987</td><td><b>LISP-machine market collapses</b></td><td>Second AI winter (≈1987–93)</td></tr>
<tr><td><b>1997</b></td><td><b>Deep Blue</b> beats Kasparov</td><td>Chess by brute-force <b>search</b> + hand-tuned evaluation, <b>not</b> deep learning or self-play</td></tr>
<tr><td><b>2012</b></td><td><b>AlexNet</b> wins ImageNet by a large margin</td><td>Starts the modern <b>deep-learning boom</b></td></tr>
<tr><td><b>2017</b></td><td>"Attention Is All You Need"</td><td>Introduces the <b>transformer</b>, the basis of LLMs</td></tr></table>
<div class="ex" data-t="ordering milestones">
<p>R Turing (1950) → P perceptron (1958) → Q Lighthill (1973) → U backprop (1986) → T Deep Blue (1997) → S transformer (2017). Answer: <b>R, P, Q, U, T, S</b>.</p>
<p>Also: Dartmouth → Lighthill report → XCON in use → LISP-machine collapse.</p>
</div>
<p class="tip">An LLM is <b>more likely to hallucinate</b> when asked for a <b>rare detail</b> (an exact quote from page 212 of an obscure book) than about a common, well-documented fact, because it has seen little or no text about it.</p>`},

/* 3 */ { h: "4. Types of AI", html: `
<p>AI is classified through two different "lenses".</p>

<h4>Lens 1: by capability (how broad is it?)</h4>
<table><tr><th>Type</th><th>Meaning</th><th>Exists?</th></tr>
<tr><td><b>ANI</b>, Narrow AI</td><td>Good at <b>one task</b> or a narrow range</td><td><b>Yes: all AI today</b></td></tr>
<tr><td><b>AGI</b>, General AI</td><td>Human-level ability across <b>any</b> intellectual task</td><td>No, hypothetical</td></tr>
<tr><td><b>ASI</b>, Superintelligence</td><td>Far beyond humans in every way</td><td>No, speculative</td></tr></table>
<p>The mainstream view: <b>every AI system today is narrow</b>. An LLM chatbot like ChatGPT is classed as <b>narrow, though this is debated</b> and there's no agreed test that settles it.</p>
<p>A 2024 survey of 2,778 AI researchers (Grace et al.) gave a combined <b>50% chance</b> that machines could outperform humans at <b>every task by 2047</b>, with <b>very wide disagreement</b> between individuals.</p>

<h4>Lens 2: by functionality (how does it use memory/minds?)</h4>
<table><tr><th>Type</th><th>Meaning</th><th>Example</th><th>Exists?</th></tr>
<tr><td><b>Reactive machine</b></td><td>Responds to the <b>current input only</b>, no memory of the past</td><td>Motion-sensor light; <b>Deep Blue</b> (chose moves from the current board); a spam filter judging each email on its own</td><td>Yes</td></tr>
<tr><td><b>Limited memory</b></td><td>Uses <b>recent past</b> data</td><td>A self-driving car tracking nearby cars' speed and direction over the last few seconds</td><td>Yes</td></tr>
<tr><td><b>Theory of mind</b></td><td>Truly understands others' beliefs and feelings</td><td>—</td><td><b>No</b></td></tr>
<tr><td><b>Self-aware</b></td><td>Has its own consciousness</td><td>—</td><td><b>No</b></td></tr></table>
<p>This functionality scheme is a <b>popular teaching framework</b>, <b>not</b> a formal scientific standard agreed by researchers.</p>
<div class="ex" data-t="using both lenses">
<ul><li>Deep Blue → capability <b>narrow</b>, functionality <b>reactive</b>.</li><li>A spam filter (trained on past emails, but judging each new email by itself) → <b>narrow · reactive</b>. Training on past data doesn't make it "limited memory"; it doesn't remember recent inputs while deciding.</li></ul>
</div>
<p>Hypothetical categories (not built yet): <b>AGI, ASI, theory-of-mind AI</b>.</p>
<p>Self-driving cars detect pedestrians in live video with <b>CNNs</b> (convolutional neural networks).</p>`},

/* 4 */ { h: "5. Ethics & risks", html: `
<h4>Bias</h4>
<p>AI bias usually comes from <b>the data</b> and from <b>the goals people set</b>, not from the computer being "prejudiced". It can enter at <b>any stage</b> of the life cycle, not only through training data:</p>
<ul>
<li><b>Problem definition</b>: a hospital algorithm predicted patients' future <b>healthcare costs</b> as a stand-in for how <b>sick</b> they were. Groups who historically received less care cost less, so they looked "healthier". The bias entered when choosing <b>what to predict</b>.</li>
<li><b>Data</b>: a welfare-fraud model trained on past investigations that targeted some neighbourhoods far more → <b>bias</b>.</li>
<li><b>Deployment / goals</b>: a recommender ranks by a goal the company chose (e.g. predicted watch time), which may differ from what's best for the viewer.</li>
</ul>

<h4>Accountability and transparency</h4>
<p>If officials can't explain why a claim was flagged, that's an <b>accountability and transparency</b> problem. When AI causes harm, the <b>people and organisations</b> that built, deployed or used it are responsible, <b>not</b> the AI system itself.</p>

<h4>Human in the loop</h4>
<p>A person <b>reviews or approves important AI outputs</b> and stays <b>accountable</b> for the final decision. Good design choices: <b>record the decision whenever a person overrides the AI</b>, and <b>name one role that is accountable</b> for the final decision.</p>

<h4>Privacy</h4>
<ul>
<li><b>Data minimisation</b>: collect only what's needed. E.g. a library suggestion system using <b>only genres borrowed in the last year, with the reader's consent</b>.</li>
<li><b>Purpose limitation</b>: use data only for the purpose it was collected for.</li>
</ul>

<h4>The EU AI Act</h4>
<p>The world's first broad AI law. It sorts AI by <b>risk level</b>:</p>
<table><tr><th>Tier</th><th>Rule</th><th>Examples</th></tr>
<tr><td><b>Unacceptable</b></td><td><b>Banned</b></td><td>Social scoring; <b>emotion recognition in schools</b> or workplaces (e.g. cameras checking whether pupils pay attention)</td></tr>
<tr><td><b>High</b></td><td>Strict requirements (risk management, human oversight, documentation)</td><td><b>CV screening</b> that auto-rejects applicants; <b>credit scoring</b> for loans; <b>exam scoring</b> that decides access to education</td></tr>
<tr><td><b>Limited</b> (transparency)</td><td>Must disclose</td><td>Telling people they're talking to a <b>chatbot</b>; labelling deepfakes</td></tr>
<tr><td><b>Minimal</b></td><td>No specific new obligations</td><td><b>Spam filters</b>, video-game AI</td></tr></table>
<p><b>Timeline</b>: it entered into force on <b>1 August 2024</b>, but obligations apply <b>in stages</b>, not all at once: bans on unacceptable-risk practices from February 2025; rules for <b>general-purpose AI model</b> providers from August 2025; most other obligations, including <b>transparency duties</b>, from August 2026. So by November 2026: <b>bans, GPAI rules and transparency duties</b> already apply.</p>
<p>The <b>OECD AI Principles</b> and the <b>UNESCO Recommendation on the Ethics of AI</b> are <b>non-binding</b>: they guide governments but can't directly fine companies.</p>`},

/* 5 */ { h: "6. Myths & limitations", html: `
<h4>Hallucination</h4>
<p>A <b>hallucination</b> is when an AI produces text that <b>sounds right but is false or invented</b>. It is <b>not</b> deliberate lying: the model has no intention to deceive; it's predicting plausible-sounding words.</p>

<h4>Misconceptions vs real limitations</h4>
<table><tr><th>Misconception (false belief)</th><th>Reality</th></tr>
<tr><td>"AI is always objective, because computers have no opinions."</td><td>AI reflects its data and the goals people chose.</td></tr>
<tr><td>"More data always fixes a biased model."</td><td>More of the same biased data keeps the bias; you need better, more representative data and checks.</td></tr>
<tr><td>"AI will take all our jobs."</td><td>It changes and automates tasks; it doesn't simply replace every job.</td></tr>
<tr><td>"Bias can only come from training data."</td><td>Also from problem definition, labels, goals and how it's deployed.</td></tr></table>
<p>Real limitations: hallucination, needing lots of data, being hard to explain, brittleness on unfamiliar inputs, and inheriting bias.</p>
<p><b>Responsible AI</b> practices include addressing bias in training data and <b>testing models</b> so they operate safely and reliably.</p>`},

/* 6 */ { h: "7. Putting it together (mixed questions)", html: `
<ul>
<li>In <b>minimax</b>, the MIN player picks the <b>smallest</b> score (MAX picks the largest).</li>
<li><b>Networking</b> matters for AI because it lets devices exchange data and communicate with other systems.</li>
<li>A streaming recommender ranks by a <b>company-chosen goal</b> (e.g. watch time), which may differ from what's best for you.</li>
<li>Legal responsibility for AI harm lies with <b>people and organisations</b>, not the AI.</li>
<li>Hallucination ≠ deliberate lying.</li>
</ul>
<div class="ex" data-t="reproducing an old result">
<p>An old receipt for 3 units points to price snapshot <b>v1</b> (12 per unit); the current v2 price is 9. To reproduce the receipt, use v1: 3 × 12 = <b>36</b>. A new purchase uses v2: 3 × 9 = <b>27</b>. (Keeping versioned snapshots makes old results reproducible.)</p>
</div>`}
  ],

  traps: [
    "A calculator is not AI: input → output alone isn't intelligence. AI 'infers' how to produce outputs.",
    "Most AI is software with no body.",
    "AI effect: once it works and is ordinary, people stop calling it AI.",
    "All AI today is narrow (ANI). AGI, ASI and theory-of-mind AI are hypothetical.",
    "Deep Blue (1997) = search + hand-tuned evaluation, NOT deep learning or self-play. Narrow · reactive.",
    "The Lighthill report (1973) CRITICISED AI and led to funding cuts.",
    "'Artificial intelligence' first appeared in the 1955 Dartmouth proposal; the workshop was 1956.",
    "AlexNet 2012 started the deep-learning boom; the transformer came in 2017.",
    "The functionality types (reactive, limited memory, …) are a teaching framework, not a formal standard.",
    "Bias can enter at any stage — including choosing what to predict — not only from data.",
    "Spam filters and game AI are MINIMAL risk under the EU AI Act, not banned.",
    "The EU AI Act entered into force 1 Aug 2024 but its obligations apply in stages.",
    "OECD and UNESCO principles are non-binding.",
    "Hallucination is not deliberate lying. More data does not automatically fix bias.",
    "People and organisations — not the AI — are responsible for AI harm."
  ],

  glossary: [["Artificial intelligence","Systems doing tasks that normally need human intelligence"],["Infer","Work out outputs from input (OECD key word)"],["AI effect","Solved problems stop being called AI"],["ANI","Narrow AI — one task (all AI today)"],["AGI","Human-level general AI (hypothetical)"],["ASI","Superintelligence (speculative)"],["Reactive machine","Responds to current input, no memory"],["Limited memory","Uses recent past data"],["Theory-of-mind AI","Understands others' minds (doesn't exist)"],["Turing test","Can a machine's replies pass as human?"],["Dartmouth workshop","1956 event that named the field"],["Lighthill report","1973 UK report criticising AI"],["AI winter","Period of sharply reduced AI funding"],["Deep Blue","IBM chess computer, beat Kasparov 1997"],["AlexNet","2012 network that launched the DL boom"],["Transformer","2017 attention architecture behind LLMs"],["Bias","Systematic unfairness from data, goals or design"],["Human in the loop","A person reviews and stays accountable"],["Data minimisation","Collect only what's needed"],["Purpose limitation","Use data only for its stated purpose"],["EU AI Act","EU law regulating AI by risk level"],["Hallucination","Confident but false AI output"],["Responsible AI","Tackling bias, testing for safety and reliability"]]
};
