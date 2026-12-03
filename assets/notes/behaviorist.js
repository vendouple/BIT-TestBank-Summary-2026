/* Module 8 · Behaviorist AI & Reinforcement Learning — beginner-first notes. Section order must match the module's themes in data/meta.js. */
window.NOTES = window.NOTES || {};
window.NOTES.behaviorist = {
  icon: "🎮",
  tagline: "AI that learns by doing: trying actions, getting rewards, and slowly working out a good strategy.",
  sections: [

/* 0 */ { h: "1. Behaviourism (the psychology)", html: `
<p>This module's AI is inspired by a school of psychology called <b>behaviourism</b>. Behaviourism studies <b>observable behaviour and how it responds to stimuli</b>, rather than what's going on inside the mind (thoughts, feelings).</p>
<ul>
<li>A <b>stimulus</b> is <b>something that triggers a response</b>: a bell, a smell, a treat.</li>
<li>A <b>response</b> is the behaviour that follows.</li>
</ul>

<h4>Two kinds of conditioning</h4>
<ul>
<li><b>Classical conditioning</b> (Pavlov's dogs): a bell is repeatedly paired with food until the bell alone makes the dog drool. Learning an <i>association</i> between two stimuli.</li>
<li><b>Operant conditioning</b> (Skinner): behaviour is shaped by its <b>consequences</b>. A dog sits, gets a treat, and sits more often after that → <b>operant conditioning</b>.</li>
</ul>
<p><b>Thorndike's Law of Effect</b>: <i>actions followed by satisfying consequences become more likely to be repeated</i> (and those followed by unpleasant ones less likely). This is the core idea behind reinforcement learning.</p>

<h4>From psychology to AI: reinforcement learning (RL)</h4>
<p>In <b>reinforcement learning</b> an <b>agent</b> learns by <b>interacting with an environment</b>: it tries actions, gets <b>rewards</b> (good) or <b>penalties</b> (bad), and gradually improves its decisions. Like training a pet with treats.</p>
<table><tr><th>Term</th><th>Meaning</th></tr>
<tr><td><b>Agent</b></td><td>The learner / decision-maker that observes and takes actions</td></tr>
<tr><td><b>Environment</b></td><td>The world or system the agent interacts with</td></tr>
<tr><td><b>Reward</b></td><td>A number that <b>measures and encourages desirable outcomes</b>. It can be positive <b>or</b> negative (not always negative)</td></tr>
<tr><td><b>Policy</b></td><td>The agent's complete <b>strategy</b> for choosing an action in each situation</td></tr></table>
<p>The agent tries to <b>maximise its total expected reward</b> over time, not just the next reward.</p>
<p class="tip">RL is <b>not</b> supervised learning. There's <b>no pre-labelled dataset</b> and <b>no teacher</b> telling it the correct action for each example; it only gets a reward signal after acting, and must figure out which actions led to it.</p>
<p>Real uses: <b>robots</b> learning movements through rewards and feedback; <b>recommendation systems</b> (YouTube, TikTok) using <b>watch time and skips</b> as feedback to rank what to show next.</p>`},

/* 1 */ { h: "2. The RL vocabulary", html: `
<p>Picture a robot vacuum cleaner. Here's every RL word applied to it:</p>
<table><tr><th>Term</th><th>Meaning</th><th>Robot vacuum</th></tr>
<tr><td><b>Agent</b></td><td>The learner that makes decisions</td><td>The robot's controller</td></tr>
<tr><td><b>Environment</b></td><td>Everything around the agent</td><td><b>The room and floor</b></td></tr>
<tr><td><b>State</b> (s)</td><td>The current situation</td><td>Its position, battery level, dirt here or not</td></tr>
<tr><td><b>Observation</b></td><td>What the sensors report about the state</td><td>The <b>dirt-sensor reading</b></td></tr>
<tr><td><b>Action</b> (a)</td><td>A choice the agent can make</td><td>Move left/right, suck, return to dock</td></tr>
<tr><td><b>Reward</b> (r)</td><td>A number the environment gives after each action</td><td>+1 per dirt patch cleaned, −1 per bump</td></tr>
<tr><td><b>Policy</b> (π)</td><td>Rule/strategy: which action in each state</td><td>"If dirt, suck; else explore"</td></tr>
<tr><td><b>Episode</b></td><td>One run from start to end</td><td>One cleaning session</td></tr>
<tr><td><b>Terminal state</b></td><td>Where the episode <b>ends</b></td><td>Reaching the exit, or crashing</td></tr></table>

<h4>The feedback loop</h4>
<p><b>Observe state → choose action → environment responds and changes state → receive reward/penalty → update policy</b>, and repeat. (Simple version: observe, choose, act, observe again.)</p>

<h4>Agents in general</h4>
<p>An <b>agent</b> is anything that <b>perceives its environment through sensors and acts on it through actuators</b> (motors, wheels, speakers). Describe an agent with <b>PEAS</b>: <b>P</b>erformance measure, <b>E</b>nvironment, <b>A</b>ctuators, <b>S</b>ensors.</p>
<ul>
<li>A <b>simple reflex agent</b> reacts only to what it sees <b>right now</b> (IF dirt THEN suck). It does <b>not</b> keep a memory of past perceptions.</li>
<li>Sensors aren't perfect: if the dirt sensor sometimes misses dirt, the robot may choose actions using <b>incomplete information</b>.</li>
</ul>

<h4>Actions depend on the state</h4>
<p>No action is good everywhere. "Move left" is great if the goal is to the left and terrible if there's a wall or a pit. That's why a policy maps <b>each state</b> to an action. Some actions have <b>preconditions</b>: "Deliver" requires <b>HoldingPackage AND AtRoom</b>, so the robot must both hold the package and be at the room.</p>`},

/* 2 */ { h: "3. MDPs and the discount factor", html: `
<h4>Markov Decision Process (MDP)</h4>
<p>An MDP is the formal way to describe an RL problem. Its parts:</p>
<ul>
<li><b>States</b> S</li><li><b>Actions</b> A</li>
<li><b>Transition probabilities</b> P(s′ | s, a): the chance of ending in state s′ after doing action a in state s (moves can be uncertain, e.g. wheels slip)</li>
<li><b>Rewards</b> R</li><li><b>Discount factor</b> γ (gamma)</li>
</ul>
<p>"Keyboard layout" is obviously not part of an MDP. <b>Markov</b> means the next state depends only on the current state and action, not on the full history.</p>

<h4>Don't be greedy for the immediate reward</h4>
<p>The agent wants the biggest <b>total</b> (cumulative) reward, called the <b>return</b>, not the biggest reward on this step. A move giving +5 now might lead straight into a −10 penalty, or miss a +20 goal later. So "always choose the highest immediate reward" is false.</p>
<div class="ex" data-t="cumulative reward on a grid (Activity 7)">
<p>Every move costs −1; Goal = +20. Route B takes 4 moves and passes through the Pit, which is worth +10 in this version.</p>
<p>Return = (4 × −1) + 10 + 20 = <b>+26</b>.</p>
<p>If the Pit's reward changes from −10 to +10, passing through it now <i>adds</i> to the total, so the <b>optimal policy changes</b>. The best route depends entirely on the reward values.</p>
</div>
<p>A fixed rule like "<b>always move right</b>" is a bad policy because an action's value depends on the <b>state</b>: if there's a wall or pit to the right, moving right is penalised.</p>

<h4>The discount factor γ</h4>
<p>Future rewards count for <b>less</b> than immediate ones. A reward k steps in the future is multiplied by <b>γᵏ</b> (γ between 0 and 1).</p>
<ul>
<li><b>γ = 0</b>: the agent cares <b>only about the immediate reward</b> (short-sighted).</li>
<li><b>γ close to 1</b>: future rewards count almost fully: <b>far-sighted</b>. (So γ close to 0 is <i>not</i> far-sighted.)</li>
</ul>
<div class="ex" data-t="discounted return">
<p>Rewards [0, 0, 0, 10], γ = 0.9. The 10 arrives at step 4, 3 steps after the first, so it's discounted 3 times: 10 × 0.9³ = 10 × 0.729 = <b>7.29</b>.</p>
<p>Corridor 1 → 2 → 3 → goal (reward 1 for the step into the goal), γ = 0.9. From square 1 it takes 3 moves; the reward on the 3rd move is discounted twice: V(1) = 0.9² × 1 = <b>0.81</b>.</p>
</div>`},

/* 3 */ { h: "4. Exploration vs exploitation", html: `
<p>The core dilemma of learning by trial and error:</p>
<ul>
<li><b>Exploitation</b>: choose the action you currently believe is <b>best</b>. Like ordering your favourite dish.</li>
<li><b>Exploration</b>: <b>try an unfamiliar action</b> to gather experience. Like trying something new on the menu, which might be even better.</li>
</ul>
<p>Pure exploitation (a <b>purely greedy</b> agent) can <b>get stuck on a poor option forever</b>, never discovering a much better route. So pure exploitation does <b>not</b> guarantee finding the best route, especially in a changing maze. Setting ε = 0 in GridWorld does not guarantee the best route either.</p>

<h4>ε-greedy</h4>
<p>A simple balance: with probability <b>ε</b> (epsilon) take a <b>random</b> action (explore); otherwise take the <b>best-known</b> action (exploit). With ε = 0.1, the agent explores about <b>10%</b> of the time and exploits 90%.</p>
<p>ε is usually <b>reduced over time</b>: early on the agent knows little and must explore; later its estimates are good, so it should mostly use them.</p>
<div class="ex" data-t="expected reward of ε-greedy (multi-armed bandit)">
<p>Three slot-machine "arms" pay 0.2, 0.5 and 0.8 on average. The agent knows 0.8 is best, ε = 0.1, and when exploring picks any of the three at random.</p>
<ul><li>90% of the time: best arm → 0.9 × 0.8 = 0.72.</li><li>10% of the time: random arm, average (0.2 + 0.5 + 0.8) ÷ 3 = 0.5 → 0.1 × 0.5 = 0.05.</li></ul>
<p>Expected reward per pull = 0.72 + 0.05 = <b>0.77</b>.</p>
</div>`},

/* 4 */ { h: "5. Q-learning", html: `
<p><b>Q-learning</b> is a classic RL algorithm. The agent keeps a table of <b>Q-values</b>. <b>Q(s, a)</b> estimates the <b>expected return</b> from taking action a in state s and then following a good policy. In plain words: "how good is it to do this here?". The best action in a state is the one with the highest Q.</p>

<h4>The update rule</h4>
<pre>new Q = old Q + α × ( r + γ × best next Q − old Q )
                     └──────── target ────────┘</pre>
<ul>
<li><b>α</b> (alpha): <b>learning rate</b>, how far to move towards the new estimate (0 to 1).</li>
<li><b>r</b>: the reward just received.</li>
<li><b>γ</b>: discount factor.</li>
<li><b>best next Q</b>: the highest Q-value available in the next state (0 if the next state is terminal, e.g. the goal).</li>
</ul>
<p>The bracket is the "surprise": how much better or worse things went than expected. Then move a fraction α of the way.</p>
<div class="ex" data-t="Q-learning updates, step by step">
<p><b>1.</b> Q = 0.5, α = 0.2, γ = 0.9, r = 1, best next Q = 1.</p>
<p>target = 1 + 0.9 × 1 = 1.9. Surprise = 1.9 − 0.5 = 1.4. New Q = 0.5 + 0.2 × 1.4 = <b>0.78</b>.</p>
<p><b>2.</b> Q = 0, α = 0.5, γ = 0.9, moves into the Goal, r = 10, no next state (best next Q = 0).</p>
<p>target = 10 + 0 = 10. New Q = 0 + 0.5 × 10 = <b>5</b>.</p>
<p><b>3.</b> Q = 0.2, r = 1, best next Q = 0.5, α = 0.1, γ = 0.9.</p>
<p>target = 1 + 0.45 = 1.45. Surprise = 1.25. New Q = 0.2 + 0.125 = <b>0.325</b>.</p>
<p><b>4.</b> Corridor S1 → S2 → S3 → GOAL; only the last move earns +10. Move S2 → S3: r = 0, Q(S2) = 2.0, Q(S3) = 6.0, α = 0.5, γ = 0.9.</p>
<p>target = 0 + 0.9 × 6 = 5.4. Surprise = 3.4. New Q(S2) = 2.0 + 1.7 = <b>3.7</b>.</p>
</div>

<h4>Why it takes many episodes</h4>
<p>Each update only passes value back <b>one step</b>. In the first episode only the move into the goal learns anything; next time the step before it learns, and so on. The reward has to "<b>flow back</b>" step by step over repeated visits before the start cell "knows" the way.</p>

<p class="tip">Two misfiled facts here: in the river puzzle state "C | FWG" (cabbage on the left, farmer, wolf and goat on the right), the farmer can <b>not</b> safely row back alone: that would leave the wolf with the goat. And a motor that needs more current than a controller pin can supply needs a <b>driver circuit</b>.</p>`},

/* 5 */ { h: "6. Designing rewards", html: `
<p>The agent will chase <b>exactly</b> what the reward measures, not what you meant. Designing the reward is the hardest part of RL.</p>

<h4>Reward hacking</h4>
<p><b>Reward hacking</b>: the agent finds a way to earn a <b>high reward without doing what the designer actually wanted</b>.</p>
<div class="ex">
<p>A cleaning robot is rewarded <b>per piece of dust collected</b>, so it <b>spills dust and collects it again</b>. It's maximising the reward perfectly; the reward was just badly designed.</p>
</div>
<p>So reward hacking is <b>not</b> a bug in the learning algorithm, and fixing the optimiser's code won't fix it. You fix it by <b>redesigning the reward</b> (e.g. reward a clean floor, not dust collected).</p>

<h4>Sparse vs dense rewards</h4>
<ul>
<li><b>Sparse</b>: rewards only at rare moments, e.g. +1 only when reaching the goal. Hard to learn from, since most steps give no feedback.</li>
<li><b>Dense</b>: frequent feedback along the way, e.g. <b>+speed every step</b>, <b>−energy used every step</b>.</li>
</ul>
<p>A <b>small step penalty</b> (e.g. −1 per move) usually produces <b>shorter routes</b>: every extra step costs a little, so routes with fewer steps get a higher total return.</p>

<h4>Simulation to reality</h4>
<p>Robots are often trained in a <b>simulator</b> (fast, cheap, safe). The <b>sim-to-real gap</b> is the difference between the simulated world and the messy real world (friction, lighting, sensor noise), which can make learned policies fail when deployed. <b>Domain randomisation</b> helps: train on <b>many varied simulated conditions</b> so the real world looks like just one more variation.</p>`},

/* 6 */ { h: "7. Rules vs learning agents", html: `
<h4>A rule-based controller is not learning</h4>
<p>A robot with programmed modes just follows its rules. In RETURN mode with the rule "switch to CHARGE when you reach the dock", reaching the dock → next mode is <b>CHARGE</b>. Switching modes like this does <b>not</b> prove it has learned anything.</p>
<p><b>Learning from experience</b> means <b>updating an estimate after receiving reward feedback</b> (like a Q-value update). Merely <b>showing a score</b> after each action is <b>not</b> enough: if the controller never updates anything from that experience, it isn't learning.</p>
<table><tr><th></th><th>Rule-based agent</th><th>Learning (RL) agent</th></tr>
<tr><td>Behaviour</td><td>Predictable, explainable</td><td>Can find strategies nobody wrote</td></tr>
<tr><td>Handles new situations?</td><td>Fails when rules didn't anticipate them</td><td>Can adapt</td></tr>
<tr><td>Costs</td><td>People must write the rules</td><td>Needs many trials; less explainable; may exploit rewards</td></tr></table>

<h4>Where RL works and where it's risky</h4>
<ul>
<li><b>Games</b> were an early RL success because they have <b>exact rules, perfect simulators, cheap repeated play and a clear score</b>.</li>
<li><b>Medicine</b> is risky: <b>exploration could harm patients</b>, rewards like "health" are <b>hard to define</b>, patients differ, and mistakes can't be undone.</li>
<li><b>Netflix</b> picks which artwork (thumbnail) to show each member using a <b>contextual bandit</b>: a simple RL-style model that chooses an option based on context (who you are) and learns from whether you click.</li>
</ul>`},

/* 7 */ { h: "8. Putting it together (mixed questions)", html: `
<ul>
<li>Parts of an MDP: states, actions, transitions, rewards, γ. <b>Keyboard layout</b> is not one.</li>
<li>River puzzle start (FWGC | –): the only safe first crossing is <b>the farmer takes the goat</b>.</li>
<li>Corridor 1-2-3 then goal (reward 1), γ = 0.9: V(1) = 0.9² = <b>0.81</b>.</li>
<li>A robot must check it <b>holds the package</b> before a delivery action that requires it (a precondition).</li>
<li><b>Duolingo</b> notifications: reward = 1 if the user completes a lesson within two hours of the reminder, else 0.</li>
<li>PEAS: Performance, Environment, <b>Actuators</b>, Sensors.</li>
</ul>`}
  ],

  traps: [
    "RL has NO labelled dataset and NO teacher giving the correct action — only rewards.",
    "Rewards can be positive or negative.",
    "Operant conditioning = behaviour shaped by consequences (dog sits → treat). Law of Effect: satisfying results get repeated.",
    "Policy = strategy mapping each state to an action. Environment = the world around the agent (the room), not the robot.",
    "A simple reflex agent has NO memory.",
    "The agent maximises TOTAL (discounted) reward, not the immediate reward.",
    "γ = 0 → only immediate reward; γ near 1 → far-sighted.",
    "A reward k steps ahead is multiplied by γᵏ: [0,0,0,10] with γ 0.9 → 7.29.",
    "Pure exploitation can get stuck forever; ε = 0 does not guarantee the best route.",
    "ε = 0.1 → explore ~10% of the time. ε is lowered over time.",
    "Q update: Q + α(r + γ·maxQ′ − Q). Terminal next state → maxQ′ = 0.",
    "Reward hacking is a reward-design problem, not an optimiser bug.",
    "Dense rewards come every step; sparse ones only at rare moments.",
    "Mode switching by fixed rules isn't learning; learning means updating from reward feedback."
  ],

  glossary: [["Behaviourism","Studies observable behaviour and responses to stimuli"],["Stimulus","Something that triggers a response"],["Operant conditioning","Behaviour shaped by consequences"],["Law of Effect","Satisfying consequences make actions more likely"],["Reinforcement learning","Learning by trial and error from rewards"],["Agent","The learner that observes and acts"],["Environment","The world the agent interacts with"],["State","The current situation"],["Observation","What sensors report about the state"],["Action","A choice the agent can make"],["Reward","Number given after an action"],["Policy","Strategy: state → action"],["Episode","One run from start to terminal state"],["Terminal state","Where an episode ends"],["PEAS","Performance, Environment, Actuators, Sensors"],["Simple reflex agent","Reacts to the current percept only, no memory"],["MDP","States, actions, transitions, rewards, γ"],["Transition probability","P(s′ | s, a)"],["Return","Total (discounted) reward"],["Discount factor γ","How much future rewards count"],["Exploration","Trying less-known actions"],["Exploitation","Using the best-known action"],["ε-greedy","Random action with probability ε"],["Multi-armed bandit","Choosing among options with unknown payouts"],["Contextual bandit","Bandit that uses context to choose"],["Q-value","Expected return of an action in a state"],["Learning rate α","How far each update moves"],["Reward hacking","High reward without the intended behaviour"],["Sparse / dense reward","Rare / frequent feedback"],["Sim-to-real gap","Simulation vs real-world differences"],["Domain randomisation","Train on varied simulations"]]
};
