# Why Do We Need Intelligent Industrial Systems?

## If You Only Read One Section

> **Operating a physical system and understanding the operation of that system are different capabilities.** Conventional automation is very good at the first. Intelligent industrial systems exist to extend the second.

Industrial systems are remarkably capable of performing physical work. They manufacture millions of products, move enormous quantities of material, generate electricity and run continuously for years. Many already contain sophisticated automation, control and protection.

So why do we need intelligent industrial systems?

Not because conventional systems cannot operate. Consider the conveyor from Chapter 1. Its controller knows how to start it, regulate its speed and respond to configured faults. Yet the organization may still be unable to answer simple questions:

- Why is the conveyor using more energy than last month?
- Why is one motor behaving differently from the others?
- Will a developing abnormality affect tomorrow's production?
- Which maintenance activities deserve priority?
- What would an interruption here do to the rest of the factory?

The machinery can work correctly while these questions stay unanswered.

<figure class="ix-fig">
<ol class="ix-stack ix-narrow">
<li class="ix-node"><b>What the machine does</b><span>Performs physical work</span></li>
<li class="ix-node ix-amber"><b>What automation establishes</b><span>Controlled, repeatable operation</span></li>
<li class="ix-node ix-teal"><b>What monitoring establishes</b><span>Visibility of selected conditions</span></li>
<li class="ix-node ix-violet"><b>What intelligence adds</b><span>Context, interpretation and anticipation</span></li>
<li class="ix-node ix-violet"><b>What the organization needs</b><span>Timely, coordinated and accountable decisions</span></li>
</ol>
<figcaption><b>Figure 2.1 — From performing physical work to developing operational understanding.</b></figcaption>
</figure>

The gap widens as we move from one machine to a whole operation. A factory contains many interacting machines, each with its own condition, control logic and history. Production requirements change, equipment deteriorates, material varies, shifts change, spare parts run out and energy prices move. The organization has to coordinate all of this while keeping people safe, products good, equipment reliable and the business viable.

That creates needs that reach beyond machine automation.

| Industrial need | Capability that intelligent systems add |
|---|---|
| Understand equipment behavior | Continuous, contextualized observation |
| Detect developing problems | Anomaly detection and condition assessment |
| Investigate complex failures | Evidence integration and diagnosis |
| Anticipate future conditions | Prediction and forecasting |
| Coordinate dependent processes | Shared operational context |
| Adapt to changing requirements | Governed decision-making and adaptation |
| Preserve engineering knowledge | Persistent, accessible operational knowledge |
| Use resources better | Evidence-driven optimization |
| Learn from the past | Historical analysis and feedback |

None of these necessarily requires artificial intelligence. Some problems are solved by better instrumentation, standard communication, cleaner integration or a simple deterministic rule. Others need analytical models or AI agents. The problem decides.

The mental model for this chapter is a gap.

<figure class="ix-fig">
<div class="ix-stack ix-narrow">
<div class="ix-node"><b>Physical and operational complexity</b><span>Interacting machines, changing conditions, many responsibilities</span></div>
<div class="ix-node ix-amber"><b>The operational understanding gap</b><span>Limited visibility · Fragmented context · Delayed decisions</span></div>
<div class="ix-node ix-teal"><b>Intelligent industrial capabilities</b><span>Observe · Understand · Anticipate · Coordinate · Verify</span></div>
</div>
<p class="ix-note">Reduce the gap without creating unacceptable risk.</p>
<figcaption><b>Figure 2.2 — The operational understanding gap.</b> A conceptual model introduced by this handbook.</figcaption>
</figure>

Not every operation needs the same amount of intelligence. A small, predictable, easily maintained machine may be fine with conventional automation. A large, interconnected, constantly changing operation may need capabilities that automation and manual work cannot economically provide alone.

**The need comes from the nature of the operation, not from the availability of the technology.**

## The Opening Problem: A Factory That Cannot Explain Its Own Behavior

### Returning to our conveyor

In Chapter 1 we met a 60-meter conveyor with three 30 kW drives, sensors, PLCs, protection and an operator interface. It is not outdated. It does its job.

Now imagine you are responsible for the operation it belongs to. Upstream machines prepare material, downstream machines process it, maintenance looks after the equipment, planners coordinate orders and customers expect deliveries. Your objective is not to keep the conveyor moving. It is to keep a productive, reliable operation running.

### A normal production day

The morning starts normally. Material flows at the expected rate, operators see no significant alarms and the production manager expects to hit the plan.

