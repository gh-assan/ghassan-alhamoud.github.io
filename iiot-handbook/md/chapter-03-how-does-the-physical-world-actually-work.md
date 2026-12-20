# How Does the Physical World They Interact With Actually Work?

## If You Only Read One Section

> **Software describes machines. Physics decides what they do.** An intelligent industrial system is only as good as its understanding of the physical processes behind its data.

A motor does not know that it belongs to a conveyor. A bearing does not know it is wearing out. They behave according to physical laws. Industrial software builds digital representations of these processes—identities, measurements, states, alarms—but the representations do not decide how the world behaves. **The physical world decides whether our representations are correct.**

Chapter 1 established what intelligent industrial systems are. Chapter 2 established why organizations need them. This chapter looks at what they actually interact with.

A software application may describe a motor like this:

```json
{ "asset_id": "motor-02", "status": "running", "speed_rpm": 1480, "temperature_c": 78, "current_a": 42 }
```

The record is useful. It is also very incomplete.

<figure class="ix-fig">
<div class="ix-cols ix-2">
<div class="ix-box ix-col" style="--ix-c: var(--ix-teal)"><p class="ix-head">What the application stores</p><ul class="ix-list" style="--ix-c: var(--ix-teal)"><li>Status: running</li><li>Speed: 1,480 rpm</li><li>Temperature: 78 °C at one point</li><li>Current: 42 A</li></ul></div>
<div class="ix-box ix-col" style="--ix-c: var(--ix-amber)"><p class="ix-head">What the motor physically contains</p><ul class="ix-list" style="--ix-c: var(--ix-amber)"><li>Temperature across windings, rotor and bearings</li><li>Forces on the shaft and bearings</li><li>Insulation and lubricant condition</li><li>How much power actually reaches the load</li></ul></div>
</div>
<figcaption><b>Figure 3.1 — A digital record is a small window onto a physical object.</b> An asset holds far more physical information than any application observes.</figcaption>
</figure>

The mental model for this chapter is a chain from physical structure to what we can observe.

<figure class="ix-fig">
<ol class="ix-row">
<li class="ix-node"><b>Structure and inputs</b><span>Components, energy, material, commands</span></li>
<li class="ix-node ix-amber"><b>Physical processes</b><span>Conversion, transfer, friction, heating, wear</span></li>
<li class="ix-node ix-amber"><b>Physical state</b><span>Speed, temperature, tension, condition</span></li>
<li class="ix-node ix-teal"><b>Observable behavior</b><span>The part a sensor can measure</span></li>
</ol>
<figcaption><b>Figure 3.2 — From physical structure to observable behavior.</b> Measurements are consequences of processes, not the processes themselves.</figcaption>
</figure>

A temperature reading is the result of heat being generated, heat being removed and the equipment's thermal history. A vibration reading is the result of forces acting on a structure. Motor current relates to electrical and mechanical behavior, but it is not a direct measure of health. Without these relationships, an application can notice that something changed without knowing what changed, why it matters or what may happen next.

Six principles run through the chapter.

| Principle | Engineering significance |
|---|---|
| Conservation | Energy and material must be accounted for |
| Causality | Physical changes happen through mechanisms |
| Dynamics | Physical systems evolve over time |
| Coupling | Equipment influences other equipment |
| Constraints | Machines operate only within physical limits |
| Degradation | Physical properties change with use and environment |

**Before we can build software that understands machines, we must understand what machines do.** The goal is not to turn software engineers into mechanical engineers. It is enough physical intuition to model equipment honestly, ask better questions and work well with the people who know the machines.

## The Opening Problem: What Is Happening Inside Our Conveyor?

### The same conveyor, a different question

The conveyor keeps its characteristics from Chapters 1 and 2: 60 m long, three drives rated at 30 kW each (90 kW in total), a belt speed of 2 m/s, 300 t/h of material, 16 hours a day. In the synthetic morning from Chapter 1, Drive 2's contribution falls from 20 to 5 kW, its temperature climbs from 58 °C to 78 °C and its vibration changes. Drives 1 and 3 compensate, and the total stays at 60 kW ([Chapter 1, Figure 1.26](chapter-01-from-industrial-automation-to-intelligent-industrial-systems.html#look-at-the-individual-drives)).

Chapter 1 asked how the abnormality becomes observable. Chapter 2 asked what it means for the organization. Now we ask what is physically happening.

A software engineer might start with the data: are the readings correct, is there a correlation, can a model detect the anomaly? Reasonable questions. An industrial engineer also asks different ones. What mechanical work is being done? How are the drives connected? What decides how much torque is needed? Where is energy being lost? How does heat leave the motor? Can one drive resist the motion the others create?

### Measurements do not explain themselves

Take the rising temperature alone.

<figure class="ix-fig">
<div class="ix-node ix-teal ix-narrow" style="text-align:center"><b>Drive 2 temperature is rising</b></div>
<span class="ix-join ix-down"></span>
<div class="ix-grid ix-4">
<div class="ix-node ix-amber ix-plain"><b>More losses</b><span>Friction or electrical losses grow</span></div>
<div class="ix-node ix-amber ix-plain"><b>Less cooling</b><span>Airflow or heat transfer degrades</span></div>
<div class="ix-node ix-plain"><b>External heat</b><span>Surroundings get warmer</span></div>
<div class="ix-node ix-plain ix-dashed"><b>Measurement issue</b><span>The sensor, not the motor</span></div>
</div>
<figcaption><b>Figure 3.3 — Different physical mechanisms produce the same observation.</b> The number alone cannot tell them apart.</figcaption>
</figure>

To investigate competing explanations, a system needs to understand the mechanisms behind them. So we start with the physical foundations.

## Physical Foundations

### What is a physical industrial system?

A physical industrial system is an arrangement of components that performs a physical function using energy, material and controlled interactions. A conveyor transports material, a pump moves liquid, a furnace changes material properties, a machine tool changes geometry, a compressor raises gas pressure, a turbine extracts energy from a moving fluid.

<figure class="ix-fig">
<div class="ix-row">
<div class="ix-box ix-col"><p class="ix-head">Inputs</p><ul class="ix-list"><li>Energy</li><li>Material</li><li>Commands</li><li>Environment</li></ul></div>
<div class="ix-box ix-col" style="--ix-c: var(--ix-amber)"><p class="ix-head">Physical system</p><ul class="ix-list" style="--ix-c: var(--ix-amber)"><li>Structure</li><li>Function</li><li>Internal state</li><li>Constraints</li></ul></div>
<div class="ix-box ix-col"><p class="ix-head">Outputs</p><ul class="ix-list"><li style="--ix-c: var(--ix-teal)">Useful work or product</li><li style="--ix-c: var(--ix-amber)">Heat and other losses</li><li style="--ix-c: var(--ix-teal)">Observable behavior</li></ul></div>
</div>
<figcaption><b>Figure 3.4 — A general model of a physical industrial system.</b> The same abstraction applies to conveyors, pumps, furnaces and robots.</figcaption>
</figure>

Industrial environments organize these processes differently, and an interruption means something different in each. Stopping a discrete assembly station leaves unfinished products waiting. Stopping a continuous chemical process can change its temperature, pressure or composition. Stopping a loaded conveyor leaves tonnes of material on the belt.

| Environment | What it does | Central physical concerns |
|---|---|---|
| Discrete manufacturing | Makes individual, identifiable products | Geometry, positioning, assembly |
| Continuous processing | Material flows through connected equipment | Flow, pressure, temperature, stability |
| Batch production | Runs a defined quantity through a recipe | Sequence, consistency, contamination |
| Mining and bulk handling | Extracts, crushes and moves large quantities | Heavy loads, abrasion, harsh environments |
| Warehousing and logistics | Moves, sorts and stores goods | Routing, congestion, transport capacity |
| Utilities | Delivers water, electricity and transport | Continuity, recovery, infrastructure |

### Energy and power

Energy is the capacity to do work or produce physical change. Industrial systems receive energy, convert it, transfer it, store it and lose part of it. It takes many forms: electrical (supplied to a motor), kinetic (a moving belt), potential (raised material), thermal (hot metal), chemical (fuel), elastic (a tensioned belt) and pressure (compressed air).

<figure class="ix-fig ix-anim" data-ix-anim>
<ol class="ix-row ix-seq" style="--ix-dur: 6s">
<li class="ix-node"><b>Electrical supply</b><span>Grid energy</span></li>
<li class="ix-node ix-teal"><b>Drive</b><span>Shapes the supply</span><small>Loss: heat</small></li>
<li class="ix-node ix-teal"><b>Motor</b><span>Electrical → rotation</span><small>Loss: heat</small></li>
<li class="ix-node ix-teal"><b>Gearbox</b><span>Speed → torque</span><small>Loss: heat, noise</small></li>
<li class="ix-node ix-violet"><b>Belt and material</b><span>Useful transport</span><small>Loss: friction</small></li>
</ol>
<figcaption><b>Figure 3.5 — Energy conversion through an industrial drive system.</b> Every stage passes most of its energy on and turns some of it into heat.</figcaption>
</figure>

**Energy conservation** is one of the most powerful tools an engineer has. Energy does not disappear when a machine runs inefficiently; it becomes something else, often heat. If a machine consumes more electrical power while delivering the same useful output, something in its energy balance has changed: friction, cooling, electrical losses or another condition. That is not a diagnosis, but it points the investigation in a direction.

**Power** is how quickly energy is transferred. A motor delivering a steady 20 kW for two hours delivers 40 kWh. Industrial systems report both: instantaneous power (kW) and accumulated energy (kWh). Current (A) is the rate of charge flow, voltage (V) the electrical potential difference, and efficiency the useful output as a share of input.

A 30 kW rating does not mean a motor continuously draws 30 kW. It is a rated mechanical output under specified conditions. Actual consumption depends on load, efficiency, supply and operation.

### Force, and why constant speed does not mean constant effort

A force is an interaction that can change motion or deform material. Push a heavy crate across a floor: a small push does nothing, a larger one overcomes the resistance, and extra force makes it accelerate.

<figure class="ix-fig">
<svg class="ix-svg" viewBox="0 0 640 210" role="img" aria-labelledby="f36t">
<title id="f36t">Three panels of a block on a surface. When the driving force equals the resistance, the block moves at constant speed. When the driving force is larger, it accelerates. When the resistance is larger, it decelerates.</title>
<defs><marker id="f36a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 10 5 0 10z" class="f-teal"/></marker><marker id="f36b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 10 5 0 10z" class="f-amber"/></marker></defs>
<g><path d="M20 120H200" class="axis"/><rect x="80" y="76" width="60" height="44" rx="5" class="box"/>
<path d="M140 98H190" class="ln s-teal" stroke-width="3" marker-end="url(#f36a)"/><path d="M80 98H30" class="ln s-amber" stroke-width="3" marker-end="url(#f36b)"/>
<text x="110" y="160" text-anchor="middle" class="t-b">Balanced</text><text x="110" y="180" text-anchor="middle" class="t-s">Constant speed</text></g>
<g><path d="M230 120H410" class="axis"/><rect x="290" y="76" width="60" height="44" rx="5" class="box"/>
<path d="M350 98H415" class="ln s-teal" stroke-width="3" marker-end="url(#f36a)"/><path d="M290 98H260" class="ln s-amber" stroke-width="3" marker-end="url(#f36b)"/>
<text x="320" y="160" text-anchor="middle" class="t-b">Net forward</text><text x="320" y="180" text-anchor="middle" class="t-s">Accelerates</text></g>
<g><path d="M440 120H620" class="axis"/><rect x="500" y="76" width="60" height="44" rx="5" class="box"/>
<path d="M560 98H590" class="ln s-teal" stroke-width="3" marker-end="url(#f36a)"/><path d="M500 98H435" class="ln s-amber" stroke-width="3" marker-end="url(#f36b)"/>
<text x="530" y="160" text-anchor="middle" class="t-b">Net backward</text><text x="530" y="180" text-anchor="middle" class="t-s">Decelerates</text></g>
</svg>
<ul class="ix-legend"><li style="--ix-c: var(--ix-teal)">Driving force</li><li style="--ix-c: var(--ix-amber)">Resistance</li></ul>
<figcaption><b>Figure 3.6 — Motion depends on the balance of forces,</b> not on the driving force alone.</figcaption>
</figure>

This explains an important observation. **Constant speed does not imply constant effort.** A controller can hold the conveyor at exactly 2 m/s while its drives push harder to overcome extra resistance from a sticking idler, more material or a misaligned belt. Speed stays flat; effort, power and heat rise.

### Torque

Most industrial motors produce rotation. **Torque** is the turning effect of a force about an axis, measured in newton-meters (Nm): force multiplied by the lever length at which it acts.

<figure class="ix-fig">
<svg class="ix-svg ix-narrow" viewBox="0 0 560 230" role="img" aria-labelledby="f37t">
<title id="f37t">Two wrenches turning the same bolt with the same 100 newton force. The short wrench, 0.2 meters long, produces 20 newton-meters of torque. The long wrench, 0.4 meters long, produces 40 newton-meters.</title>
<defs><marker id="f37a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 10 5 0 10z" class="f-teal"/></marker></defs>
<circle cx="60" cy="70" r="16" class="metal"/><rect x="60" y="62" width="150" height="16" rx="8" class="metal"/>
<path d="M205 70V20" class="ln s-teal" stroke-width="3" marker-end="url(#f37a)"/><text x="216" y="34" class="t-s">100 N</text>
<path d="M60 96H205" class="ln ln-dash"/><text x="132" y="114" text-anchor="middle" class="t-xs">0.2 m</text>
<text x="300" y="66" class="t-b">20 Nm</text><text x="300" y="86" class="t-s">Short lever</text>
<circle cx="60" cy="170" r="16" class="metal"/><rect x="60" y="162" width="290" height="16" rx="8" class="metal"/>
<path d="M345 170V120" class="ln s-teal" stroke-width="3" marker-end="url(#f37a)"/><text x="356" y="134" class="t-s">100 N</text>
<path d="M60 196H345" class="ln ln-dash"/><text x="202" y="214" text-anchor="middle" class="t-xs">0.4 m</text>
<text x="440" y="166" class="t-b">40 Nm</text><text x="440" y="186" class="t-s">Long lever</text>
</svg>
<figcaption><b>Figure 3.7 — Torque is force times lever length.</b> The same push turns harder on a longer wrench.</figcaption>
</figure>

Torque is central to motor loading, acceleration, mechanical resistance and what driven equipment can do. Gearboxes, as we will see, trade rotational speed for torque.

### Speed, acceleration and inertia

Speed is how fast something moves. Acceleration is how fast its speed changes. **Inertia** is resistance to changes in motion. A loaded conveyor, a large turbine or a flywheel has a lot of it.

