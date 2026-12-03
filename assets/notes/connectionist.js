/* Module 7 · Connectionist AI & Machine Learning — beginner-first notes. Section order must match the module's themes in data/meta.js. */
window.NOTES = window.NOTES || {};
window.NOTES.connectionist = {
  icon: "🧠",
  tagline: "AI that learns from examples: artificial neurons, neural networks, training, and LLMs.",
  sections: [

/* 0 */ { h: "1. The idea", html: `
<p><b>Connectionist AI</b> builds intelligence from <b>many simple connected units</b> (artificial neurons) that <b>learn patterns from examples</b>, instead of following rules written by people. It's inspired by the brain, which recognises faces, voices and handwriting using billions of <b>simple units working in parallel</b>.</p>

<h4>Symbolic vs connectionist in one line</h4>
<p>In <b>symbolic AI people write the rules</b>; in <b>connectionist AI the system learns weights from examples</b>. A connectionist system's knowledge lives <b>in the weights of its connections</b> (numbers), <b>not</b> in readable IF-THEN rules.</p>
<div class="ex" data-t="symbolic or machine learning?">
<ul><li>A spam filter trained on 1 million emails → <b>machine learning</b>.</li>
<li><code>IF temp &gt; 38 °C THEN fever</code> → <b>symbolic</b> (a hand-written rule).</li>
<li>Face unlock → <b>machine learning</b>.</li>
<li>"If a book is 14 days overdue, send a reminder" → a hand-written rule, <b>not</b> machine learning.</li>
<li>A river-crossing solver using BFS → <b>symbolic</b>: a person describes states, actions and rules, and the algorithm searches; nothing is learned.</li></ul>
</div>
<p>A trained model can be thought of as <b>a rule chosen by a training process</b> rather than written by a person.</p>

<h4>AI ⊃ Machine learning ⊃ Deep learning</h4>
<pre>┌ Artificial Intelligence (any technique that makes machines act smart) ┐
│   ┌ Machine Learning (learns from data) ┐                           │
│   │   ┌ Deep Learning (neural nets with many layers) ┐              │
└───┴───┴──────────────────────────────────────────────┴──────────────┘</pre>
<p><b>DL is part of ML, which is part of AI.</b> ML is one approach <i>within</i> AI, so not every AI system uses ML (symbolic AI doesn't), and "AI is a subset of ML" is backwards. The "deep" in deep learning means <b>many layers</b>, not deep understanding.</p>

<h4>Why use machine learning?</h4>
<p>Advantages over hand-written rules: it can <b>learn patterns too complex to write by hand</b> (what does a "7" look like in every handwriting?), and it can be <b>retrained when the data changes</b>.</p>
<p>Limitations of deep learning: it usually needs <b>a lot of data</b>; it's <b>hard to explain</b> why it gave a particular answer; and it can <b>inherit bias from its training data</b>. A model trained on biased data can give biased answers.</p>

<h4>Data problems you'll see in questions</h4>
<ul>
<li><b>Class imbalance</b>: Teachable Machine trained with 60 "thumbs up", only <b>10</b> "thumbs down", 60 "nothing". Thumbs-down has far fewer, less varied examples, so the model learned less about it and uncertain inputs get pushed toward a better-represented class. Fix: <b>add more varied thumbs-down examples</b>.</li>
<li><b>Cold start</b>: a brand-new film has no ratings, so <b>collaborative filtering</b> (which compares users' ratings) can't recommend it. Fix: use the film's <b>features</b> (genre, actors, length), i.e. content-based recommendation.</li>
<li><b>Fraud detection</b>: an <b>autoencoder</b> learns normal spending patterns; transactions that it can't reconstruct well <b>deviate from normal</b> and get flagged.</li>
</ul>`},

/* 1 */ { h: "2. Kinds of learning", html: `
<h4>The vocabulary first</h4>
<ul>
<li><b>Features</b>: the <b>input variables</b> the model uses (house size, number of rooms, words in an email).</li>
<li><b>Label</b>: the <b>correct answer</b> attached to an example ("spam", the actual selling price, whether the reader actually enjoyed the book). Features are <b>not</b> the labels.</li>
<li><b>Model</b>: what the computer learned. In a word-score spam filter, the model is <b>the table of word scores</b>.</li>
<li><b>Training</b>: running a learning algorithm on data to <b>build/update</b> the model (changes the weights).</li>
<li><b>Inference</b>: <b>using</b> the trained model on new input to make a prediction. A single prediction normally does <b>not</b> change the weights.</li>
</ul>
<div class="ex" data-t="training or inference?">
<ul><li>Running a learning algorithm on 30,000 labelled banana photos → <b>training</b>.</li><li>Updating the spam model overnight from last week's "Report spam" clicks → <b>training</b>.</li><li>Your phone labelling one new email as spam → <b>inference</b>.</li></ul>
</div>

<h4>The three main types</h4>
<table><tr><th>Type</th><th>Data</th><th>Goal</th><th>Examples</th></tr>
<tr><td><b>Supervised</b></td><td>Examples <b>with labels</b></td><td>Predict the label for new examples</td><td>Spam vs not spam from 5,000 marked emails; house prices</td></tr>
<tr><td><b>Unsupervised</b></td><td><b>No labels</b></td><td>Find structure/groups (<b>clustering</b>)</td><td>Grouping photos by look; grouping listeners or library readers by similar habits</td></tr>
<tr><td><b>Reinforcement</b></td><td>Rewards/penalties from <b>trial and error</b></td><td>Learn the best actions</td><td>A robot rewarded for delivering faster; game-playing agents</td></tr></table>
<p>In unsupervised learning there are no labels, but <b>people still choose the data and decide what the discovered groups mean</b>.</p>

<h4>Classification vs regression (both supervised)</h4>
<ul>
<li><b>Classification</b> predicts a <b>category</b>: spam / not spam, which digit 0–9.</li>
<li><b>Regression</b> predicts a <b>number</b> (continuous value): a house's selling price → <b>supervised regression</b>.</li>
</ul>
<p>"Classification predicts numbers and regression predicts categories" is backwards.</p>
<p><b>Online learning</b>: the model updates as new labelled examples arrive, often one at a time. <b>RLHF</b> (reinforcement learning from human feedback): people <b>rank several answers</b> to the same prompt and the chatbot is trained toward the preferred ones.</p>

<h4>Be the spam filter</h4>
<div class="ex">
<p>Weights: "free" +2, "urgent" +2, "meeting" −2, "invoice" 0, 3+ links +1. Score ≥ 2 → spam. Email (no links): "<b>FREE</b> upgrade for your <b>meeting</b> room – <b>URGENT</b>". Score = 2 − 2 + 2 = <b>2 → spam</b>.</p>
<p>That's also why a genuine message like "<b>Free</b> tea tasting on Friday" might be labelled scam: it <b>shares words</b> with scam training examples.</p>
</div>

<h4>Measuring a classifier: the confusion matrix</h4>
<table><tr><th></th><th>Really positive</th><th>Really negative</th></tr>
<tr><td><b>Predicted positive</b></td><td><b>TP</b> (true positive)</td><td><b>FP</b> (false positive: false alarm)</td></tr>
<tr><td><b>Predicted negative</b></td><td><b>FN</b> (false negative: missed it)</td><td><b>TN</b> (true negative)</td></tr></table>
<p>Predicting "negative" for something actually positive is a <b>false negative</b> (not a false positive).</p>
<ul>
<li><b>Accuracy</b> = (TP + TN) ÷ total: how often it's right overall.</li>
<li><b>Precision</b> = TP ÷ (TP + FP): of everything it <b>flagged</b>, how much was really positive?</li>
<li><b>Recall</b> = TP ÷ (TP + FN): of everything <b>really positive</b>, how much did it catch?</li>
<li><b>F1-score</b> balances precision and recall. It's useful when classes are uneven (rare fraud).</li>
</ul>
<div class="ex" data-t="computing the metrics">
<p>TP 40, FP 5, FN 10, TN 45 (100 emails). Accuracy = 85/100 = <b>85%</b>. Recall = 40/50 = <b>80%</b>. Precision = 40/45 ≈ 89%.</p>
<p>A filter flags 40 emails; 30 are really spam → precision = 30/40 = <b>75%</b>.</p>
</div>
<p>Disease screening → keep <b>recall</b> high (missing a sick patient is the worst error).</p>
<p><b>Averages hide groups.</b> Recall 90% for one group and 50% for another can average 70%. An average of 70% does <b>not</b> mean everyone gets ~70%. The responsible step: <b>investigate the gap before deployment</b>.</p>
<p class="tip">One biology fact sits here: the brain learns with <b>local synaptic plasticity</b> (connections strengthen locally), while most artificial networks learn with <b>backpropagation</b>.</p>`},

/* 2 */ { h: "3. The artificial neuron", html: `
<p>An artificial neuron is a tiny calculator loosely inspired by a brain cell. It is <b>not</b> an accurate copy of a real neuron's chemistry.</p>
<table><tr><th>Biological neuron</th><th>Artificial neuron</th></tr>
<tr><td>Dendrites receive signals (carry them <b>into</b> the cell)</td><td>Inputs x₁, x₂, …</td></tr>
<tr><td><b>Synapses</b> (connection strength)</td><td><b>Weighted links</b> (weights w)</td></tr>
<tr><td><b>Soma</b> (cell body) adds up signals</td><td><b>Weighted sum + bias</b></td></tr>
<tr><td>All-or-none firing</td><td>Inspires the <b>activation function</b></td></tr>
<tr><td>Axon carries the signal <b>away</b></td><td>Output</td></tr></table>

<h4>The recipe (memorise this)</h4>
<ol>
<li>Multiply each input by its <b>weight</b>.</li>
<li>Add them up, then add the <b>bias</b>: <b>z = w₁x₁ + w₂x₂ + … + b</b>.</li>
<li>Pass z through an <b>activation function</b> to get the output.</li>
</ol>
<ul>
<li><b>Weights</b> say how much each input matters. A <b>positive</b> weight pushes towards firing; a <b>negative</b> weight makes the sum <b>smaller</b> as its input grows, pushing towards <b>not</b> firing.</li>
<li><b>Bias</b> is a number <b>added</b> to the sum (it is <b>not</b> multiplied by an input). It <b>shifts how easily the neuron fires</b>, i.e. moves the point where the activation switches on. (This "bias" has nothing to do with unfair bias against people.)</li>
</ul>
<div class="ex" data-t="weighted sums">
<ul>
<li>x = (0.8, 0.5), w = (2.0, −1.0), b = −0.5 → 1.6 − 0.5 − 0.5 = <b>0.6</b>.</li>
<li>x = (3, 1), w = (0.2, −0.5), b = 0.4 → 0.6 − 0.5 + 0.4 = <b>0.5</b>.</li>
<li>x = (2, 3), w = (0.5, 0.2), b = 0.1 → 1.0 + 0.6 + 0.1 = <b>1.7</b> (so "2.7" is false).</li>
<li>Inputs 0.7 and 0.4, weights 1.5 and −2.0, bias −0.1 → 1.05 − 0.8 − 0.1 = <b>0.15</b> ≥ 0 → robot <b>moves forward</b>.</li>
</ul>
</div>

<h4>Activation functions</h4>
<table><tr><th>Name</th><th>Rule</th><th>Notes</th></tr>
<tr><td><b>Step</b></td><td>Output 1 if z &gt; 0, else 0 (check whether the rule says &gt; or ≥)</td><td>The original perceptron. With "&gt; 0", z exactly 0 gives <b>0</b>.</td></tr>
<tr><td><b>ReLU</b></td><td><b>max(0, z)</b>: negatives → 0, positives unchanged</td><td>ReLU(−0.8) = 0, ReLU(−3) = <b>0</b> (not −3), ReLU(2) = 2. Preferred in hidden layers: slope 1 for positive inputs, so the learning signal shrinks less across many layers.</td></tr>
<tr><td><b>Sigmoid</b></td><td>Squashes any number into a value <b>strictly between 0 and 1</b></td><td>Good for a probability of yes/no.</td></tr>
<tr><td><b>Softmax</b></td><td>Turns several scores into probabilities that add to 1</td><td>For choosing <b>one of many classes</b>, e.g. which digit 0–9.</td></tr></table>
<div class="ex" data-t="full neurons by hand">
<p><b>Sunny neuron</b>: weight +2, bias −1, sunny = 1 → z = 2 − 1 = 1 &gt; 0 → output <b>1</b>.</p>
<p><b>Recharge neuron</b>: battery low (1) × 0.8 + mid-task (1) × −0.3 + charger (0) × 0.5 − 0.4 = 0.8 − 0.3 − 0.4 = <b>0.1</b> &gt; 0 → output <b>1</b> (go recharge).</p>
<p><b>ReLU neuron</b>: inputs [1, 3], weights [0.5, −0.5], bias 0.2 → 0.5 − 1.5 + 0.2 = −0.8 → ReLU → <b>0</b>.</p>
</div>

<h4>Why we need activation functions (non-linearity)</h4>
<p>Without them, every layer is just "multiply and add" (Wx + b). A stack of such layers collapses into <b>one single linear (affine) step</b>, so adding layers gains nothing and the network can only draw <b>straight</b> boundaries. The activation function <b>introduces non-linearity</b> (bends and curves) so the network can represent complex patterns.</p>

<h4>The perceptron and its limit: XOR</h4>
<ul>
<li><b>McCulloch &amp; Pitts (1943)</b> showed simple artificial neurons could compute logical functions.</li>
<li><b>Rosenblatt's Perceptron</b> (1958) showed a network of artificial neurons could <b>learn</b> to sort patterns from examples.</li>
</ul>
<div class="ex" data-t="perceptrons as logic gates">
<p>Fires if count ≥ 0. Weights 1 and 1, bias −1.5: inputs (1,1) → 0.5 fires; (1,0) → −0.5 doesn't. So it fires <b>only when both inputs are 1</b> = AND.</p>
<p>Weights 2 and −1, bias −0.5, both inputs 1 → 2 − 1 − 0.5 = <b>0.5</b> → fires.</p>
</div>
<p>A single neuron can only draw <b>one straight dividing line</b>. <b>XOR</b> ("light on only when <b>exactly one</b> door is open") can't be separated by one line: the "on" cases (0,1) and (1,0) sit on opposite corners. <b>Minsky &amp; Papert's 1969 book <i>Perceptrons</i></b> showed a single-layer perceptron <b>can't learn XOR</b>. The fix: add a <b>hidden layer</b>, since a network with hidden neurons can learn rules a single perceptron can't.</p>

<h4>Small network by hand</h4>
<div class="ex">
<p>h₁ = ReLU(x₁ − x₂), h₂ = ReLU(0.5x₁ + x₂ − 1), Y = 2h₁ + h₂ − 0.5, with x₁ = 2, x₂ = 1:</p>
<p>h₁ = ReLU(1) = 1. h₂ = ReLU(1 + 1 − 1) = 1. Y = 2 + 1 − 0.5 = <b>2.5</b>.</p>
</div>
<p class="tip">Also in this theme: with 95 negatives and 5 positives, always predicting "negative" gets <b>95% accuracy but 0% recall</b>. A model can score high on training data but poorly on new data. A <b>positive forecast bias</b> means forecasts are on average too <b>high</b>, not too low. Next-token "spinner": probabilities mat 0.41, floor 0.17, sofa 0.12 laid end to end give ranges 0–0.41, 0.41–0.58, 0.58–0.70, so a random number <b>0.62</b> picks <b>sofa</b>.</p>`},

/* 3 */ { h: "4. Neural networks", html: `
<p>A <b>neural network</b> connects many neurons in <b>layers</b>:</p>
<pre>input layer      hidden layer(s)      output layer
  x₁ ─┐  ┌─ h₁ ─┐
      ├──┼─ h₂ ─┼──  ŷ   (prediction)
  x₂ ─┘  └─ h₃ ─┘</pre>
<ul>
<li><b>Input layer</b>: receives the raw data/features, <b>one node per input feature</b>. It does <b>not</b> make the final prediction.</li>
<li><b>Hidden layers</b>: compute intermediate features. Their values are <b>not</b> the raw data.</li>
<li><b>Output layer</b>: gives the final prediction.</li>
<li>A network with <b>several hidden layers</b> is a <b>deep neural network</b>.</li>
<li><b>Feedforward</b>: information flows in <b>one direction</b>, input → output (no memory loop).</li>
</ul>
<p>Image inputs: a 28 × 28 greyscale image = 28 × 28 = <b>784</b> input values (colour RGB would be × 3 = 2,352).</p>

<h4>Counting weights and parameters</h4>
<p>In a <b>fully connected</b> (dense) layer, every neuron links to every neuron in the next layer. <b>Weights</b> between two layers = (size of first) × (size of second). <b>Biases</b> = one per neuron in the receiving layer. <b>Parameters</b> = weights + biases.</p>
<div class="ex" data-t="counting">
<ul>
<li>2 inputs → 3 hidden → 1 output. Weights: 2×3 + 3×1 = <b>9</b>. Plus biases 3 + 1 = 4 → <b>13 parameters</b> (so "9 parameters" is false).</li>
<li>Dense layer, 3 inputs, 4 neurons: 12 weights + 4 biases = <b>16</b>.</li>
<li>Dense layer, 4 inputs, 2 neurons: 8 + 2 = <b>10</b>.</li>
<li>4–6–2 network: (4×6 + 6) + (6×2 + 2) = 30 + 14 = <b>44</b>.</li>
<li>4–5–3 network: input→hidden connections = 4 × 5 = <b>20</b>.</li>
</ul>
<p>One neuron, weights [2, −1, 0.5], inputs [1, 4, 6], no bias: 2 − 4 + 3 = <b>1.0</b>.</p>
</div>

<h4>Architectures: which network for which data</h4>
<table><tr><th>Architecture</th><th>Idea</th><th>Best for</th></tr>
<tr><td><b>CNN</b> (convolutional)</td><td>Slides small <b>filters</b> across a grid to detect <b>local patterns</b> (edges, shapes)</td><td><b>Images and video</b></td></tr>
<tr><td><b>RNN</b> (recurrent)</td><td>Has a memory loop; processes sequences step by step</td><td>Sound/signals over time, speech</td></tr>
<tr><td><b>Transformer</b></td><td>Uses <b>attention</b> to look at a whole sequence at once</td><td><b>Language</b>; powers most modern LLMs like ChatGPT</td></tr>
<tr><td><b>GAN</b></td><td>Two competing networks: a <b>forger</b> makes fakes, a <b>detective</b> spots them</td><td>Generating realistic images</td></tr>
<tr><td><b>Autoencoder</b></td><td><b>Compresses</b> data to its essentials and reconstructs it</td><td>Anomaly detection, e.g. <b>credit-card fraud</b></td></tr>
<tr><td><b>SNN</b> (spiking)</td><td>Neurons send spikes over time, like <b>flashes of a flashlight in the dark</b></td><td>Brain-like, low-power hardware</td></tr></table>
<div class="ex" data-t="a convolution by hand">
<p>Filter [−1, 1] slides over [1, 4, 3, 6] one step at a time: (−1×1 + 1×4) = 3; (−4 + 3) = −1; (−3 + 6) = 3 → <b>[3, −1, 3]</b>. That's what a <b>CNN</b> does.</p>
</div>

<h4>Making a prediction: forward propagation</h4>
<p><b>Forward propagation</b> = sending the input through the layers to the output to make a guess. It only <b>calculates</b>; it does <b>not</b> change the weights. (Changing weights happens in training: next section.) <b>Biases</b> are extra values that shift the outputs so the network can fit data better.</p>

<h4>Big-picture facts</h4>
<ul>
<li><b>1986</b>: the popularisation of <b>backpropagation</b> made training networks with hidden layers practical.</li>
<li>Networks suit perception tasks: <b>recognising objects in labelled photos</b>, <b>speech to text</b> (RNNs and transformers help digital assistants).</li>
<li>Training big modern networks needs <b>huge compute and data</b>; the <b>quality and variety</b> of data affects performance.</li>
<li><b>Black box</b>: humans can't easily trace <i>why</i> a deep network made a decision. (It's hard, not easy.)</li>
<li><b>Bias from history</b>: if past hiring data reflects human prejudice, a hiring screener learns and can amplify it.</li>
</ul>`},

/* 4 */ { h: "5. How a network learns", html: `
<p>A new network starts with random weights and makes terrible guesses. Training improves the weights step by step. The learning loop is: <b>predict → measure the error → adjust → repeat</b>.</p>

<h4>One training cycle, in order</h4>
<ol>
<li><b>Forward propagation</b>: compute the prediction with the current weights.</li>
<li><b>Loss function</b>: measure how wrong it is (the difference between prediction and the true target). Big loss = very wrong.</li>
<li><b>Backpropagation</b>: work backwards to compute the <b>gradient</b> of the loss with respect to <b>each weight</b> (how much each weight is to blame and in which direction). Backprop is <b>not</b> the forward step.</li>
<li><b>Gradient descent</b>: nudge every weight a small step in the direction that <b>reduces</b> the loss.</li>
</ol>

<h4>Gradient descent: walking downhill in fog</h4>
<p>Imagine standing on a hillside in thick fog, trying to reach the valley (lowest loss). You feel the slope under your feet and take a step downhill. Repeat. The update rule:</p>
<pre>w_new = w − learning_rate × gradient</pre>
<p>The minus sign means "go against the slope", i.e. downhill.</p>
<div class="ex" data-t="gradient descent steps">
<ul>
<li>w = 0.5, gradient 2, learning rate 0.1 → 0.5 − 0.2 = <b>0.3</b>.</li>
<li>w = 0, slope −6, learning rate 0.25 → 0 − (0.25 × −6) = 0 + 1.5 = <b>1.5</b>.</li>
<li>w = 1, gradient −8, learning rate 0.1 → 1 + 0.8 = <b>1.8</b>.</li>
</ul>
<p>(Minus a negative = plus. A negative gradient means the loss falls as w increases, so w goes up.)</p>
</div>

<h4>The learning rate</h4>
<p>The <b>learning rate</b> controls <b>how big each step is</b>.</p>
<ul>
<li><b>Too large</b>: each step <b>overshoots</b> the lowest point; the loss jumps up and down and can <b>grow</b>; training becomes unstable.</li>
<li><b>Too small</b>: training is <b>extremely slow</b>, needing a huge number of tiny updates.</li>
</ul>
<div class="ex" data-t="diagnosing two runs">
<p>Minimising (w − 3)² from w = 0. Learning rate 0.25: loss 9 → 2.25 → 0.56 → 0.14 (good). Learning rate 1.1: loss 9 → 12.96 → 18.66 → 26.87: <b>the learning rate is too large</b>, so every step overshoots and the loss grows.</p>
<p>In TensorFlow Playground, changing the learning rate from 0.03 to 3 makes the loss jump and the boundary flicker for the same reason.</p>
</div>

<h4>TensorFlow Playground: the circle dataset</h4>
<p>Blue dots in a central disc, orange in a ring around it. With only inputs X1, X2 and <b>no hidden layers</b>, the network can only draw <b>one straight line</b>, so loss is stuck near 0.5. Fix: <b>add a hidden layer (e.g. 4 neurons)</b>, which can bend the boundary into a circle. (Alternatively, switching on X1² and X2² adds that knowledge by hand.)</p>

<h4>Why deep learning took off</h4>
<p><b>AlexNet</b> won ImageNet in <b>2012</b> by combining three ingredients: a <b>large labelled dataset</b>, <b>GPU computing power</b>, and <b>improved training algorithms</b>.</p>
<p>Big Data's 5 Vs: <b>Volume, Velocity, Variety, Veracity</b> (how trustworthy is the data?), <b>Value</b>.</p>`},

/* 5 */ { h: "6. Data, testing & overfitting", html: `
<h4>Three splits of the data</h4>
<table><tr><th>Set</th><th>Used for</th><th>Analogy</th></tr>
<tr><td><b>Training set</b></td><td>Fitting the weights</td><td>Homework problems you study from</td></tr>
<tr><td><b>Validation set</b></td><td>Choosing settings (<b>hyperparameters</b>, like the number of hidden layers) and spotting overfitting early</td><td>Practice tests</td></tr>
<tr><td><b>Test set</b></td><td><b>Locked away until the very end</b>: an honest final score on data the model has never seen</td><td>The real exam</td></tr></table>
<p>The test set must <b>never</b> be used to adjust weights or choose hidden layers; otherwise its score is no longer honest. For <b>time series</b> (forecasting), don't shuffle randomly before splitting: train on the past and test on the future.</p>

<h4>Overfitting vs underfitting</h4>
<ul>
<li><b>Overfitting</b>: the model <b>memorises the training data, including its random noise</b>, and fails on new data. Like a student who memorised last year's answers but can't solve a new question. Signs: <b>training score much better than test score</b>; training loss keeps falling while validation/test loss <b>rises</b>.</li>
<li><b>Underfitting</b>: the model is <b>too simple</b> to learn the patterns: poor on <b>both</b> training and validation. (Overfitting is not "too simple"; that's underfitting.)</li>
</ul>
<div class="ex" data-t="diagnosing">
<ul>
<li>Training loss 0.05, test loss 0.60 → <b>overfitting</b>. Fix: more data, a simpler model, or <b>stop training earlier</b>.</li>
<li>99% training accuracy, 62% test → overfitting.</li>
<li>Models P (99% / 61%), Q (64% / 62%), R (91% / 89%): <b>P</b> shows the clearest overfitting; Q is underfitting; R generalises well.</li>
<li>Cross-entropy stuck around 0.90 on <b>both</b> train and validation while a reference model reaches 0.55 → <b>underfitting</b>.</li>
</ul>
</div>
<p><b>Generalisation</b> = performing well on <b>new, unseen</b> data. A model with 100% training accuracy or very low training loss is <b>not</b> guaranteed to work on new data.</p>

<h4>Data quality and distribution shift</h4>
<ul>
<li><b>"Garbage in, garbage out"</b>: a model learns whatever its data shows, including the mistakes.</li>
<li><b>Distribution shift</b>: a tool that reads scans well at one hospital isn't guaranteed to work at another (different machines, patients). A dog-breed classifier trained on studio photos performs poorly on blurry night-time phone photos. That is <b>brittleness</b> under distribution shift.</li>
<li><b>Disaggregated evaluation</b>: in <b>Gender Shades</b>, overall accuracy hid large errors for darker-skinned women. Testing on a <b>balanced test set</b> and <b>reporting results per group</b> would have revealed it.</li>
</ul>
<p class="tip">Bonus: in a behaviour-based robot, <b>Layer 0 (avoid obstacles)</b> always checks first, so it stays safe even if higher layers fail.</p>`},

/* 6 */ { h: "7. Generative AI & LLMs", html: `
<p><b>Generative AI</b> <b>creates new content</b>: text, images, music, code. Examples: a tool that drafts a polite email from three bullet points; one that composes music from "calm rainy day"; one that creates a picture from a written description.</p>
<ul>
<li>Generative AI is a <b>part</b> of AI/ML, not another name for ML.</li>
<li>Most everyday AI (recommendations, spam filters, fraud detection) is <b>not</b> generative; it classifies or predicts.</li>
<li>Not all generative AI has always used deep learning (early systems used rules and statistics).</li>
</ul>

<h4>How a large language model (LLM) writes</h4>
<p>An LLM is a big <b>transformer</b> trained to <b>predict the next token</b>. A <b>token</b> is a chunk of text, roughly <b>¾ of an English word</b>.</p>
<ol><li>Look at all the text so far.</li><li>Compute a probability for every possible next token.</li><li>Pick one (usually by weighted random choice).</li><li><b>Add it to the text</b> and repeat.</li></ol>
<p>So it writes <b>one token at a time</b>. A 300-word answer ≈ 300 ÷ 0.75 = <b>about 400</b> next-token steps.</p>
<p><b>Temperature</b> controls randomness: at <b>low temperature</b> the most likely tokens are picked even more often, so output is more <b>predictable</b>; high temperature is more varied.</p>
<p><b>Pre-training</b> uses huge amounts of text where the "label" is simply the next word already in the text, so people do <b>not</b> need to label each sentence. Later, <b>RLHF</b> uses human rankings to make answers more helpful.</p>

<h4>Hallucinations</h4>
<p>An LLM can write a fluent, well-structured essay yet <b>confidently state false facts</b>. Why? It <b>predicts likely next words from training patterns</b>, rather than truly understanding or checking facts about the real world. Generative AI is <b>not</b> always correct or trustworthy, so verify important claims.</p>

<h4>Combining techniques</h4>
<p>A navigation app combines <b>search</b> through the road network (to find a fast route) with <b>machine learning</b> that predicts travel times from past and live traffic. In machine learning, <b>labelled data</b> means examples that come with the correct answer.</p>`},

/* 7 */ { h: "8. Putting it together (mixed questions)", html: `
<h4>Accuracy can lie</h4>
<p>A bottle-defect detector that's 98% accurate when 2% of bottles are defective may be <b>useless</b>: always saying "fine" also scores 98% while finding zero defects. Check <b>recall</b> for the rare class.</p>
<div class="ex" data-t="precision">
<p>TP 8, FN 2, FP 4, TN 86. Precision = 8 ÷ (8 + 4) = <b>66.7%</b>. (Recall = 8 ÷ 10 = 80%.)</p>
</div>

<h4>Forecasting maths</h4>
<div class="ex" data-t="MAE">
<p>Actual [10, 20, 30], forecast [12, 18, 33]. Errors 2, 2, 3. Mean absolute error = 7 ÷ 3 = <b>2.33</b>.</p>
</div>
<div class="ex" data-t="pinball loss">
<p>P90 forecast (τ = 0.9) of 110, actual 100: the forecast was too high by 10. Over-forecast penalty = (1 − τ) × 10 = 0.1 × 10 = <b>1</b>. (Under-forecasts are penalised τ × error.)</p>
</div>
<div class="ex" data-t="interval coverage">
<p>Demand [31, 34, 38, 42, 48]. Interval [30, 43] covers 31, 34, 38, 42 → 4/5, width 13. Interval [33, 49] covers 34, 38, 42, 48 → 4/5, width 16. <b>Both cover 4/5; the first is narrower (13).</b></p>
</div>
<div class="ex" data-t="sensor fusion">
<p>Radar 50.0 m (σ 0.5) and camera 52.0 m (σ 2.0). Weight each by 1/σ²: radar 1/0.25 = 4, camera 1/4 = 0.25. Fused = (4×50 + 0.25×52) ÷ 4.25 = 213 ÷ 4.25 ≈ <b>50.12 m</b>, close to the more precise sensor.</p>
</div>

<h4>Other quick facts</h4>
<ul>
<li><b>Collaborative filtering</b> uses users' ratings, <b>not</b> item descriptions (that's content-based).</li>
<li>5 Vs of Big Data: <b>Volume, Velocity, Variety, Veracity, Value</b>.</li>
<li>SAE levels 0–2: the human <b>must</b> watch the road; the car does not drive itself.</li>
<li><b>Data parallelism</b>: each chip holds a <b>full copy</b> of the weights and processes different data (it's model parallelism that slices the weights).</li>
<li><b>Encapsulation</b> (networking): each layer adds its own header to the data from the layer above. <b>Abstraction</b> means a layer does <b>not</b> need to know exactly how the layer below works.</li>
<li>Route A–B–G costs 2 + 3 = <b>5</b>; A–C–G costs 4 + 2 = 6 → A–B–G is cheaper.</li>
<li>z for x = (3, 1), w = (0.2, −0.5), b = 0.4 → <b>0.5</b>.</li>
<li>One <b>epoch</b> = one full pass through <b>all</b> the training data (not one update from one example).</li>
<li>Organised data in the real world: a <b>labelled filing cabinet</b>.</li>
</ul>`}
  ],

  traps: [
    "Knowledge in a neural network lives in its WEIGHTS, not in readable IF-THEN rules.",
    "DL ⊂ ML ⊂ AI. AI is NOT a subset of ML, and not every AI uses ML.",
    "'Deep' means many layers, not deep understanding.",
    "Features are the inputs; LABELS are the correct answers.",
    "Training changes weights; inference (making a prediction) does not.",
    "Classification → categories; regression → numbers.",
    "Unsupervised = no labels (clustering). Reinforcement = rewards from trial and error.",
    "Precision = TP/(TP+FP); recall = TP/(TP+FN). Screening a disease → keep recall high.",
    "High accuracy on imbalanced data can hide 0% recall. Averages can hide group gaps.",
    "z = Σ(w·x) + b. The bias is ADDED, not multiplied by an input.",
    "ReLU(negative) = 0. Sigmoid is strictly between 0 and 1. Softmax for one-of-many classes.",
    "Without activation functions, stacked layers collapse into one linear step.",
    "A single perceptron can't learn XOR (Minsky & Papert 1969) — add a hidden layer.",
    "Parameters = weights + biases. 2–3–1 has 9 weights but 13 parameters.",
    "Forward propagation predicts; backpropagation computes gradients; gradient descent updates.",
    "w_new = w − learning_rate × gradient. Too large a learning rate overshoots; too small is slow.",
    "Overfitting = great on training, poor on test. Underfitting = poor on both.",
    "Never use the test set for training or choosing hidden layers (use validation).",
    "CNN → images; RNN → sequences over time; Transformer → language; autoencoder → fraud; GAN → forger vs detective.",
    "LLMs generate one token at a time; pre-training needs no human labels; they can hallucinate.",
    "One epoch = one full pass over all the training data."
  ],

  glossary: [["Connectionist AI","Learns patterns with networks of simple units"],["Machine learning","Systems that learn from data"],["Deep learning","Neural networks with many layers"],["Feature","An input variable"],["Label","The correct answer for an example"],["Model","What the training process learned"],["Training","Fitting the model's weights to data"],["Inference","Using the trained model to predict"],["Supervised learning","Learning from labelled examples"],["Unsupervised learning","Finding structure without labels"],["Reinforcement learning","Learning from rewards by trial and error"],["Classification / regression","Predict a category / a number"],["Precision","TP ÷ (TP + FP)"],["Recall","TP ÷ (TP + FN)"],["F1-score","Balance of precision and recall"],["Neuron","Weighted sum + bias → activation"],["Weight","Strength of an input's influence"],["Bias (neuron)","Value added to shift when it fires"],["Activation function","Adds non-linearity (ReLU, sigmoid, softmax)"],["ReLU","max(0, z)"],["Sigmoid","Squashes to between 0 and 1"],["Softmax","Scores → probabilities summing to 1"],["Perceptron","Single-layer neuron model; can't do XOR"],["Hidden layer","Layer between input and output"],["Feedforward","Information flows input → output"],["CNN","Filters for local patterns in images"],["RNN","Sequence model with a memory loop"],["Transformer","Attention-based model behind LLMs"],["GAN","Forger vs detective networks"],["Autoencoder","Compress and reconstruct; spots anomalies"],["Loss","How wrong a prediction is"],["Backpropagation","Computes each weight's gradient"],["Gradient descent","Step weights downhill to reduce loss"],["Learning rate","Size of each update step"],["Epoch","One full pass over the training data"],["Overfitting","Memorises training data; fails on new data"],["Underfitting","Too simple; poor everywhere"],["Validation set","Data for choosing settings"],["Test set","Locked-away data for the final honest score"],["Distribution shift","New data differs from training data"],["Generative AI","Creates new content"],["LLM","Large language model predicting next tokens"],["Token","Chunk of text ≈ ¾ word"],["Temperature","Randomness of token choice"],["Hallucination","Confident but false output"]]
};