Meanwhile Drive 2's contribution is falling, its temperature is rising and its vibration is changing. Drives 1 and 3 compensate, and the total stays at 60 kW—exactly the situation in [Chapter 1's load-sharing explorer](chapter-01-from-industrial-automation-to-intelligent-industrial-systems.html#look-at-the-individual-drives). Nothing in the production report shows that anything inside the conveyor has changed.

The control system is still doing its job. The problem sits at another level: **the organization does not yet understand what the changing behavior means.**

### The developing problem

The abnormality continues. Eventually Drive 2 becomes unavailable and the conveyor enters its fault or stopping sequence. The production manager is notified, maintenance starts investigating, upstream has to slow or stop, and downstream starts consuming its stored material.

<figure class="ix-fig ix-anim" data-ix-anim>
<ol class="ix-stack ix-tight ix-narrow ix-seq" style="--ix-dur: 7s">
<li class="ix-node ix-amber"><b>Developing abnormality</b><span>Drive 2 condition changes</span></li>
<li class="ix-node ix-amber"><b>Reduced capability</b><span>Remaining drives lose margin</span></li>
<li class="ix-node ix-amber"><b>Conveyor interruption</b><span>Fault or stopping sequence</span></li>
<li class="ix-node ix-amber"><b>Production disruption</b><span>Upstream blocked, downstream starved</span></li>
<li class="ix-node ix-violet"><b>Organizational consequences</b><span>Late orders, urgent repairs, overtime</span></li>
</ol>
<figcaption><b>Figure 2.3 — How an equipment problem can become an operational problem.</b> Actual consequences depend on the installation.</figcaption>
</figure>

A problem that began inside one component has become a problem for the whole operation.

### The investigation

Afterwards the questions arrive. When did it begin? Was it mechanical, electrical or configuration? Did earlier inspections see anything? Were the other drives overloaded? Could it have been anticipated? Was a spare available? Could maintenance have been coordinated before the stop?

| Information | Where it lives |
|---|---|
| Drive status and electrical measurements | Motor drive |
| Operating sequence | PLC |
| Recent alarms | SCADA |
| Historical temperatures | Historian |
| Vibration measurements | Condition-monitoring equipment |
| Component replacement history | Maintenance system |
| Spare-parts availability | Enterprise system |
| Production requirements | Planning system |
| Experience with similar failures | Maintenance personnel |

Each system holds part of the explanation. None holds all of it. Engineers reconstruct the situation by exporting trends, reading documentation, talking to operators and comparing applications—while the operation stays affected.

### The opportunity

Now imagine a system that follows the relevant observations continuously. It knows the drives belong to one conveyor, sees the load redistribution, checks whether throughput, operating mode or configuration explain it, links it to temperature and vibration, and tells the right people while the conveyor is still running. It can also point to the affected production dependencies and the relevant maintenance information.

It has replaced nothing—not the machinery, not the PLC, not the engineers. **It has changed when and how the organization understands what is happening.** That is one of the core reasons intelligent systems are needed: they create options that no longer exist once a physical failure has happened.

## What Industrial Operations Are Trying to Achieve

### The real objective

An organization does not run a machine because the machine exists. It runs it because the machine contributes to an outcome. A motor produces motion, a pump moves fluid, a furnace changes material properties, a conveyor transports material. The organization combines these capabilities to produce something useful.

<figure class="ix-fig">
<div class="ix-row">
<div class="ix-box ix-col"><p class="ix-head">Inputs</p><ul class="ix-list"><li>Materials</li><li>Energy</li><li>Labor</li><li>Information</li></ul></div>
<div class="ix-box ix-col" style="--ix-c: var(--ix-teal)"><p class="ix-head">Industrial process</p><ul class="ix-list" style="--ix-c: var(--ix-teal)"><li>Machines</li><li>People</li><li>Coordination</li></ul></div>
<div class="ix-box ix-col"><p class="ix-head">Outputs</p><ul class="ix-list"><li style="--ix-c: var(--ix-teal)">Products and services</li><li style="--ix-c: var(--ix-amber)">Waste and emissions</li></ul></div>
</div>
<figcaption><b>Figure 2.4 — An industrial operation as a resource-transformation system.</b></figcaption>
</figure>

A productive system delivers appropriate output from an acceptable quantity of resources while staying within its constraints. That leads to several objectives.

| Objective | Central question |
|---|---|
| Productivity | Can we produce the required output with fewer resources? |
| Reliability | Can we depend on the equipment to perform its function? |
| Quality | Does the output meet its requirements? |
| Flexibility | Can we accommodate changing requirements? |
| Safety | Can we avoid unacceptable risks to people and the environment? |
| Sustainability | Can we reduce unnecessary resource use and impact? |
| Resilience | Can we withstand disturbances and recover? |
| Economic viability | Can we sustain the operation financially? |

These objectives interact. Faster production can hurt quality. Cutting maintenance spend can raise failure exposure. Cutting inventory can make production fragile. **Industrial intelligence has to support decisions with several objectives at once.**

### Different industries, similar needs

Discrete manufacturing cares about assembly correctness, speed, variants and traceability. Batch production cares about recipes, consistency and contamination. Continuous processes care about stability, availability, energy and controlled recovery. Logistics cares about throughput, routing and congestion. Utilities care about continuity and infrastructure resilience.

The physics and constraints differ, but the questions recur: What is happening? Is it acceptable? What is likely next? What else will be affected? What should we do? That is why IIoT architecture transfers well between domains.

### Three flows

An operation can be read through three interacting flows.

<figure class="ix-fig">
<div class="ix-grid" style="--ix-cols: 1; gap: .9rem">
<div class="ix-row"><div class="ix-node ix-plain"><b>Material</b></div><div class="ix-node ix-plain"><b>Processing</b></div><div class="ix-node ix-plain"><b>Product</b></div></div>
<div class="ix-row"><div class="ix-node ix-amber"><b>Energy supply</b></div><div class="ix-node ix-amber"><b>Conversion</b></div><div class="ix-node ix-amber"><b>Work and losses</b></div></div>
<div class="ix-row"><div class="ix-node ix-teal"><b>Requirements</b></div><div class="ix-node ix-teal"><b>Observations</b></div><div class="ix-node ix-teal"><b>Decisions</b></div></div>
</div>
<figcaption><b>Figure 2.5 — Material, energy and information:</b> three complementary views of one operation.</figcaption>
</figure>

**Material** moves between equipment and stages; changes affect loading, capacity and downstream availability. **Energy** is converted into work, with some lost as heat; rising consumption may mean more production, different conditions or a deteriorating machine—context decides. **Information**—requirements, observations, states, alarms, instructions and decisions—coordinates the other two. If upstream never learns that downstream is unavailable, material piles up.

IIoT mainly adds information capabilities. Its value appears only through what those capabilities do to the material and energy flows.

### Complexity is relational

A factory is not a collection of machines. It is a collection of relationships between machines, processes, people and resources. Two pumps that run independently do not affect each other. If they feed the same process, share an electrical supply, a cooling circuit or a maintenance team, they do.

<figure class="ix-fig">
<svg class="ix-svg ix-narrow" viewBox="0 0 600 330" role="img" aria-labelledby="f26t">
<title id="f26t">A power supply and a material source both feed Machine A and Machine B. Both machines depend on the same maintenance team and feed the same downstream process.</title>
<path d="M130 62 150 132M130 62 450 132M470 62 150 132M470 62 450 132" class="ln s-amber" stroke-width="1.75"/>
<path d="M150 186 130 258M450 186 130 258M150 186 470 258M450 186 470 258" class="ln s-teal" stroke-width="1.75"/>
<rect x="30" y="14" width="200" height="48" rx="10" class="box-amber"/><text x="130" y="44" text-anchor="middle">Power supply</text>
<rect x="370" y="14" width="200" height="48" rx="10" class="box-amber"/><text x="470" y="44" text-anchor="middle">Material source</text>
<rect x="60" y="132" width="180" height="54" rx="10" class="box"/><text x="150" y="165" text-anchor="middle" class="t-b">Machine A</text>
<rect x="360" y="132" width="180" height="54" rx="10" class="box"/><text x="450" y="165" text-anchor="middle" class="t-b">Machine B</text>
<rect x="30" y="258" width="200" height="48" rx="10" class="box-teal"/><text x="130" y="288" text-anchor="middle">Maintenance team</text>
<rect x="370" y="258" width="200" height="48" rx="10" class="box-teal"/><text x="470" y="288" text-anchor="middle">Downstream process</text>
</svg>
<figcaption><b>Figure 2.6 — Relationships extend beyond physical containment.</b> Shared supplies and shared people couple machines that never touch.</figcaption>
</figure>

Relationships answer the questions that matter during an incident. If this component goes, which capabilities disappear? What is affected now, and what can continue for a while? What alternatives exist? Which decisions must be coordinated? Automation already encodes many dependencies as interlocks and sequences. The opportunity is to make them available to monitoring, diagnosis and planning as well.

## The Limits of Conventional Systems

### Automation solves a different problem

Modern controllers run complex state machines, advanced feedback, coordinated motion and process optimization. The difference between conventional and intelligent systems is not capable versus incapable. **It is the scope of the problem being addressed.**

| Conventional responsibility | Additional operational question |
|---|---|
| Regulate belt speed | Why does it take more drive effort to hold that speed? |
| Detect configured drive faults | Is an abnormality developing before a fault occurs? |
| Execute a stopping sequence | Which production processes will be affected? |
| Display an alarm | What evidence explains it? |
| Restore equipment operation | Was the underlying problem actually resolved? |
| Report the current state | How has behavior evolved over months? |

Some advanced automation products already cover parts of this. A good architecture discovers and reuses them before adding anything.

### The visibility problem

Many important conditions are invisible: a bearing deteriorating inside, a gearbox losing lubrication, a pump running inefficiently, a connection developing resistance, uneven temperature in a furnace. **No alarm does not mean no problem.**

| Visibility limitation | Example |
|---|---|
| Missing instrumentation | No vibration sensor on a critical bearing |
| Inaccessible information | Drive diagnostics exist but maintenance software cannot reach them |
| Insufficient resolution | Sampled too rarely for the investigation |
| Missing history | Only the latest value is kept |
| Missing context | Temperature without operating load |
| Fragmented visibility | Measurements spread across disconnected applications |
| Uncertain quality | A sensor reports values nobody has validated |

More sensors fix only the first row. Observability is a systems-engineering problem.

### Visibility is not understanding

Drive 2's temperature climbs from 58 °C to 78 °C over two hours (Chapter 1, Figure 1.26). What does that mean?

<figure class="ix-fig">
<div class="ix-node ix-teal ix-narrow" style="text-align:center"><b>Temperature is increasing</b></div>
<span class="ix-join ix-down"></span>
<div class="ix-grid ix-3">
<div class="ix-node ix-plain"><b>Normal warm-up</b><span>Recently started</span></div>
<div class="ix-node ix-plain"><b>Higher loading</b><span>More material or friction</span></div>
<div class="ix-node ix-plain"><b>Ambient change</b><span>Warmer surroundings</span></div>
<div class="ix-node ix-plain"><b>Cooling problem</b><span>Fan or airflow degraded</span></div>
<div class="ix-node ix-amber ix-plain"><b>Equipment degradation</b><span>Bearing or alignment</span></div>
<div class="ix-node ix-plain ix-dashed"><b>Measurement issue</b><span>The sensor itself</span></div>
</div>
<figcaption><b>Figure 2.7 — The interpretation problem.</b> Each branch is a hypothesis that needs more evidence.</figcaption>
</figure>

The observation is useful, but it is not an explanation. Understanding needs knowledge of the equipment, its relationships, its operating conditions and the mechanisms that drive its behavior, plus the discipline to separate plausible explanations from established facts. **A dashboard gives visibility. A diagnostic capability builds understanding.** Both are valuable; they solve different problems.

### The fragmentation problem

Organizations accumulate systems over decades: equipment from many vendors, several generations of automation, and applications bought for different departments.

<figure class="ix-fig">
<div class="ix-grid ix-3 ix-split">
<div class="ix-node ix-plain"><b>Production</b><span>MES, schedules</span></div>
<div class="ix-node ix-plain"><b>Maintenance</b><span>CMMS, work orders</span></div>
<div class="ix-node ix-plain"><b>Automation</b><span>PLC, SCADA</span></div>
<div class="ix-node ix-plain"><b>Quality</b><span>Inspections, results</span></div>
<div class="ix-node ix-plain"><b>Energy</b><span>Meters, reports</span></div>
<div class="ix-node ix-plain"><b>Enterprise</b><span>ERP, procurement</span></div>
</div>
<figcaption><b>Figure 2.8 — Fragmented information responsibilities.</b> Each system works within its own boundary.</figcaption>
</figure>

The OECD's 2026 work on AI in manufacturing names fragmented operational information, incompatible representations, incomplete integration and missing expertise as barriers to adoption [7]. A central database does not fix this by itself. The organization has to establish shared asset identities, meaning, permissions and ownership. If the maintenance record says "Motor B" and automation says "Drive 02", integration must know they are the same machine—or it will create wrong relationships instead of understanding.

### The temporal problem

Information loses value when it arrives late. If a condition develops over several days and is found early, maintenance can investigate, parts can be prepared, the schedule can be adjusted and an intervention coordinated. Found only at failure, most of those options are gone.

<figure class="ix-fig">
<ol class="ix-timeline ix-3">
<li style="--ix-c: var(--ix-amber)"><b>Abnormality develops</b><span>Physical condition starts to change.</span></li>
<li style="--ix-c: var(--ix-teal)"><b>Early detection</b><span>The change becomes known.</span></li>
<li style="--ix-c: var(--ix-red)"><b>Functional failure</b><span>The equipment can no longer do its job.</span></li>
</ol>
<div class="ix-cols ix-2" style="margin-top: 1rem">
<div class="ix-box ix-col" style="--ix-c: var(--ix-teal)"><p class="ix-head">Before failure</p><ul class="ix-list" style="--ix-c: var(--ix-teal)"><li>Investigate</li><li>Prepare parts</li><li>Coordinate</li><li>Schedule</li></ul></div>
<div class="ix-box ix-col" style="--ix-c: var(--ix-amber)"><p class="ix-head">After failure</p><ul class="ix-list" style="--ix-c: var(--ix-amber)"><li>Contain</li><li>Repair</li><li>Recover</li></ul></div>
</div>
<figcaption><b>Figure 2.9 — Earlier understanding preserves operational alternatives.</b></figcaption>
</figure>

That is the real point of prediction. **The aim is not to know the exact date of a failure, but to know early enough to make a better decision.** A perfect prediction that arrives after the organization can no longer respond is worth little.

### Human attention is limited

Operations depend on people. Experienced operators notice subtle changes, technicians recognize recurring failure patterns, engineers understand how machines, material and requirements interact. But nobody can watch every observation on hundreds of motors, pumps and drives, and one abnormal condition can produce dozens of measurements, events and alarms.

Endsley's work on situation awareness describes three levels that attention, workload and complexity can limit [13]:

| Level | Operational purpose |
|---|---|
| Perception | Notice what is happening |
| Comprehension | Understand what it means |
| Projection | Anticipate how it may evolve |

Software can support all three: acquire continuously, organize evidence, investigate relationships and present developing situations. The goal is not to remove the operator but to let them concentrate on decisions that need judgment.

### The alarm problem

One physical problem can trigger many correct alarms.

<figure class="ix-fig">
<div class="ix-node ix-red ix-narrow" style="text-align:center"><b>Drive fault</b></div>
<span class="ix-join ix-down"></span>
<div class="ix-grid ix-narrow"><div class="ix-node ix-amber ix-plain"><b>Conveyor unavailable</b></div><div class="ix-node ix-amber ix-plain"><b>Speed deviation</b></div></div>
<span class="ix-join ix-down"></span>
<div class="ix-grid ix-narrow"><div class="ix-node ix-amber ix-plain"><b>Upstream blocked</b></div><div class="ix-node ix-amber ix-plain"><b>Downstream starved</b></div></div>
<span class="ix-join ix-down" style="--ix-c: var(--ix-violet)"></span>
<div class="ix-node ix-violet ix-narrow" style="text-align:center"><b>One developing operational situation</b></div>
<figcaption><b>Figure 2.10 — Several alarms describing one incident.</b></figcaption>
</figure>

Shown as five independent alarms, the situation is harder to grasp. An intelligent system can relate them: initiating event, possible causes, affected equipment, secondary consequences. **This is not permission to suppress required alarms.** Alarm design, prioritization and operator response are established disciplines; the UK HSE publishes guidance on alarm management and human factors [14]. The goal is better comprehension, not fewer alarms.

### The knowledge problem

A maintenance engineer knows the conveyor behaves differently in cold weather. An operator knows a certain sound precedes a mechanical problem. A commissioning engineer knows why a parameter differs from the factory default. That knowledge lives in heads, notebooks and conversations, and it leaves when people retire or move.

Intelligent systems can help keep it by linking observations to explanations, investigations and verified outcomes. But not everything in a maintenance note is fact.

| Knowledge type | Example |
|---|---|
| Verified specification | Rated motor power |
| Recorded observation | Temperature rose during production |
| Engineering hypothesis | Increased friction may explain it |
| Confirmed finding | Inspection found a damaged component |
| Approved procedure | Validated maintenance instructions |
| Historical experience | Similar behavior during a previous incident |

This matters most when AI retrieves and interprets documentation. **An unverified old hypothesis must never silently become an authoritative instruction.**

### The coordination problem

Maintenance knows the equipment should be inspected. Production knows it is needed for an important order. Procurement knows the part arrives in five days. Engineering knows certain operating conditions are restricted.

<figure class="ix-fig">
<div class="ix-grid ix-4">
<div class="ix-node ix-plain"><b>Maintenance</b><span>Condition, resources</span></div>
<div class="ix-node ix-plain"><b>Production</b><span>Orders, priorities</span></div>
<div class="ix-node ix-plain"><b>Procurement</b><span>Parts, lead times</span></div>
<div class="ix-node ix-plain"><b>Engineering</b><span>Limits, procedures</span></div>
</div>
<span class="ix-join ix-down" style="--ix-c: var(--ix-teal)"></span>
<div class="ix-node ix-teal ix-narrow" style="text-align:center"><b>Coordinated decision</b><span>Within explicit accountability</span></div>
<figcaption><b>Figure 2.11 — Decisions often depend on information owned by several functions.</b></figcaption>
</figure>

A shared operational context can expose conflicts, missing prerequisites and alternatives. It does not replace accountable decision-making, and the system must know where its responsibility ends.

## Reliability and Maintenance

### Unplanned downtime

Downtime is a period when an asset or capability is unavailable or not producing as required. Planned downtime—inspection, cleaning, changeovers—is normal. Unplanned downtime is hard because the organization must respond without preparation: production stops, technicians drop other work, parts are rushed in, related equipment goes through controlled stops and restarts. There may also be secondary damage: a failed bearing damages a shaft, a gearbox problem damages a motor.

**What does the research say?** In a survey-based study of US manufacturing, Thomas and Weiss at NIST estimated maintenance-related costs and losses at about $222 billion a year within their scope [1][2]. Organizations relying less on reactive maintenance reported large differences:

<figure class="ix-fig">
<div class="ix-grid ix-3">
<div class="ix-stat"><b>$222B</b><span>Estimated annual US maintenance costs and losses, within study scope</span></div>
<div class="ix-stat" style="--ix-c: var(--ix-teal)"><b>52.7% less</b><span>Unplanned downtime among less reactive organizations</span></div>
<div class="ix-stat" style="--ix-c: var(--ix-teal)"><b>78.5% less</b><span>Defects in the same comparison</span></div>
</div>
<figcaption><b>Figure 2.12 — Maintenance strategy and its consequences.</b> Source: Thomas and Weiss, NIST, 2020–2021. A survey association, not a savings guarantee.</figcaption>
</figure>

This does not mean an IIoT platform will cut downtime by 52.7%. The compared organizations differ in equipment, practices, resources and management. The research shows that maintenance strategy is associated with large consequences—a strong reason to investigate better maintenance capabilities, not a promised return.

### Why maintenance needs intelligence

Bearings wear, lubricants degrade, insulation ages, components get contaminated, alignment drifts. Maintenance exists because equipment does not keep its original characteristics.

<figure class="ix-fig">
<ol class="ix-timeline ix-5">
<li style="--ix-c: var(--ix-line)"><b>Reactive</b><span>Repair after failure. Fine when consequences are small.</span></li>
<li style="--ix-c: var(--ix-amber)"><b>Preventive</b><span>Service by interval, hours or usage.</span></li>
<li style="--ix-c: var(--ix-teal)"><b>Condition-based</b><span>Act on observed equipment condition.</span></li>
<li style="--ix-c: var(--ix-teal)"><b>Predictive</b><span>Estimate how condition will evolve.</span></li>
<li style="--ix-c: var(--ix-violet)"><b>Prescriptive</b><span>Choose a response given condition, production and resources.</span></li>
</ol>
<figcaption><b>Figure 2.13 — Five maintenance strategies.</b> Complementary, not successive: one plant often uses all five.</figcaption>
</figure>

A cheap, non-critical part can run to failure. A part with known servicing needs gets preventive maintenance. A critical gearbox may justify continuous monitoring. **The right strategy depends on the failure mechanism and its consequences.**

IIoT makes the more advanced strategies practical. Without reliable condition observations, condition-based maintenance is hard. Without history and representative models, prediction is hard. Without production and resource information, prescriptive maintenance is incomplete.

### The window between detection and failure

A problem can often be detected before it stops equipment from doing its job. Maintenance engineering calls this the **P–F interval**: from potential failure (detectable) to functional failure.

<figure class="ix-fig">
<svg class="ix-svg" viewBox="0 0 640 320" role="img" aria-labelledby="f214t">
<title id="f214t">A P–F curve. Equipment condition stays high, then declines. Point P marks where degradation becomes detectable, point F where functional failure occurs. The shaded interval between them is the opportunity to intervene. Vibration changes become detectable earlier than noise or heat.</title>
<path d="M60 270H620M60 270V20" class="axis"/>
<text x="40" y="30" class="t-xs" transform="rotate(-90 40 30)" text-anchor="end">Equipment condition</text>
<text x="620" y="292" class="t-xs" text-anchor="end">Time</text>
<rect x="268" y="22" width="276" height="248" class="area-teal" style="fill: color-mix(in srgb, var(--ix-teal) 12%, transparent)"/>
<text x="406" y="44" text-anchor="middle" class="t-s t-teal t-b">Opportunity to intervene</text>
<path d="M60 70H230C300 72 360 100 420 150S520 240 544 262" class="series s-amber"/>
<circle cx="268" cy="77" r="7" class="f-teal"/><text x="268" y="104" text-anchor="middle" class="t-b">P</text><text x="268" y="122" text-anchor="middle" class="t-xs">Detectable</text>
<circle cx="544" cy="262" r="7" class="f-red"/><text x="558" y="262" class="t-b">F</text><text x="628" y="234" text-anchor="end" class="t-xs">Functional failure</text>
<g class="t-xs"><circle cx="330" cy="88" r="4" class="f-violet"/><text x="340" y="84">Vibration change</text><circle cx="410" cy="141" r="4" class="f-violet"/><text x="420" y="137">Electrical change</text><circle cx="478" cy="209" r="4" class="f-violet"/><text x="466" y="214" text-anchor="end">Audible noise, heat</text></g>
</svg>
<figcaption><b>Figure 2.14 — A conceptual P–F curve.</b> Real degradation may be irregular, uncertain, or too fast to predict usefully.</figcaption>
</figure>

Vibration may reveal a problem before anyone can hear it; electrical behavior may change before mechanical capability is lost. Other failures develop too fast for useful warning. The engineering question is whether a detectable condition leaves **enough time for a meaningful response**—and that depends on the organization as much as on the algorithm.

<figure class="ix-fig" data-ix="warning" data-ix-warning="48" data-ix-scale="70">
<p class="ix-title">Does a 48-hour warning create an opportunity?</p>
<div class="ix-track"><p>Warning before functional failure</p><div class="ix-lane"><span class="ix-seg" style="--w: 68.57%; --ix-c: var(--ix-teal)">48 h</span></div></div>
<div class="ix-track"><p>Time the organization needs · <span data-ix-needed>62 h</span></p>
<div class="ix-lane">
<span class="ix-seg" data-ix-step="investigate" data-ix-hours="6" style="--w: 8.57%; --ix-c: var(--ix-violet)" title="Engineering investigation, 6 h">6 h</span>
<span class="ix-seg" data-ix-step="component" data-ix-hours="36" style="--w: 51.43%; --ix-c: var(--ix-amber)">Obtain component · 36 h</span>
<span class="ix-seg" data-ix-step="coordination" data-ix-hours="12" style="--w: 17.14%; --ix-c: var(--ix-amber)">Coordinate · 12 h</span>
<span class="ix-seg" data-ix-step="intervene" data-ix-hours="8" style="--w: 11.43%; --ix-c: var(--ix-violet)" title="Intervention and verification, 8 h">8 h</span>
<span class="ix-mark" style="--at: 68.57%"></span>
</div>
<div class="ix-scale"><span>0 h</span><span>24 h</span><span style="color: var(--ix-red); font-weight: 700">48 h · failure</span><span>70 h</span></div></div>
<p class="ix-status" style="--ix-c: var(--ix-amber)"><b>The warning is too late.</b> Failure is expected 14 h before the response can be completed.</p>
<div class="ix-controls ix-live" hidden>
<button type="button" class="ix-btn" data-ix-remove="component" aria-pressed="false">Component already in stock</button>
<button type="button" class="ix-btn" data-ix-remove="coordination" aria-pressed="false">Established maintenance workflow</button>
</div>
<figcaption><b>Figure 2.15 — The same prediction, different organizations.</b> The warning never changes; toggle the organizational preparations and watch whether the response fits. Illustrative sequential durations.</figcaption>
</figure>

**A predictive system is worth more when the organization can act on its predictions.** Improving preparation can matter as much as improving the model.

## Production, Quality and Resources

### Production performance

Reliability is only part of performance. The organization must also produce enough acceptable output.

| Concept | Meaning |
|---|---|
| Capacity | What a system can produce under defined conditions |
| Throughput | What actually passes through over time |
| Utilization | How much of a resource's capability is used |
| Cycle time | Time to complete one production cycle |
| Lead time | Time to fulfill a larger requirement |
| Work in progress | Material inside the process |
| Yield | Share of production that becomes acceptable output |

A machine can run at rated speed and produce too little useful output. A conveyor can run all day carrying little. A line can produce plenty that fails inspection. **Maximizing equipment activity is not maximizing useful production.**

### Bottlenecks and local optimization

Three stages in series: preparation can supply 340 t/h, the conveyor can carry 300 t/h, processing can take 320 t/h. Under simple steady-state assumptions the conveyor limits the whole line.

<figure class="ix-fig" data-ix="bottleneck">
<p class="ix-title">Find the real production constraint</p>
<div class="ix-bars" style="--ix-cols: 3">
<span class="ix-limit" data-ix-limit style="--at: 75%"><span>Line output</span></span>
<div><span class="ix-val" data-ix-val="0">340 t/h</span><span class="ix-bar" data-ix-bar="0" style="--h: 85%; --ix-c: var(--ix-teal)"></span></div>
<div><span class="ix-val" data-ix-val="1">300 t/h</span><span class="ix-bar" data-ix-bar="1" style="--h: 75%; --ix-c: var(--ix-amber)"></span></div>
<div><span class="ix-val" data-ix-val="2">320 t/h</span><span class="ix-bar" data-ix-bar="2" style="--h: 80%; --ix-c: var(--ix-teal)"></span></div>
</div>
<div class="ix-bars-labels" style="--ix-cols: 3"><span>Preparation</span><span>Conveyor</span><span>Processing</span></div>
<div class="ix-grid" style="margin-top: 1rem">
<div class="ix-readout"><span class="ix-k">Line output</span><span class="ix-v" data-ix-output>300 t/h</span></div>
<div class="ix-readout" style="--ix-c: var(--ix-amber)"><span class="ix-k">Constraint</span><span class="ix-v" data-ix-constraint>Conveyor</span></div>
</div>
<div class="ix-controls ix-live" hidden>
<label>Preparation <input type="range" min="200" max="400" step="10" value="340" data-ix-stage aria-label="Preparation capacity"> <output>340 t/h</output></label>
<label>Conveyor <input type="range" min="200" max="400" step="10" value="300" data-ix-stage aria-label="Conveyor capacity"> <output>300 t/h</output></label>
<label>Processing <input type="range" min="200" max="400" step="10" value="320" data-ix-stage aria-label="Processing capacity"> <output>320 t/h</output></label>
<button type="button" class="ix-btn" data-ix-preset="400,300,320">Improve preparation to 400</button>
<button type="button" class="ix-btn" data-ix-preset="340,360,320">Improve conveyor to 360</button>
<button type="button" class="ix-btn" data-ix-preset="340,300,320">Reset</button>
</div>
<figcaption><b>Figure 2.16 — Local versus global improvement.</b> Improve preparation and nothing changes; improve the conveyor and the constraint moves to processing. Assumes a simple serial line, steady flow and enough demand.</figcaption>
</figure>

Raising preparation to 400 t/h improves a machine without improving the operation. **The most expensive machine is not necessarily the most important optimization target, and a modest conveyor can constrain far more valuable equipment.** An asset's importance comes partly from the relationships it participates in, and the constraint moves after every improvement, so the whole system has to be reassessed.

### Buffers and dependencies

Storage between stages lets downstream production continue for a while when upstream stops. How long depends on what is in the buffer.

<figure class="ix-fig" data-ix="buffer" data-ix-buffer="640" data-ix-rate="320">
<p class="ix-title">One fault, different consequences</p>
<div class="ix-tankrow">
<div class="ix-node ix-amber"><b>Conveyor</b><span>Stopped</span></div>
<span class="ix-arrow" aria-hidden="true">→</span>
<div><div class="ix-tank" aria-label="Buffer level"><i data-ix-level style="--h: 25%"></i><b data-ix-left>160 t</b></div><p class="ix-note" style="margin-top:.4rem">Buffer · 640 t when full</p></div>
<span class="ix-arrow" aria-hidden="true">→</span>
<div class="ix-node ix-teal"><b>Processing</b><span>Consumes 320 t/h</span></div>
</div>
<p class="ix-status" style="--ix-c: var(--ix-teal)"><b>No production loss.</b> The 1.5 h stoppage fits within the 2 h the buffer can cover.</p>
<div class="ix-controls ix-live" hidden>
<button type="button" class="ix-btn" data-ix-stop="1.5" aria-pressed="true">Planned repair · 1.5 h</button>
<button type="button" class="ix-btn" data-ix-stop="4" aria-pressed="false">Unplanned, part in stock · 4 h</button>
<button type="button" class="ix-btn" data-ix-stop="10" aria-pressed="false">Unplanned, waiting for a part · 10 h</button>
</div>
<figcaption><b>Figure 2.17 — A buffer can stop an equipment interruption from becoming a downstream interruption.</b> The fault is the same in every scenario; only its duration and the stored material change. Production consequences only—this says nothing about whether operation is safe or permitted.</figcaption>
</figure>

Two identical failures can have very different consequences. A system that only knows whether the conveyor is running cannot evaluate them; it also needs to understand the surrounding process.

### Quality and hidden losses

Producing more does not mean producing more value.

<figure class="ix-fig">
<svg class="ix-svg ix-narrow" viewBox="0 0 520 320" role="img" aria-labelledby="f218t">
<title id="f218t">Stacked bars. The original operation makes 1,000 units: 980 good and 20 defective. The faster operation makes 1,100 units: 957 good and 143 defective.</title>
<g class="grid"><path d="M70 270H500M70 210H500M70 150H500M70 90H500M70 30H500"/></g>
<g class="t-xs" text-anchor="end"><text x="60" y="274">0</text><text x="60" y="214">300</text><text x="60" y="154">600</text><text x="60" y="94">900</text><text x="60" y="34">1,200</text></g>
<rect x="130" y="74" width="100" height="196" class="f-teal"/><rect x="130" y="70" width="100" height="4" class="f-amber"/>
<rect x="320" y="78.6" width="100" height="191.4" class="f-teal"/><rect x="320" y="50" width="100" height="28.6" class="f-amber"/>
<text x="180" y="62" text-anchor="middle" class="t-b">1,000 units</text><text x="370" y="42" text-anchor="middle" class="t-b">1,100 units</text>
<text x="180" y="176" text-anchor="middle" class="t-b" style="fill: var(--ix-paper)">980 good</text><text x="370" y="176" text-anchor="middle" class="t-b" style="fill: var(--ix-paper)">957 good</text>
<text x="430" y="68" class="t-s t-amber">143 defective</text><text x="240" y="76" class="t-s t-amber">20 defective</text>
<text x="180" y="296" text-anchor="middle">Original operation</text><text x="370" y="296" text-anchor="middle">Faster operation</text>
</svg>
<figcaption><b>Figure 2.18 — More units, fewer good units.</b> Synthetic example. The optimization improved one measurement and worsened the outcome.</figcaption>
</figure>

The faster line also consumes more material, energy and labor for rework and scrap. Intelligent systems can relate defects to process conditions—temperature, speed, material, configuration—and make quality problems visible before large quantities of bad product exist. **The challenge is not detecting defects. It is understanding how the process creates them.**

### Traceability

When a defect is found after delivery, the organization needs to know which material was used, which equipment processed it, which settings applied and which inspections were done.

<figure class="ix-fig">
<ol class="ix-stack ix-tight ix-narrow">
<li class="ix-node"><b>Incoming material</b><span>Supplier, lot, properties</span></li>
<li class="ix-node ix-teal"><b>Production activity</b><span>Equipment, order, settings</span></li>
<li class="ix-node ix-teal"><b>Process observations</b><span>Conditions during processing</span></li>
<li class="ix-node ix-violet"><b>Quality verification</b><span>Inspections and results</span></li>
<li class="ix-node"><b>Delivered product</b><span>Serial, customer, date</span></li>
</ol>
<figcaption><b>Figure 2.19 — A conceptual production genealogy.</b></figcaption>
</figure>

Without traceability, a quality investigation must cover far more products and activities than necessary. Traceability does not mean recording everything forever. It means keeping the information needed to establish the required history reliably.

### Energy

Energy moves material, drives motors, heats substances, compresses air and pumps fluids. Some consumption is useful, some is unavoidable loss and some can be reduced. The IEA identifies motor-system improvements, energy management and digitally enabled analysis as key opportunities for industrial efficiency [17][18]: compressed-air leaks, poorly loaded motors and pumps, unnecessary heating, conveyors running empty.

Suppose the conveyor used more electricity this month. Has its efficiency dropped? Not necessarily: it may have carried more material, material properties may have changed, the schedule or the weather may differ. Energy per tonne transported under comparable conditions says more than total consumption. **Resource consumption becomes meaningful when related to the work that produced it.**

### Waste

Lean manufacturing, rooted in the Toyota Production System, has addressed waste long before the term IIoT existed [11].

| Waste | Industrial example | Possible IIoT contribution |
|---|---|---|
| Waiting | A machine waits for material | Establish why interruptions happen |
| Overproduction | Products made before they are needed | Integrate demand and production |
| Excess inventory | Material accumulates | Make material flow observable |
| Defects | Rework or scrap | Relate quality to process conditions |
| Transportation | Unnecessary movement | Better logistics coordination |
| Motion | Repeated unnecessary human activity | Better work preparation and information access |
| Extra processing | Steps caused by poor coordination | Identify redundant steps |
| Underused expertise | Engineers collecting data instead of solving problems | Provide operational context |

IIoT does not replace lean. **An inefficient process does not become efficient by being digitalized**; sometimes the right improvement is changing the process.

## Flexibility, Products and Resilience

### Flexible manufacturing and mass customization

Mass production excels at large volumes of similar products. Many organizations now face variants, smaller orders and shorter delivery times—several variants in one shift, each with its own components, settings, steps and quality criteria.

<figure class="ix-fig">
<div class="ix-cols ix-2">
<div class="ix-box ix-col"><p class="ix-head">Dedicated production</p><div class="ix-chips"><span class="ix-chip">A</span><span class="ix-chip">A</span><span class="ix-chip">A</span><span class="ix-chip">A</span><span class="ix-chip">A</span></div><p class="ix-note">Same product, stable settings</p></div>
<div class="ix-box ix-col" style="--ix-c: var(--ix-teal)"><p class="ix-head">Flexible production</p><div class="ix-chips"><span class="ix-chip">A</span><span class="ix-chip" style="--ix-c: var(--ix-violet)">C</span><span class="ix-chip" style="--ix-c: var(--ix-amber)">B</span><span class="ix-chip">A</span><span class="ix-chip" style="--ix-c: var(--ix-teal)">D</span></div><p class="ix-note">Each unit needs its own identity, configuration and checks</p></div>
</div>
<figcaption><b>Figure 2.20 — Flexibility turns production into an identity and coordination problem.</b></figcaption>
</figure>

Mass customization goes further. A maker of electrical cabinets builds each order from a different combination of components, interfaces, enclosures and ratings. The right configuration has to travel unbroken from the customer to the delivered product.

<figure class="ix-fig">
<ol class="ix-stack ix-tight ix-narrow">
<li class="ix-node"><b>Customer requirements</b><span>Desired configuration</span></li>
<li class="ix-node ix-violet"><b>Engineering definition</b><span>Approved specification</span></li>
<li class="ix-node ix-violet"><b>Production planning</b><span>Materials, resources, sequence</span></li>
<li class="ix-node ix-amber"><b>Machine configuration</b><span>Validated parameters and instructions</span></li>
<li class="ix-node ix-teal"><b>Quality verification</b><span>Configuration-specific acceptance criteria</span></li>
<li class="ix-node"><b>Product delivery</b><span>Correct product with a traceable history</span></li>
</ol>
<figcaption><b>Figure 2.21 — The information continuity individualized production requires.</b></figcaption>
</figure>

That continuity is hard to keep with disconnected applications and manually copied instructions. Interoperability matters here: each machine must not interpret the same order through its own incompatible product representation.

### Connected products and services

The need extends past the factory gate. A pump manufacturer traditionally delivers equipment, services it periodically and helps when it breaks. A connected product allows an authorized digital relationship throughout its life.

| Traditional offering | Possible extended offering |
|---|---|
| Equipment sale | Equipment with ongoing condition assessment |
| Scheduled service | Condition-aware service |
| Spare-parts replacement | Anticipated parts requirements |
| Product warranty | Evidence-supported warranty investigation |
| Fixed service agreement | Usage- or performance-based services |

Field data can also improve future designs. But it brings obligations—customer data rights, cybersecurity, software support, service continuity and the consequences of wrong diagnoses. **A connected product is a long-term digital and physical responsibility, not a machine with an extra revenue stream.**

### Resilience

Efficiency is how well an operation uses resources under given conditions. Resilience is how it behaves when conditions change unexpectedly: equipment failures, supply interruptions, absent staff, energy shortages, communication failures, demand swings. A highly efficient factory can be fragile if it depends on one supplier, a long-lead component or a remote service.

<figure class="ix-fig">
<svg class="ix-svg" viewBox="0 0 640 300" role="img" aria-labelledby="f222t">
<title id="f222t">Operational performance over time. A disturbance occurs. Operation A drops slightly and recovers quickly. Operation B drops much further and takes much longer to recover.</title>
<path d="M60 250H620M60 250V20" class="axis"/>
<text x="68" y="18" class="t-xs">Operational performance</text><text x="620" y="272" class="t-xs" text-anchor="end">Time</text>
<path d="M200 30V250" class="ln ln-dash s-red"/><text x="206" y="244" class="t-xs t-red">Disturbance</text>
<path d="M60 60H200C220 60 225 100 245 100S290 62 330 60H610" class="series s-teal"/>
<path d="M60 60H200C220 60 230 170 260 175S420 150 480 90S560 62 610 62" class="series s-amber" stroke-dasharray="9 6"/>
<text x="300" y="92" class="t-s t-teal">A · reduced disruption, fast recovery</text>
<text x="300" y="198" class="t-s t-amber">B · deeper disruption, longer recovery</text>
</svg>
<figcaption><b>Figure 2.22 — Two responses to the same disturbance.</b> Conceptual, not empirical data.</figcaption>
</figure>

Intelligent systems can help detect disturbances earlier, clarify affected dependencies and coordinate recovery. They also add dependencies. An operation that relies on a frequently unavailable cloud service becomes less resilient. **Intelligence improves resilience only when the architecture and the organization support it.**

### Industry 5.0 and the choice of objectives

The European Commission's Industry 5.0 framework, published in 2021, adds human-centricity, sustainability and resilience as complementary objectives [16]. For engineers it makes one thing explicit: optimization needs an objective. Optimize only for speed and a system may recommend more wear, energy use and pressure on people. Optimize only for maintenance cost and reliability suffers. **A smarter optimizer cannot compensate for a wrongly defined objective.**

### Why now?

Failures, fragmented information, inefficiency and limited attention are old problems. What changed is what is practical.

| Development | Industrial significance |
|---|---|
| Cheaper, more accessible sensing | More conditions become economically observable |
| Better industrial communication | Information crosses heterogeneous equipment |
| More capable embedded computing | Specialized analysis runs near equipment |
| Scalable data infrastructure | Longer operational history can be kept and analyzed |
| Standardized information models | Integration becomes reusable |
| Advanced analytics and AI | More complex patterns can be investigated |
| Digital engineering and simulation | Changes can be studied before they are made |
| Changing customer requirements | Flexibility and responsiveness gain value |
| Energy and resource pressure | Inefficiency costs more |
| Workforce and knowledge challenges | Tools that keep knowledge and support people matter more |

Technology makes the capabilities possible. Industrial pressures make them valuable. Neither is enough alone. **A factory does not need AI because AI exists. It needs a capability when an important problem exists and the capability can address it reliably.**

## Boundaries and Assumptions

Before judging whether intelligence is needed, fix which problem and which boundary we mean.

<figure class="ix-fig">
<div class="ix-box ix-narrow" style="--ix-c: var(--ix-violet)"><p class="ix-head">Organizational boundary<span>Maintenance, production, procurement, quality, engineering</span></p>
<div class="ix-box" style="--ix-c: var(--ix-teal)"><p class="ix-head">Production boundary<span>Upstream, buffers, downstream</span></p>
<div class="ix-box" style="--ix-c: var(--ix-amber)"><p class="ix-head">Machine boundary<span>The conveyor</span></p>
<div class="ix-grid ix-3"><div class="ix-node ix-plain"><b>Drive 1</b></div><div class="ix-node ix-amber ix-plain"><b>Drive 2</b></div><div class="ix-node ix-plain"><b>Drive 3</b></div></div>
</div></div></div>
<figcaption><b>Figure 2.23 — Each boundary brings different information and intelligence requirements.</b></figcaption>
</figure>

The same abnormality reads differently at each level. At the machine boundary it is a developing drive problem. At the production boundary it is a risk to material transport. At the organizational boundary it is a need to coordinate maintenance resources and schedules. These interpretations complement each other.

| Assumption | Implication |
|---|---|
| Existing automation does its job | We extend it rather than replace it |
| Equipment conditions change over time | History and context are useful |
| Equipment belongs to a larger operation | Local conditions have wider consequences |
| People keep operational responsibility | Applications support existing accountability |
| Not every failure is predictable | Prediction is judged per failure mechanism |
| Benefits must be verified | Adopting technology is not success |
| The conveyor is hypothetical | Its numbers illustrate reasoning, not validated performance |

The mechanics of motors, bearings, gearboxes and conveyors belong to Chapter 3. Reliability distributions, optimization algorithms and investment models will come when a specific problem needs them.

## From Industrial Problems to Operational Value

The question is not whether a technology works in isolation. It is whether introducing it changes how the operation behaves, for the better.

### The value-realization chain

A condition-monitoring application detects unusual vibration in a motor. Has it created value? Potentially—but several more things must happen first.

<figure class="ix-fig ix-anim" data-ix-anim>
<ol class="ix-stack ix-tight ix-narrow ix-seq">
<li class="ix-node ix-teal"><b>Physical observation</b><span>Unusual vibration is measured</span></li>
<li class="ix-node ix-teal"><b>Operational understanding</b><span>Its meaning and consequences are established</span></li>
<li class="ix-node ix-violet"><b>Decision</b><span>A suitable response is chosen</span></li>
<li class="ix-node ix-violet"><b>Coordination</b><span>People, parts and production are aligned</span></li>
<li class="ix-node ix-amber"><b>Authorized intervention</b><span>The work is carried out</span></li>
<li class="ix-node ix-teal"><b>Physical verification</b><span>The condition is confirmed resolved</span></li>
<li class="ix-node"><b>Operational value</b><span>A better outcome is realized</span></li>
</ol>
<figcaption><b>Figure 2.24 — The value-realization chain.</b> Technology creates opportunities; operational activities realize them. A break anywhere loses the value.</figcaption>
</figure>

A correct detection that never reaches maintenance is lost. A received assessment without the needed part stays unrealized. An intervention that misses the real problem does not improve the equipment. An improved machine whose extra capability production cannot use delivers little. **IIoT is part of an industrial system, not an isolated software product.**

### From reactive to anticipatory operations

Imagine three organizations with identical equipment.

<figure class="ix-fig">
<ol class="ix-timeline ix-3">
<li style="--ix-c: var(--ix-amber)"><b>Reactive</b><em>After the problem</em><span>Detect the failure, investigate, obtain resources, restore.</span></li>
<li style="--ix-c: var(--ix-teal)"><b>Condition-aware</b><em>During development</em><span>Observe abnormalities and investigate before functional failure where possible.</span></li>
<li style="--ix-c: var(--ix-violet)"><b>Anticipatory</b><em>Before consequences</em><span>Evaluate emerging risks and coordinate future activities.</span></li>
</ol>
<figcaption><b>Figure 2.25 — Three operating postures.</b></figcaption>
</figure>

The anticipatory organization can prepare better, but it depends on more information and more coordination. Its advantage comes from **preserving useful decision opportunities**, not from making predictions for their own sake.

### Measuring whether operations improve

A key performance indicator (KPI) is a measure tied to an important objective. ISO 22400 provides an industry-neutral framework for manufacturing operations KPIs [9][10].

| Indicator | What it helps establish |
|---|---|
| Availability | Is equipment available when required? |
| Throughput | Is the required quantity achieved? |
| Quality yield | Does production become acceptable output? |
| MTBF | How often defined failures occur |
| MTTR | How long repair or restoration takes |
| Energy intensity | Energy per relevant unit of output |
| Schedule attainment | Are commitments met? |
| Maintenance backlog | Is required work accumulating? |

Definitions matter. A repair may take two hours of work while the equipment stays unavailable six more hours waiting for a part. Mean repair time and total downtime describe different realities, and an IIoT system must preserve that difference or it will produce precise numbers about the wrong thing.

**Overall Equipment Effectiveness (OEE)** combines three kinds of loss: **availability** (did it run when intended?), **performance** (did it run at the expected rate?) and **quality** (was the output acceptable?). Its value is recognizing that equipment can lose capability by stopping, by running slowly or by making bad product—problems that need different interventions. Two machines can have similar OEE, one losing to frequent stops and the other to slow running. A good system identifies the condition responsible for the loss rather than chasing the aggregate. OEE does not say whether the machine is the bottleneck, whether extra output is useful or whether operation is safe.

### Leading and lagging indicators

| Leading information | Related lagging outcome |
|---|---|
| Rising bearing vibration | Equipment failure |
| Developing drive-load imbalance | Loss of transport capability |
| Rising process variability | Defective production |
| Falling material buffer | Downstream interruption |
| Growing maintenance backlog | Reliability problems |
| Rising energy intensity | Higher operating cost |

Each relationship must be established by engineering evidence; rising vibration does not guarantee failure. Traditional reporting shows what happened. Connected, intelligent capabilities show what is developing. Both remain necessary.

### Connecting equipment to economics

A motor bearing costs €400. Its price is a small part of what its failure can cost.

<figure class="ix-fig">
<div class="ix-node ix-amber ix-narrow" style="text-align:center"><b>Failed bearing</b><span>€400 component</span></div>
<span class="ix-join ix-down" style="--ix-c: var(--ix-amber)"></span>
<div class="ix-grid ix-4">
<div class="ix-node ix-plain"><b>Repair activities</b><span>Labor, urgent logistics</span></div>
<div class="ix-node ix-plain"><b>Secondary damage</b><span>Shaft, gearbox, motor</span></div>
<div class="ix-node ix-plain"><b>Production impact</b><span>Lost or delayed output</span></div>
<div class="ix-node ix-plain"><b>Recovery activities</b><span>Restart, quality checks</span></div>
</div>
<span class="ix-join ix-down" style="--ix-c: var(--ix-violet)"></span>
<div class="ix-node ix-violet ix-narrow" style="text-align:center"><b>Total operational consequences</b></div>
<figcaption><b>Figure 2.26 — A component is bought by its price; a failure is judged by its consequences.</b> Not every incident produces every consequence.</figcaption>
</figure>

The same bearing may be unimportant in one installation and critical in another. That is **asset criticality**, and it is why intelligence usually starts where failures have the largest consequences.

Downtime is often quoted as a fixed cost per hour. Useful, but misleading. The conveyor stopping during full production with unmet demand is expensive; stopping while the buffer is full has little immediate effect; stopping when no production is needed costs almost nothing. Some lost output can be recovered later, and an interruption also avoids some material and energy use. Lost sales, lost contribution, recovery costs and maintenance costs are not interchangeable. **Intelligence needs operational context before its economic value can be understood.**

### What a digital capability really costs

Sensors, computers, installation, engineering, software, training and support all cost something. Capital expenditure (CAPEX), operating expenditure (OPEX), total cost of ownership (TCO), return on investment (ROI) and payback period are the usual vocabulary; the exact classification depends on accounting policy.

The engineering point is the difference between buying a component and establishing a sustainable capability. A sensor may be cheap. Installing it, integrating it, validating its measurements and maintaining it for ten years is not. A real IIoT capability includes acquisition, installation and integration, commissioning and validation, training and adoption, security and lifecycle support, updates, replacement and eventual retirement.

### From digitization to transformation

Chapter 1 separated digitization, digitalization and transformation. Operationally: digitizing paper inspection records changes the information; letting continuous measurements trigger maintenance changes the process; coordinating production, maintenance, procurement and engineering around equipment condition changes the operating model. The third needs decisions about how information drives decisions, who owns them and how outcomes are evaluated. Research on manufacturing transformation emphasizes culture and business processes as much as technology [6]. **The transformation happens in the operation; technology enables it.**

### Maturity, applied to problems

The acatech Maturity Index (2017, updated 2020) describes six stages [4][5]. Seen through the problems they address:

| Stage | Problem addressed | For our conveyor |
|---|---|---|
| Computerization | Executing individual tasks efficiently | Programmable equipment control |
| Connectivity | Information isolation | Drive data reaches authorized applications |
| Visibility | Not knowing what is happening | Individual drive output, temperature and vibration are visible |
| Transparency | Not understanding why | The system sees one drive diverging while others compensate |
| Predictive capacity | Late awareness of consequences | Validated models estimate effects on availability |
| Adaptability | Not turning understanding into timely action | Maintenance and production coordinate around the condition |

Not every asset needs prediction, and not every decision needs automated execution. acatech also assesses four structural areas, not just technology: **resources**, **information systems**, **organizational structure** and **culture**. An organization can own excellent sensors, data infrastructure and models and still be unable to act—because nobody owns the assessments, maintenance and production pursue conflicting goals, people do not trust the data, or procedures cannot change. The technology can be mature while the operational capability is not.

### From pilot to production

Demonstrating a technology is easier than running it as a dependable capability. A pilot on one machine has developers who configure it by hand, review every alert and fix data problems as they appear. Extend it to 200 machines and the organization must define onboarding, validation, configuration management, updates and review.

<figure class="ix-fig">
<div class="ix-row">
<div class="ix-node"><b>Successful pilot</b><span>One machine, hand-tuned</span></div>
<div class="ix-node ix-amber"><b>Scaling challenge</b><span>Onboarding, data quality, ownership, updates</span></div>
<div class="ix-node ix-teal"><b>Repeatable capability</b><span>Standard models, processes and support</span></div>
</div>
<figcaption><b>Figure 2.27 — From a successful experiment to sustainable operation.</b></figcaption>
</figure>

The World Economic Forum's Global Lighthouse Network research highlights repeatable deployment, workforce adoption and enterprise-wide scaling as recurring themes of successful transformations [21][22]. Architecture, standardization and lifecycle management are not paperwork added afterwards. They are what make the technology sustainable.

### A practical roadmap

Start with the operation, not a technology portfolio.

<figure class="ix-fig">
<ol class="ix-timeline">
<li style="--ix-c: var(--ix-line)"><b>Understand the operation</b><span>Processes, responsibilities, dependencies, constraints.</span></li>
<li style="--ix-c: var(--ix-line)"><b>Identify important losses</b><span>Where missing information or coordination costs something.</span></li>
<li style="--ix-c: var(--ix-teal)"><b>Discover existing capabilities</b><span>Sensors, controllers, systems and people's knowledge.</span></li>
<li style="--ix-c: var(--ix-teal)"><b>Define a targeted improvement</b><span>One outcome, and how it will be measured.</span></li>
<li style="--ix-c: var(--ix-violet)"><b>Introduce a limited capability</b><span>The smallest trustworthy solution.</span></li>
<li style="--ix-c: var(--ix-violet)"><b>Validate usefulness</b><span>Does it enable a better decision or outcome?</span></li>
<li style="--ix-c: var(--ix-amber)"><b>Integrate into workflows</b><span>Ownership, maintenance, lifecycle support.</span></li>
<li style="--ix-c: var(--ix-amber)"><b>Scale and improve</b><span>Extend where justified; keep evaluating.</span></li>
</ol>
<figcaption><b>Figure 2.28 — A problem-first transformation roadmap.</b> No AI model, platform, protocol or cloud is chosen until step 5.</figcaption>
</figure>

## Worked Example: From a Developing Conveyor Problem to a Better Operation

Chapter 1 showed how a drive abnormality becomes observable and interpretable. Here we follow why that matters to the organization.

### The operational environment

The conveyor keeps its Chapter 1 characteristics: 60 m, three 30 kW drives, 2 m/s, 300 t/h, 16 hours a day. It now feeds a downstream buffer and processing stage, and it lives inside a maintenance organization and a planning system.

<figure class="ix-fig">
<div class="ix-node ix-violet ix-narrow" style="text-align:center"><b>Production planning</b><span>Orders and schedules</span></div>
<span class="ix-join ix-down" style="--ix-c: var(--ix-violet)"></span>
<div class="ix-row">
<div class="ix-node ix-plain"><b>Upstream</b><span>Preparation</span></div>
<div class="ix-node ix-teal"><b>Conveyor</b><span>3 drives</span></div>
<div class="ix-node ix-plain"><b>Buffer</b><span>Stored material</span></div>
<div class="ix-node ix-plain"><b>Processing</b><span>Downstream</span></div>
</div>
<span class="ix-join ix-up" style="--ix-c: var(--ix-amber)"></span>
<div class="ix-grid ix-narrow"><div class="ix-node ix-amber ix-plain"><b>Maintenance</b><span>People and work orders</span></div><div class="ix-node ix-amber ix-plain"><b>Spare parts</b><span>Stock and lead times</span></div></div>
<figcaption><b>Figure 2.29 — The conveyor inside its wider operation.</b></figcaption>
</figure>

The objective: transport the required material reliably while preserving equipment condition, safety and acceptable resource use. The existing environment has a PLC, drives, SCADA and a maintenance system. It works most of the time, but developing abnormalities are not always found before the equipment stops.

### Observe, relate, contextualize

The drives develop exactly as in Chapter 1: total 60 kW throughout, while Drive 2 falls from 20 to 5 kW and Drives 1 and 3 rise to 28 and 27 kW.

<figure class="ix-fig">
<div class="ix-grid">
<div class="ix-readout" style="--ix-c: var(--ix-line)"><span class="ix-k">Aggregate production view</span><span class="ix-v">60 kW</span><span class="ix-s" style="color: var(--ix-teal)">Looks normal</span></div>
<div class="ix-readout" style="--ix-c: var(--ix-amber)"><span class="ix-k">Individual drives at 10:00</span><span class="ix-v">28 · <span style="color: var(--ix-amber)">5</span> · 27 kW</span><span class="ix-s" style="color: var(--ix-amber)">Drive 2 has lost most of its share</span></div>
</div>
<figcaption><b>Figure 2.30 — What is visible depends on what is observed.</b> Synthetic scenario.</figcaption>
</figure>

The observations do not establish a root cause. They do establish a reason to investigate. The drives move the same belt, so if Drives 1 and 3 keep compensating their operating margin shrinks—though whether either is overloaded depends on ratings, mechanical arrangement, duty and configuration. The system should report the relationship and its possible significance without inventing conclusions.

Drive data alone is not enough. The surrounding context changes what the observations mean and what can be done:

| Information | Why it matters |
|---|---|
| Material throughput | Was the change a legitimate production change? |
| Belt speed | Is transport still being delivered? |
| Operating mode | Production, start-up, stopping or maintenance? |
| Drive configuration | Does a change explain the redistribution? |
| Buffer inventory | How serious would an interruption be? |
| Downstream requirements | How urgently is material needed? |
| Maintenance history | What do we know about these components? |
| Spare-parts availability | Which interventions are possible? |

**This is the difference between equipment monitoring and operationally contextualized intelligence.** The extra information may not change the physical diagnosis. It changes the ability to understand consequences and coordinate a response.

### Three possible futures

Follow the same developing abnormality down three paths.

<figure class="ix-fig">
<div class="ix-grid ix-3">
<div class="ix-box" style="--ix-c: var(--ix-amber)"><p class="ix-head">A · Reactive</p><ol class="ix-stack ix-tight ix-plainlinks"><li class="ix-node ix-amber ix-plain"><b>Not detected</b></li><li class="ix-node ix-amber ix-plain"><b>Functional failure</b></li><li class="ix-node ix-amber ix-plain"><b>Investigate and repair under pressure</b></li></ol></div>
<div class="ix-box"><p class="ix-head">B · Monitoring only</p><ol class="ix-stack ix-tight ix-plainlinks"><li class="ix-node ix-teal ix-plain"><b>Detected early</b></li><li class="ix-node ix-plain"><b>Notification, no owner</b></li><li class="ix-node ix-amber ix-plain"><b>Failure anyway</b></li></ol></div>
<div class="ix-box" style="--ix-c: var(--ix-teal)"><p class="ix-head">C · Integrated</p><ol class="ix-stack ix-tight ix-plainlinks"><li class="ix-node ix-teal ix-plain"><b>Detected with context</b></li><li class="ix-node ix-violet ix-plain"><b>Coordinated, authorized response</b></li><li class="ix-node ix-teal ix-plain"><b>Outcome verified</b></li></ol></div>
</div>
<figcaption><b>Figure 2.31 — Three operational paths.</b> Earlier detection enables, but does not guarantee, a better outcome.</figcaption>
</figure>

**Path A** finds the problem at failure and recovers while production suffers. **Path B** detects it early, but there is no workflow for investigating the notification; production carries on and maintenance resources are not available when needed—awareness without a useful intervention. **Path C** detects it, attaches context, gives maintenance an evidence-based assessment, establishes the production consequences and available resources, chooses a response through the existing operational authority and verifies the result.

Path C is the full value-realization chain, and it never requires the application to operate the machinery itself. The buffer explorer in Figure 2.17 shows why the context matters: the same fault means different things depending on what is stored downstream.

### The operational situation assessment

Combining equipment observations with production and maintenance context, the system can produce something more useful than an alarm.

<figure class="ix-fig">
<div class="ix-assess">
<header><div><b>Plant 01 / Conveyor 01 · Developing drive-system abnormality</b><span>Advisory assessment</span></div><span class="ix-badge" style="--ix-c: var(--ix-amber)">Investigation required</span></header>
<dl>
<dt>Equipment</dt><dd>Drive 2's output contribution is falling; Drives 1 and 3 are compensating. Drive 2 temperature and vibration are rising.</dd>
<dt>Current condition</dt><dd>The conveyor is still transporting material. Operating conditions and measurement validity need confirmation.</dd>
<dt>Consequences</dt><dd>Further loss of drive capability may affect transport and downstream production. Remaining drives may have less margin.</dd>
<dt>Organization</dt><dd>Production requirement: active · Downstream buffer: partially available · Root cause: unconfirmed · Spare part: not established.</dd>
<dt>Next step</dt><dd>Validate observations, examine drive diagnostics, involve maintenance and establish permitted operational alternatives.</dd>
</dl>
<footer>Advisory only. It does not authorize continued operation, stopping, drive isolation or any equipment change.</footer>
</div>
<figcaption><b>Figure 2.32 — An assessment that connects equipment behavior to the organization's responsibilities.</b></figcaption>
</figure>

It explains why the measurements may matter, connects them to the wider organization and says what remains unknown. That is a valuable form of intelligence.

### Value before technology

Before building anything, the organization should ask: Which failures occur? Which develop detectably? What do they cost? What interventions are available, and at what cost? What will monitoring cost over its life? How will improvement be verified?

A small, qualitative investigation may show that detection is not the main limitation at all. It may be spare-parts availability, a recurring installation defect or the lack of an approved maintenance workflow. Then a sophisticated monitoring platform is not the best improvement. **Intelligence should help address the real constraint.**

| Before | Additional capability | Potential improvement |
|---|---|---|
| Limited view of drive relationships | Contextualized individual measurements | Earlier awareness |
| Separate temperature and vibration data | Correlated equipment evidence | Better investigation |
| Unclear downstream impact | Production dependency information | Better prioritization |
| Maintenance starts after interruption | Developing-condition assessment | Earlier preparation |
| Separate organizational information | Integrated operational context | Better coordination |
| Unstructured incident history | Persistent evidence and outcomes | Organizational learning |

We have not shown that a real conveyor fails this way, or that the system cuts downtime by any percentage; that needs field evidence. We have shown the **mechanism** by which intelligence could create value—and the mechanism determines what to design, build and verify.

### Real industrial transformations

The conveyor is hypothetical. Documented cases show the same motivations in real plants, each starting from an identifiable operational problem.

<figure class="ix-fig">
<div class="ix-grid ix-narrow" style="--ix-cols: 1">
<div class="ix-box ix-col"><p class="ix-head">Siemens Electronics Works, Amberg<span>Electronics · Germany</span></p><div class="ix-grid ix-3"><div class="ix-stat"><b>1,200</b><span>products</span></div><div class="ix-stat"><b>350</b><span>changeovers a day</span></div><div class="ix-stat"><b>17M</b><span>components a year</span></div></div><p class="ix-note">Variety turns production into an information and coordination problem [19].</p></div>
<div class="ix-box ix-col"><p class="ix-head">Haier refrigerators, Qingdao<span>Appliances · China</span></p><div class="ix-grid ix-3"><div class="ix-stat" style="--ix-c: var(--ix-teal)"><b>−35%</b><span>order lead time</span></div><div class="ix-stat" style="--ix-c: var(--ix-teal)"><b>+35%</b><span>efficiency</span></div><div class="ix-stat" style="--ix-c: var(--ix-teal)"><b>+36%</b><span>quality</span></div></div><p class="ix-note">Value came from integration across the product lifecycle [20].</p></div>
<div class="ix-box ix-col"><p class="ix-head">Schneider Electric, El Paso<span>Data-center equipment · USA</span></p><div class="ix-grid"><div class="ix-stat" style="--ix-c: var(--ix-line)"><b>61%</b><span>on-time delivery before</span></div><div class="ix-stat" style="--ix-c: var(--ix-teal)"><b>97%</b><span>after</span></div></div><p class="ix-note">The headline outcome is delivery, not sensor count [23].</p></div>
<div class="ix-box ix-col"><p class="ix-head">DCM Shriram, Gujarat<span>Caustic soda · India</span></p><div class="ix-grid ix-3"><div class="ix-stat" style="--ix-c: var(--ix-amber)"><b>−32%</b><span>power cost</span></div><div class="ix-stat" style="--ix-c: var(--ix-amber)"><b>−15%</b><span>material cost</span></div><div class="ix-stat" style="--ix-c: var(--ix-amber)"><b>−14%</b><span>CO₂</span></div></div><p class="ix-note">In energy-intensive industry, resource use matters as much as output [23].</p></div>
</div>
<figcaption><b>Figure 2.33 — Four documented transformations.</b> Figures as reported by Siemens and the World Economic Forum, not independently verified.</figcaption>
</figure>

**Amberg** makes automation products, including PLCs, with a huge portfolio and frequent changeovers. Automation remains essential; integrated information coordinates how it is used. **Haier** needed customization, faster delivery and consistent quality, and combined manufacturing improvements, digital engineering, analytics and visual inspection. **Schneider Electric El Paso** faced engineer-to-order complexity across manufacturing, testing and logistics, and combined data engineering, IIoT, integrated logistics and AI. **DCM Shriram** faced cost pressure in an energy-intensive process and introduced AI-enabled process control and maintenance assistance.

The problems differ—production variety, customization, delivery, energy. The need for better information, interpretation and coordination is shared.

Read these cases with care. The Lighthouse Network selects comparatively successful transformations, so they are not what every factory should expect. Improvements usually come from many technologies, process changes and organizational efforts together, and cannot be attributed to IIoT or AI alone. They are credible examples of what is possible, not controlled experiments.

## Alternatives and Trade-offs

Not every problem needs a new intelligent system. Compare alternatives against the same requirement: detect developing abnormalities early enough to support useful maintenance decisions, without touching existing control and protection, without disrupting production, and with evidence people can investigate.

<figure class="ix-fig">
<div class="ix-stack ix-narrow ix-widen">
<div class="ix-node" style="margin-inline: 18%"><b>Improved maintenance practices</b><span>Inspections, lubrication, histories, spares</span></div>
<div class="ix-node" style="margin-inline: 12%"><b>Extended existing monitoring</b><span>More measurements, limits, trends, alarms</span></div>
<div class="ix-node ix-teal" style="margin-inline: 6%"><b>Specialized analytics</b><span>Dedicated condition monitoring and diagnostics</span></div>
<div class="ix-node ix-violet"><b>Integrated intelligence</b><span>Equipment, production, maintenance and knowledge together</span></div>
</div>
<p class="ix-note">Increasing scope, not necessarily increasing suitability.</p>
<figcaption><b>Figure 2.34 — Four scopes of improvement.</b></figcaption>
</figure>

**Improve maintenance practices.** More consistent inspections, better lubrication, component histories and the right spares. Little new infrastructure, often enough for well-understood failure mechanisms. But observations stay intermittent, and conditions developing between inspections can be missed.

**Extend existing automation and monitoring.** Add measurements, limits, trends and better alarm handling inside the current environment. Powerful when the conditions are well understood; a validated rule may catch a known abnormality. It runs out when interpretation needs information outside the automation system's responsibilities.

**Specialized condition monitoring.** Dedicated vibration, temperature and electrical acquisition with statistical and equipment-specific models. Useful when operational measurements cannot reveal condition, but diagnosis may stay disconnected from production and maintenance coordination.

**Integrated intelligence.** Equipment observations, functional relationships, production requirements, maintenance information and engineering knowledge together. Broader understanding, paid for with integration complexity, organizational change, validation effort and lifecycle responsibility.

| Criterion | Maintenance practices | Existing monitoring | Specialized analytics | Integrated intelligence |
|---|---|---|---|---|
| Initial complexity | Low | Low–medium | Medium | Higher |
| Continuous visibility | Limited | Often available | Strong | Strong if reliable |
| Equipment diagnosis | Human-led | Rule-dependent | Specialized | Potentially cross-system |
| Production context | Manual | Limited | Needs integration | Explicitly integrated |
| Organizational coordination | Manual | Existing workflows | Extra integration | Potentially supported |
| Best fit | Simple maintenance problems | Known observable conditions | Complex equipment behavior | Cross-system operational problems |

Qualitative tendencies, not benchmarks. The best solution meets the requirements with acceptable cost, complexity and risk.

**When is more intelligence unnecessary?** A small, predictable machine that is easy to inspect, cheap to repair, has spares on the shelf and constrains nothing else probably does not need predictive maintenance. And if the problem is a badly installed component, fix the installation. **Intelligence should not compensate indefinitely for a correctable engineering problem.**

**When does it become valuable?** When several of these coexist: high failure consequences, degradation that is hard to observe, complex equipment relationships, large equipment populations, fragmented information, changing operating conditions, several possible responses, and the chance to reuse the integration across many assets. These conditions say more information and reasoning deserve investigation—not that AI is required.

## When Intelligence Itself Fails

Systems introduced to fix limitations bring limitations of their own: monitoring goes down, models are wrong, applications flood people with notifications, workflows fail to respond.

### The false sense of visibility

A dashboard shows the latest values from all three drives. The operator assumes the conveyor is continuously monitored. One sensor stopped communicating 25 minutes ago, and its last value is still there.

<figure class="ix-fig">
<div class="ix-grid">
<div class="ix-readout" style="--ix-c: var(--ix-line)"><span class="ix-k">Motor temperature · misleading</span><span class="ix-v">62 °C</span><span class="ix-s" style="color: var(--ix-teal)">Normal</span><span class="ix-m">Observation age not shown.</span></div>
<div class="ix-readout" style="--ix-c: var(--ix-amber)"><span class="ix-k">Motor temperature · honest</span><span class="ix-v">62 °C</span><span class="ix-s" style="color: var(--ix-amber)">Stale — 25 minutes</span><span class="ix-m">The current temperature is unknown.</span></div>
</div>
<figcaption><b>Figure 2.35 — The new system can create awareness it does not have.</b></figcaption>
</figure>

That can make the operation less trustworthy than before the system existed. **A trustworthy system communicates the limits of its own visibility.**

### Wrong answers, wrong objectives, misplaced trust

| Error | Operational consequence |
|---|---|
| False positive | Unnecessary investigation |
| Repeated false positives | Lost confidence and extra workload |
| False negative | Missed chance to investigate or prepare |
| Overconfident diagnosis | Wrong maintenance priorities |
| Late detection | Correct but useless |

Evaluate monitoring under ordinary operation, changing production and realistic measurement problems, not only against synthetic failures. The goal is useful awareness, not the largest number of detections.

An optimizer told to maximize throughput may recommend conditions that stress the equipment: output rises, and so does maintenance. That is not an algorithm failure but an **objective** failure. Required output does not override equipment limits; economic efficiency does not override safety.

People also learn to over-trust a system that has been right before. If the diagnostic screen says "no abnormality" while an experienced operator hears something wrong, the operator may hesitate. **The absence of a detected abnormality is not proof of acceptable condition.** A good application says what it evaluated, what information it had and what is outside its scope, and lets people challenge it.

### Organizational failure and new dependencies

The system detects the abnormality and creates a maintenance notification. Nobody reviews it. The equipment fails. Technically the monitoring worked; operationally the capability failed. Ownership, prioritization, escalation and response expectations are part of the system.

New sensors, gateways, networks, databases and services also add failure modes.

<figure class="ix-fig">
<div class="ix-stack ix-narrow">
<div class="ix-node ix-amber ix-dashed"><b>Additional intelligent capability unavailable</b><span>Gateway, network or service lost</span></div>
<div class="ix-node ix-teal"><b>Existing automation retains its responsibilities</b><span>Control and protection continue as validated</span></div>
<div class="ix-node"><b>Physical equipment</b></div>
</div>
<figcaption><b>Figure 2.36 — A design objective for non-essential advisory intelligence.</b> Losing it should not compromise existing control.</figcaption>
</figure>

This does not mean equipment must always keep running when a digital system fails. If a capability has become necessary for safe or permitted operation, its loss must be handled by the validated requirements. The dependencies must be intentional and understood.

| Failure mode | What happens | Recovery |
|---|---|---|
| Technology without a problem | Data, but little change | Reassess the objective |
| Poor information quality | Unreliable assessments | Restore and validate quality |
| Excessive false alarms | People stop trusting the system | Investigate alert performance and context |
| No organizational owner | Detected situations get no response | Establish responsibility and escalation |
| Wrong optimization objective | Local gains, wider losses | Reassess system-level objectives |
| Pilot cannot scale | Manual integration dominates | Build reusable models and processes |
| Uncontrolled dependence | Digital failures disrupt production | Restore intended boundaries |
| Invalid benefit assumptions | Returns do not materialize | Re-establish baseline and evidence |

Recovering from a failed transformation means re-establishing the intended operational capability, not restarting software.

## Safety, Security and Accountability

A system that improves productivity while creating unacceptable physical risk is not an acceptable industrial solution.

<figure class="ix-fig">
<div class="ix-box ix-narrow"><p class="ix-head">All possible operational alternatives</p>
<div class="ix-box" style="--ix-c: var(--ix-amber)"><p class="ix-head">Permitted operating conditions<span>Safety, equipment limits, regulations</span></p>
<div class="ix-node ix-teal"><b>Operational optimization</b><span>Energy, throughput, cost, maintenance</span></div>
</div></div>
<figcaption><b>Figure 2.37 — Optimization stays inside established constraints.</b> Conceptual, not a safety validation method.</figcaption>
</figure>

**Safety is not another optimization target.** Energy, throughput and maintenance cost are legitimate objectives. Required safety conditions decide which alternatives are permitted at all. An application must never bypass a protection mechanism because doing so looks good for production.

Earlier awareness can support safety by revealing developing conditions and hazardous deviations. But a bearing-monitoring system is not a validated protection system, and an AI assistant spotting possible hazards does not replace risk assessments, protective devices or safe working procedures. As Chapter 1 put it, **identifying a problem does not establish the authority or dependability to perform a safety function.**

**Connectivity has a security cost.** New communication creates new interfaces and attack surfaces; remote service adds dependencies; updates can change equipment-facing behavior. NIST SP 800-82 Rev. 3 stresses that OT security must respect the performance, reliability and safety requirements of physical processes [15]. Read-only monitoring gets only the permissions it needs, boundaries stay explicit, and changes affecting equipment follow established engineering and authorization processes. The benefit of connectivity cannot be weighed without the cost of securing it.

**Human-centric design** means people should not end up supervising a growing number of unreliable analytical systems. Good applications reduce cognitive effort, make evidence easy to investigate, communicate uncertainty, separate routine from important and let qualified people challenge conclusions. It does not mean everything stays manual.

**Accountability stays explicit.** When an application recommends maintenance, the organization still decides whether it is appropriate, whether resources exist and whether the work can be done safely.

| Responsibility | Appropriate owner |
|---|---|
| Observe equipment condition | Authorized monitoring systems and personnel |
| Investigate abnormal behavior | Engineering and diagnostic capabilities |
| Evaluate production consequences | Operational personnel with supporting applications |
| Approve maintenance | Authorized organizational role |
| Execute machine-control behavior | Validated control mechanisms |
| Verify recovery | Established operational and engineering processes |

Organizations allocate these differently. What matters is that ownership is never ambiguous.

## Design Guidance

1. **Start with the problem, not the technology.** Missing information, missing understanding, poor maintenance planning and a physical design flaw need different solutions.
2. **Understand the physical process before optimizing it.** Without it, an application finds correlations without knowing their significance—which is why Chapter 3 is about the physical world.
3. **Identify the operational boundary.** Component, machine, line, facility or organization? Do not judge system-level improvement with equipment-level measures.
4. **Map the dependencies.** What depends on this equipment, what happens if its capacity drops, and which buffers, alternatives and shared resources exist?
5. **Prioritize by criticality,** using function, failure consequences, detectability and maintenance alternatives—not purchase price.
6. **Discover available information first.** New sensors should fill specific gaps. The goal is the evidence needed to understand the problem, not maximum data.
7. **Decide how every output will be used.** Who needs it, why, and what can they do? A prediction without a response mechanism has little value; a notification without an owner creates ambiguity.
8. **Make human expertise part of the system.** Involve experienced people in defining normal behavior, failure scenarios, diagnostic criteria and responses.
9. **Use the simplest sufficient mechanism.** A rule, a statistical baseline or a physics model before general-purpose AI; an agent when an investigation spans many tools and sources.
10. **Preserve uncertainty.** A developing abnormality is not a confirmed failure, a forecast interruption is not an established event, and a recommendation is not an authorized operation.
11. **Design for change.** Motors get replaced and processes modified; baselines, digital representations and knowledge must follow.
12. **Measure realized value.** Connected devices, processed messages and deployed models measure activity. Improved awareness, investigation, coordination and outcomes measure value.

Verification follows the same chain. A capability can succeed technically (it acquires and processes the information) and analytically (it finds meaningful conditions with honest uncertainty) yet fail operationally (the information never reaches someone who can act) or economically (no outcome improves). Establish a baseline before changing anything, so improvements can be attributed. Keep claims separate: *an abnormality was detected*, *degradation was confirmed*, *an intervention was performed*, *a failure may have been avoided* and *money was saved* each need different evidence. And because important failures are rare, a quiet pilot proves neither success nor failure; historical recordings, simulations, controlled experiments and longer field observation each answer a different question.

## Summary

Conventional automation lets equipment perform its physical responsibilities. Intelligent industrial systems extend the organization's ability to observe, understand, anticipate and coordinate them.

The need comes from recurring limitations: conditions that remain unobserved, measurements that do not explain behavior, evidence spread across disconnected systems, problems that become visible too late, people who cannot watch everything, departments that must coordinate, and operating conditions that keep changing. Better instrumentation, integration, analytics, prediction, knowledge management and governed coordination can each address part of that.

The conveyor showed the mechanism. A stable 60 kW total hid a failing drive; the evidence existed in separate systems; and its value depended on buffers, spare parts, workflows and authority as much as on detection.

<figure class="ix-fig">
<div class="ix-cols ix-2 ix-pairs">
<div class="ix-node ix-amber ix-plain"><b>Equipment degradation</b></div><div class="ix-node ix-teal ix-plain"><b>Condition intelligence</b></div>
<div class="ix-node ix-amber ix-plain"><b>Unplanned downtime</b></div><div class="ix-node ix-teal ix-plain"><b>Anticipation</b></div>
<div class="ix-node ix-amber ix-plain"><b>Inefficiency</b></div><div class="ix-node ix-teal ix-plain"><b>Context-aware optimization</b></div>
<div class="ix-node ix-amber ix-plain"><b>Quality variation</b></div><div class="ix-node ix-teal ix-plain"><b>Process understanding and traceability</b></div>
<div class="ix-node ix-amber ix-plain"><b>Fragmented knowledge</b></div><div class="ix-node ix-teal ix-plain"><b>Integrated evidence</b></div>
<div class="ix-node ix-amber ix-plain"><b>Changing requirements</b></div><div class="ix-node ix-teal ix-plain"><b>Flexible coordination</b></div>
<div class="ix-node ix-amber ix-plain"><b>Disruption</b></div><div class="ix-node ix-teal ix-plain"><b>Resilient, governed adaptation</b></div>
</div>
<figcaption><b>Figure 2.38 — Industrial problems and the capabilities that may address them.</b> Introduce what the operation justifies, not every possibility.</figcaption>
</figure>

| Do not confuse | With |
|---|---|
| Machine operation | Understanding machine behavior |
| Equipment connectivity | Operational information integration |
| Visibility | Understanding |
| Detection | Diagnosis |
| Prediction | An available response opportunity |
| Equipment downtime | Lost production |
| Production quantity | Useful production |
| Machine efficiency | System-level performance |
| Technical capability | Realized operational value |
| A successful pilot | A sustainable capability |
| Technology adoption | Digital transformation |
| Human assistance | Unrestricted autonomous operation |

**The technology is not the objective. The objective is a better industrial operation.**

## What Comes Next

[Chapter 1](chapter-01-from-industrial-automation-to-intelligent-industrial-systems.html) established **what** intelligent industrial systems are. This chapter established **why** organizations need them. One question remains.

When a system receives a temperature, what physical process produced it? When motor current changes, what does that say about mechanical work? When a vibration pattern shifts, which mechanisms could explain it? When it evaluates an operation, how does it know what the machinery can physically do?

Software engineering alone cannot answer these. **[Chapter 3 — How Does the Physical World They Interact With Actually Work?](chapter-03-how-does-the-physical-world-actually-work.html)** returns to machinery, energy, material movement, motors, gearboxes, bearings, conveyors, pumps, thermal behavior and degradation. The goal is not to turn software engineers into mechanical engineers, but to give them enough physical understanding to build software that reasons meaningfully about the real world.

## Frequently Asked Questions

**Q: If automation already works, why add anything?**
Because operating a machine and understanding an operation are different capabilities. Automation keeps the conveyor running; it was not designed to explain why one drive is diverging or what an interruption would do to the rest of the plant.

**Q: Does every machine need predictive maintenance?**
No. The right strategy depends on the failure mechanism and its consequences. Cheap, non-critical components can run to failure; critical assets with detectable degradation may justify continuous monitoring.

**Q: Is a 52.7% downtime reduction a realistic target for an IIoT project?**
No. That figure is a survey association between maintenance strategies, not a promised return. Benefits must be established against your own baseline.

**Q: Why do so many pilots fail to scale?**
Pilots are configured and reviewed by hand. At scale the organization needs repeatable onboarding, data validation, configuration management, ownership and support.

**Q: What should come first: the platform or the problem?**
The problem. Understand the operation, its losses and existing capabilities before choosing sensors, platforms, protocols or AI models.

## Glossary Terms Introduced
- **Operational understanding gap**: The difference between what an operation does and what the organization understands about it.
- **Unplanned downtime**: Unavailability the organization has not prepared for.
- **P–F interval**: The time between a failure becoming detectable (P) and functional failure (F).
- **Bottleneck**: The stage that limits the throughput of the whole process.
- **Buffer**: Stored material that lets a downstream stage continue while upstream is interrupted.
- **OEE (Overall Equipment Effectiveness)**: An indicator combining availability, performance and quality losses.
- **Asset criticality**: How important an asset is, judged by the consequences of its failure.
- **Value-realization chain**: The sequence from observation to verified operational outcome through which a technical capability creates value.

## References and Further Reading

<ol class="ix-refs">
<li>[1] Thomas, D. and Weiss, B. (2020). <a href="https://doi.org/10.6028/NIST.AMS.100-34">Economics of Manufacturing Machinery Maintenance</a>. NIST AMS 100-34.<span>US machinery maintenance costs, losses and benefits.</span></li>
<li>[2] Thomas, D. and Weiss, B. (2021). <a href="https://doi.org/10.36001/ijphm.2021.v12i1.2883">Maintenance Costs and Advanced Maintenance Techniques in Manufacturing Machinery</a>. International Journal of Prognostics and Health Management.<span>Associations between maintenance strategy, downtime, quality and cost.</span></li>
<li>[3] NIST Applied Economics Office. <a href="https://www.nist.gov/el/applied-economics-office/manufacturing-machinery-maintenance">Manufacturing Machinery Maintenance</a>.<span>Overview of the maintenance research programme.</span></li>
<li>[4] Schuh, G. et al. (2017). <a href="https://en.acatech.de/publication/industrie-4-0-maturity-index-managing-the-digital-transformation-of-companies/">Industrie 4.0 Maturity Index</a>. acatech.<span>The original six-stage maturity framework.</span></li>
<li>[5] Schuh, G. et al. (2020). <a href="https://en.acatech.de/publication/industrie-4-0-maturity-index-update-2020/">Industrie 4.0 Maturity Index — Update 2020</a>. acatech.<span>Resources, information systems, organizational structure and culture.</span></li>
<li>[6] Jones, M. D., Hutcheson, S. and Camba, J. D. (2021). <a href="https://doi.org/10.1016/j.jmsy.2021.03.006">Past, Present, and Future Barriers to Digital Transformation in Manufacturing: A Review</a>. Journal of Manufacturing Systems.<span>Why technology adoption does not automatically become transformation.</span></li>
<li>[7] OECD (2026). <a href="https://www.oecd.org/en/publications/progress-in-implementing-the-european-union-coordinated-plan-on-artificial-intelligence-volume-2_3ac96d41-en/full-report/ai-in-manufacturing_5df4a60d.html">AI in Manufacturing</a>.<span>Applications and barriers: data, skills, legacy equipment, readiness.</span></li>
<li>[8] Cambridge Industrial Innovation Policy. <a href="https://www.ciip.group.cam.ac.uk/reports-and-articles/digital-manufacturing-opportunities-and-barriers/">Digital Manufacturing: Opportunities and Barriers</a>.<span>Competitiveness, skills and implementation challenges.</span></li>
<li>[9] ISO 22400-1:2014. <a href="https://www.iso.org/standard/56847.html">KPIs for Manufacturing Operations Management — Part 1</a>.<span>Concepts and terminology.</span></li>
<li>[10] ISO 22400-2:2014. <a href="https://www.iso.org/standard/54497.html">KPIs for Manufacturing Operations Management — Part 2</a>.<span>Definitions and descriptions; a revision is in development.</span></li>
<li>[11] Toyota Motor Corporation. <a href="https://www.toyota-global.com/company/history_of_toyota/75years/data/automotive_business/production/system/change.html">Toyota Production System</a>.<span>Foundations of just-in-time and stopping at abnormalities.</span></li>
<li>[12] NIST. <a href="https://www.nist.gov/programs-projects/operations-driven-performance-measurement-smart-manufacturing-systems">Operations-Driven Performance Measurement for Smart Manufacturing Systems</a>.<span>Measuring productivity, agility, quality and sustainability.</span></li>
<li>[13] Endsley, M. R. (1995). <a href="https://doi.org/10.1518/001872095779049543">Toward a Theory of Situation Awareness in Dynamic Systems</a>. Human Factors, 37(1).<span>Perception, comprehension and projection.</span></li>
<li>[14] Health and Safety Executive. <a href="https://www.hse.gov.uk/humanfactors/topics/alarm-management.htm">Alarm Management</a>.<span>Alarm systems and human factors.</span></li>
<li>[15] Stouffer, K. et al. (2023). <a href="https://csrc.nist.gov/pubs/sp/800/82/r3/final">Guide to Operational Technology (OT) Security</a>. NIST SP 800-82 Rev. 3.<span>Revision 4 was an initial public draft at the time of writing.</span></li>
<li>[16] European Commission (2021). <a href="https://research-and-innovation.ec.europa.eu/knowledge-publications-tools-and-data/publications/all-publications/industry-50-towards-sustainable-human-centric-and-resilient-european-industry_en">Industry 5.0: Towards a Sustainable, Human-Centric and Resilient European Industry</a>.<span>The three complementary objectives.</span></li>
<li>[17] International Energy Agency (2025). <a href="https://www.iea.org/reports/energy-efficiency-2025/industry">Energy Efficiency 2025 — Industry</a>.<span>Industrial energy use and efficiency opportunities.</span></li>
<li>[18] International Energy Agency. <a href="https://www.iea.org/reports/energy-management-for-industry">Energy Management for Industry</a>.<span>Energy-management practice, digitalization and AI.</span></li>
<li>[19] Siemens. <a href="https://www.siemens.com/en-us/company/insights/electronics-digital-enterprise-future-technologies/">Electronics Works Amberg</a>.<span>Digital engineering and automation in a high-variety plant.</span></li>
<li>[20] World Economic Forum. <a href="https://initiatives.weforum.org/global-lighthouse-network/case-study-details/-refrigerators/aJY68000000KyjpGAC">Global Lighthouse Network — Haier Qingdao Refrigerators</a>.<span>Customization, quality and order responsiveness.</span></li>
<li>[21] World Economic Forum (2025). <a href="https://www.weforum.org/publications/global-lighthouse-network-the-mindset-shifts-driving-impact-and-scale-in-digital-transformation">The Mindset Shifts Driving Impact and Scale in Digital Transformation</a>.<span>Scaling, workforce engagement and repeatable capabilities.</span></li>
<li>[22] World Economic Forum (2026). <a href="https://www.weforum.org/publications/global-lighthouse-network-rewiring-operations-for-resilience-and-impact-at-scale">Rewiring Operations for Resilience and Impact at Scale</a>.<span>Resilience, AI and enterprise-wide adoption.</span></li>
<li>[23] World Economic Forum (2026). <a href="https://www.weforum.org/media/new-global-lighthouse-sites-demonstrate-how-ai-is-rewiring-manufacturing-and-supply-chains">New Global Lighthouse Sites Demonstrate How AI Is Rewiring Manufacturing and Supply Chains</a>.<span>Includes Schneider Electric El Paso and DCM Shriram.</span></li>
</ol>

The conveyor, its buffer and its timings are synthetic teaching examples. Case-study figures are as reported by their sources and illustrate possible outcomes, not expected returns.

## Revision History
| Version | Date | Changes |
|---------|------|---------|
| v1.0 | 2026-12-08 | Initial website edition, condensed from the revised manuscript (evidence date 2026-12-06). |