<figure class="ix-fig">
<svg class="ix-svg" viewBox="0 0 640 290" role="img" aria-labelledby="f38t">
<title id="f38t">Belt speed over time for a conveyor. During start-up the speed rises from zero to 2 meters per second over about eight seconds, then stays steady, then falls to zero when stopping. Start-up needs extra effort to accelerate the mass, steady running only overcomes resistance, and stopping must dissipate stored energy.</title>
<path d="M60 230H620M60 230V30" class="axis"/>
<g class="grid"><path d="M60 80H620M60 155H620"/></g>
<g class="t-xs" text-anchor="end"><text x="52" y="234">0</text><text x="52" y="159">1 m/s</text><text x="52" y="84">2 m/s</text></g>
<text x="620" y="252" class="t-xs" text-anchor="end">Time</text>
<rect x="60" y="30" width="140" height="200" class="area-amber"/><rect x="480" y="30" width="140" height="200" class="area-amber"/>
<path d="M60 230C110 228 150 90 200 80H480C520 82 560 200 600 230" class="series s-teal"/>
<text x="130" y="50" text-anchor="middle" class="t-s t-b">Start-up</text><text x="130" y="68" text-anchor="middle" class="t-xs">Accelerate the mass</text>
<text x="340" y="60" text-anchor="middle" class="t-s t-b">Steady running</text><text x="340" y="110" text-anchor="middle" class="t-xs">Overcome ongoing resistance</text>
<text x="550" y="50" text-anchor="middle" class="t-s t-b">Stopping</text><text x="550" y="68" text-anchor="middle" class="t-xs">Dissipate stored energy</text>
</svg>
<figcaption><b>Figure 3.8 — Starting, running and stopping are physically different conditions.</b> Illustrative profile, not a prescribed acceleration curve.</figcaption>
</figure>

During start-up the drives must overcome initial resistance and accelerate the belt and its material. During steady running they mostly compensate for ongoing resistance. During stopping, the energy stored in the moving system has to go somewhere. **That is why start-up, running and stopping cannot share the same diagnostic thresholds.** A current that is normal during acceleration may be alarming at steady speed.

### Friction

Friction opposes relative movement between surfaces, and it is not always unwanted. A conveyor *needs* friction between belt and drive pulley to transfer traction. Inside bearings, seals and gearboxes, friction creates resistance, losses and wear. Lubrication, surface properties, materials and loading all affect it.

A change in mechanical resistance has several possible consequences: the motor needs more torque, electrical power rises, temperature rises, wear accelerates. **A machine can keep delivering its intended output while becoming steadily less efficient.**

### Mechanical power

Mechanical power connects force and motion. In a straight line, **power = force × speed**. For rotation, **power = torque × rotational speed**. This is how a motor's torque connects to the work it does—and why torque alone does not describe power.

<figure class="ix-fig">
<div class="ix-grid">
<div class="ix-readout" style="--ix-c: var(--ix-teal)"><span class="ix-k">Rotating shaft</span><span class="ix-v">100 Nm</span><span class="ix-s">at 1,000 rpm ≈ 10.5 kW</span><span class="ix-m">Torque and motion: useful work.</span></div>
<div class="ix-readout" style="--ix-c: var(--ix-amber)"><span class="ix-k">Stalled shaft</span><span class="ix-v">100 Nm</span><span class="ix-s">at 0 rpm = 0 kW of work</span><span class="ix-m">Still drawing current and making heat.</span></div>
</div>
<figcaption><b>Figure 3.9 — The same torque, very different power.</b> 1,000 rpm is about 104.7 rad/s, and 100 Nm × 104.7 rad/s ≈ 10.5 kW.</figcaption>
</figure>

A stalled motor can be energized and pushing hard without doing any useful work. Everything it draws becomes heat. That matters when investigating jammed equipment.

### Physical state

Equipment has an internal physical state that shapes its future behavior.

| State | Conveyor example |
|---|---|
| Mechanical | Belt speed, tension, component motion |
| Thermal | Motor, gearbox and bearing temperatures |
| Electrical | Current, voltage, electrical loading |
| Material | Quantity and distribution on the belt |
| Condition | Wear, lubrication, accumulated damage |
| Environmental | Ambient temperature, moisture, dust |

Some of it can be measured directly. Some can only be estimated. Some, such as a crack growing inside a shaft, stays unknown until someone inspects it. **The complete physical state is not the same as the set of sensor values an application receives.**

## Boundaries, Relationships and Limits

### Where does the machine begin and end?

A motor drives a gearbox, which drives a pulley, which moves a belt. Which one is "the system"? All of them, for different questions.

<figure class="ix-fig">
<div class="ix-box ix-narrow" style="--ix-c: var(--ix-violet)"><p class="ix-head">Production line<span>Is production continuous? Needs upstream and downstream.</span></p>
<div class="ix-box" style="--ix-c: var(--ix-teal)"><p class="ix-head">Conveyor<span>How is the belt behaving? Needs belt, pulleys, idlers, load.</span></p>
<div class="ix-box" style="--ix-c: var(--ix-amber)"><p class="ix-head">Drive train<span>Is power reaching the belt? Needs coupling and gearbox.</span></p>
<div class="ix-node ix-plain"><b>Motor</b><span>Is the motor efficient?</span></div>
</div></div></div>
<figcaption><b>Figure 3.10 — Each physical boundary answers a different question.</b></figcaption>
</figure>

Choosing the wrong boundary produces conclusions that are technically correct and operationally misleading: a perfectly healthy motor can sit inside a drive train that is not delivering power.

### Containment is not interaction

Chapter 2 showed that industrial complexity is relational. Physically, the relationships are specific: a motor *contains* bearings, *drives* a gearbox; a bearing *supports* a shaft; a coupling *couples* two shafts; a fan *cools* a motor; a pump *supplies* a process; a valve *restricts* flow; a sensor *measures* a quantity.

<figure class="ix-fig">
<svg class="ix-svg" viewBox="0 0 640 260" role="img" aria-labelledby="f311t">
<title id="f311t">Left: an asset hierarchy where the conveyor contains three drives and each drive contains a motor, a fan and a gearbox. Right: an interaction model where the fan cools the motor, the motor drives the gearbox, the gearbox drives the pulley, the pulley moves the belt, and the three drives share the belt's load.</title>
<text x="20" y="24" class="t-k">CONTAINMENT</text>
<g class="t-s"><text x="20" y="58" class="t-b">Conveyor 01</text><text x="40" y="88">├ Drive 1</text><text x="40" y="116">├ Drive 2</text><text x="64" y="144">├ Motor</text><text x="64" y="172">├ Cooling fan</text><text x="64" y="200">└ Gearbox</text><text x="40" y="228">└ Drive 3</text></g>
<path d="M250 20V240" class="ln ln-dash"/>
<text x="280" y="24" class="t-k">INTERACTION</text>
<defs><marker id="f311a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 10 5 0 10z" class="f-line"/></marker></defs>
<rect x="280" y="44" width="96" height="36" rx="8" class="box-teal"/><text x="328" y="67" text-anchor="middle" class="t-s">Fan</text>
<rect x="280" y="112" width="96" height="36" rx="8" class="box-amber"/><text x="328" y="135" text-anchor="middle" class="t-s">Motor</text>
<rect x="414" y="112" width="96" height="36" rx="8" class="box"/><text x="462" y="135" text-anchor="middle" class="t-s">Gearbox</text>
<rect x="414" y="190" width="96" height="36" rx="8" class="box"/><text x="462" y="213" text-anchor="middle" class="t-s">Pulley</text>
<rect x="540" y="190" width="90" height="36" rx="8" class="box-violet"/><text x="585" y="213" text-anchor="middle" class="t-s">Belt</text>
<rect x="540" y="44" width="90" height="56" rx="8" class="box"/><text x="585" y="67" text-anchor="middle" class="t-s">Drives 1</text><text x="585" y="87" text-anchor="middle" class="t-s">and 3</text>
<path d="M328 80V108" class="ln" marker-end="url(#f311a)"/><text x="336" y="98" class="t-xs">cools</text>
<path d="M376 130H410" class="ln" marker-end="url(#f311a)"/><text x="395" y="104" text-anchor="middle" class="t-xs">drives</text>
<path d="M462 148V186" class="ln" marker-end="url(#f311a)"/><text x="470" y="172" class="t-xs">drives</text>
<path d="M510 208H536" class="ln" marker-end="url(#f311a)"/><text x="525" y="182" text-anchor="middle" class="t-xs">moves</text>
<path d="M585 104V186" class="ln ln-dash s-amber"/><text x="578" y="148" text-anchor="end" class="t-xs t-amber">share load</text>
</svg>
<figcaption><b>Figure 3.11 — An asset hierarchy describes containment; a relationship model describes interaction.</b> Both are needed.</figcaption>
</figure>

A containment tree alone cannot explain why a failed cooling fan heats a motor, or why one weak drive changes the load on two others. Interaction relationships make causal investigation possible.

### Operating envelopes

Every machine has limits on speed, torque, pressure, temperature, load, duty cycle and environment. Together they define the combinations in which it may operate: its **operating envelope**.

<figure class="ix-fig">
<svg class="ix-svg ix-narrow" viewBox="0 0 560 300" role="img" aria-labelledby="f312t">
<title id="f312t">An operating envelope for a motor plotted as torque against speed. A solid region marks continuous operation; a larger dashed region marks short-term operation. At low speed the continuous torque limit is lower because the motor's own fan cools less. Point A, inside the solid region, is acceptable. Point B has the same torque as a permitted point at higher speed but lies outside the continuous region at low speed.</title>
<path d="M60 250H530M60 250V20" class="axis"/>
<text x="530" y="272" class="t-xs" text-anchor="end">Speed</text><text x="66" y="18" class="t-xs">Torque</text>
<path d="M60 70H330C390 70 450 110 500 160V250" class="ln ln-dash s-amber" stroke-width="2"/>
<path d="M60 250V170C110 130 160 110 220 110H330C380 110 430 140 470 180V250Z" class="area-teal" stroke="var(--ix-teal)" stroke-width="2"/>
<text x="300" y="96" class="t-xs t-amber">Short-term limit</text>
<text x="300" y="200" text-anchor="middle" class="t-s t-teal t-b">Continuous operation</text>
<circle cx="300" cy="150" r="7" class="f-teal"/><text x="312" y="146" class="t-b">A</text>
<circle cx="100" cy="122" r="7" class="f-red"/><text x="112" y="118" class="t-b">B</text>
<text x="70" y="40" class="t-xs">Low speed: less self-cooling</text>
</svg>
<figcaption><b>Figure 3.12 — A conceptual operating envelope.</b> The same torque can be acceptable at one speed and not at another. Real envelopes come from equipment specifications.</figcaption>
</figure>

A single maximum rarely describes what equipment can do. A self-cooled motor may handle a torque at full speed but not continuously at low speed, because its fan turns slower. A pump may hold a pressure but outside its recommended flow range. A robot may lift a mass close to its base but not at full reach. **A digital system must know the conditions under which a capability is valid.**

This chapter builds physical intuition and conceptual equipment models. Detailed electromagnetic, structural and fluid simulation, and control algorithms, belong to later chapters on automation, digital twins and analytics.

## The Machinery of Industry

### Electric motors

An electric motor converts electrical energy into rotation. Most industrial rotating motors share the same parts: a **stator** (the stationary part carrying the windings), a **rotor** (the part that turns and develops torque), a **shaft** that carries the power out, **bearings** that support the rotor, a **housing**, a **cooling** arrangement and **insulation** that keeps conductors apart.

In an **induction motor**, three-phase currents in the stator windings create a magnetic field that rotates. That field induces currents in the rotor bars, and the interaction produces torque. When driving a load, the rotor turns slightly slower than the field. The difference is called **slip**, and it grows with load.

<figure class="ix-fig ix-anim" data-ix-anim>
<svg class="ix-svg ix-narrow" viewBox="0 0 600 330" role="img" aria-labelledby="f313t">
<title id="f313t">Cross-section of an induction motor. An outer stator ring carries windings for three phases. Inside, separated by a thin air gap, a rotor with conducting bars turns around a central shaft. A rotating magnetic field turns slightly faster than the rotor; the difference is slip.</title>
<circle cx="210" cy="165" r="142" class="metal"/>
<circle cx="210" cy="165" r="130" class="box"/>
<circle cx="210" cy="165" r="82" class="f-paper" stroke="var(--ix-line)" stroke-width="1.5"/>
<g><circle cx="316" cy="165" r="9" class="f-teal"/><circle cx="301.8" cy="218" r="9" class="f-amber"/><circle cx="263" cy="256.8" r="9" class="f-violet"/><circle cx="210" cy="271" r="9" class="f-teal"/><circle cx="157" cy="256.8" r="9" class="f-amber"/><circle cx="118.2" cy="218" r="9" class="f-violet"/><circle cx="104" cy="165" r="9" class="f-teal"/><circle cx="118.2" cy="112" r="9" class="f-amber"/><circle cx="157" cy="73.2" r="9" class="f-violet"/><circle cx="210" cy="59" r="9" class="f-teal"/><circle cx="263" cy="73.2" r="9" class="f-amber"/><circle cx="301.8" cy="112" r="9" class="f-violet"/></g>
<g class="ix-spin" style="animation-duration: 3.4s"><circle cx="210" cy="165" r="76" class="metal"/><g class="metal-dark"><circle cx="272" cy="165" r="6"/><circle cx="263.7" cy="196" r="6"/><circle cx="241" cy="218.7" r="6"/><circle cx="210" cy="227" r="6"/><circle cx="179" cy="218.7" r="6"/><circle cx="156.3" cy="196" r="6"/><circle cx="148" cy="165" r="6"/><circle cx="156.3" cy="134" r="6"/><circle cx="179" cy="111.3" r="6"/><circle cx="210" cy="103" r="6"/><circle cx="241" cy="111.3" r="6"/><circle cx="263.7" cy="134" r="6"/></g><circle cx="210" cy="165" r="18" class="f-paper" stroke="var(--ix-line)" stroke-width="1.5"/><path d="M210 147V183" stroke="var(--ix-line)" stroke-width="2"/></g>
<g class="ix-spin" style="animation-duration: 3s"><path d="M210 85V251" class="ln ln-dash s-teal" stroke-width="2.5"/><circle cx="210" cy="79" r="6" class="f-teal"/></g>
<g class="ln"><path d="M304 106 380 66M287 150 380 136M266 190 380 196M224 176 380 256"/></g>
<text x="386" y="70" class="t-s">Stator windings</text>
<text x="386" y="140" class="t-s">Air gap</text>
<text x="386" y="200" class="t-s">Rotor bars</text>
<text x="386" y="260" class="t-s">Shaft</text>
</svg>
<ul class="ix-legend"><li style="--ix-c: var(--ix-teal)">Phase A</li><li style="--ix-c: var(--ix-amber)">Phase B</li><li style="--ix-c: var(--ix-violet)">Phase C</li><li class="ix-dash" style="--ix-c: var(--ix-teal)">Rotating field</li></ul>
<figcaption><b>Figure 3.13 — A simplified induction motor.</b> Watch the dashed field line slowly pull ahead of the rotor: that gap is slip. Conceptual drawing; slip is exaggerated.</figcaption>
</figure>

Induction motors drive most industrial pumps, fans, conveyors and compressors; they are robust and work well with variable-frequency drives. **Synchronous motors** turn exactly with the field, using permanent magnets or an excited rotor. A **servo** is a motor, a drive and position feedback used where position, speed or torque must be controlled precisely, as in robots and machine tools—a system rather than a separate motor principle.

**Why does motor current change?** A heavier load needs more torque, and that usually changes the current. But current also depends on voltage, motor design, magnetization, speed and how the drive controls the motor. The US Department of Energy treats motor load, power factor and efficiency as related but distinct quantities [4]. **An application should not convert current into "percent load" without knowing the motor and its configuration.**

**Efficiency.** A motor that takes 24 kW of electrical power and delivers 22 kW at its shaft loses 2 kW, mostly as heat.

<figure class="ix-fig">
<div class="ix-track"><p>Electrical input · 24 kW</p><div class="ix-lane"><span class="ix-seg" style="--w: 91.67%; --ix-c: var(--ix-teal)">Mechanical output · 22 kW</span><span class="ix-seg" style="--w: 8.33%; --ix-c: var(--ix-amber)">2 kW</span></div><div class="ix-scale"><span>0</span><span style="color: var(--ix-amber); font-weight: 700">Losses become heat</span><span>24 kW</span></div></div>
<figcaption><b>Figure 3.14 — A motor's energy balance.</b> 22 ÷ 24 ≈ 91.7% efficiency. Illustrative values under steady conditions.</figcaption>
</figure>

So a motor's physical condition shows up in both its temperature and its energy use. Drive control itself belongs to the automation chapter.

### Shafts and couplings

A **shaft** carries rotation and torque. A **coupling** joins two shafts so power can pass between them; many tolerate a little misalignment or soften shocks. Both are twisted, bent and loaded over and over. A motor can be electrically perfect while its coupling is damaged or its shaft misaligned. **A "motor running" signal does not prove that power is reaching its destination.**

### Gearboxes

Motors usually spin much faster than the machinery they drive. A conveyor pulley needs to turn slowly with high torque. A **gearbox** makes that exchange: lower speed, higher torque.

<figure class="ix-fig ix-anim" data-ix-anim data-ix="gearbox">
<p class="ix-title">Gearbox explorer · ideal input 1,500 rpm, 100 Nm</p>
<svg class="ix-svg ix-narrow" viewBox="0 0 520 240" role="img" aria-labelledby="f315t">
<title id="f315t">A small input gear driven by the motor meshes with a large output gear. The small gear turns fast; the large gear turns slowly in the opposite direction with more torque.</title>
<g class="ix-spin" data-ix-gear="in" style="animation-duration: 0.8s"><circle cx="160" cy="110" r="45" fill="none" stroke="var(--ix-teal)" stroke-width="10" stroke-dasharray="11.78 11.78"/><circle cx="160" cy="110" r="40" class="box-teal"/><path d="M160 76V144M126 110H194" class="ln s-teal" stroke-width="2"/><circle cx="160" cy="110" r="7" class="f-teal"/></g>
<g class="ix-spin-rev" data-ix-gear="out" style="animation-duration: 8s"><circle cx="300" cy="110" r="95" fill="none" stroke="var(--ix-amber)" stroke-width="10" stroke-dasharray="12.43 12.43"/><circle cx="300" cy="110" r="90" class="box-amber"/><path d="M300 26V194M216 110H384M241 51 359 169M359 51 241 169" class="ln s-amber" stroke-width="2"/><circle cx="300" cy="110" r="9" class="f-amber"/></g>
<text x="160" y="222" text-anchor="middle" class="t-s">Input · motor side</text>
<text x="420" y="222" text-anchor="middle" class="t-s">Output · pulley side</text>
</svg>
<div class="ix-grid" style="margin-top: .75rem">
<div class="ix-readout"><span class="ix-k">Ratio</span><span class="ix-v" data-ix-ratio>10 : 1</span></div>
<div class="ix-readout" style="--ix-c: var(--ix-amber)"><span class="ix-k">Output speed</span><span class="ix-v" data-ix-rpm>150 rpm</span></div>
<div class="ix-readout" style="--ix-c: var(--ix-amber)"><span class="ix-k">Output torque</span><span class="ix-v" data-ix-torque>1,000 Nm</span></div>
<div class="ix-readout"><span class="ix-k">Power in → out</span><span class="ix-v" data-ix-power>15.7 → 15.7 kW</span><span class="ix-m" data-ix-loss>Ideal: no losses</span></div>
</div>
<div class="ix-controls ix-live" hidden>
<label>Reduction ratio <input type="range" min="2" max="20" step="1" value="10" data-ix-slider aria-label="Gearbox reduction ratio"> <output>10 : 1</output></label>
<button type="button" class="ix-btn" data-ix-real aria-pressed="false">Real gearbox · 95% efficient</button>
</div>
<figcaption><b>Figure 3.15 — Speed is exchanged for torque; power is not created.</b> Change the ratio and watch the output gear slow down as its torque rises. Gear sizes are illustrative and do not follow the ratio.</figcaption>
</figure>

**A gearbox does not create energy.** In an ideal gearbox, input and output power are equal. Real gearboxes lose some energy to friction and churning oil, and that loss becomes heat. Their condition depends on gear wear, bearings, alignment, lubricant quality, contamination, temperature and load, so a developing gearbox problem can show up as vibration, oil changes, heat, lower efficiency or noise.

### Bearings

Bearings support moving parts and let them move in a controlled way. They carry load and keep unwanted friction low. A rolling-element bearing has an inner ring, an outer ring, rolling elements and a cage, often with seals and lubricant. Plain bearings instead rely on a lubricant film between sliding surfaces.

<figure class="ix-fig ix-anim" data-ix-anim>
<svg class="ix-svg ix-narrow" viewBox="0 0 600 300" role="img" aria-labelledby="f316t">
<title id="f316t">A rolling-element bearing. An outer ring surrounds ten balls held by a cage, which roll on an inner ring that turns with the shaft. A small defect on the outer ring's running surface produces an impact each time a ball passes over it.</title>
<circle cx="200" cy="150" r="122" class="metal"/><circle cx="200" cy="150" r="98" class="f-paper" stroke="var(--ix-line)" stroke-width="1.5"/>
<rect x="194" y="243" width="12" height="5" rx="2" class="f-red"/>
<g class="ix-throb"><path d="M186 232 176 222M200 228V214M214 232 224 222" class="ln s-red" stroke-width="2"/></g>
<g class="ix-spin" style="animation-duration: 7s"><circle cx="200" cy="150" r="80" class="ln ln-dash"/><g class="f-paper" stroke="var(--ix-ink)" stroke-width="1.5"><circle cx="280" cy="150" r="16"/><circle cx="264.7" cy="197" r="16"/><circle cx="224.7" cy="226.1" r="16"/><circle cx="175.3" cy="226.1" r="16"/><circle cx="135.3" cy="197" r="16"/><circle cx="120" cy="150" r="16"/><circle cx="135.3" cy="103" r="16"/><circle cx="175.3" cy="73.9" r="16"/><circle cx="224.7" cy="73.9" r="16"/><circle cx="264.7" cy="103" r="16"/></g></g>
<g class="ix-spin" style="animation-duration: 3s"><circle cx="200" cy="150" r="62" class="metal"/><circle cx="200" cy="150" r="42" class="metal-dark"/><path d="M200 92V108" stroke="var(--ix-paper)" stroke-width="4"/></g>
<g class="ln"><path d="M282 68 350 44M286 166 350 120M262 162 350 180M240 150 350 236M210 250 350 274"/></g>
<text x="356" y="48" class="t-s">Outer ring</text>
<text x="356" y="124" class="t-s">Rolling elements in a cage</text>
<text x="356" y="184" class="t-s">Inner ring</text>
<text x="356" y="240" class="t-s">Shaft</text>
<text x="356" y="278" class="t-s t-red">Defect: an impact per passing ball</text>
</svg>
<figcaption><b>Figure 3.16 — A simplified rolling-element bearing.</b> The cage turns slower than the shaft; each ball that rolls over the defect strikes it once, producing a repeating pattern of impacts.</figcaption>
</figure>

A bearing's behavior depends on load, speed, lubrication, installation, temperature and contamination. A small surface defect creates repeated impacts as rolling elements pass over it, and those impacts show up in vibration. But bearing damage is not one phenomenon: ISO 15243 classifies fatigue, wear, corrosion, electrical erosion, plastic deformation, and fracture and cracking [15][10]. **Detecting unusual vibration and identifying the damage mechanism are different engineering activities.**

### Conveyors

A conveyor moves material from one place to another. Its simplicity hides many mechanical interactions.

<figure class="ix-fig">
<svg class="ix-svg" viewBox="0 0 680 300" role="img" aria-labelledby="f317t">
<title id="f317t">A belt conveyor. Material falls from a loading chute onto the belt near the tail pulley, travels on the carrying side supported by idlers, and discharges over the drive pulley at the head end. The belt returns underneath on return idlers. A gravity take-up keeps the belt in tension. A motor and gearbox turn the drive pulley.</title>
<path d="M100 36H162L148 96H114Z" class="box-amber"/>
<text x="170" y="52" class="t-s">Loading chute</text>
<path d="M80 110H540A30 30 0 0 1 540 170H80A30 30 0 0 1 80 110" fill="none" stroke="var(--ix-ink)" stroke-width="4"/>
<path class="material" d="M118 110 126 98 140 97 148 110zM178 110 186 96 202 95 210 110zM240 110 247 98 260 96 268 110zM300 110 309 95 326 96 332 110zM360 110 368 98 382 97 390 110zM420 110 428 95 442 94 452 110zM480 110 487 98 500 97 510 110z"/>
<g class="metal"><circle cx="160" cy="119" r="7"/><circle cx="240" cy="119" r="7"/><circle cx="320" cy="119" r="7"/><circle cx="400" cy="119" r="7"/><circle cx="480" cy="119" r="7"/><circle cx="190" cy="179" r="7"/><circle cx="420" cy="179" r="7"/><circle cx="500" cy="179" r="7"/></g>
<circle cx="80" cy="140" r="26" class="metal"/><circle cx="540" cy="140" r="26" class="box-teal"/>
<circle cx="300" cy="181" r="9" class="metal"/><path d="M300 190V222" class="ln"/><rect x="284" y="222" width="32" height="26" rx="3" class="metal-dark"/>
<path d="M540 166V204" class="ln ln-dash"/><rect x="450" y="204" width="116" height="34" rx="6" class="box-teal"/><text x="508" y="226" text-anchor="middle" class="t-xs">Motor and gearbox</text>
<path class="material" d="M574 128 584 136 578 140zM584 156 594 163 586 167zM590 186 600 192 592 196zM594 216 604 222 596 226z"/>
<text x="540" y="80" text-anchor="middle" class="t-s">Drive pulley</text>
<text x="612" y="160" class="t-s">Discharge</text>
<text x="80" y="198" text-anchor="middle" class="t-s">Tail pulley</text>
<text x="300" y="150" text-anchor="middle" class="t-s">Carrying idlers support the loaded belt</text>
<text x="190" y="206" text-anchor="middle" class="t-s">Return idler</text>
<text x="300" y="270" text-anchor="middle" class="t-s">Take-up keeps tension</text>
</svg>
<figcaption><b>Figure 3.17 — A simplified belt conveyor with a single drive pulley.</b> Multi-drive layouts vary considerably.</figcaption>
</figure>

The drives must supply enough effort to overcome the conveyor's resistance and do the transport work. That depends on the material load, any incline (lifting material against gravity), belt speed, the condition of rollers and idlers, belt tension, material properties, alignment, and acceleration during start-up. DIN 22101 sets out how bulk-material belt conveyors are calculated and dimensioned, in far more detail than this chapter [14].

**Traction and slip.** The drive pulley moves the belt through friction. If traction is not enough—low tension, a wet or worn pulley, an overload—the pulley turns faster than the belt.

<figure class="ix-fig ix-anim" data-ix-anim>
<svg class="ix-svg" viewBox="0 0 640 220" role="img" aria-labelledby="f318t">
<title id="f318t">Two drive pulleys turning at the same speed. On the left the belt moves with the pulley surface at 2.0 meters per second. On the right the belt slips and moves at only 1.4 meters per second although the pulley turns just as fast.</title>
<text x="150" y="24" text-anchor="middle" class="t-b">Normal traction</text>
<path d="M290 66H90A34 34 0 0 0 90 134H290" fill="none" stroke="var(--ix-ink)" stroke-width="5" stroke-dasharray="12 10" class="ix-beltmove" style="animation-duration: .33s"/>
<g class="ix-spin" style="animation-duration: 1.6s"><circle cx="90" cy="100" r="30" class="box-teal"/><path d="M90 74V126M64 100H116" class="ln s-teal" stroke-width="2"/></g>
<text x="150" y="172" text-anchor="middle" class="t-s">Pulley surface 2.0 m/s</text><text x="150" y="194" text-anchor="middle" class="t-s t-teal t-b">Belt 2.0 m/s</text>
<text x="470" y="24" text-anchor="middle" class="t-b">Slip</text>
<path d="M610 66H410A34 34 0 0 0 410 134H610" fill="none" stroke="var(--ix-ink)" stroke-width="5" stroke-dasharray="12 10" class="ix-beltmove" style="animation-duration: .47s"/>
<g class="ix-spin" style="animation-duration: 1.6s"><circle cx="410" cy="100" r="30" class="box-amber"/><path d="M410 74V126M384 100H436" class="ln s-amber" stroke-width="2"/></g>
<text x="470" y="172" text-anchor="middle" class="t-s">Pulley surface 2.0 m/s</text><text x="470" y="194" text-anchor="middle" class="t-s t-amber t-b">Belt 1.4 m/s</text>
</svg>
<figcaption><b>Figure 3.18 — Motor rotation does not prove belt motion.</b> Both pulleys turn at the same speed; only the belt tells them apart.</figcaption>
</figure>

An application that watches only motor speed can misread the conveyor's real condition. **Motor speed and belt speed are different physical quantities.**

### Pumps

A pump adds energy to a liquid so it can move through a system: water, chemicals, oil, slurry. A **centrifugal pump** uses a spinning impeller. A **positive-displacement pump** traps and pushes a fixed volume, again and again.

A pump does not decide the flow on its own. Pipes, valves, elevation and the fluid all resist it. For a centrifugal pump at fixed speed, the **operating point** is where the pump's curve meets the system's curve. The DOE and the Hydraulic Institute both stress evaluating the pump and its system together [5][8].

<figure class="ix-fig">
<svg class="ix-svg" viewBox="0 0 640 310" role="img" aria-labelledby="f319t">
<title id="f319t">Head against flow. The pump curve falls as flow increases. The system curve rises with flow. With the valve open they meet at point A, at higher flow. With a downstream valve restricted the system curve is steeper and meets the pump curve at point B, at lower flow and higher head, although the pump runs at the same speed.</title>
<path d="M70 270H610M70 270V20" class="axis"/>
<text x="610" y="292" class="t-xs" text-anchor="end">Flow</text><text x="76" y="18" class="t-xs">Head (pressure)</text>
<polyline points="70,62 123,63.4 176,67.8 229,75 282,85 335,98 388,113.8 441,132.6 494,154.2 547,178.6 600,206" class="series s-teal"/>
<polyline points="70,222 123,220.2 176,215 229,206.2 282,193.8 335,178 388,158.6 441,135.8 494,109.4 547,79.4 600,46" class="series" stroke="var(--ix-line)"/>
<polyline points="70,222 123,217.6 176,204.4 229,182.4 282,151.6 335,112 388,63.6 414.5,36.1" class="series s-amber" stroke-dasharray="9 6"/>
<path d="M444.7 134V270M347.2 101.2V270" class="ln ln-dash"/>
<circle cx="444.7" cy="134" r="7" class="f-teal"/><text x="456" y="126" class="t-b">A</text>
<circle cx="347.2" cy="101.2" r="7" class="f-amber"/><text x="326" y="92" class="t-b">B</text>
<text x="560" y="230" text-anchor="end" class="t-s t-teal">Pump curve · same speed</text>
<text x="600" y="30" text-anchor="end" class="t-s">System · valve open</text>
<text x="406" y="26" text-anchor="end" class="t-s t-amber">System · valve restricted</text>
</svg>
<figcaption><b>Figure 3.19 — The operating point belongs to the pump and its system together.</b> Restricting a downstream valve moves the point from A to B: less flow, same pump speed. Conceptual curves; real ones come from pump and system data.</figcaption>
</figure>

If a downstream valve partly clogs, the pump keeps turning at the same speed while flow drops. It is the fluid equivalent of a machine whose output changes while its motor looks normal.

**Cavitation** happens when the local liquid pressure drops low enough for vapor bubbles to form, which then collapse violently in higher-pressure regions. It causes noise, vibration, surface damage and lost performance. Low suction pressure, a restricted inlet or hot fluid can contribute. **Rising pump vibration is not necessarily a bearing problem; it may start in the fluid.**

### Compressors, turbines and generators

A **compressor** raises gas pressure, usually air for pneumatic tools, actuators and processes. Gases compress a lot, and compression changes pressure, density and temperature.

<figure class="ix-fig">
<div class="ix-row">
<div class="ix-node ix-teal"><b>Compressor</b><span>Raises pressure</span></div>
<div class="ix-node"><b>Cooler and dryer</b><span>Remove heat and moisture</span></div>
<div class="ix-node"><b>Receiver</b><span>Stores pressure</span></div>
<div class="ix-node"><b>Distribution</b><span>Pipes and filters</span></div>
<div class="ix-node ix-violet"><b>Consumers</b><span>Tools and actuators</span></div>
</div>
<div class="ix-node ix-amber ix-dashed ix-narrow" style="margin-top: 1rem; text-align: center"><b>Leaks and pressure losses</b><span>Load the compressor without producing anything useful</span></div>
<figcaption><b>Figure 3.20 — A simplified compressed-air system.</b> The compressor's load depends on the whole system [6].</figcaption>
</figure>

A compressor can use more energy with no increase in useful production, because leaks and pressure drops downstream consume it. Investigating compressed-air efficiency means investigating the whole system.

A **turbine** extracts energy from steam, hot gas, water or air and turns it into rotation; a **generator** turns rotation into electricity. A gas turbine combines compression, combustion and expansion in rotating machinery [9]. The principal conversions differ by machine:

| Equipment | Principal conversion |
|---|---|
| Motor | Electrical → mechanical |
| Generator | Mechanical → electrical |
| Pump | Mechanical → liquid flow and pressure |
| Compressor | Mechanical → gas pressure |
| Turbine | Fluid energy → mechanical |

Every one of them also stores and loses energy along the way.

### Valves, hydraulics and pneumatics

Valves isolate, regulate, redirect or block reverse flow. A valve reported as 50% open does not necessarily give 50% of maximum flow; flow depends on the valve's characteristic, the pressure difference across it and the rest of the system. And the commanded position may not be the actual one.

<figure class="ix-fig">
<ol class="ix-row">
<li class="ix-node ix-violet"><b>Commanded position</b><span>Control system asks for 50%</span></li>
<li class="ix-node ix-amber"><b>Actual position</b><span>Stem sticks at 42%</span></li>
<li class="ix-node ix-teal"><b>Physical outcome</b><span>Flow is 30% of maximum</span></li>
</ol>
<figcaption><b>Figure 3.21 — A command, an equipment state and a process outcome are three different facts.</b> Illustrative numbers. The same holds for motors, robots and pumps.</figcaption>
</figure>

When machines need straight-line motion or large forces, they often use pressurized fluid. **Hydraulics** uses liquid, usually oil, and is strong and controllable under heavy load; its concerns are leaks, contamination, heat and pressure. **Pneumatics** uses compressed air, and is simple and fast for repetitive motion; its concerns are leaks, moisture and the air's compressibility. In both, **pressure acting on an area produces force, while flow sets the speed of movement.** A pressure reading alone cannot show that an actuator reached its position.

### Thermal behavior

Furnaces, boilers, ovens, dryers, heat exchangers and refrigeration exist to change temperature. But every motor, gearbox and bearing also has thermal behavior. **Temperature is the thermal condition of a material; heat is energy that moves because of a temperature difference.** A small hot part can hold less thermal energy than a large, cooler one.

Heat moves in three ways [2]: **conduction** through solid material (from a bearing into its housing), **convection** between a surface and a moving fluid (air blowing over a motor), and **radiation** as electromagnetic waves (important in furnaces). And equipment has **thermal inertia**: its mass absorbs and releases heat over time, so temperature lags behind changes in load.

A measured temperature is the balance of heat generated inside, heat removed and heat already stored.

<figure class="ix-fig" data-ix="thermal">
<p class="ix-title">Thermal behavior explorer · motor starting at 25 °C</p>
<svg class="ix-svg" viewBox="0 0 600 260" role="img" aria-labelledby="f322t">
<title id="f322t">Temperature over three hours for a simplified motor starting at 25 degrees. With 1,000 watts of internal heat and cooling of 25 watts per degree, temperature rises quickly at first and levels off near 65 degrees.</title>
<g class="grid"><path d="M60 162.9H580M60 105.7H580M60 48.6H580"/></g>
<path d="M60 220H580M60 220V20" class="axis"/>
<g class="t-xs" text-anchor="end"><text x="52" y="224">20 °C</text><text x="52" y="167">40 °C</text><text x="52" y="110">60 °C</text><text x="52" y="53">80 °C</text></g>
<g class="t-xs" text-anchor="middle"><text x="60" y="240">0 h</text><text x="233.3" y="240">1 h</text><text x="406.7" y="240">2 h</text><text x="580" y="240">3 h</text></g>
<polyline data-ix-base points="60,205.7 103.3,170 146.7,145.4 190,128.5 233.3,116.9 276.7,108.9 320,103.5 363.3,99.7 406.7,97.1 450,95.4 493.3,94.1 536.7,93.3 580,92.7" class="series" stroke="var(--ix-line)" stroke-dasharray="7 6"/>
<polyline data-ix-curve points="60,205.7 103.3,170 146.7,145.4 190,128.5 233.3,116.9 276.7,108.9 320,103.5 363.3,99.7 406.7,97.1 450,95.4 493.3,94.1 536.7,93.3 580,92.7" class="series s-amber"/>
</svg>
<ul class="ix-legend"><li class="ix-dash" style="--ix-c: var(--ix-line)">Baseline · 1,000 W, 25 W/°C</li><li style="--ix-c: var(--ix-amber)">Current settings</li></ul>
<div class="ix-grid ix-3" style="margin-top: .75rem">
<div class="ix-readout" style="--ix-c: var(--ix-amber)"><span class="ix-k">After 3 hours</span><span class="ix-v" data-ix-t3>64.6 °C</span></div>
<div class="ix-readout"><span class="ix-k">Settles at</span><span class="ix-v" data-ix-eq>65.0 °C</span></div>
<div class="ix-readout"><span class="ix-k">Response time</span><span class="ix-v" data-ix-tau>40 min</span><span class="ix-m">Time constant</span></div>
</div>
<div class="ix-controls ix-live" hidden>
<label>Heat generated <input type="range" min="500" max="2000" step="100" value="1000" data-ix-heat aria-label="Internal heat generation in watts"> <output>1,000 W</output></label>
<label>Cooling <input type="range" min="10" max="50" step="1" value="25" data-ix-cool aria-label="Cooling in watts per degree"> <output>25 W/°C</output></label>
<button type="button" class="ix-btn" data-ix-preset="1400,25">More losses · 1,400 W</button>
<button type="button" class="ix-btn" data-ix-preset="1000,18">Less cooling · 18 W/°C</button>
<button type="button" class="ix-btn" data-ix-preset="1000,25">Reset</button>
</div>
<figcaption><b>Figure 3.22 — Heat generation, cooling and thermal inertia.</b> Try both presets: more losses and less cooling both settle near 81 °C. Only the shape of the rise differs—weaker cooling also makes the motor respond more slowly. An educational model, not a validated motor thermal model or a safe limit.</figcaption>
</figure>

This is the interpretation problem from Chapter 2, in physical form. **A temperature alone does not identify its cause.** Distinguishing extra heat from lost cooling needs more evidence: electrical losses, fan state, airflow, ambient temperature, or the way the temperature responds when the load changes.

### Vibration and resonance

Vibration is oscillating mechanical motion. Every running machine vibrates somewhat. The engineering question is whether the vibration fits the machine's construction, speed, load and condition.

<figure class="ix-fig ix-anim" data-ix-anim>
<svg class="ix-svg" viewBox="0 0 640 250" role="img" aria-labelledby="f323t">
<title id="f323t">Three conceptual vibration signals. The first is a smooth repeating wave, typical of imbalance. The second is a small wave with sharp, regularly spaced bursts, typical of repeated impacts from a bearing defect. The third is an irregular wave mixing several frequencies, typical of looseness.</title>
<defs><clipPath id="f323c"><rect x="130" y="0" width="500" height="250"/></clipPath></defs>
<g class="t-s"><text x="10" y="46" class="t-b">Steady</text><text x="10" y="64" class="t-xs">e.g. imbalance</text><text x="10" y="126" class="t-b">Impacts</text><text x="10" y="144" class="t-xs">e.g. bearing defect</text><text x="10" y="206" class="t-b">Irregular</text><text x="10" y="224" class="t-xs">e.g. looseness</text></g>
<path d="M130 50H630M130 130H630M130 210H630" class="grid"/>
<g clip-path="url(#f323c)">
<path class="series s-teal ix-wave" style="--ix-shift: -80px; stroke-width: 2.25" d="M130 50.0L132 45.7L134 41.8L136 38.7L138 36.7L140 36.0L142 36.7L144 38.7L146 41.8L148 45.7L150 50.0L152 54.3L154 58.2L156 61.3L158 63.3L160 64.0L162 63.3L164 61.3L166 58.2L168 54.3L170 50.0L172 45.7L174 41.8L176 38.7L178 36.7L180 36.0L182 36.7L184 38.7L186 41.8L188 45.7L190 50.0L192 54.3L194 58.2L196 61.3L198 63.3L200 64.0L202 63.3L204 61.3L206 58.2L208 54.3L210 50.0L212 45.7L214 41.8L216 38.7L218 36.7L220 36.0L222 36.7L224 38.7L226 41.8L228 45.7L230 50.0L232 54.3L234 58.2L236 61.3L238 63.3L240 64.0L242 63.3L244 61.3L246 58.2L248 54.3L250 50.0L252 45.7L254 41.8L256 38.7L258 36.7L260 36.0L262 36.7L264 38.7L266 41.8L268 45.7L270 50.0L272 54.3L274 58.2L276 61.3L278 63.3L280 64.0L282 63.3L284 61.3L286 58.2L288 54.3L290 50.0L292 45.7L294 41.8L296 38.7L298 36.7L300 36.0L302 36.7L304 38.7L306 41.8L308 45.7L310 50.0L312 54.3L314 58.2L316 61.3L318 63.3L320 64.0L322 63.3L324 61.3L326 58.2L328 54.3L330 50.0L332 45.7L334 41.8L336 38.7L338 36.7L340 36.0L342 36.7L344 38.7L346 41.8L348 45.7L350 50.0L352 54.3L354 58.2L356 61.3L358 63.3L360 64.0L362 63.3L364 61.3L366 58.2L368 54.3L370 50.0L372 45.7L374 41.8L376 38.7L378 36.7L380 36.0L382 36.7L384 38.7L386 41.8L388 45.7L390 50.0L392 54.3L394 58.2L396 61.3L398 63.3L400 64.0L402 63.3L404 61.3L406 58.2L408 54.3L410 50.0L412 45.7L414 41.8L416 38.7L418 36.7L420 36.0L422 36.7L424 38.7L426 41.8L428 45.7L430 50.0L432 54.3L434 58.2L436 61.3L438 63.3L440 64.0L442 63.3L444 61.3L446 58.2L448 54.3L450 50.0L452 45.7L454 41.8L456 38.7L458 36.7L460 36.0L462 36.7L464 38.7L466 41.8L468 45.7L470 50.0L472 54.3L474 58.2L476 61.3L478 63.3L480 64.0L482 63.3L484 61.3L486 58.2L488 54.3L490 50.0L492 45.7L494 41.8L496 38.7L498 36.7L500 36.0L502 36.7L504 38.7L506 41.8L508 45.7L510 50.0L512 54.3L514 58.2L516 61.3L518 63.3L520 64.0L522 63.3L524 61.3L526 58.2L528 54.3L530 50.0L532 45.7L534 41.8L536 38.7L538 36.7L540 36.0L542 36.7L544 38.7L546 41.8L548 45.7L550 50.0L552 54.3L554 58.2L556 61.3L558 63.3L560 64.0L562 63.3L564 61.3L566 58.2L568 54.3L570 50.0L572 45.7L574 41.8L576 38.7L578 36.7L580 36.0L582 36.7L584 38.7L586 41.8L588 45.7L590 50.0L592 54.3L594 58.2L596 61.3L598 63.3L600 64.0L602 63.3L604 61.3L606 58.2L608 54.3L610 50.0L612 45.7L614 41.8L616 38.7L618 36.7L620 36.0L622 36.7L624 38.7L626 41.8L628 45.7L630 50.0L632 54.3L634 58.2L636 61.3L638 63.3L640 64.0L642 63.3L644 61.3L646 58.2L648 54.3L650 50.0L652 45.7L654 41.8L656 38.7L658 36.7L660 36.0L662 36.7L664 38.7L666 41.8L668 45.7L670 50.0L672 54.3L674 58.2L676 61.3L678 63.3L680 64.0L682 63.3L684 61.3L686 58.2L688 54.3L690 50.0L692 45.7L694 41.8L696 38.7L698 36.7L700 36.0L702 36.7L704 38.7L706 41.8L708 45.7L710 50.0L712 54.3L714 58.2L716 61.3L718 63.3L720 64.0L722 63.3L724 61.3L726 58.2L728 54.3L730 50.0"/>
<path class="series s-amber ix-wave" style="--ix-shift: -80px; stroke-width: 2" d="M130 108.0L131 120.2L132 135.8L133 139.8L134 132.0L135 122.4L136 119.3L137 122.8L138 127.5L139 128.7L140 126.5L141 123.8L142 123.2L143 124.7L144 126.6L145 127.6L146 127.5L147 127.4L148 127.9L149 129.0L150 130.2L151 131.1L152 131.7L153 132.2L154 132.9L155 133.5L156 134.0L157 134.5L158 134.8L159 134.9L160 135.0L161 134.9L162 134.8L163 134.5L164 134.0L165 133.5L166 132.9L167 132.3L168 131.5L169 130.8L170 130.0L171 129.2L172 128.5L173 127.7L174 127.1L175 126.5L176 126.0L177 125.5L178 125.2L179 125.1L180 125.0L181 125.1L182 125.2L183 125.5L184 126.0L185 126.5L186 127.1L187 127.7L188 128.5L189 129.2L190 130.0L191 130.8L192 131.5L193 132.3L194 132.9L195 133.5L196 134.0L197 134.5L198 134.8L199 134.9L200 135.0L201 134.9L202 134.8L203 134.5L204 134.0L205 133.5L206 132.9L207 132.3L208 131.5L209 130.8L210 108.0L211 120.2L212 135.8L213 139.8L214 132.0L215 122.4L216 119.3L217 122.8L218 127.5L219 128.7L220 126.5L221 123.8L222 123.2L223 124.7L224 126.6L225 127.6L226 127.5L227 127.4L228 127.9L229 129.0L230 130.2L231 131.1L232 131.7L233 132.2L234 132.9L235 133.5L236 134.0L237 134.5L238 134.8L239 134.9L240 135.0L241 134.9L242 134.8L243 134.5L244 134.0L245 133.5L246 132.9L247 132.3L248 131.5L249 130.8L250 130.0L251 129.2L252 128.5L253 127.7L254 127.1L255 126.5L256 126.0L257 125.5L258 125.2L259 125.1L260 125.0L261 125.1L262 125.2L263 125.5L264 126.0L265 126.5L266 127.1L267 127.7L268 128.5L269 129.2L270 130.0L271 130.8L272 131.5L273 132.3L274 132.9L275 133.5L276 134.0L277 134.5L278 134.8L279 134.9L280 135.0L281 134.9L282 134.8L283 134.5L284 134.0L285 133.5L286 132.9L287 132.3L288 131.5L289 130.8L290 108.0L291 120.2L292 135.8L293 139.8L294 132.0L295 122.4L296 119.3L297 122.8L298 127.5L299 128.7L300 126.5L301 123.8L302 123.2L303 124.7L304 126.6L305 127.6L306 127.5L307 127.4L308 127.9L309 129.0L310 130.2L311 131.1L312 131.7L313 132.2L314 132.9L315 133.5L316 134.0L317 134.5L318 134.8L319 134.9L320 135.0L321 134.9L322 134.8L323 134.5L324 134.0L325 133.5L326 132.9L327 132.3L328 131.5L329 130.8L330 130.0L331 129.2L332 128.5L333 127.7L334 127.1L335 126.5L336 126.0L337 125.5L338 125.2L339 125.1L340 125.0L341 125.1L342 125.2L343 125.5L344 126.0L345 126.5L346 127.1L347 127.7L348 128.5L349 129.2L350 130.0L351 130.8L352 131.5L353 132.3L354 132.9L355 133.5L356 134.0L357 134.5L358 134.8L359 134.9L360 135.0L361 134.9L362 134.8L363 134.5L364 134.0L365 133.5L366 132.9L367 132.3L368 131.5L369 130.8L370 108.0L371 120.2L372 135.8L373 139.8L374 132.0L375 122.4L376 119.3L377 122.8L378 127.5L379 128.7L380 126.5L381 123.8L382 123.2L383 124.7L384 126.6L385 127.6L386 127.5L387 127.4L388 127.9L389 129.0L390 130.2L391 131.1L392 131.7L393 132.2L394 132.9L395 133.5L396 134.0L397 134.5L398 134.8L399 134.9L400 135.0L401 134.9L402 134.8L403 134.5L404 134.0L405 133.5L406 132.9L407 132.3L408 131.5L409 130.8L410 130.0L411 129.2L412 128.5L413 127.7L414 127.1L415 126.5L416 126.0L417 125.5L418 125.2L419 125.1L420 125.0L421 125.1L422 125.2L423 125.5L424 126.0L425 126.5L426 127.1L427 127.7L428 128.5L429 129.2L430 130.0L431 130.8L432 131.5L433 132.3L434 132.9L435 133.5L436 134.0L437 134.5L438 134.8L439 134.9L440 135.0L441 134.9L442 134.8L443 134.5L444 134.0L445 133.5L446 132.9L447 132.3L448 131.5L449 130.8L450 108.0L451 120.2L452 135.8L453 139.8L454 132.0L455 122.4L456 119.3L457 122.8L458 127.5L459 128.7L460 126.5L461 123.8L462 123.2L463 124.7L464 126.6L465 127.6L466 127.5L467 127.4L468 127.9L469 129.0L470 130.2L471 131.1L472 131.7L473 132.2L474 132.9L475 133.5L476 134.0L477 134.5L478 134.8L479 134.9L480 135.0L481 134.9L482 134.8L483 134.5L484 134.0L485 133.5L486 132.9L487 132.3L488 131.5L489 130.8L490 130.0L491 129.2L492 128.5L493 127.7L494 127.1L495 126.5L496 126.0L497 125.5L498 125.2L499 125.1L500 125.0L501 125.1L502 125.2L503 125.5L504 126.0L505 126.5L506 127.1L507 127.7L508 128.5L509 129.2L510 130.0L511 130.8L512 131.5L513 132.3L514 132.9L515 133.5L516 134.0L517 134.5L518 134.8L519 134.9L520 135.0L521 134.9L522 134.8L523 134.5L524 134.0L525 133.5L526 132.9L527 132.3L528 131.5L529 130.8L530 108.0L531 120.2L532 135.8L533 139.8L534 132.0L535 122.4L536 119.3L537 122.8L538 127.5L539 128.7L540 126.5L541 123.8L542 123.2L543 124.7L544 126.6L545 127.6L546 127.5L547 127.4L548 127.9L549 129.0L550 130.2L551 131.1L552 131.7L553 132.2L554 132.9L555 133.5L556 134.0L557 134.5L558 134.8L559 134.9L560 135.0L561 134.9L562 134.8L563 134.5L564 134.0L565 133.5L566 132.9L567 132.3L568 131.5L569 130.8L570 130.0L571 129.2L572 128.5L573 127.7L574 127.1L575 126.5L576 126.0L577 125.5L578 125.2L579 125.1L580 125.0L581 125.1L582 125.2L583 125.5L584 126.0L585 126.5L586 127.1L587 127.7L588 128.5L589 129.2L590 130.0L591 130.8L592 131.5L593 132.3L594 132.9L595 133.5L596 134.0L597 134.5L598 134.8L599 134.9L600 135.0L601 134.9L602 134.8L603 134.5L604 134.0L605 133.5L606 132.9L607 132.3L608 131.5L609 130.8L610 108.0L611 120.2L612 135.8L613 139.8L614 132.0L615 122.4L616 119.3L617 122.8L618 127.5L619 128.7L620 126.5L621 123.8L622 123.2L623 124.7L624 126.6L625 127.6L626 127.5L627 127.4L628 127.9L629 129.0L630 130.2L631 131.1L632 131.7L633 132.2L634 132.9L635 133.5L636 134.0L637 134.5L638 134.8L639 134.9L640 135.0L641 134.9L642 134.8L643 134.5L644 134.0L645 133.5L646 132.9L647 132.3L648 131.5L649 130.8L650 130.0L651 129.2L652 128.5L653 127.7L654 127.1L655 126.5L656 126.0L657 125.5L658 125.2L659 125.1L660 125.0L661 125.1L662 125.2L663 125.5L664 126.0L665 126.5L666 127.1L667 127.7L668 128.5L669 129.2L670 130.0L671 130.8L672 131.5L673 132.3L674 132.9L675 133.5L676 134.0L677 134.5L678 134.8L679 134.9L680 135.0L681 134.9L682 134.8L683 134.5L684 134.0L685 133.5L686 132.9L687 132.3L688 131.5L689 130.8L690 108.0L691 120.2L692 135.8L693 139.8L694 132.0L695 122.4L696 119.3L697 122.8L698 127.5L699 128.7L700 126.5L701 123.8L702 123.2L703 124.7L704 126.6L705 127.6L706 127.5L707 127.4L708 127.9L709 129.0L710 130.2L711 131.1L712 131.7L713 132.2L714 132.9L715 133.5L716 134.0L717 134.5L718 134.8L719 134.9L720 135.0L721 134.9L722 134.8L723 134.5L724 134.0L725 133.5L726 132.9L727 132.3L728 131.5L729 130.8L730 130.0"/>
<path class="series s-violet ix-wave" style="--ix-shift: -120px; stroke-width: 2" d="M130 202.8L132 195.2L134 192.1L136 194.1L138 199.1L140 203.5L142 205.1L144 204.0L146 202.1L148 201.8L150 203.8L152 207.0L154 210.2L156 212.7L158 215.2L160 218.3L162 221.8L164 223.7L166 222.0L168 216.0L170 207.6L172 200.5L174 197.9L176 200.3L178 205.5L180 210.2L182 211.9L184 210.9L186 209.1L188 208.7L190 210.5L192 213.5L194 216.4L196 218.5L198 220.6L200 223.3L202 226.2L204 227.5L206 225.2L208 218.5L210 209.5L212 201.7L214 198.3L216 200.0L218 204.5L220 208.5L222 209.5L224 207.8L226 205.3L228 204.4L230 205.6L232 208.2L234 210.6L236 212.4L238 214.1L240 216.6L242 219.4L244 220.6L246 218.3L248 211.7L250 202.8L252 195.2L254 192.1L256 194.1L258 199.1L260 203.5L262 205.1L264 204.0L266 202.1L268 201.8L270 203.8L272 207.0L274 210.2L276 212.7L278 215.2L280 218.3L282 221.8L284 223.7L286 222.0L288 216.0L290 207.6L292 200.5L294 197.9L296 200.3L298 205.5L300 210.2L302 211.9L304 210.9L306 209.1L308 208.7L310 210.5L312 213.5L314 216.4L316 218.5L318 220.6L320 223.3L322 226.2L324 227.6L326 225.2L328 218.5L330 209.5L332 201.7L334 198.3L336 200.0L338 204.5L340 208.5L342 209.5L344 207.8L346 205.3L348 204.4L350 205.6L352 208.2L354 210.6L356 212.4L358 214.1L360 216.6L362 219.4L364 220.6L366 218.3L368 211.7L370 202.7L372 195.2L374 192.1L376 194.1L378 199.1L380 203.5L382 205.1L384 204.0L386 202.1L388 201.8L390 203.8L392 207.0L394 210.2L396 212.7L398 215.2L400 218.3L402 221.8L404 223.7L406 222.0L408 216.0L410 207.6L412 200.5L414 197.9L416 200.3L418 205.5L420 210.2L422 211.9L424 210.9L426 209.1L428 208.7L430 210.5L432 213.5L434 216.4L436 218.5L438 220.6L440 223.3L442 226.2L444 227.6L446 225.2L448 218.5L450 209.5L452 201.7L454 198.3L456 200.0L458 204.5L460 208.5L462 209.5L464 207.8L466 205.3L468 204.4L470 205.6L472 208.2L474 210.6L476 212.4L478 214.1L480 216.6L482 219.4L484 220.6L486 218.3L488 211.6L490 202.7L492 195.2L494 192.1L496 194.1L498 199.1L500 203.5L502 205.1L504 204.0L506 202.1L508 201.8L510 203.8L512 207.0L514 210.2L516 212.7L518 215.1L520 218.3L522 221.8L524 223.7L526 222.0L528 216.0L530 207.6L532 200.5L534 197.9L536 200.3L538 205.5L540 210.2L542 211.9L544 210.9L546 209.1L548 208.7L550 210.5L552 213.5L554 216.4L556 218.5L558 220.6L560 223.3L562 226.2L564 227.6L566 225.2L568 218.5L570 209.5L572 201.7L574 198.3L576 200.0L578 204.5L580 208.5L582 209.5L584 207.8L586 205.3L588 204.4L590 205.6L592 208.2L594 210.6L596 212.4L598 214.1L600 216.6L602 219.4L604 220.6L606 218.3L608 211.6L610 202.7L612 195.2L614 192.1L616 194.1L618 199.1L620 203.5L622 205.1L624 204.0L626 202.1L628 201.8L630 203.8L632 207.0L634 210.2L636 212.7L638 215.1L640 218.3L642 221.8L644 223.7L646 222.0L648 216.0L650 207.6L652 200.5L654 197.9L656 200.3L658 205.5L660 210.2L662 211.9L664 210.9L666 209.1L668 208.7L670 210.5L672 213.5L674 216.4L676 218.5L678 220.6L680 223.3L682 226.2L684 227.6L686 225.2L688 218.5L690 209.4L692 201.7L694 198.3L696 200.0L698 204.5L700 208.5L702 209.5L704 207.8L706 205.3L708 204.4L710 205.6L712 208.2L714 210.6L716 212.4L718 214.1L720 216.6L722 219.4L724 220.6L726 218.3L728 211.6L730 202.7L732 195.2L734 192.1L736 194.2L738 199.1L740 203.5L742 205.1L744 203.9L746 202.1L748 201.8L750 203.8L752 207.0L754 210.2L756 212.7L758 215.1L760 218.3L762 221.8L764 223.7L766 222.0L768 216.0L770 207.6"/>
</g>
</svg>
<figcaption><b>Figure 3.23 — Conceptual vibration patterns.</b> Different mechanisms leave different signatures, but real diagnostic signals are far more complex and no single waveform proves a condition.</figcaption>
</figure>

Common sources are **imbalance** (uneven rotating mass), **misalignment** (connected shafts pushing on each other), **looseness**, **bearing damage**, **gear damage**, **cavitation** and **external excitation** from nearby machines through the structure.

Every structure also has **natural frequencies** at which it responds strongly. A periodic force near one of them is amplified. That is **resonance**.

<figure class="ix-fig" data-ix="resonance">
<p class="ix-title">Resonance explorer · natural frequency 30 Hz</p>
<svg class="ix-svg" viewBox="0 0 600 260" role="img" aria-labelledby="f324t">
<title id="f324t">Vibration response against excitation frequency for a simple damped structure with a natural frequency of 30 hertz. The response rises to five times the static response at 30 hertz and falls away on either side. The current excitation, 25 hertz, gives about 2.9 times.</title>
<g class="grid"><path d="M60 153.3H580M60 86.7H580M60 20H580"/></g>
<path d="M60 220H580M60 220V20" class="axis"/>
<g class="t-xs" text-anchor="end"><text x="52" y="224">0×</text><text x="52" y="157">2×</text><text x="52" y="91">4×</text><text x="52" y="24">6×</text></g>
<g class="t-xs" text-anchor="middle"><text x="60" y="240">0 Hz</text><text x="190" y="240">15</text><text x="320" y="240">30</text><text x="450" y="240">45</text><text x="580" y="240">60 Hz</text></g>
<path d="M320 30V220" class="ln ln-dash s-red"/><text x="326" y="42" class="t-xs t-red">Natural frequency</text>
<polyline data-ix-curve points="60,186.7 103.3,185.8 146.7,182.6 190,176 233.3,161.7 276.7,124.3 298.3,83 320,53.5 341.7,100 363.3,142.5 406.7,179.5 450,194.1 493.3,201.6 536.7,206.1 580,209" class="series s-violet"/>
<path data-ix-mark d="M276.7 124.3V220" class="ln s-teal" stroke-width="2.5"/><circle data-ix-dot cx="276.7" cy="124.3" r="7" class="f-teal"/>
</svg>
<div class="ix-grid" style="margin-top: .75rem">
<div class="ix-readout" style="--ix-c: var(--ix-teal)"><span class="ix-k">Excitation</span><span class="ix-v" data-ix-f>25 Hz</span><span class="ix-m" data-ix-rpm>A shaft turning at 1,500 rpm</span></div>
<div class="ix-readout" style="--ix-c: var(--ix-amber)"><span class="ix-k">Response</span><span class="ix-v" data-ix-amp>2.9×</span><span class="ix-m">Relative to a slowly applied force</span></div>
</div>
<div class="ix-controls ix-live" hidden>
<label>Excitation frequency <input type="range" min="5" max="55" step="0.5" value="25" data-ix-slider aria-label="Excitation frequency in hertz"> <output>25 Hz</output></label>
</div>
<figcaption><b>Figure 3.24 — The same machine, the same condition, very different vibration.</b> Move the excitation toward 30 Hz. Illustrative single-frequency structure with 10% damping; real machines have several natural frequencies.</figcaption>
</figure>

Resonance explains why a machine can run smoothly at one speed and shake at another with no new damage at all. **Speed and operating conditions are essential context for interpreting vibration.** Measurement and signal processing come in later chapters.

### Machine tools and robots

CNC machines cut, drill, mill and turn by controlled movement. Industrial robots position tools, parts and products through coordinated joints. Both combine motors, transmissions, structures, feedback devices and control. A robot has limits of payload, reach, speed and joint torque; a CNC machine has limits of spindle speed, tool load, rigidity and positioning. **The structure decides which operations are possible; the control system decides how they are carried out.**

## Worked Example: Reconstructing What Our Conveyor Is Doing

We now have enough physics to return to the conveyor. The aim is not to calculate every property. It is to build a useful physical explanation of its behavior.

### One belt, three drives

The conveyor is not "an asset containing three motors". It is a coupled mechanical system.

<figure class="ix-fig">
<svg class="ix-svg" viewBox="0 0 640 260" role="img" aria-labelledby="f325t">
<title id="f325t">One conveyor belt loop driven by three drive pulleys. Each pulley is turned by its own motor and gearbox. All three push on the same belt, so their contributions add up to a shared tension and a change in one drive changes the load on the others. Drive 2 is highlighted.</title>
<defs><marker id="f325a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 10 5 0 10z" class="f-teal"/></marker></defs>
<text x="320" y="24" text-anchor="middle" class="t-s">Material moves →</text>
<path class="material" d="M110 70 118 58 132 57 140 70zM190 70 198 56 214 55 222 70zM270 70 277 58 290 56 298 70zM350 70 359 55 376 56 382 70zM430 70 438 58 452 57 460 70zM510 70 517 58 530 57 540 70z"/>
<path d="M70 70H570A30 30 0 0 1 570 130H70A30 30 0 0 1 70 70" fill="none" stroke="var(--ix-ink)" stroke-width="4"/>
<text x="320" y="106" text-anchor="middle" class="t-s">One belt: every drive pulls on the same tension</text>
<circle cx="170" cy="148" r="18" class="box-teal"/><circle cx="320" cy="148" r="18" class="box-amber"/><circle cx="470" cy="148" r="18" class="box-teal"/>
<path d="M170 166V190M320 166V190M470 166V190" class="ln ln-dash"/>
<rect x="120" y="190" width="100" height="48" rx="8" class="box-teal"/><text x="170" y="210" text-anchor="middle" class="t-b">Drive 1</text><text x="170" y="228" text-anchor="middle" class="t-xs">20 → 28 kW</text>
<rect x="270" y="190" width="100" height="48" rx="8" class="box-amber"/><text x="320" y="210" text-anchor="middle" class="t-b">Drive 2</text><text x="320" y="228" text-anchor="middle" class="t-xs t-amber">20 → 5 kW</text>
<rect x="420" y="190" width="100" height="48" rx="8" class="box-teal"/><text x="470" y="210" text-anchor="middle" class="t-b">Drive 3</text><text x="470" y="228" text-anchor="middle" class="t-xs">20 → 27 kW</text>
</svg>
<figcaption><b>Figure 3.25 — A conceptual multi-drive arrangement.</b> Earlier chapters did not specify the real drive layout; this is a functional illustration. Values are the synthetic 08:00 → 10:00 observations.</figcaption>
</figure>

All three drives serve one physical objective, so their behavior is interdependent. A change in one drive's contribution changes the operating conditions of the others.

### How much material is on the belt?

The belt is 60 m long and moves at 2 m/s, so material takes about 30 seconds to cross it. At 300 t/h, about 83.3 kg of material enters every second. Under uniform, steady loading, that puts roughly 2.5 tonnes on the carrying side at any moment.

<figure class="ix-fig" data-ix="beltload">
<p class="ix-title">Conveyor material explorer · 60 m, uniform loading</p>
<div class="ix-grid ix-4">
<div class="ix-readout"><span class="ix-k">Travel time</span><span class="ix-v" data-ix-travel>30.0 s</span></div>
<div class="ix-readout"><span class="ix-k">Mass flow</span><span class="ix-v" data-ix-flow>83.3 kg/s</span></div>
<div class="ix-readout" style="--ix-c: var(--ix-amber)"><span class="ix-k">Load per meter</span><span class="ix-v" data-ix-perm>41.7 kg/m</span></div>
<div class="ix-readout" style="--ix-c: var(--ix-amber)"><span class="ix-k">On the belt</span><span class="ix-v" data-ix-tonnes>2.50 t</span></div>
</div>
<div class="ix-track"><p>Load per meter of belt</p><div class="ix-gauge" style="height: 1.4rem"><i data-ix-gauge style="--w: 16.7%; --ix-c: var(--ix-amber)"></i></div><div class="ix-scale"><span>0</span><span>125 kg/m</span><span>250 kg/m</span></div></div>
<p class="ix-status" data-ix-status style="--ix-c: var(--ix-teal)"><b>Nominal operation.</b> The arithmetic is consistent; whether the belt can carry this load is a separate question.</p>
<div class="ix-controls ix-live" hidden>
<label>Belt speed <input type="range" min="0.5" max="3" step="0.1" value="2" data-ix-speed aria-label="Belt speed in meters per second"> <output>2.0 m/s</output></label>
<label>Feed rate <input type="range" min="100" max="400" step="10" value="300" data-ix-feed aria-label="Feed rate in tonnes per hour"> <output>300 t/h</output></label>
</div>
<figcaption><b>Figure 3.26 — Material inventory from steady flow and travel time.</b> Halve the speed while keeping the feed: the load per meter doubles. Belt capacity and allowable loading are not modeled.</figcaption>
</figure>

Slowing the belt to 1 m/s with the same feed doubles the travel time to 60 s and the material on the belt to 5 tonnes. Does that mean the belt can carry it? No. That depends on belt width, material density, loading geometry and allowable load. **A speed reduction meant to protect one part of the conveyor can create a different physical problem if the feed does not change.** Mathematical consistency is not physical feasibility.

### What do the drives collectively provide?

The three drives start at about 20 kW each, 60 kW in total, with the belt at 2 m/s. If, for illustration, all 60 kW reached the belt without transmission losses, that is an effective driving force of 60,000 W ÷ 2 m/s = **30,000 N**, or 30 kN. A real conveyor loses some power in gearboxes and transmissions, and the effective force is not the same as total belt tension. We also do not know this conveyor's incline or resistance well enough to derive its power from first principles. But the relationship tells us what the drives provide together.

### Load sharing and shrinking margin

At 08:00 each drive delivers 20 of its rated 30 kW. At 10:00 the split is 28, 5 and 27 kW—still 60 kW in total. Drive 1 now has about 2 kW left before its nameplate rating; Drive 3 about 3 kW. These are simple nameplate margins, not validated continuous or short-term limits. But the direction is clear: **the conveyor's ability to compensate has shrunk.** What if Drive 2 stops contributing altogether?

<figure class="ix-fig" data-ix="drivemargin">
<p class="ix-title">Drive margin explorer · rated 30 kW per drive</p>
<div class="ix-bars" style="--ix-cols: 3; padding-left: 4.5rem">
<span class="ix-limit" style="--at: 75%"><span style="left: 0; translate: none; bottom: auto; top: 0.3rem">Rated<br>30 kW</span></span>
<div><span class="ix-val" data-ix-val="0">27.5 kW</span><span class="ix-bar" data-ix-bar="0" style="--h: 68.75%; --ix-c: var(--ix-teal)"></span></div>
<div><span class="ix-val" data-ix-val="1">5 kW</span><span class="ix-bar" data-ix-bar="1" style="--h: 12.5%; --ix-c: var(--ix-amber)"></span></div>
<div><span class="ix-val" data-ix-val="2">27.5 kW</span><span class="ix-bar" data-ix-bar="2" style="--h: 68.75%; --ix-c: var(--ix-teal)"></span></div>
</div>
<div class="ix-bars-labels" style="--ix-cols: 3; padding-left: 4.5rem"><span>Drive 1</span><span>Drive 2</span><span>Drive 3</span></div>
<p class="ix-status" data-ix-status style="--ix-c: var(--ix-amber)"><b>Within nameplate, barely.</b> Drives 1 and 3 each carry 27.5 kW, leaving 2.5 kW of nominal margin. That is not a statement that operation is permitted.</p>
<div class="ix-controls ix-live" hidden>
<label>Total demand <input type="range" min="45" max="75" step="1" value="60" data-ix-demand aria-label="Total mechanical demand in kilowatts"> <output>60 kW</output></label>
<label>Drive 2 contribution <input type="range" min="0" max="20" step="1" value="5" data-ix-d2 aria-label="Drive 2 contribution in kilowatts"> <output>5 kW</output></label>
<button type="button" class="ix-btn" data-ix-preset="60,20">08:00 · balanced</button>
<button type="button" class="ix-btn" data-ix-preset="60,5">10:00 · 5 kW</button>
<button type="button" class="ix-btn" data-ix-preset="60,0">Drive 2 lost</button>
</div>
<figcaption><b>Figure 3.27 — How much compensation is left?</b> Set Drive 2 to zero: the others need 30 kW each, with no nominal margin at all. Assumes the remaining demand splits equally (Chapter 1's real split was 28/27) and that a failed drive adds no resistance. Educational only: it says nothing about permitted operation, transient capability or real load-sharing control.</figcaption>
</figure>

The assumption that an unavailable drive simply contributes zero is not universally true. A seized gearbox *resists* movement. A drive that is electrically disabled but still mechanically coupled behaves differently from one that is disconnected. A stopped, loaded conveyor may need more effort to restart than it needed to keep moving. **What "Drive 2 unavailable" means physically depends on the failure mechanism and the mechanical arrangement.**

### Why is Drive 2 getting hotter while doing less?

Drive 2's contribution falls while its temperature rises. That sounds contradictory, but energy conservation says it is possible.

<figure class="ix-fig">
<div class="ix-track"><p>Operating point A · input 22 kW</p><div class="ix-lane"><span class="ix-seg" style="--w: 90.9%; --ix-c: var(--ix-teal)">Mechanical output · 20 kW</span><span class="ix-seg" style="--w: 9.1%; --ix-c: var(--ix-amber)">2 kW</span></div></div>
<div class="ix-track"><p>Operating point B · input 9 kW</p><div class="ix-lane"><span class="ix-seg" style="--w: 22.73%; --ix-c: var(--ix-teal)">5 kW out</span><span class="ix-seg" style="--w: 18.18%; --ix-c: var(--ix-amber)">4 kW losses</span></div><div class="ix-scale"><span>0</span><span>11 kW</span><span>22 kW</span></div></div>
<figcaption><b>Figure 3.28 — Less useful output, more heat.</b> Point B delivers a quarter of the work and loses twice as much energy as heat. The electrical inputs are teaching assumptions, not part of the Chapter 1 observations.</figcaption>
</figure>

We do not know whether Drive 2's losses actually grew. A meaningful assessment keeps several physical hypotheses open:

| Hypothesis | Possible physical effect | Evidence needed |
|---|---|---|
| Drive torque limit | Less delivered torque | Drive status, limit settings |
| Cooling degradation | Higher internal temperature | Fan state, airflow |
| Electrical fault | Changed torque or losses | Electrical diagnostics |
| Coupling damage | Less power transmitted | Inspection, shaft behavior |
| Gearbox deterioration | Resistance, vibration, heat | Oil condition, vibration, inspection |
| Load-sharing change | Different split between drives | Configuration and change history |
| Measurement error | Apparent, not real, change | Independent measurement |

Notice that mechanical degradation does not always make a drive contribute *less*. Extra mechanical resistance could just as well make it draw *more*. The pattern can only be interpreted with the whole drive and control arrangement in view.

### What we can now say

The drives share one mechanical job. The belt carries about 2.5 tonnes. The remaining margin has shrunk. Temperature may be rising because losses grew or cooling weakened. Vibration may be changing because mechanical interactions changed. We still cannot name the root cause.

**Physical understanding improves the quality of our questions before it improves the certainty of our answers.**

## Alternatives and Trade-offs

Different technologies solve similar physical problems in different ways, and an intelligent system has to represent each one's capabilities and failure mechanisms correctly.

<figure class="ix-fig">
<div class="ix-grid ix-4">
<div class="ix-node ix-teal ix-plain"><b>Belt conveyor</b><span>Watch traction, tension, loading, belt wear</span></div>
<div class="ix-node ix-plain"><b>Roller conveyor</b><span>Discrete items; zones may be driven separately</span></div>
<div class="ix-node ix-plain"><b>Screw conveyor</b><span>Helix in a trough; blockage and wear dominate</span></div>
<div class="ix-node ix-plain"><b>Chain conveyor</b><span>Heavy duty; chain tension, lubrication, sprockets</span></div>
</div>
<figcaption><b>Figure 3.29 — Four ways to move material, four sets of failure mechanisms.</b> A model built for belt slip does not transfer to a chain conveyor.</figcaption>
</figure>

**Single or multiple drives.** One drive is mechanically simpler, but losing it stops the conveyor. Several drives share power and need coordination; the consequence of losing one depends on the remaining capacity and the arrangement, and diagnostics must look at individual *and* collective behavior. **Multiple drives do not automatically provide redundancy.** All of them may be needed to meet the intended operating conditions.

**Continuous or cyclic duty.** A conveyor motor may run for hours; a packaging actuator may start and stop hundreds of times an hour. Even with similar average energy use, their thermal and mechanical histories differ, and repeated acceleration creates its own wear and fatigue. A digital system should represent the **duty cycle**, not just accumulated operating hours.

**Manufacturing processes** transform material, not just move it.

<figure class="ix-fig">
<div class="ix-grid ix-3">
<div class="ix-node ix-plain"><b>Machining</b><span>Removes material · cutting force, tool wear, heat</span></div>
<div class="ix-node ix-plain"><b>Forming</b><span>Deforms material · force, temperature, tooling</span></div>
<div class="ix-node ix-plain"><b>Casting</b><span>Fills a mold · temperature, filling, cooling</span></div>
<div class="ix-node ix-plain"><b>Joining</b><span>Welds, bonds, fastens · heat input, fit-up</span></div>
<div class="ix-node ix-plain"><b>Additive</b><span>Builds layers · deposition, thermal history</span></div>
<div class="ix-node ix-plain"><b>Assembly and packaging</b><span>Positions and secures · fit, force, sequence</span></div>
</div>
<figcaption><b>Figure 3.30 — Six families of physical transformation</b> and what governs their quality [3].</figcaption>
</figure>

An application has to know which transformation a machine performs. A rise in cutting force may mean tool wear—or the expected result of machining a harder material. **The production context is part of the physical explanation.**

**Material flow.** Chapter 2 introduced buffers and bottlenecks operationally. Their physical basis is **material conservation**: material that enters a system leaves it, accumulates in it, or is transformed or wasted. If 300 t/h flows in and 250 t/h flows out, 50 t/h accumulates until the feed changes, capacity appears or the buffer is physically full.

**Cycle time and takt time.** Cycle time is how long a station takes per product. **Takt time** is the pace demand requires: 480 products in eight available hours means one every 60 seconds.

<figure class="ix-fig">
<div class="ix-bars" style="--ix-cols: 3; height: 11rem">
<span class="ix-limit" style="--at: 60%"><span>Takt 60 s</span></span>
<div><span class="ix-val">45 s</span><span class="ix-bar" style="--h: 45%; --ix-c: var(--ix-teal)"></span></div>
<div><span class="ix-val">75 s</span><span class="ix-bar" style="--h: 75%; --ix-c: var(--ix-amber)"></span></div>
<div><span class="ix-val">50 s</span><span class="ix-bar" style="--h: 50%; --ix-c: var(--ix-teal)"></span></div>
</div>
<div class="ix-bars-labels" style="--ix-cols: 3"><span>Station A</span><span>Station B</span><span>Station C</span></div>
<figcaption><b>Figure 3.31 — A station slower than takt cannot meet demand on its own.</b> Station B needs 75 s per product against a 60 s takt.</figcaption>
</figure>

If Station B cannot run in parallel, no schedule fixes it. **The bottleneck comes from physical processing capability, not just scheduling**, and planning software must respect equipment capacity rather than assume that requested production is achievable.

## Failure and Physical Degradation

### Degradation is not failure

Equipment changes over time: surfaces wear, lubricants age, materials see repeated loading, insulation ages, contamination gets in. **Degradation** is a change in physical condition that may reduce an asset's ability to do its job. **Failure** happens when it can no longer perform a required function.

<figure class="ix-fig">
<svg class="ix-svg" viewBox="0 0 640 300" role="img" aria-labelledby="f332t">
<title id="f332t">Equipment condition declining over time. Two horizontal lines mark the condition needed for two different duties. The curve crosses the line for full-rate duty first and the line for reduced duty later, so the same degradation is a functional failure for one duty and still acceptable for the other.</title>
<path d="M60 270H620M60 270V20" class="axis"/>
<text x="40" y="30" class="t-xs" transform="rotate(-90 40 30)" text-anchor="end">Condition</text>
<text x="620" y="292" class="t-xs" text-anchor="end">Time</text>
<path d="M60 110H620" class="ln ln-dash s-amber" stroke-width="2"/><text x="66" y="102" class="t-xs t-amber">Needed for full-rate duty</text>
<path d="M60 190H620" class="ln ln-dash" stroke-width="2"/><text x="66" y="182" class="t-xs">Needed for reduced duty</text>
<path d="M60 60H200C280 64 360 100 430 150S540 240 600 262" class="series s-teal"/>
<circle cx="366" cy="110" r="7" class="f-amber"/><text x="376" y="96" class="t-s t-b">Fails full-rate duty</text>
<circle cx="485" cy="190" r="7" class="f-red"/><text x="495" y="176" class="t-s t-b">Fails reduced duty</text>
<text x="230" y="48" class="t-xs">Degrading, still functional</text>
</svg>
<figcaption><b>Figure 3.32 — Failure is defined against a required function.</b> A damaged bearing can keep turning; a pump can run while missing its required flow; a machine can keep producing parts that fail inspection.</figcaption>
</figure>

### Wear, fatigue and lubrication

**Wear** is the gradual loss or deterioration of material on interacting surfaces. It changes dimensions, clearances, surface finish and resistance. Abrasive particles, poor lubrication and bad contact conditions accelerate it. Possible evidence: growing clearance, changed vibration, metal particles in oil, heat, lower efficiency.

**Fatigue** is damage caused by repeated loading, even when no single load would break the part.

<figure class="ix-fig">
<ol class="ix-row">
<li class="ix-node"><b>Repeated loading</b><span>Cycles of torque, vibration, stress</span></li>
<li class="ix-node ix-amber"><b>Crack starts</b><span>Usually invisible</span></li>
<li class="ix-node ix-amber"><b>Crack grows</b><span>A little each cycle</span></li>
<li class="ix-node ix-red"><b>Fracture or spalling</b><span>Often sudden</span></li>
</ol>
<figcaption><b>Figure 3.33 — Conceptual fatigue progression.</b> Real crack growth depends on material, geometry, loading and environment.</figcaption>
</figure>

Operating cycles, torque swings, vibration and structural stress all feed fatigue, so **operating hours alone cannot represent accumulated fatigue exposure.**

**Lubricants** keep surfaces apart, reduce wear, manage friction and sometimes carry heat away. Problems come from too little, too much, the wrong viscosity, contamination, leaks or age—and they reinforce themselves.

<figure class="ix-fig ix-anim" data-ix-anim>
<div class="ix-loop ix-narrow">
<ol class="ix-stack ix-tight ix-seq" style="--ix-dur: 7s">
<li class="ix-node ix-amber"><b>Lubricant film weakens</b><span>Surfaces begin to touch</span></li>
<li class="ix-node ix-amber"><b>More friction</b><span>More resistance</span></li>
<li class="ix-node ix-amber"><b>More heat</b><span>Temperature rises</span></li>
<li class="ix-node ix-amber"><b>Lubricant degrades faster</b><span>Viscosity falls</span></li>
<li class="ix-node ix-red"><b>More wear and particles</b><span>Contamination grows</span></li>
</ol>
<div class="ix-return" aria-hidden="true"><span>Each step feeds the next</span></div>
</div>
<figcaption><b>Figure 3.34 — Lubrication degradation is a reinforcing loop.</b> A small initial problem can grow into a much larger one.</figcaption>
</figure>

### Misalignment, imbalance and electrical degradation

<figure class="ix-fig ix-anim" data-ix-anim>
<svg class="ix-svg" viewBox="0 0 640 230" role="img" aria-labelledby="f335t">
<title id="f335t">Left: misalignment. Two shafts joined by a coupling sit at slightly different heights, pushing extra force into the bearings on both sides. Right: imbalance. A rotor with a heavy spot creates a force that rotates with the shaft.</title>
<defs><marker id="f335a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 10 5 0 10z" class="f-red"/></marker></defs>
<text x="160" y="24" text-anchor="middle" class="t-b">Misalignment</text>
<rect x="30" y="96" width="120" height="18" rx="4" class="metal"/><rect x="172" y="108" width="120" height="18" rx="4" class="metal"/>
<rect x="142" y="86" width="38" height="50" rx="6" class="box-amber"/>
<rect x="60" y="114" width="30" height="26" class="metal-dark"/><rect x="232" y="126" width="30" height="26" class="metal-dark"/>
<path d="M75 176V146" class="ln s-red" stroke-width="2.5" marker-end="url(#f335a)"/><path d="M247 70V100" class="ln s-red" stroke-width="2.5" marker-end="url(#f335a)"/>
<text x="160" y="200" text-anchor="middle" class="t-s">Shaft axes do not line up</text><text x="160" y="218" text-anchor="middle" class="t-xs">Extra load on bearings and coupling</text>
<path d="M320 20V210" class="ln ln-dash"/>
<text x="480" y="24" text-anchor="middle" class="t-b">Imbalance</text>
<g class="ix-spin" style="animation-duration: 1.4s"><circle cx="480" cy="110" r="80" fill="none"/><circle cx="480" cy="110" r="62" class="metal"/><circle cx="480" cy="110" r="10" class="metal-dark"/><circle cx="480" cy="66" r="11" class="f-amber"/><path d="M480 55V38" class="ln s-red" stroke-width="2.5"/><path d="M480 30 473 40H487Z" class="f-red"/></g>
<text x="480" y="200" text-anchor="middle" class="t-s">Mass unevenly distributed</text><text x="480" y="218" text-anchor="middle" class="t-xs">A force that rotates once per turn</text>
</svg>
<figcaption><b>Figure 3.35 — Two different mechanisms, both causing vibration.</b> Telling them apart needs suitable measurements and knowledge of the mechanical arrangement.</figcaption>
</figure>

**Electrical machines** suffer insulation ageing, loose connections, supply problems, winding faults and rotor faults. These change current, torque, temperature and mechanical behavior. The coupling runs both ways: a mechanical problem can produce an electrical symptom, and an electrical problem a mechanical one. **Motor current is evidence about the whole electromechanical system**, not only its electrical parts.

**Corrosion and contamination.** Dust, moisture, chemicals, abrasive material and temperature swings attack surfaces, interfere with lubrication, cooling and sealing, and change degradation rates. Environmental information is part of equipment context: two identical machines in different environments degrade differently.

### Cascading failures

A local problem can change the loading of connected components, which can create new problems.

<figure class="ix-fig ix-anim" data-ix-anim>
<ol class="ix-stack ix-tight ix-narrow ix-seq" style="--ix-dur: 7s">
<li class="ix-node ix-amber"><b>Initial degradation</b><span>Drive 2 loses usable capability</span></li>
<li class="ix-node ix-amber"><b>Physical redistribution</b><span>Drives 1 and 3 compensate</span></li>
<li class="ix-node ix-amber"><b>Reduced margin</b><span>The remaining drives run nearer their limits</span></li>
<li class="ix-node ix-amber"><b>Additional stress</b><span>Thermal or mechanical limits approach</span></li>
<li class="ix-node ix-red"><b>System interruption</b><span>Capability runs out or protection trips</span></li>
</ol>
<figcaption><b>Figure 3.36 — One possible cascade in the conveyor scenario.</b> Protection, design margins and control behavior can stop it at any step.</figcaption>
</figure>

Not every local failure cascades. The engineering task is to know which relationships let a failure spread and which mechanisms contain it.

### Failure-mode analysis

Established methods ask different questions. **FMEA** (failure modes and effects analysis, IEC 60812 [18]) asks how each component or function can fail and with what effect. **Fault-tree analysis** (IEC 61025 [19]) asks which combinations of events produce an undesired outcome. **Root-cause analysis** asks what conditions produced an incident. **Reliability-centered maintenance** asks which maintenance suits each function, failure behavior and consequence [11].

| Component | Failure mode | Possible effect | Evidence |
|---|---|---|---|
| Motor | Reduced torque capability | Smaller contribution | Drive diagnostics |
| Gearbox | Gear-surface damage | Changed power transmission | Vibration, oil condition |
| Bearing | Surface fatigue | Impacts and vibration | Vibration, inspection |
| Idler | Seizure | Extra resistance | Local heat, power |
| Belt | Surface damage or tear | Lost transport capability | Visual inspection |
| Drive pulley | Insufficient traction | Belt slip | Pulley vs belt speed |
| Chute | Blockage | Material build-up | Level, flow |
| Cooling fan | Reduced airflow | Hotter motor | Airflow, fan state |

A conceptual exercise, not a complete safety or reliability analysis of a real conveyor.

### Recovery must be physical too

Chapter 2 introduced maintenance strategies and the P–F interval. The right strategy follows the failure mechanism: gradual wear suits condition monitoring; a sudden failure with no reliable warning needs something else. And replacing a damaged bearing does not fix what damaged it. If misalignment, contamination or poor lubrication caused the damage, the new bearing will go the same way. **A recovered digital state is not a recovered physical state.**

## Safety, Security and Operational Constraints

### A stopped machine still holds energy

One of the biggest differences between physical and software systems is stored energy. A machine that has received a stop command may still be dangerous.

<figure class="ix-fig">
<div class="ix-grid ix-4">
<div class="ix-node ix-amber"><b>Rotational</b><span>Coasting shafts, flywheels, rotors</span></div>
<div class="ix-node ix-amber"><b>Pressure</b><span>Hydraulic oil, compressed air</span></div>
<div class="ix-node ix-amber"><b>Gravitational</b><span>Raised or suspended loads</span></div>
<div class="ix-node ix-amber"><b>Elastic</b><span>Tensioned belts, springs</span></div>
</div>
<p class="ix-note">Plus residual electrical charge, hot surfaces and hazardous substances.</p>
<figcaption><b>Figure 3.37 — Energy that can remain after a stop.</b></figcaption>
</figure>

**A software state of `stopped` does not mean the equipment is safe to approach.** Hazardous-energy control—isolation, release of stored energy and verification before work—is an established discipline [12][13], and it stays with authorized people and validated mechanisms.

### Stopping, restarting and permission

If the conveyor stops during production, tonnes of material stay on the belt. Restarting may need more effort than running an empty belt, depending on loading, incline, drive capacity, tension and braking. **A conveyor that ran fine before it stopped is not automatically able to restart.**

<figure class="ix-fig">
<ol class="ix-row">
<li class="ix-node ix-teal"><b>Physical feasibility</b><span>Can the equipment do it?</span></li>
<li class="ix-node ix-violet"><b>Operational suitability</b><span>Should it, under current conditions?</span></li>
<li class="ix-node ix-amber"><b>Operational authority</b><span>Is it authorized through procedure and control?</span></li>
</ol>
<figcaption><b>Figure 3.38 — Three separate questions.</b> A yes to one does not answer the others.</figcaption>
</figure>

An application can investigate whether something is physically feasible without having any authority to do it. The boundaries from Chapters 1 and 2 still apply.

**Security has physical consequences.** A wrong speed setpoint, a falsified pressure reading or an unauthorized configuration change acts on real machinery. Security requirements must account for that link between data and physical behavior. Industrial cybersecurity and functional safety get their own chapters later.

## Design Guidance

**Start with the physical function.** A conveyor's job is not to keep a motor turning; it is to transport material under specified conditions. That decides which observations matter.
**Decompose to the level of the question.** One asset is enough for production reporting. Condition monitoring may need drives, bearings, gearboxes, pulleys and idlers.
**Model interactions, not just containment.** What drives this component? What receives its output, supports it, cools it, lubricates it, shares its load? Which measurements describe it, and what depends on it?
**Follow the transformation chain.** Measuring each stage shows where behavior changes.

<figure class="ix-fig">
<ol class="ix-row">
<li class="ix-node"><b>Electrical energy</b><small>Voltage, current, power</small></li>
<li class="ix-node ix-teal"><b>Motor</b><small>Torque, speed</small></li>
<li class="ix-node ix-teal"><b>Shaft and coupling</b><small>Alignment, vibration</small></li>
<li class="ix-node ix-teal"><b>Impeller</b><small>Energy into liquid</small></li>
<li class="ix-node ix-violet"><b>Hydraulic process</b><small>Pressure, flow</small></li>
</ol>
<figcaption><b>Figure 3.39 — The physical chain of a motor-driven pump,</b> with what can be observed at each stage. The same idea applies to conveyors and compressors.</figcaption>
</figure>

**Give every measurement a physical meaning, not just a name.**

```json
{ "asset_id": "conveyor-01/drive-02", "quantity": "motor_shaft_power", "value": 5.0, "unit": "kW",
  "method": "drive_estimate", "operating_mode": "steady_production" }
```

This says which quantity, on which component, obtained how, under which conditions. `{ "tag": "P02", "value": 5 }` says none of that.

**Use conditions, not universal thresholds.** The same temperature is fine for one component and abnormal for another; the same vibration means different things at different speeds; the same current corresponds to different loads.
**Respect physical timescales.**

<figure class="ix-fig">
<ol class="ix-timeline ix-5">
<li style="--ix-c: var(--ix-violet)"><b>Electrical</b><span>Milliseconds and below</span></li>
<li style="--ix-c: var(--ix-red)"><b>Mechanical impacts</b><span>Milliseconds to seconds</span></li>
<li style="--ix-c: var(--ix-teal)"><b>Acceleration and transport</b><span>Seconds to minutes</span></li>
<li style="--ix-c: var(--ix-amber)"><b>Thermal</b><span>Minutes to hours</span></li>
<li style="--ix-c: var(--ix-line)"><b>Degradation</b><span>Cycles, hours to years</span></li>
</ol>
<figcaption><b>Figure 3.40 — Physical processes run on very different clocks.</b> Qualitative ranges; actual values depend on the equipment.</figcaption>
</figure>

A reading once a minute may be fine for thermal behavior and useless for bearing impacts.

**Check physical consistency.** Positive shaft power at zero speed. Material discharged from a stationary belt. A buffer filling while more leaves than arrives. None of these proves a sensor fault; each shows that the data and the assumed physical model must be reconciled—and sometimes the model is what is wrong.
**Keep the model separate from the machine.** A simple model that ignores belt stretch and idler resistance is fine for material travel time and wrong for braking forces. Model fidelity follows the decision it supports; the digital twin chapter returns to this.

Verification follows the same physics. Check that measurements belong to the right component, keep their units, balance material and energy plausibly, distinguish start-up from steady running, and respect validated limits. Test diagnostic logic against situations that look alike but are not: warm-up after start versus heating at steady load, vibration after a speed change versus vibration at constant speed, power rising with feed versus rising without it, a motor turning while the belt slows. And after an intervention, a work order marked complete is organizational evidence; normal physical behavior under comparable conditions is separate evidence. Both are needed.

## Summary

Industrial machines take in energy and material, perform physical transformations and produce observable behavior. Their state evolves with their structure, operating conditions, environment and history. Measurements are consequences of that physics, never the whole of it.

The core ideas transfer across equipment. Energy is conserved, so extra input without extra output means losses grew somewhere. Constant speed does not mean constant effort. Torque without motion does no work. Gearboxes trade speed for torque without creating energy. A pump's flow belongs to its whole system. Temperature balances heat in, heat out and heat stored. Vibration depends on speed and structure as much as on damage. Degradation is not failure, and failure is defined against a function.

The conveyor showed what this buys. Three drives share one belt carrying 2.5 tonnes; as Drive 2 weakens, the others lose margin; its rising temperature has several competing physical explanations; and "Drive 2 unavailable" means different things depending on how it failed.

<figure class="ix-fig">
<ol class="ix-stack ix-tight ix-narrow">
<li class="ix-node"><b>Physical principles</b><span>Conservation, causality, dynamics, coupling, constraints, degradation</span></li>
<li class="ix-node ix-amber"><b>Equipment behavior</b><span>Motors, transmissions, conveyors, pumps, heat, vibration</span></li>
<li class="ix-node ix-teal"><b>Observable evidence</b><span>The part of the state a sensor can see</span></li>
<li class="ix-node ix-teal"><b>Interpretation</b><span>Competing explanations, honest uncertainty</span></li>
<li class="ix-node ix-violet"><b>Decisions</b><span>Feasible, suitable and authorized</span></li>
</ol>
<figcaption><b>Figure 3.41 — Physical knowledge is the foundation of meaningful industrial understanding.</b></figcaption>
</figure>

| Do not confuse | With |
|---|---|
| Electrical input power | Mechanical output power |
| Energy | Power |
| Constant speed | Constant effort |
| Torque | Rotational speed |
| Motor speed | Belt speed |
| Temperature | Heat |
| Pressure | Flow |
| Valve command | Process outcome |
| Rated capability | Available capability |
| Vibration | Confirmed damage |
| Physical state | Sensor observations |
| Degradation | Functional failure |
| Stopped equipment | Safely isolated equipment |
| Physical feasibility | Operational authorization |

**The role of intelligent industrial software is not to invent how machinery behaves. It is to represent that behavior faithfully enough to support meaningful observations, interpretations and decisions.**

## What Comes Next

We now have three foundations: [what intelligent industrial systems are](chapter-01-from-industrial-automation-to-intelligent-industrial-systems.html), [why organizations need them](chapter-02-why-do-we-need-intelligent-industrial-systems.html), and how the physical world they interact with works.

One link is missing. How does a temperature become an electrical signal? How does vibration become a digital recording, rotation a speed measurement, and a digital decision a physical action? **[Chapter 4 — Sensors, Actuators and Embedded Systems](chapter-04-sensors-actuators-and-embedded-systems.html)** covers the interface between physical reality and digital information: measurement principles, signal chains, actuators and the embedded devices that connect them.

## Frequently Asked Questions

**Q: Do software engineers need to become mechanical engineers to build IIoT systems?**
No. They need enough physical understanding to represent equipment correctly, recognize the limits of their data and work well with domain experts.

**Q: Can AI learn machine behavior without physics?**
It can learn useful patterns from observations. Physical knowledge is what tells you whether those patterns are meaningful, transferable and consistent with what the equipment can do.

**Q: Can motor current tell me the mechanical load?**
It can support a load estimate under suitable assumptions and calibration. On its own, current is not a direct measure of mechanical output.

**Q: Is higher vibration always a sign of degradation?**
No. Speed, load, resonance, external sources and operating mode all change vibration without any new damage.

**Q: Is rated motor power the most a motor can ever produce?**
Not necessarily. The rating describes specified conditions. Short-term capability, thermal limits, drive limits and permitted duty come from the equipment specifications.

## Glossary Terms Introduced
- **Energy conservation**: Energy is never lost, only converted; extra input without extra output means losses grew.
- **Torque**: The turning effect of a force about an axis, in newton-meters.
- **Inertia**: Resistance to changes in motion.
- **Slip**: The speed difference between an induction motor's field and its rotor; also, belt movement slower than the pulley surface.
- **Operating envelope**: The combinations of operating conditions in which equipment may run.
- **Operating point (pump)**: Where the pump curve meets the system curve.
- **Cavitation**: Formation and violent collapse of vapor bubbles in a liquid.
- **Thermal inertia**: Resistance to rapid temperature change because of stored heat.
- **Resonance**: Strongly amplified vibration near a structure's natural frequency.
- **Takt time**: The production interval required to meet demand.
- **Fatigue**: Damage caused by repeated loading below the breaking load.
- **FMEA**: Failure modes and effects analysis.

## References and Further Reading

<ol class="ix-refs">
<li>[1] OpenStax (Rice University). <a href="https://openstax.org/books/university-physics-volume-1/pages/7-4-power">University Physics, Volume 1</a>.<span>Force, energy, power, rotational motion and fluids, at an accessible level.</span></li>
<li>[2] OpenStax (Rice University). <a href="https://openstax.org/books/college-physics/pages/14-introduction-to-heat-and-heat-transfer-methods">College Physics — Heat and Heat Transfer Methods</a>.<span>Temperature, heat, conduction, convection and radiation.</span></li>
<li>[3] MIT OpenCourseWare. <a href="https://ocw.mit.edu/courses/2-008-design-and-manufacturing-ii-spring-2025/">2.008 Design and Manufacturing II</a> (Spring 2025).<span>Manufacturing processes, process physics and production systems.</span></li>
<li>[4] US Department of Energy. <a href="https://www.energy.gov/cmei/ito/motor-systems">Motor Systems</a>.<span>Motor loading, drives, efficiency and system assessment.</span></li>
<li>[5] US Department of Energy. <a href="https://www.energy.gov/cmei/ito/pump-systems">Pump Systems</a>.<span>Pumps, operating conditions and system-level energy performance.</span></li>
<li>[6] US Department of Energy, Better Plants. <a href="https://betterbuildingssolutioncenter.energy.gov/better-plants/compressed-air">Compressed Air</a>.<span>Compression, distribution, leaks and demand.</span></li>
<li>[7] US Department of Energy. <a href="https://www.energy.gov/cmei/ito/process-heat-basics">Process Heat Basics</a>.<span>Industrial thermal processes.</span></li>
<li>[8] Hydraulic Institute. <a href="https://www.pumps.org/">pumps.org</a>.<span>Pump standards, system curves and operating points.</span></li>
<li>[9] US Department of Energy. <a href="https://www.energy.gov/hgeo/how-gas-turbine-power-plants-work">How Gas Turbine Power Plants Work</a>.<span>Compression, combustion and expansion in a turbine.</span></li>
<li>[10] SKF. <a href="https://evolution.skf.com/bearing-damage-analysis-iso-15243-is-here-to-help-you/">Bearing Damage Analysis — ISO 15243</a>.<span>A practitioner's introduction to bearing damage modes.</span></li>
<li>[11] NASA. <a href="https://www.nasa.gov/fred/documents/operations-and-maintenance/">Operations and Maintenance</a>.<span>Reliability-centered maintenance principles.</span></li>
<li>[12] Health and Safety Executive. <a href="https://www.hse.gov.uk/work-equipment-machinery/maintenance.htm">Maintenance of Work Equipment</a>.<span>Isolation and stored energy during maintenance.</span></li>
<li>[13] OSHA. <a href="https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.147">29 CFR 1910.147 — Control of Hazardous Energy</a>.<span>Lockout/tagout requirements in the US.</span></li>
<li>[14] DIN 22101:2011-12. <a href="https://www.dinmedia.de/en/standard/din-22101/145598666">Continuous conveyors — Belt conveyors for loose bulk materials</a>.<span>Calculation and dimensioning; a revision was in draft at the time of writing.</span></li>
<li>[15] ISO 15243:2017. <a href="https://www.iso.org/standard/59619.html">Rolling bearings — Damage and failures</a>.<span>Terms, characteristics and causes of bearing damage.</span></li>
<li>[16] ISO 17359:2018. <a href="https://www.iso.org/standard/71194.html">Condition monitoring and diagnostics of machines — General guidelines</a>.<span>How condition-monitoring programmes are structured.</span></li>
<li>[17] ISO 13373-1:2002. <a href="https://www.iso.org/standard/21831.html">Vibration condition monitoring — Part 1: General procedures</a>.<span>Vibration measurement for condition monitoring.</span></li>
<li>[18] IEC 60812:2018. <a href="https://webstore.iec.ch/en/publication/26359">Failure modes and effects analysis (FMEA and FMECA)</a>.<span>The standard FMEA method.</span></li>
<li>[19] IEC 61025:2006. <a href="https://webstore.iec.ch/en/publication/4311">Fault tree analysis (FTA)</a>.<span>The standard fault-tree method.</span></li>
</ol>

The conveyor, its drive observations and every new number in this chapter are synthetic teaching examples. Equipment drawings are simplified, and the interactive explorers are educational models, not engineering tools. Standards are described by their published scope; their full texts were not reviewed clause by clause.

## Revision History
| Version | Date | Changes |
|---------|------|---------|
| v1.0 | 2026-12-14 | Initial website edition, condensed from the manuscript (evidence date 2026-12-08). |
