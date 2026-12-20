# From Industrial Automation to Intelligent Industrial Systems

## If You Only Read One Section

> **The Industrial Internet of Things is not about connecting machines to the internet.** It is about giving industrial systems the ability to observe physical processes, exchange meaningful information, understand operational conditions, support better decisions and, where appropriate, influence physical behavior.

Industrial machines have been automated for decades.

Factories already have sensors, controllers, networks, protection mechanisms and computerized production systems. Industry 4.0 did not invent these capabilities.

What changes is the scope within which information becomes available, the ability to relate previously isolated systems to one another, and the ability to use that information to improve a whole operation rather than control a single machine.

Consider five statements about an industrial motor.

| Capability | Statement |
|---|---|
| Mechanization | The motor can perform mechanical work. |
| Automation | The motor can operate under programmable control. |
| Connectivity | Other systems can obtain information about the motor. |
| Intelligence | Systems can interpret the motor's behavior in its operating context. |
| Adaptation | The operation can respond appropriately to what it learns. |

Each capability builds on the previous ones. An intelligent industrial system does not remove the need for reliable mechanics, electronics, control engineering or human expertise. It depends on them.

The mental model we will use throughout this handbook is a loop between the physical world and the systems that observe and influence it.

<figure class="ix-fig ix-anim" data-ix-anim>
<div class="ix-loop ix-narrow">
<ol class="ix-stack ix-tight ix-seq">
<li class="ix-node"><b>Physical world</b><span>Machines, materials, energy and people</span></li>
<li class="ix-node ix-teal"><b>Observe</b><span>Acquire measurements and events</span></li>
<li class="ix-node ix-teal"><b>Contextualize</b><span>Establish identity, meaning and relationships</span></li>
<li class="ix-node ix-teal"><b>Understand</b><span>Estimate state, diagnose and predict</span></li>
<li class="ix-node ix-violet"><b>Decide</b><span>Evaluate possible operational responses</span></li>
<li class="ix-node ix-amber"><b>Act</b><span>Execute authorized and validated operations</span></li>
<li class="ix-node"><b>Verify</b><span>Establish the resulting physical condition</span></li>
</ol>
<div class="ix-return" aria-hidden="true"><span>Continuous interaction with the physical world</span></div>
</div>
<figcaption><b>Figure 1.1 — The industrial observation-to-action model.</b> An IIoT system may implement only part of this loop. The highlighted step travels the loop once every few seconds.</figcaption>
</figure>

The value of an industrial system does not come from the number of connected devices, the volume of collected data or the sophistication of its artificial intelligence. It comes from better physical and operational outcomes.

One constraint distinguishes industrial engineering from most software domains.

**The physical world cannot be rolled back.**

A database transaction can be reversed and a deployment can be restored. A damaged machine, an overheated material, a contaminated batch or an injury cannot be undone by restoring software state. Modern software techniques still apply, but they must be adapted to a domain in which computation has physical consequences.

Six distinctions run through the whole handbook:

- Physical reality is not the same as its digital representation.
- Connectivity is not the same as interoperability.
- Observations are not the same as understanding.
- Intelligence is not the same as operational authority.
- Successful execution is not the same as a successful physical outcome.
- Technical capability is not the same as operational value.

## The Opening Problem: A Conveyor That Cannot Explain Itself

### An ordinary industrial operation

Imagine a factory that uses a 60-meter conveyor to transport raw material between two production stages. Three electric motor drives move the belt. The conveyor has an automation system, protection mechanisms and an operator interface, and it has worked for years.

<figure class="ix-fig ix-anim" data-ix-anim>
<svg class="ix-svg" viewBox="0 0 640 340" role="img" aria-labelledby="f12t">
<title id="f12t">A belt conveyor carrying material from left to right, driven by three motor drives. Drives 1 and 3 are operating; Drive 2 is highlighted as developing an abnormality.</title>
<defs><clipPath id="f12clip"><rect x="62" y="36" width="516" height="40"/></clipPath><marker id="f12a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0 10 5 0 10z" class="f-teal"/></marker></defs>
<text x="320" y="18" text-anchor="middle" class="t-s">Material movement</text>
<line x1="150" y1="30" x2="490" y2="30" class="ln s-teal" stroke-width="2.5" marker-end="url(#f12a)"/>
<g clip-path="url(#f12clip)"><g class="ix-belt-load">
<path class="material" d="M40 76 48 62 62 60 70 76zM98 76 106 58 122 56 130 76zM160 76 166 64 178 61 188 76zM220 76 229 57 246 59 252 76zM278 76 287 63 300 62 308 76zM340 76 348 58 362 57 372 76zM400 76 406 62 420 60 428 76zM458 76 468 57 484 58 490 76zM520 76 528 63 541 61 550 76zM580 76 588 58 602 57 612 76zM640 76 646 62 660 60 668 76z"/>
</g></g>
<rect x="60" y="76" width="520" height="12" rx="6" class="metal-dark"/>
<rect x="60" y="88" width="520" height="46" class="f-paper" stroke="var(--ix-line)" stroke-width="1.25"/>
<g class="metal"><circle cx="150" cy="111" r="12"/><circle cx="236" cy="111" r="12"/><circle cx="320" cy="111" r="12"/><circle cx="404" cy="111" r="12"/><circle cx="490" cy="111" r="12"/></g>
<rect x="60" y="134" width="520" height="9" rx="4.5" class="metal"/>
<circle cx="60" cy="110" r="36" class="metal"/><circle cx="580" cy="110" r="36" class="metal"/>
<g class="ix-spin"><circle cx="60" cy="110" r="14" class="f-paper" stroke="var(--ix-line)" stroke-width="1.5"/><path d="M60 82v56M32 110h56" stroke="var(--ix-line)" stroke-width="1.5"/></g>
<g class="ix-spin"><circle cx="580" cy="110" r="14" class="f-paper" stroke="var(--ix-line)" stroke-width="1.5"/><path d="M580 82v56M552 110h56" stroke="var(--ix-line)" stroke-width="1.5"/></g>
<path d="M150 146v44M320 146v44M490 146v44" class="ln ln-dash" stroke-width="2"/>
<rect x="124" y="190" width="52" height="28" rx="5" class="metal"/><rect x="294" y="190" width="52" height="28" rx="5" class="metal"/><rect x="464" y="190" width="52" height="28" rx="5" class="metal"/>
<rect x="104" y="224" width="92" height="52" rx="8" class="box-teal"/><path d="M122 234v32M134 234v32M146 234v32M158 234v32M170 234v32M182 234v32" class="ln s-teal"/>
<g class="ix-throb"><rect x="274" y="224" width="92" height="52" rx="8" class="box-amber"/><path d="M292 234v32M304 234v32M316 234v32M328 234v32M340 234v32M352 234v32" class="ln s-amber"/></g>
<rect x="444" y="224" width="92" height="52" rx="8" class="box-teal"/><path d="M462 234v32M474 234v32M486 234v32M498 234v32M510 234v32M522 234v32" class="ln s-teal"/>
<text x="150" y="302" text-anchor="middle" class="t-b">Drive 1</text><text x="320" y="302" text-anchor="middle" class="t-b">Drive 2</text><text x="490" y="302" text-anchor="middle" class="t-b">Drive 3</text>
<text x="150" y="324" text-anchor="middle" class="t-s t-teal">Operating</text><text x="320" y="324" text-anchor="middle" class="t-s t-amber">Developing abnormality</text><text x="490" y="324" text-anchor="middle" class="t-s t-teal">Operating</text>
</svg>
<figcaption><b>Figure 1.2 — The multi-drive conveyor used throughout the handbook.</b> Conceptual drawing; dashed links show functional drive relationships, not a mechanical arrangement.</figcaption>
</figure>

It can start and stop, regulate speed, detect configured faults and report its status. From an automation perspective, it does its job.

One morning, Drive 2 begins to behave abnormally. Its mechanical condition may be deteriorating, its vibration is changing and its temperature is rising. It contributes less effort than expected, and the other two drives compensate.

The belt is still moving. Material is still delivered. The operator sees a conveyor that appears to work normally.

### The information already exists

Different parts of the plant hold different pieces of the story.

| Component | Available information |
|---|---|
| Motor drive | Current, speed, estimated torque, drive status |
| Temperature and vibration sensors | Thermal and mechanical observations |
| PLC and SCADA | Machine state, operating mode, operator-visible alarms |
| Production system | Material flow and production requirements |
| Maintenance system | Previous failures, inspections and repairs |
| Enterprise system | Spare parts and procurement |
| Equipment documentation | Ratings and limits |

The factory is not short of information. It is short of integration, context and shared understanding. A drive may know its torque has changed, the maintenance system may know a bearing was replaced six months ago, and the production system may know the load is higher than usual. No single system establishes the whole situation.

<figure class="ix-fig">
<div class="ix-grid ix-split">
<div class="ix-node ix-plain"><b>Drive data</b><span>Torque · Current</span></div>
<div class="ix-node ix-plain"><b>Sensors</b><span>Heat · Vibration</span></div>
<div class="ix-node ix-plain"><b>PLC / SCADA</b><span>State · Alarms</span></div>
<div class="ix-node ix-plain"><b>Production</b><span>Load · Throughput</span></div>
<div class="ix-node ix-plain"><b>Maintenance</b><span>History · Repairs</span></div>
<div class="ix-node ix-plain"><b>Documentation</b><span>Limits · Ratings</span></div>
</div>
<p class="ix-note">Information exists. Understanding remains fragmented.</p>
<figcaption><b>Figure 1.3 — Information silos in a conventional industrial environment.</b></figcaption>
</figure>

### The opportunity

Now add one capability. A system continuously acquires authorized observations from the existing equipment. It knows the three drives belong to the same conveyor and that their behavior must be read against throughput, operating mode and equipment ratings. It notices that one drive is diverging, checks whether production, configuration or measurement quality explains it, and presents the evidence to the operator and the maintenance engineer while the conveyor is still running.

It replaces nothing: not the PLC, not the drives, not the protection functions, not the engineers. It adds the ability to reason about the operation across existing information boundaries.

That is the fundamental opportunity of IIoT, and it raises the question behind this handbook:

**How do we design industrial systems that understand enough about their physical environment to support better operations without introducing unacceptable complexity, uncertainty or risk?**

Answering it draws on automation, mechanical and electrical engineering, networking, distributed systems, data engineering, cybersecurity, operations management and artificial intelligence. IIoT lives at their intersection.

## From Automation to Industry 4.0

### The evolution of industrial systems

Industrial revolutions are a useful, if approximate, way of describing how production capabilities have grown. Older technologies do not disappear when a new era begins: steam-era machinery, conventional electrical equipment, programmable automation and connected systems often coexist in one economy.

<figure class="ix-fig">
<ol class="ix-timeline">
<li style="--ix-c: var(--ix-line)"><b>Industry 1.0</b><em>Mechanization · late 18th century</em><span>Water and steam power extend human mechanical capability.</span></li>
<li style="--ix-c: var(--ix-amber)"><b>Industry 2.0</b><em>Electrification · late 19th century</em><span>Electric power, standard parts and assembly lines bring scale.</span></li>
<li style="--ix-c: var(--ix-violet)"><b>Industry 3.0</b><em>Programmable automation · 1970s on</em><span>Electronics, PLCs, computers and robots automate control.</span></li>
<li style="--ix-c: var(--ix-teal)"><b>Industry 4.0</b><em>Connected cyber-physical systems · 2010s on</em><span>Assets, software and organizations share interoperable information.</span></li>
</ol>
<figcaption><b>Figure 1.4 — Four industrial eras and the capability each extended:</b> mechanical power, production scale, programmable control, and information integration. The boundaries are approximate.</figcaption>
</figure>

The German Industrie 4.0 initiative was formalized in recommendations presented at Hannover Messe on April 8, 2013 [1].

The interesting step is from 3.0 to 4.0. Industry 3.0 made machines programmable. Industry 4.0 seeks to make industrial systems interoperable and their information usable across equipment, software and organizational boundaries. A production line does not become an Industry 4.0 line because it contains robots; robots have been in factories for decades. The question is how their operation connects to other machines, production requirements, maintenance, engineering models and business decisions.

### Industrial automation

Industrial automation uses control systems to operate physical equipment with reduced manual intervention: regulating motor speed, holding a furnace temperature, positioning a robot, operating valves or sorting parcels.

Most of it works through feedback. If the conveyor should move at 2.0 m/s and the measured speed is 1.8 m/s, the controller uses that difference to adjust the drive.

<figure class="ix-fig">
<svg class="ix-svg" viewBox="0 0 640 250" role="img" aria-labelledby="f15t">
<title id="f15t">Closed control loop: setpoint, controller, actuator and process in sequence; a sensor measures the process and feeds the measurement back to the controller.</title>
<defs><marker id="f15a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 10 5 0 10z" class="f-line"/></marker></defs>
<rect x="6" y="30" width="134" height="68" rx="10" class="box"/><text x="73" y="60" text-anchor="middle" class="t-b">Setpoint</text><text x="73" y="82" text-anchor="middle" class="t-s">Desired speed</text>
<rect x="170" y="30" width="134" height="68" rx="10" class="box-teal"/><text x="237" y="60" text-anchor="middle" class="t-b">Controller</text><text x="237" y="82" text-anchor="middle" class="t-s">Control logic</text>
<rect x="334" y="30" width="134" height="68" rx="10" class="box"/><text x="401" y="60" text-anchor="middle" class="t-b">Actuator</text><text x="401" y="82" text-anchor="middle" class="t-s">Motor drive</text>
<rect x="498" y="30" width="134" height="68" rx="10" class="box"/><text x="565" y="60" text-anchor="middle" class="t-b">Process</text><text x="565" y="82" text-anchor="middle" class="t-s">Conveyor</text>
<path d="M140 64h28M304 64h28M468 64h28" class="ln" marker-end="url(#f15a)"/>
<rect x="334" y="150" width="134" height="64" rx="10" class="box-teal"/><text x="401" y="178" text-anchor="middle" class="t-b">Sensor</text><text x="401" y="200" text-anchor="middle" class="t-s">Measured speed</text>
<path d="M565 98v84h-95" class="ln" marker-end="url(#f15a)"/>
<path d="M334 182H237v-82" class="ln s-teal" stroke-width="2" marker-end="url(#f15a)"/>
<text x="245" y="208" class="t-s t-teal">Feedback</text>
</svg>
<figcaption><b>Figure 1.5 — A closed-loop control system.</b> The controller acts on the difference between desired and measured behavior.</figcaption>
</figure>

The controller can run entirely on local industrial hardware. It needs no internet, cloud or machine learning. Feedback, sensing and automated decisions existed long before IIoT.

### Machine-to-machine communication

Machine-to-machine (M2M) communication is automated exchange between devices. Two conveyors in sequence are a simple case: the downstream conveyor reports whether it can accept material, and the upstream controller adjusts according to predefined logic.

<figure class="ix-fig">
<div class="ix-row ix-both ix-narrow">
<div class="ix-box"><p class="ix-head">Conveyor A</p><div class="ix-node ix-teal"><b>Local controller</b><span>Machine state</span></div></div>
<div class="ix-box"><p class="ix-head">Conveyor B</p><div class="ix-node ix-teal"><b>Local controller</b><span>Machine state</span></div></div>
</div>
<p class="ix-note">Direct, purpose-built exchange: availability signal ⇄ conditional feed</p>
<figcaption><b>Figure 1.6 — Machine-to-machine communication.</b></figcaption>
</figure>

M2M systems were often built for one application and a fixed set of participants. IIoT extends the idea toward reusable information with many authorized consumers. The line is not absolute, and M2M remains one of IIoT's building blocks.

| Question | Typical M2M emphasis | Typical IIoT emphasis |
|---|---|---|
| Who communicates? | Devices and machines | Devices, services, applications and organizations |
| Who consumes the information? | Predetermined participants | Potentially many authorized consumers |
| How reusable is it? | Often application-specific | Intended for broader reuse |
| Is the internet required? | No | No |

### IoT and the Industrial Internet of Things

The Internet of Things extends communication and computation to identifiable physical objects: a thermostat, a meter, a vehicle, an environmental sensor. A "thing" does not have to reach the public internet. It may use a local network, a fieldbus or a gateway. The key capability is making physical objects and their information accessible to digital systems.

IIoT applies the same capability to manufacturing, energy, mining, transport, logistics, utilities and other infrastructure. What makes it different is not that the equipment is industrial, but the combination of operational requirements, physical consequences, heterogeneous infrastructure and long equipment lifecycles. A home thermostat and a bearing temperature sensor may use the same sensing principle and still have very different engineering requirements.

| Dimension | Typical consumer IoT | Typical IIoT |
|---|---|---|
| Objective | Convenience and services | Operational performance |
| Failure consequences | Usually inconvenience | Lost production, damage or safety risk |
| Lifetime | A few years | Often decades |
| Environment | Relatively controlled | Dust, heat, vibration, interference |
| Timing | Usually flexible | Set by process deadlines |
| Updates | Frequent and remote | Controlled and validated |
| Loss of connectivity | The app stops working | The physical process keeps running |

These are tendencies, not rules. Requirements must come from the specific system.

### Industry 4.0

Industry 4.0 is the broader transformation. It covers connected assets, cyber-physical systems, digital engineering, interoperable production, organizational processes and integrated value chains. IIoT is one of its key enablers, but the terms are not interchangeable.

<figure class="ix-fig">
<div class="ix-box ix-violet ix-narrow" style="--ix-c: var(--ix-violet)">
<p class="ix-head">Industry 4.0<span>Industrial transformation and value chains</span></p>
<div class="ix-box" style="--ix-c: var(--ix-teal)">
<p class="ix-head">Connected industrial systems<span>IIoT · CPS · Information integration</span></p>
<div class="ix-box" style="--ix-c: var(--ix-amber)">
<p class="ix-head">Industrial automation<span>Control · Coordination · Regulation</span></p>
<div class="ix-node"><b>Physical equipment and processes</b></div>
</div>
</div>
</div>
<figcaption><b>Figure 1.7 — Scopes of industrial capability.</b> Automation asks how to control a process. IIoT asks how to make industrial information available and useful across systems. Industry 4.0 asks how to transform operations with integrated digital and physical capabilities. A conceptual view, not a formal taxonomy.</figcaption>
</figure>

### Digitization, digitalization and digital transformation

These terms are often used interchangeably, but they describe different kinds of change, a distinction OECD publications also make [9].

<figure class="ix-fig">
<ol class="ix-timeline ix-3">
<li style="--ix-c: var(--ix-line)"><b>Digitization</b><em>The information changes</em><span>Paper inspection records become digital records. The process may stay the same.</span></li>
<li style="--ix-c: var(--ix-teal)"><b>Digitalization</b><em>The process changes</em><span>Continuous temperature data notifies maintenance automatically instead of a once-per-shift check.</span></li>
<li style="--ix-c: var(--ix-violet)"><b>Digital transformation</b><em>The operating model changes</em><span>Maintenance, production and procurement coordinate around equipment condition.</span></li>
</ol>
<figcaption><b>Figure 1.8 — Three levels of digital change.</b> Buying a digital product does not by itself transform anything; transformation shows in how the organization behaves.</figcaption>
</figure>

Chapter 2 looks at what drives these changes and why organizations need them.

### Cyber-physical systems

A cyber-physical system (CPS) couples computation with a physical process. The computation observes or influences physical behavior, and that behavior shapes the next computation. A temperature-controlled furnace is a classic example.

<figure class="ix-fig">
<svg class="ix-svg ix-narrow" viewBox="0 0 520 330" role="img" aria-labelledby="f19t">
<title id="f19t">A computational system above a physical system. Measurements flow up from the physical system; control inputs flow down to it.</title>
<defs><marker id="f19t1" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 0 10 5 0 10z" class="f-teal"/></marker><marker id="f19a1" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 0 10 5 0 10z" class="f-amber"/></marker></defs>
<rect x="60" y="8" width="400" height="98" rx="12" class="box-violet"/>
<text x="260" y="42" text-anchor="middle" class="t-b">Computational system</text><text x="260" y="66" text-anchor="middle" class="t-s">Control logic · Models · State</text><text x="260" y="88" text-anchor="middle" class="t-s">Determines appropriate inputs</text>
<rect x="60" y="222" width="400" height="98" rx="12" class="box-amber"/>
<text x="260" y="256" text-anchor="middle" class="t-b">Physical system</text><text x="260" y="280" text-anchor="middle" class="t-s">Heating · Material · Thermal behavior</text><text x="260" y="302" text-anchor="middle" class="t-s">Evolves according to physical laws</text>
<path d="M150 218V116" class="ln s-teal" stroke-width="3" marker-end="url(#f19t1)"/><text x="164" y="160" class="t-s t-teal">Measurements</text>
<path d="M370 110v102" class="ln s-amber" stroke-width="3" marker-end="url(#f19a1)"/><text x="356" y="186" text-anchor="end" class="t-s t-amber">Control inputs</text>
</svg>
<figcaption><b>Figure 1.9 — A cyber-physical system.</b> The two systems continuously influence each other.</figcaption>
</figure>

The most important consequence is that **the physical state and the measured state are different things**. A bearing has an actual condition. A vibration sensor produces observations influenced by that condition, but also by mounting, environment and other vibration sources. A measurement is evidence about reality, not reality itself. Monitoring, estimation, digital twins, predictive maintenance and industrial AI all rest on that distinction.

## Smart Factories, Connected Products and Industry 5.0

### Smart factories

A smart factory is not a factory without people. It is one in which equipment, information systems and people coordinate through reliable digital capabilities. When a product variant changes, the production order can carry the approved configuration, equipment parameters, quality requirements and traceability records, instead of relying on manual set-up and separate instructions.

<figure class="ix-fig">
<svg class="ix-svg ix-narrow" viewBox="0 0 560 360" role="img" aria-labelledby="f110t">
<title id="f110t">Production planning, equipment, quality, maintenance and logistics all connect to a shared operational context in the center.</title>
<path d="M280 96v100M140 160v60h280v-60M140 290v-70M420 290v-70" class="ln s-teal" stroke-width="2"/>
<rect x="160" y="10" width="240" height="78" rx="10" class="box"/><text x="280" y="44" text-anchor="middle" class="t-b">Production planning</text><text x="280" y="68" text-anchor="middle" class="t-s">Orders and schedules</text>
<rect x="10" y="96" width="250" height="72" rx="10" class="box"/><text x="135" y="127" text-anchor="middle" class="t-b">Equipment</text><text x="135" y="150" text-anchor="middle" class="t-s">Capacity and state</text>
<rect x="300" y="96" width="250" height="72" rx="10" class="box"/><text x="425" y="127" text-anchor="middle" class="t-b">Quality</text><text x="425" y="150" text-anchor="middle" class="t-s">Requirements and results</text>
<rect x="150" y="196" width="260" height="48" rx="10" class="box-teal"/><text x="280" y="226" text-anchor="middle" class="t-b">Shared operational context</text>
<rect x="10" y="272" width="250" height="72" rx="10" class="box"/><text x="135" y="303" text-anchor="middle" class="t-b">Maintenance</text><text x="135" y="326" text-anchor="middle" class="t-s">Condition and availability</text>
<rect x="300" y="272" width="250" height="72" rx="10" class="box"/><text x="425" y="303" text-anchor="middle" class="t-b">Logistics</text><text x="425" y="326" text-anchor="middle" class="t-s">Materials and movement</text>
</svg>
<figcaption><b>Figure 1.10 — Smart-factory integration.</b> Coordinated responsibilities, not necessarily centralized control.</figcaption>
</figure>

What matters is coordinated behavior, not the number of technologies deployed.

### Smart and connected products

Industry 4.0 also reaches beyond the factory into the products it makes. A connected industrial pump can expose measurements, status, configuration and diagnostics to authorized systems, so the manufacturer's relationship with the product continues after the sale: remote diagnostics, service planning, usage-based services.

Connectivity also brings obligations: product cybersecurity, data ownership, software updates, customer permissions and long-term support. A connected product is not a traditional product with a radio added. It becomes part of a larger operational and digital ecosystem.

### Industry 4.0 design principles

Hermann, Pentek and Otto identified four design principles for Industry 4.0 scenarios in 2016 [6]. They are a conceptual framework, not compliance requirements.

| Principle | Meaning | For our conveyor |
|---|---|---|
| Interconnection | Equipment, applications and people exchange relevant information | Drive information becomes available |
| Information transparency | Physical behavior becomes understandable through trustworthy digital representations | Measurements are related to equipment condition |
| Technical assistance | Systems help people understand situations and decide | Engineers get help investigating the abnormality |
| Decentralized decisions | Suitable responsibilities run locally within defined limits | Appropriate functions run near the equipment |

The last principle needs care. Decentralized decision-making does not mean unrestricted machine autonomy. It means placing decisions where they belong, with explicit limits, coordination and authority.

### Industry 5.0

The European Commission frames Industry 5.0 around three complementary objectives: human-centricity, sustainability and resilience [5]. It is a policy and research perspective that complements Industry 4.0 rather than a new era that replaces it.

<figure class="ix-fig">
<div class="ix-grid ix-3">
<div class="ix-node ix-teal"><b>Human-centric</b><span>Support and empower people</span></div>
<div class="ix-node ix-teal"><b>Sustainable</b><span>Reduce resource use and environmental impact</span></div>
<div class="ix-node ix-teal"><b>Resilient</b><span>Withstand and recover from disruption</span></div>
</div>
<figcaption><b>Figure 1.11 — The three Industry 5.0 objectives.</b></figcaption>
</figure>

For engineers it adds three useful questions. Does this technology empower operators or add cognitive burden? Does it improve resource efficiency or just add infrastructure? Does it help the operation withstand disturbances, or does it introduce new dependencies?

## IT, OT and the Building Blocks of Industrial Systems

### Information technology and operational technology

Information technology (IT) is concerned with processing information. Operational technology (OT) observes, manages or interacts with physical operations. NIST SP 800-82 gives a broad treatment of OT environments [3].

| Dimension | IT | OT |
|---|---|---|
| Typical components | Applications, servers, databases | Controllers, drives, industrial equipment |
| Primary objective | Reliable information processing | Reliable physical operation |
| Failure consequences | Information or service disruption | Physical and production consequences |
| Changes | Often continuous | Coordinated with maintenance windows |
| Hardware lifecycle | Usually short | Often much longer |
| Recovery | Restore the application | Re-establish acceptable physical conditions |
| Timing | Application-dependent | Constrained by process dynamics |

A web request may tolerate a two-second delay. For a conveyor controller, two seconds may be fine for supervision and unacceptable for control or protection. Restarting a server is routine IT recovery. Restarting an industrial controller without understanding the equipment state and its restart behavior can create new risk.

Traditionally the two worlds were managed separately. IIoT brings them together.

<figure class="ix-fig">
<div class="ix-cols ix-2">
<div class="ix-box ix-col" style="--ix-c: var(--ix-amber)"><p class="ix-head">Operational technology</p><ul class="ix-list" style="--ix-c: var(--ix-amber)"><li>Equipment</li><li>PLCs and drives</li><li>SCADA</li><li>Industrial networks</li></ul></div>
<div class="ix-box ix-col" style="--ix-c: var(--ix-violet)"><p class="ix-head">Information technology</p><ul class="ix-list" style="--ix-c: var(--ix-violet)"><li>Enterprise systems</li><li>Data platforms</li><li>Applications</li><li>AI and analytics</li></ul></div>
</div>
<span class="ix-join" style="--ix-c: var(--ix-teal)"></span>
<div class="ix-node ix-teal ix-narrow"><b>Governed integration</b><span>Data contracts · Interfaces · Security boundaries</span></div>
<p class="ix-note">Convergence does not eliminate responsibility boundaries.</p>
<figcaption><b>Figure 1.12 — IT/OT convergence through governed integration.</b></figcaption>
</figure>

Convergence does not mean flattening the network, removing security boundaries or letting business applications drive machinery. The goal is to integrate information while preserving the responsibilities and constraints of the physical operation.

### Industrial components

Before looking at architecture, we need a shared vocabulary. Each component is best understood as a **responsibility**.

| Component | Responsibility |
|---|---|
| Physical asset | An identifiable managed entity: motor, pump, gearbox, conveyor |
| Sensor | Produces a signal in response to a physical quantity |
| Actuator | Converts a control input into physical action: motor, valve, cylinder |
| PLC | Industrial computer that executes equipment and process control logic |
| VFD | Variable frequency drive; regulates an AC motor through its electrical supply |
| HMI | Interface through which an operator observes and operates equipment |
| SCADA | Supervisory monitoring, visualization, alarms and authorized supervisory operations |
| Industrial gateway | Connects equipment, networks or protocols; may acquire, buffer and process data |

A gateway does not become a controller because it can run software. An HMI does not become a protection system because it can show an emergency alarm. A sensor does not know an asset's condition because it measures one of its properties.

Above the equipment, organizations run several kinds of information systems.

| System | Typical question |
|---|---|
| PLC / DCS | How should the machine or process operate? |
| SCADA | What is happening across the operation? |
| Historian | What happened over time? |
| MES / MOM | What is being produced, where and how? |
| CMMS / EAM | What maintenance is required, and how should assets be managed? |
| ERP | What resources does the organization need? |
| IIoT platform | How can industrial information be used across systems? |
| Digital twin | How does the represented system behave? |

Commercial products often combine several of these. The responsibility model stays useful even when product boundaries overlap. Likewise, no organization needs every enabling technology—sensors, edge and cloud computing, data platforms, analytics, AI, digital twins, robotics, augmented reality. They are tools. A factory that solves an important maintenance problem with one good sensor and a reliable statistical model may get more value than one that buys an AI platform without a clear objective.

### Greenfield and brownfield

A greenfield project builds an industrial environment from scratch. A brownfield project adds capabilities to one that already runs. Most valuable IIoT opportunities are brownfield: the machines already work, capital is already invested, and the data that exists is often fragmented across decades of technology. The engineering problem is how to add digital capability without replacing equipment that does its physical job well.

Our conveyor is a brownfield case. Its control system works. We are extending its observability and intelligence.

## How an Intelligent Industrial System Works

### Define the system boundary first

Before designing anything, decide what belongs inside the system. In the conveyor example, the physical conveyor, its automation, the factory's production operation and the proposed IIoT solution are four different systems with different responsibilities.

<figure class="ix-fig">
<div class="ix-box ix-narrow"><p class="ix-head">Industrial operation boundary</p>
<div class="ix-box" style="--ix-c: var(--ix-violet)"><p class="ix-head" style="text-align:center">Proposed IIoT system</p><div class="ix-grid ix-3"><div class="ix-node ix-violet ix-plain"><b>Acquisition</b></div><div class="ix-node ix-violet ix-plain"><b>Data and context</b></div><div class="ix-node ix-violet ix-plain"><b>Analytics</b></div></div></div>
<span class="ix-join ix-up" style="--ix-c: var(--ix-teal)"></span>
<div class="ix-node ix-amber"><b>Existing automation system</b><span>PLC · VFDs · HMI · Control logic</span><small>Protection responsibilities remain in place</small></div>
<span class="ix-join ix-up"></span>
<div class="ix-node"><b>Physical conveyor</b><span>Belt · Motors · Gearboxes · Material</span></div>
</div>
<figcaption><b>Figure 1.13 — The proposed system and its boundary.</b> The initial IIoT system only reads authorized observations.</figcaption>
</figure>

The proposed system acquires, contextualizes, stores and interprets observations. It does not regulate motor torque, implement emergency stops or replace validated control logic. That is deliberate.

| Responsibility | Owner |
|---|---|
| Local motor control and machine sequences | Existing drives and PLC |
| Safety functions | Existing validated safety architecture |
| Acquire and preserve observations with context | IIoT acquisition and data services |
| Detect and investigate unusual behavior | Diagnostic application and engineers |
| Authorize operational changes | Responsible operational authority |
| Execute approved operations | Existing control system |

Responsibilities must not become ambiguous simply because several systems can read the same data.

### A layered architecture

The handbook uses six layers of responsibility. Observations travel up; governed requests travel down. Safety, security, governance and lifecycle management cut across all of them.

<figure class="ix-fig">
<div class="ix-loop ix-narrow" style="grid-template-columns: minmax(0,1fr) 2.75rem">
<ol class="ix-stack ix-tight ix-plainlinks">
<li class="ix-node ix-violet"><b>Business and operational objectives</b><span>Production · Quality · Reliability · Cost</span></li>
<li class="ix-node ix-violet"><b>Applications and intelligence</b><span>SCADA · Analytics · Digital twins · Agents</span></li>
<li class="ix-node ix-teal"><b>Industrial data and context</b><span>Streams · History · Asset models · Events</span></li>
<li class="ix-node ix-teal"><b>Connectivity and acquisition</b><span>Protocols · Gateways · Edge processing</span></li>
<li class="ix-node ix-amber"><b>Automation and control</b><span>PLCs · Drives · Control logic</span></li>
<li class="ix-node"><b>Physical equipment and processes</b><span>Machines · Materials · Sensors · Actuators</span></li>
</ol>
<div class="ix-return" style="border-style: dashed; border-left: 2px dashed var(--ix-line); border-radius: .5rem; margin: 0 0 0 .5rem" aria-hidden="true"><span style="translate: 0 0; inset: 0; width: auto">Safety · Security · Governance · Lifecycle</span></div>
</div>
<ul class="ix-legend"><li style="--ix-c: var(--ix-teal)">Observations flow up</li><li style="--ix-c: var(--ix-amber)">Governed requests flow down</li></ul>
<figcaption><b>Figure 1.14 — The handbook's conceptual architecture.</b> A responsibility model, not a network topology or safety design. One device may implement several layers.</figcaption>
</figure>

Each layer answers its own question. The physical layer: what is actually happening? Automation: how should the equipment operate? Connectivity: how is the information obtained and exchanged? Data: how does it become meaningful, reliable and reusable? Applications: how does it support understanding and decisions? Business: why does any of it matter?

### From physical phenomenon to digital value

A dashboard shows "78.4". The value looks simple. The chain that produced it is not.

<figure class="ix-fig">
<ol class="ix-timeline">
<li style="--ix-c: var(--ix-amber)"><b>Phenomenon</b><span>Heat develops in the bearing.</span></li>
<li style="--ix-c: var(--ix-amber)"><b>Sensing</b><span>A sensor responds to temperature.</span></li>
<li style="--ix-c: var(--ix-amber)"><b>Conditioning</b><span>Electronics prepare the signal.</span></li>
<li style="--ix-c: var(--ix-teal)"><b>Digitization</b><span>The signal becomes a number.</span></li>
<li style="--ix-c: var(--ix-teal)"><b>Acquisition</b><span>A device reads the number.</span></li>
<li style="--ix-c: var(--ix-teal)"><b>Communication</b><span>It moves to another system.</span></li>
<li style="--ix-c: var(--ix-violet)"><b>Context</b><span>Identity, unit, time and quality are attached.</span></li>
<li style="--ix-c: var(--ix-violet)"><b>Use</b><span>An application shows, stores or evaluates it.</span></li>
</ol>
<figcaption><b>Figure 1.15 — From physical phenomenon to digital observation.</b> Every step can introduce error: a badly mounted sensor, unsuitable calibration, noise, wrong scaling, interrupted or late delivery.</figcaption>
</figure>

A bare number tells an application almost nothing. An observation with context can be interpreted:

```json
{
  "asset_id": "plant-01/conveyor-01/drive-02",
  "measurement": "bearing_temperature",
  "value": 78.4,
  "unit": "degC",
  "source_timestamp": "2026-12-02T09:30:01Z",
  "quality": "good",
  "source_id": "sensor-017"
}
```

This is an illustrative information contract, not a standard format. It says what was observed, on which equipment, when, and how trustworthy it is.

### Different kinds of industrial information

Industrial systems produce several kinds of information, and they must not be treated as interchangeable messages.

| Kind | Example | Meaning |
|---|---|---|
| Measurement | Temperature is 78.4 °C | An observed quantity |
| State | Conveyor is running | A reported condition |
| Event | Drive entered fault mode | Something happened |
| Alarm | Bearing temperature high | A condition requiring attention |
| Command | Request a controlled stop | An intended action |
| Configuration / metadata | Rated power 30 kW | Parameters and asset description |
| Estimate / prediction | Bearing condition deteriorating | Inferred or future information |
| Quality information | Measurement is stale | How far to trust an observation |

Flattening all of these into generic messages makes a system steadily harder to understand and verify.

### Physical, observed and inferred state

When an application receives 78.4 °C, it knows that a source reported a value, and perhaps where, when and with what quality. It does not know the hottest point inside the motor or whether a bearing is damaged.

<figure class="ix-fig">
<div class="ix-stack ix-narrow">
<div class="ix-node ix-amber"><b>Physical state</b><span>Actual equipment and environmental condition</span></div>
<div class="ix-node ix-teal"><b>Observed state</b><span>Available measurements, events and reported states</span></div>
<div class="ix-node ix-violet"><b>Inferred state</b><span>Estimates, hypotheses and diagnostic conclusions</span></div>
</div>
<figcaption><b>Figure 1.16 — Reality, evidence and interpretation.</b> Measurement connects the first two; interpretation connects the last two.</figcaption>
</figure>

So applications should keep the provenance of observations, keep conclusions attached to their evidence, and never let an inference silently overwrite a measurement. A system becomes trustworthy when it can say what it observed and what it derived.

### Asset identity and context

"Current = 42 A." Is that normal? Without knowing which motor, its rating, its operating mode, where it was measured and how good the measurement is, nobody can say. The same value may be fine for one motor and alarming for another. An asset model provides that context.

<figure class="ix-fig">
<svg class="ix-svg ix-narrow" viewBox="0 0 600 330" role="img" aria-labelledby="f117t">
<title id="f117t">Asset hierarchy: Plant 01 contains Conveyor 01, which contains Drives 01 to 03. Drive 02 contains Motor 02 and Gearbox 02; the motor carries current and temperature sensors and the gearbox a vibration sensor.</title>
<path d="M300 52v26M300 122v12H95v14M300 134v14M300 134h205v14M300 192v12H195v14M300 204h105v14M195 262v12H95v14M195 274h105v14M405 262v12h100v14" class="ln"/>
<rect x="210" y="8" width="180" height="44" rx="8" class="box"/><text x="300" y="36" text-anchor="middle">Plant 01</text>
<rect x="210" y="78" width="180" height="44" rx="8" class="box"/><text x="300" y="106" text-anchor="middle">Conveyor 01</text>
<rect x="10" y="148" width="170" height="44" rx="8" class="box"/><text x="95" y="176" text-anchor="middle">Drive 01</text>
<rect x="215" y="148" width="170" height="44" rx="8" class="box-amber"/><text x="300" y="176" text-anchor="middle" class="t-b">Drive 02</text>
<rect x="420" y="148" width="170" height="44" rx="8" class="box"/><text x="505" y="176" text-anchor="middle">Drive 03</text>
<rect x="120" y="218" width="150" height="44" rx="8" class="box"/><text x="195" y="246" text-anchor="middle">Motor 02</text>
<rect x="330" y="218" width="150" height="44" rx="8" class="box"/><text x="405" y="246" text-anchor="middle">Gearbox 02</text>
<rect x="20" y="288" width="150" height="38" rx="8" class="box-teal"/><text x="95" y="312" text-anchor="middle" class="t-s">Current sensor</text>
<rect x="225" y="288" width="150" height="38" rx="8" class="box-teal"/><text x="300" y="312" text-anchor="middle" class="t-s">Temperature sensor</text>
<rect x="330" y="288" width="150" height="38" rx="8" class="box-teal" transform="translate(100 0)"/><text x="505" y="312" text-anchor="middle" class="t-s">Vibration sensor</text>
</svg>
<figcaption><b>Figure 1.17 — A simplified asset hierarchy for the conveyor.</b> Real sensor relationships depend on the installation.</figcaption>
</figure>

A hierarchy describes containment. Industrial systems also need functional relationships: two drives move the same belt, one conveyor feeds another, one cooling system serves several machines. These relationships let an application work out how a local abnormality may affect a wider operation. A list of sensor identifiers is not yet a model of an industrial system.

### Connectivity is not interoperability

Two systems can communicate perfectly and still misunderstand each other. If System A reports `temperature = 80` in Celsius and System B reports `temperature = 80` in Fahrenheit, both messages are valid and delivered, yet they describe different physical conditions.

| Level | Question |
|---|---|
| Connectivity | Can the systems reach each other? |
| Syntax | Can they parse each other's messages? |
| Semantics | Do they agree on what the information means? |
| Behavior | Do they agree on what operations do and cause? |
| Organization | Can the responsible people coordinate its use? |

Technologies such as OPC UA address communication and information modeling, and companion specifications let industries share representations [14]. Choosing a protocol does not settle equipment identity, units, operating modes, permissions or responsibilities. Those remain engineering decisions.

### Industrial timing

Industrial systems operate on time scales spanning many orders of magnitude.

<figure class="ix-fig">
<svg class="ix-svg" viewBox="0 0 640 340" role="img" aria-labelledby="f118t">
<title id="f118t">Timing bands on a logarithmic axis from one millisecond to one week: fast local control from 1 to 100 milliseconds; machine coordination from 10 milliseconds to 1 second; supervisory monitoring from 100 milliseconds to 1 minute; operational diagnostics from 1 second to 1 hour; maintenance analytics from 1 minute to 1 week; production planning from 1 hour to beyond a week.</title>
<path d="M20 20v272M87 20v272M153 20v272M220 20v272M339 20v272M457 20v272M549 20v272M606 20v272" class="grid" stroke-dasharray="4 4"/>
<text x="20" y="28">Fast local control</text><rect x="20" y="38" width="133" height="13" rx="6.5" class="f-amber"/>
<text x="87" y="74">Machine coordination</text><rect x="87" y="84" width="133" height="13" rx="6.5" class="f-amber"/>
<text x="153" y="120">Supervisory monitoring</text><rect x="153" y="130" width="186" height="13" rx="6.5" class="f-teal"/>
<text x="220" y="166">Operational diagnostics</text><rect x="220" y="176" width="237" height="13" rx="6.5" class="f-teal"/>
<text x="339" y="212">Maintenance analytics</text><rect x="339" y="222" width="267" height="13" rx="6.5" class="f-violet"/>
<text x="440" y="258">Production planning</text><rect x="457" y="268" width="170" height="13" rx="6.5" class="f-violet"/><path d="M622 268l12 6.5-12 6.5z" class="f-violet"/>
<g class="t-xs" text-anchor="middle"><text x="20" y="314">1 ms</text><text x="87" y="314">10 ms</text><text x="153" y="314">100 ms</text><text x="220" y="314">1 s</text><text x="339" y="314">1 min</text><text x="457" y="314">1 h</text><text x="549" y="314">1 day</text><text x="606" y="332">1 week</text></g>
</svg>
<figcaption><b>Figure 1.18 — Industrial time scales (logarithmic).</b> Illustrative bands; actual deadlines depend on the process, and drive regulation often runs below one millisecond.</figcaption>
</figure>

**Real-time does not mean fast. It means meeting the timing requirements of the process.** A correct answer that arrives after its deadline can be operationally wrong. Architecture therefore depends on latency, timing variability, availability and the consequences of a missed deadline, not just computing power.

### Edge, on-premises and cloud

Industrial workloads can run in several places, and they are not mutually exclusive.

<figure class="ix-fig">
<div class="ix-row ix-both">
<div class="ix-box ix-col" style="--ix-c: var(--ix-amber)"><p class="ix-head">Edge<span>Near the equipment</span></p><ul class="ix-list" style="--ix-c: var(--ix-amber)"><li>Acquisition</li><li>Local processing</li><li>Buffering</li></ul></div>
<div class="ix-box ix-col" style="--ix-c: var(--ix-teal)"><p class="ix-head">On-premises<span>Industrial site</span></p><ul class="ix-list" style="--ix-c: var(--ix-teal)"><li>SCADA</li><li>Historical data</li><li>Site applications</li></ul></div>
<div class="ix-box ix-col" style="--ix-c: var(--ix-violet)"><p class="ix-head">Cloud<span>Remote infrastructure</span></p><ul class="ix-list" style="--ix-c: var(--ix-violet)"><li>Fleet analytics</li><li>Model training</li><li>Global reporting</li></ul></div>
</div>
<figcaption><b>Figure 1.19 — Where industrial computation can run.</b> Examples only; edge computing is often part of the on-premises environment.</figcaption>
</figure>

A factory may acquire high-frequency data at the edge, keep its historian on-site and run cross-site analytics remotely. Placement follows requirements: bounded response times and unreliable external links favor local execution; high-frequency data favors processing near acquisition; sensitive data needs explicit location boundaries; fleet-wide analysis favors shared services.

Cloud computing is useful in industry. It is not a prerequisite for IIoT.

### Vertical, horizontal and lifecycle integration

Industry 4.0 integration happens along three dimensions.

<figure class="ix-fig">
<svg class="ix-svg ix-narrow" viewBox="0 0 600 410" role="img" aria-labelledby="f120t">
<title id="f120t">Three plants, each with enterprise, operations and equipment levels joined vertically. The operations levels of the plants are joined horizontally. A lifecycle band below runs from design through commission, operate and maintain to retire.</title>
<g><rect x="6" y="8" width="176" height="290" rx="12" class="box" style="fill: var(--ix-paper)"/><rect x="212" y="8" width="176" height="290" rx="12" class="box" style="fill: var(--ix-paper)"/><rect x="418" y="8" width="176" height="290" rx="12" class="box" style="fill: var(--ix-paper)"/></g>
<g class="t-b" text-anchor="middle"><text x="94" y="38">Plant A</text><text x="300" y="38">Plant B</text><text x="506" y="38">Plant C</text></g>
<path d="M94 102v28M94 178v28M300 102v28M300 178v28M506 102v28M506 178v28" class="ln s-teal" stroke-width="2.5"/>
<path d="M164 154h66M370 154h66" class="ln s-violet ln-dash" stroke-width="3"/>
<g><rect x="24" y="56" width="140" height="46" rx="8" class="box-teal"/><rect x="24" y="130" width="140" height="48" rx="8" class="box-teal"/><rect x="24" y="206" width="140" height="46" rx="8" class="box-teal"/><rect x="230" y="56" width="140" height="46" rx="8" class="box-teal"/><rect x="230" y="130" width="140" height="48" rx="8" class="box-teal"/><rect x="230" y="206" width="140" height="46" rx="8" class="box-teal"/><rect x="436" y="56" width="140" height="46" rx="8" class="box-teal"/><rect x="436" y="130" width="140" height="48" rx="8" class="box-teal"/><rect x="436" y="206" width="140" height="46" rx="8" class="box-teal"/></g>
<g text-anchor="middle"><text x="94" y="85">Enterprise</text><text x="94" y="160">Operations</text><text x="94" y="235">Equipment</text><text x="300" y="85">Enterprise</text><text x="300" y="160">Operations</text><text x="300" y="235">Equipment</text><text x="506" y="85">Enterprise</text><text x="506" y="160">Operations</text><text x="506" y="235">Equipment</text></g>
<rect x="6" y="314" width="588" height="62" rx="10" class="box-amber"/>
<text x="300" y="339" text-anchor="middle" class="t-b">Lifecycle integration</text><text x="300" y="362" text-anchor="middle" class="t-s">Design → Commission → Operate → Maintain → Retire</text>
<g class="t-s"><circle cx="150" cy="397" r="6" class="f-teal"/><text x="162" y="402">Vertical</text><circle cx="262" cy="397" r="6" class="f-violet"/><text x="274" y="402">Horizontal</text><circle cx="392" cy="397" r="6" class="f-amber"/><text x="404" y="402">Lifecycle</text></g>
</svg>
<figcaption><b>Figure 1.20 — Three dimensions of industrial integration.</b> Objectives, not mandatory communication paths; every exchange still needs access control, ownership and security boundaries.</figcaption>
</figure>

**Vertical** integration connects levels inside one organization: equipment information reaches production, maintenance and planning. **Horizontal** integration connects production stages, sites, suppliers and partners: a supplier's material availability can shape the production plan. **Lifecycle** integration ties design documents, configuration, maintenance history and live observations to the same physical asset, from design to retirement.

## Reference Architectures and Maturity

You do not have to invent every model yourself. Several reference architectures structure industrial systems. Here the goal is to know what question each one answers; later chapters use them in depth.

### ISA-95 / IEC 62264

ISA-95 addresses the integration of enterprise and manufacturing-control systems; the 2025 edition of ANSI/ISA-95.00.01 updates its models and terminology [10][11].

<figure class="ix-fig">
<ol class="ix-stack ix-tight ix-plainlinks ix-narrow">
<li class="ix-node ix-violet ix-left"><b>Level 4 · Business planning and logistics</b><span>Enterprise planning, days to months</span></li>
<li class="ix-node ix-violet ix-left"><b>Level 3 · Manufacturing operations management</b><span>Production coordination, shifts to days</span></li>
<li class="ix-node ix-teal ix-left"><b>Level 2 · Monitoring and supervisory control</b><span>Process monitoring and supervision</span></li>
<li class="ix-node ix-amber ix-left"><b>Level 1 · Sensing and manipulating</b><span>Interaction with the physical process</span></li>
<li class="ix-node ix-left"><b>Level 0 · Physical production process</b><span>Equipment, materials and transformation</span></li>
</ol>
<figcaption><b>Figure 1.21 — The ISA-95 functional hierarchy.</b> Functional levels, not a mandatory network topology; security zones are a separate concern.</figcaption>
</figure>

### RAMI 4.0

The Reference Architecture Model Industrie 4.0, published by DIN in 2016 as DIN SPEC 91345 [12], describes an asset along three axes at once: its architecture layers, its place in the hierarchy of a plant, and its position in its lifecycle.

<figure class="ix-fig">
<svg class="ix-svg" viewBox="-20 0 660 480" role="img" aria-labelledby="f122t">
<title id="f122t">RAMI 4.0 drawn as a cube. The vertical axis has six layers: Asset, Integration, Communication, Information, Functional and Business. The left axis is the life cycle and value stream, from type to instance. The right axis is the hierarchy, from product and field device up to enterprise and connected world.</title>
<path d="M320 190 110 120 330 45 540 115z" class="box" style="fill: color-mix(in srgb, var(--ix-line) 8%, var(--ix-paper))"/>
<path d="M320 390 540 315 540 115 320 190z" class="box" style="fill: color-mix(in srgb, var(--ix-line) 12%, var(--ix-paper))"/>
<path d="M351.4 379.3v-200M382.9 368.6v-200M414.3 357.9v-200M445.7 347.1v-200M477.1 336.4v-200M508.6 325.7v-200" class="ln" stroke-width="1" stroke-opacity=".6"/>
<path d="M320 390 110 320 110 286.7 320 356.7z" class="box" style="fill: color-mix(in srgb, var(--ix-line) 30%, var(--ix-paper))"/>
<path d="M320 356.7 110 286.7 110 253.3 320 323.3z" class="box" style="fill: color-mix(in srgb, var(--ix-line) 18%, var(--ix-paper))"/>
<path d="M320 323.3 110 253.3 110 220 320 290z" class="box" style="fill: color-mix(in srgb, var(--ix-violet) 32%, var(--ix-paper))"/>
<path d="M320 290 110 220 110 186.7 320 256.7z" class="box" style="fill: color-mix(in srgb, var(--ix-violet) 18%, var(--ix-paper))"/>
<path d="M320 256.7 110 186.7 110 153.3 320 223.3z" class="box" style="fill: color-mix(in srgb, var(--ix-teal) 32%, var(--ix-paper))"/>
<path d="M320 223.3 110 153.3 110 120 320 190z" class="box" style="fill: color-mix(in srgb, var(--ix-teal) 18%, var(--ix-paper))"/>
<path d="M215 355v-200" class="ln ln-dash" stroke-width="1.25"/>
<text x="100" y="98" text-anchor="end" class="t-k">LAYERS</text>
<g text-anchor="end" class="t-s"><text x="100" y="307.3">Asset</text><text x="100" y="274">Integration</text><text x="100" y="240.7">Communication</text><text x="100" y="207.3">Information</text><text x="100" y="174">Functional</text><text x="100" y="140.7">Business</text></g>
<g class="t-s t-b"><text transform="translate(140 352) rotate(18.4)">Type</text><text transform="translate(236 384) rotate(18.4)">Instance</text></g>
<text transform="translate(92 376) rotate(18.4)" class="t-k">LIFE CYCLE &amp; VALUE STREAM · IEC 62890</text>
<g class="t-xs"><text transform="translate(338.7 394.6) rotate(52)">Product</text><text transform="translate(370.1 383.9) rotate(52)">Field device</text><text transform="translate(401.6 373.2) rotate(52)">Control device</text><text transform="translate(433 362.5) rotate(52)">Station</text><text transform="translate(464.4 351.8) rotate(52)">Work centers</text><text transform="translate(495.9 341.1) rotate(52)">Enterprise</text><text transform="translate(527.3 330.4) rotate(52)">Connected world</text></g>
<text x="630" y="470" text-anchor="end" class="t-k">HIERARCHY LEVELS · IEC 62264 / 61512</text>
</svg>
<figcaption><b>Figure 1.22 — RAMI 4.0 in outline.</b> Redrawn for this handbook; the standard defines each axis in detail.</figcaption>
</figure>

Its lesson is that an asset has several representations at once: it sits in a plant hierarchy, carries digital information and moves through a lifecycle.

### IIRA and the 5C architecture

The Industrial Internet Reference Architecture (IIRA) [13] structures reasoning through four viewpoints: **business** (why is the system needed?), **usage** (how will people use it?), **functional** (what must it do?) and **implementation** (how will it be built?). Its value is that it discourages choosing a message broker, language or cloud before understanding the operation.

The 5C architecture of Lee, Bagheri and Kao (2015) [7] describes a progression in five levels: **connection** (acquire machine data), **conversion** (turn data into information), **cyber** (build the computational representation), **cognition** (interpret and support decisions) and **configuration** (feed decisions back).

These frameworks complement each other. ISA-95 covers functional integration, RAMI 4.0 gives an asset-oriented view, IIRA separates viewpoints and 5C describes the path to cyber-physical intelligence.

### From connected machines to adaptive operations

The acatech Industrie 4.0 Maturity Index, first published in 2017 and updated in 2020, describes six stages and looks at organization, culture, resources and information systems rather than technology alone [2].

<figure class="ix-fig">
<svg class="ix-svg ix-narrow" viewBox="0 0 600 330" role="img" aria-labelledby="f123t">
<title id="f123t">Six stages of increasing height: 1 computerization and 2 connectivity (Industry 3.0); 3 visibility, 4 transparency, 5 predictive capacity and 6 adaptability (Industry 4.0).</title>
<path d="M8 250h584" class="axis"/>
<rect x="12" y="214" width="84" height="36" rx="6" class="f-line"/><rect x="110" y="180" width="84" height="70" rx="6" class="f-line"/>
<rect x="208" y="146" width="84" height="104" rx="6" class="f-teal"/><rect x="306" y="112" width="84" height="138" rx="6" class="f-teal"/>
<rect x="404" y="78" width="84" height="172" rx="6" class="f-violet"/><rect x="502" y="44" width="84" height="206" rx="6" class="f-violet"/>
<g class="t-b" text-anchor="middle"><text x="54" y="204">1</text><text x="152" y="170">2</text><text x="250" y="136">3</text><text x="348" y="102">4</text><text x="446" y="68">5</text><text x="544" y="34">6</text></g>
<g class="t-s" text-anchor="middle"><text x="54" y="272">Computer-</text><text x="54" y="289">ization</text><text x="152" y="272">Connec-</text><text x="152" y="289">tivity</text><text x="250" y="272">Visibility</text><text x="348" y="272">Transpar-</text><text x="348" y="289">ency</text><text x="446" y="272">Predictive</text><text x="446" y="289">capacity</text><text x="544" y="272">Adapt-</text><text x="544" y="289">ability</text></g>
<path d="M12 304h182M208 304h378" class="ln" stroke-width="1.25"/><g class="t-k" text-anchor="middle"><text x="103" y="324">INDUSTRY 3.0</text><text x="397" y="324">INDUSTRY 4.0</text></g>
</svg>
<figcaption><b>Figure 1.23 — The six acatech maturity stages.</b> Heights show sequence, not quantities.</figcaption>
</figure>

| Stage | For our conveyor |
|---|---|
| Computerization | Programmable equipment control |
| Connectivity | Authorized exchange of equipment information |
| Visibility | Engineers can see operational measurements |
| Transparency | Systems help explain changing behavior |
| Predictive capacity | Models estimate possible future conditions |
| Adaptability | The operation responds through established mechanisms |

The hardest step is often from visibility to transparency. Showing a motor temperature is easy. Explaining why it is rising needs equipment behavior, operating conditions, physical relationships and measurement reliability. And predicting a problem still does not say how the operation should respond. Each stage adds engineering responsibility.

## Worked Example: From a Connected Conveyor to an Intelligent Conveyor

We now have enough concepts to design a conceptual solution and follow the reasoning from equipment to operational understanding.

### The physical system and the real problem

| Property | Value |
|---|---|
| Length | 60 m |
| Motor drives | 3 × 30 kW rated mechanical power |
| Nominal belt speed | 2 m/s |
| Nominal throughput | 300 tonnes/hour |
| Operating schedule | 16 hours/day |

We assume the drives are meant to share load roughly equally under steady conditions. A real installation must verify that against its mechanical design and drive configuration.

A technology-first project would start with "install vibration sensors and connect the conveyor to an IIoT platform." That describes an implementation, not a problem. A better objective is:

**Identify developing abnormalities in the conveyor's drive systems early enough to support an appropriate engineering assessment and operational response.**

That objective immediately raises the questions that shape the architecture. What information reveals abnormal behavior? What separates a normal production change from an equipment problem? How quickly must it become visible? How is uncertainty communicated? Who decides the response?

### Discover what already exists

Before adding hardware, find out what the equipment already provides. The drives report current, estimated torque, speed and status. The PLC knows the operating mode. A belt scale or production system knows throughput. Temperature and vibration may already be measured, or may need new sensors. The maintenance system holds history. Some of this will be inaccessible through current interfaces and some insufficiently reliable for diagnosis. The acquisition plan follows from that investigation.

Because equipment changes behavior for legitimate reasons—more material means more power, temperature follows duty and ambient conditions—**compare behavior only under comparable operating conditions**. For this example we assume constant belt speed, about 300 t/h, steady production, unchanged configuration, valid measurements and identical drive ratings.

### Look at the individual drives

Suppose the estimated output of each drive develops like this over two hours.

<figure class="ix-fig">
<svg class="ix-svg" viewBox="0 0 640 330" role="img" aria-labelledby="f124t">
<title id="f124t">Line chart from 08:00 to 10:00. Drive 1 rises from 20 to 28 kilowatts, Drive 3 from 20 to 27, and Drive 2 falls from 20 to 5. The rated power of 30 kilowatts is a dashed line. The total stays at 60 kilowatts.</title>
<g class="grid"><path d="M60 260h560M60 200h560M60 140h560M60 80h560M60 20h560"/></g>
<g class="t-xs" text-anchor="end"><text x="50" y="264">0</text><text x="50" y="204">10</text><text x="50" y="144">20</text><text x="50" y="84">30</text><text x="50" y="24">40 kW</text></g>
<path d="M60 80h560" class="ln ln-dash" stroke-width="2"/><text x="616" y="72" text-anchor="end" class="t-xs">Rated power 30 kW</text>
<path d="M70 140 207.5 134 345 128 482.5 110 610 92" class="series s-teal"/>
<path d="M70 140 207.5 140 345 128 482.5 110 610 98" class="series s-violet" stroke-dasharray="8 5"/>
<path d="M70 140 207.5 146 345 164 482.5 200 610 230" class="series s-amber"/>
<g class="f-teal"><circle cx="70" cy="140" r="4.5"/><circle cx="207.5" cy="134" r="4.5"/><circle cx="345" cy="128" r="4.5"/><circle cx="482.5" cy="110" r="4.5"/><circle cx="610" cy="92" r="4.5"/></g>
<g class="f-amber"><circle cx="207.5" cy="146" r="4.5"/><circle cx="345" cy="164" r="4.5"/><circle cx="482.5" cy="200" r="4.5"/><circle cx="610" cy="230" r="4.5"/></g>
<g class="t-xs" text-anchor="middle"><text x="70" y="284">08:00</text><text x="207.5" y="284">08:30</text><text x="345" y="284">09:00</text><text x="482.5" y="284">09:30</text><text x="610" y="284">10:00</text></g>
<text x="602" y="250" text-anchor="end" class="t-s t-amber">Drive 2</text>
<rect x="200" y="300" width="240" height="26" rx="13" class="box-teal"/><text x="320" y="318" text-anchor="middle" class="t-s">Total output: 60 kW at every point</text>
</svg>
<ul class="ix-legend"><li style="--ix-c: var(--ix-teal)">Drive 1</li><li style="--ix-c: var(--ix-amber)">Drive 2</li><li class="ix-dash" style="--ix-c: var(--ix-violet)">Drive 3</li><li class="ix-dash" style="--ix-c: var(--ix-line)">Rated power</li></ul>
<details class="ix-data"><summary>Chart data</summary><table><thead><tr><th>Time</th><th>Drive 1</th><th>Drive 2</th><th>Drive 3</th><th>Total</th></tr></thead><tbody><tr><td>08:00</td><td>20 kW</td><td>20 kW</td><td>20 kW</td><td>60 kW</td></tr><tr><td>08:30</td><td>21 kW</td><td>19 kW</td><td>20 kW</td><td>60 kW</td></tr><tr><td>09:00</td><td>22 kW</td><td>16 kW</td><td>22 kW</td><td>60 kW</td></tr><tr><td>09:30</td><td>25 kW</td><td>10 kW</td><td>25 kW</td><td>60 kW</td></tr><tr><td>10:00</td><td>28 kW</td><td>5 kW</td><td>27 kW</td><td>60 kW</td></tr></tbody></table></details>
<figcaption><b>Figure 1.24 — One drive gives up its share while the others compensate.</b> A synthetic scenario, not a universal signature of mechanical degradation.</figcaption>
</figure>

The total never changes. Belt speed and throughput stay roughly constant. A system that watches only total power or production concludes that everything is fine.

Inside, the picture has changed completely. Drive 2 now provides about 8% of the output instead of a third, while Drives 1 and 3 run at about 90% of their rating. **A stable aggregate hides an important internal change**—one of the most common problems in industrial observability.

<figure class="ix-fig" data-ix="loadshare">
<p class="ix-title">Load-sharing explorer · <span data-ix-time>10:00</span></p>
<div class="ix-bars" style="--ix-cols: 3">
<span class="ix-limit" style="--at: 75%"><span>Rated 30 kW</span></span>
<div><span class="ix-val" data-ix-val="0">28 kW</span><span class="ix-bar" data-ix-bar="0" style="--h: 70%; --ix-c: var(--ix-teal)"></span></div>
<div><span class="ix-val" data-ix-val="1">5 kW</span><span class="ix-bar" data-ix-bar="1" style="--h: 12.5%; --ix-c: var(--ix-amber)"></span></div>
<div><span class="ix-val" data-ix-val="2">27 kW</span><span class="ix-bar" data-ix-bar="2" style="--h: 67.5%; --ix-c: var(--ix-teal)"></span></div>
</div>
<div class="ix-bars-labels" style="--ix-cols: 3"><span>Drive 1</span><span>Drive 2</span><span>Drive 3</span></div>
<div class="ix-grid ix-4" style="margin-top: 1rem">
<div class="ix-readout"><span class="ix-k">Total output</span><span class="ix-v" data-ix-total>60 kW</span><span class="ix-m">What an aggregate view sees</span></div>
<div class="ix-readout" style="--ix-c: var(--ix-amber)"><span class="ix-k">Drive 2 share</span><span class="ix-v" data-ix-share>8%</span><span class="ix-m">Expected about 33%</span></div>
<div class="ix-readout" style="--ix-c: var(--ix-amber)"><span class="ix-k">Drive 2 bearing</span><span class="ix-v" data-ix-temp>78 °C</span><span class="ix-m">Synthetic observation</span></div>
<div class="ix-readout" style="--ix-c: var(--ix-amber)"><span class="ix-k">Drive 2 vibration</span><span class="ix-v" data-ix-vib>6.1 mm/s</span><span class="ix-m">RMS, synthetic</span></div>
</div>
<div class="ix-controls ix-live" hidden>
<label>Time <input type="range" min="0" max="4" step="1" value="4" data-ix-slider aria-label="Time of observation"> <output data-ix-out>10:00</output></label>
<button type="button" class="ix-btn" data-ix-play aria-pressed="false">Play 08:00 → 10:00</button>
</div>
<figcaption><b>Figure 1.25 — The same 60 kW, very different internal states.</b> Move through the morning: the total never changes while Drive 2's share falls and its temperature and vibration rise. Synthetic values; nameplate ratings alone do not define permissible operation.</figcaption>
</figure>

Balanced operation and a conveyor where one drive contributes almost nothing both deliver 60 kW. That does not mean the conveyor can safely run on two drives; that depends on its mechanical design, control strategy and permitted operating conditions. It means aggregate observations can hide equipment-level change.

### Add more evidence

An unusual load distribution is not a diagnosis. Drive 2's other observations add to the picture.

<figure class="ix-fig">
<svg class="ix-svg" viewBox="0 0 640 250" role="img" aria-labelledby="f126t">
<title id="f126t">Two small charts for Drive 2 from 08:00 to 10:00. Bearing temperature rises from 58 to 78 degrees Celsius. Vibration RMS rises from 2.0 to 6.1 millimeters per second.</title>
<text x="40" y="16" class="t-s t-b">Bearing temperature (°C)</text><text x="370" y="16" class="t-s t-b">Vibration RMS (mm/s)</text>
<g class="grid"><path d="M40 200h250M40 157.5h250M40 115h250M40 72.5h250M40 30h250M370 200h250M370 157.5h250M370 115h250M370 72.5h250M370 30h250"/></g>
<g class="t-xs" text-anchor="end"><text x="32" y="204">50</text><text x="32" y="161">60</text><text x="32" y="119">70</text><text x="32" y="77">80</text><text x="32" y="34">90</text><text x="362" y="204">0</text><text x="362" y="161">2</text><text x="362" y="119">4</text><text x="362" y="77">6</text><text x="362" y="34">8</text></g>
<path d="M50 166 110 153.3 170 132 230 106.5 290 81" class="series s-amber"/>
<path d="M380 157.5 440 149 500 132 560 100.1 620 70.4" class="series s-amber"/>
<g class="f-amber"><circle cx="50" cy="166" r="4"/><circle cx="110" cy="153.3" r="4"/><circle cx="170" cy="132" r="4"/><circle cx="230" cy="106.5" r="4"/><circle cx="290" cy="81" r="4"/><circle cx="380" cy="157.5" r="4"/><circle cx="440" cy="149" r="4"/><circle cx="500" cy="132" r="4"/><circle cx="560" cy="100.1" r="4"/><circle cx="620" cy="70.4" r="4"/></g>
<g class="t-xs" text-anchor="middle"><text x="50" y="224">08:00</text><text x="170" y="224">09:00</text><text x="290" y="224">10:00</text><text x="380" y="224">08:00</text><text x="500" y="224">09:00</text><text x="620" y="224">10:00</text></g>
<g class="t-xs"><text x="252" y="74">78</text><text x="582" y="64">6.1</text></g>
</svg>
<details class="ix-data"><summary>Chart data</summary><table><thead><tr><th>Time</th><th>Estimated output</th><th>Bearing temperature</th><th>Vibration RMS</th></tr></thead><tbody><tr><td>08:00</td><td>20 kW</td><td>58 °C</td><td>2.0 mm/s</td></tr><tr><td>08:30</td><td>19 kW</td><td>61 °C</td><td>2.4 mm/s</td></tr><tr><td>09:00</td><td>16 kW</td><td>66 °C</td><td>3.2 mm/s</td></tr><tr><td>09:30</td><td>10 kW</td><td>72 °C</td><td>4.7 mm/s</td></tr><tr><td>10:00</td><td>5 kW</td><td>78 °C</td><td>6.1 mm/s</td></tr></tbody></table></details>
<figcaption><b>Figure 1.26 — Correlated evidence from Drive 2.</b> Synthetic values, not alarm thresholds. Interpreting vibration also requires direction, frequency range, sensor placement and equipment context.</figcaption>
</figure>

Output falls while temperature and vibration rise. Under the stated assumptions, that deserves investigation. But several explanations are still possible: mechanical degradation, a drive torque limit, an electrical problem, a coupling problem, a configuration change, a measurement error or an intentional operating change. Each needs different evidence—spectra and inspection, drive diagnostics, parameter history, independent measurements, PLC state. The system should keep these as hypotheses until evidence supports or eliminates them.

**Anomaly detection says something differs from the expected pattern. Diagnosis asks why. Prediction estimates how it may evolve.** They are different capabilities.

### Design the initial architecture

We can now derive the components.

<figure class="ix-fig">
<div class="ix-box ix-dashed ix-narrow" style="--ix-c: var(--ix-line)"><p class="ix-head ix-caps">Existing industrial environment</p>
<div class="ix-grid ix-3"><div class="ix-node ix-plain"><b>Drive 1</b></div><div class="ix-node ix-plain"><b>Drive 2</b></div><div class="ix-node ix-plain"><b>Drive 3</b></div></div>
<div class="ix-grid"><div class="ix-node ix-amber"><b>Existing PLC / drives</b></div><div class="ix-node ix-plain"><b>Additional sensors</b></div></div>
</div>
<span class="ix-join ix-up" style="--ix-c: var(--ix-teal)"></span>
<div class="ix-box ix-dashed ix-narrow" style="--ix-c: var(--ix-teal)">
<ol class="ix-stack ix-tight">
<li class="ix-node ix-teal"><b>Industrial acquisition gateway</b><span>Acquire, validate and buffer</span></li>
<li class="ix-node ix-teal"><b>Industrial data services</b><span>Context, identity, quality and history</span></li>
<li class="ix-node ix-teal"><b>Diagnostic application</b><span>Baseline, anomaly detection and evidence</span></li>
<li class="ix-node ix-violet"><b>Operator and maintenance workflow</b><span>Assessment and appropriate response</span></li>
</ol>
<p class="ix-head ix-caps" style="text-align:center; margin: .9rem 0 0">New read-only IIoT capabilities</p>
</div>
<figcaption><b>Figure 1.27 — The initial monitoring and diagnostic architecture.</b> Data flows one way: out of the existing environment.</figcaption>
</figure>

The system starts read-only. That lets us evaluate acquisition, context and diagnostic value without granting software any new authority over the equipment. The control system keeps its responsibilities; the IIoT solution adds new ones.

Data volume shapes the design too. Twelve scalar values per drive once per second amount to roughly 25 MB a day. Three triaxial accelerometers sampling 12,800 times per second produce roughly 20 GB a day of raw data, about 800 times more. The first architectural question is not which database stores it, but whether all of it needs to be sent and kept. Routine monitoring may need only features computed at the edge, with raw data kept around detected abnormalities.

### Produce an assessment, not another alarm

With measurements, relationships and context combined, the system can say something more useful than a raw alarm.

<figure class="ix-fig">
<div class="ix-assess">
<header><div><b>Plant 01 / Conveyor 01 · Drive-system abnormality</b><span>Read-only assessment · 10:00</span></div><span class="ix-badge" style="--ix-c: var(--ix-amber)">Investigation required</span></header>
<dl>
<dt>Evidence</dt><dd>Drive 2 contributes progressively less output (5 kW, 17% of rating). Drives 1 and 3 compensate at 28 and 27 kW. Drive 2 temperature and vibration are rising.</dd>
<dt>Context</dt><dd>Throughput and belt speed are roughly constant. No intended change of operating mode has been identified.</dd>
<dt>Possible causes</dt><dd>Mechanical degradation, drive limitation, configuration change or a measurement problem. Root cause is unconfirmed.</dd>
<dt>Concern</dt><dd>The remaining drives have less power margin. Further deterioration may affect availability.</dd>
<dt>Suggested next step</dt><dd>Validate measurements, check drive diagnostics, examine the vibration spectrum and involve maintenance.</dd>
</dl>
<footer>No equipment command has been issued.</footer>
</div>
<figcaption><b>Figure 1.28 — An operational situation assessment.</b> It states evidence, context, uncertainty and implications, and claims no more than the evidence supports.</figcaption>
</figure>

Notice what it does not claim. It does not predict when failure will happen, assert that a specific bearing is defective, or assume that detecting an abnormality establishes the right intervention. Communicating observations, interpretation, uncertainty and implications is already a valuable form of industrial intelligence.

### From intelligence to action

Eventually an application may do more than observe: it may propose decisions and request established procedures. That introduces **operational authority**.

<figure class="ix-fig">
<div class="ix-loop ix-narrow">
<ol class="ix-stack ix-tight">
<li class="ix-node ix-teal"><b>Situation assessment</b><span>Evidence, context and uncertainty</span></li>
<li class="ix-node ix-violet"><b>Proposed response</b><span>An established operational procedure</span></li>
<li class="ix-node ix-amber"><b>Authorization</b><span>Identity, permissions, policy and approval</span></li>
<li class="ix-node ix-amber"><b>Control-system validation</b><span>Current state, preconditions and interlocks</span></li>
<li class="ix-node"><b>Physical operation</b><span>Execute permitted behavior</span></li>
<li class="ix-node ix-teal"><b>Outcome verification</b><span>Establish the resulting equipment condition</span></li>
</ol>
<div class="ix-return" style="align-self: start; height: 47%; border-color: var(--ix-amber)" aria-hidden="true"><span>Rejected or deferred</span></div>
</div>
<figcaption><b>Figure 1.29 — The governed path from intelligence to physical action.</b></figcaption>
</figure>

For the conveyor, an approved response might be to check whether continued operation is permitted, coordinate related equipment and carry out an engineered procedure. The response itself must come from the equipment design, hazard assessment, operating procedures and responsible engineers. **The ability to reason about an operation does not establish authority to control it.**

### Did we meet the objective?

The architecture makes internal drive behavior observable, ties measurements to assets, compares like with like, reveals hidden load redistribution, correlates evidence, presents uncertainty, keeps history for investigation and supports governed workflows.

It has not shown that the system prevents real conveyor failures. That needs validation against representative equipment and real outcomes. The architecture creates the capability; verification shows whether it works.

## Choosing an Architecture

There is rarely one correct industrial architecture. To compare options fairly, hold the requirements fixed. Our conveyor solution must detect developing drive abnormalities in a useful time, preserve existing control and protection, keep essential monitoring during network outages, provide history, support equipment from several manufacturers and disturb production as little as possible.

<figure class="ix-fig">
<div class="ix-grid ix-narrow" style="--ix-cols: 1">
<div class="ix-box"><p class="ix-head">A · Extend existing automation</p><div class="ix-row"><div class="ix-node ix-plain"><b>Equipment</b></div><div class="ix-node ix-plain"><b>PLC / SCADA</b></div><div class="ix-node ix-plain"><b>Operator</b></div></div></div>
<div class="ix-box" style="--ix-c: var(--ix-teal)"><p class="ix-head">B · Dedicated edge monitoring</p><div class="ix-row"><div class="ix-node ix-teal"><b>Equipment</b></div><div class="ix-node ix-teal"><b>Edge device</b></div><div class="ix-node ix-teal"><b>Operator</b></div></div></div>
<div class="ix-box" style="--ix-c: var(--ix-violet)"><p class="ix-head">C · Centralized IIoT platform</p><div class="ix-row"><div class="ix-node ix-violet"><b>Equipment</b></div><div class="ix-node ix-violet"><b>Gateway</b></div><div class="ix-node ix-violet"><b>Central platform</b></div></div></div>
<div class="ix-box" style="--ix-c: var(--ix-amber)"><p class="ix-head">D · Hybrid</p><div class="ix-row"><div class="ix-node ix-amber"><b>Equipment</b></div><div class="ix-node ix-amber"><b>Edge</b></div><div class="ix-node ix-amber"><b>Site + remote</b></div></div></div>
</div>
<figcaption><b>Figure 1.30 — Four ways to add the same capability.</b></figcaption>
</figure>

**A — Extend existing automation.** Add measurements and diagnostic logic to the PLC, SCADA or related software. Often enough when the problem is local and the data is already there, and operations already know the tools. But analytics and integration can sit awkwardly in systems built for control and supervision.

**B — Dedicated edge monitoring.** A device near the equipment acquires, processes and diagnoses locally. Strong for specialized measurements and local operation, but it brings its own installation, updates, configuration, security and lifecycle work. Local is not automatically simpler.

**C — Centralized platform.** Shared services, on-site or remote, integrate data across equipment for history, standard asset models and fleet-wide analysis. Its limits come from network availability and the consequences of losing the central services.

**D — Hybrid.** Edge acquisition, local diagnostics, site integration and remote analytics are each placed where their requirements fit. The price is distributed-system complexity.

| Criterion | Existing automation | Dedicated edge | Central platform | Hybrid |
|---|---|---|---|---|
| Local diagnostics | Implementation-dependent | Strong | Network-dependent | Strong if designed for it |
| High-frequency acquisition | Hardware-dependent | Often strong | Gateway-dependent | Often strong |
| Historical and cross-site analysis | Limited | Needs integration | Strong | Strong |
| Independence from external networks | Usually strong | Usually strong | Deployment-dependent | Design-dependent |
| Deployment complexity | Low to medium | Medium | Medium | High |

These are qualitative tendencies, not product benchmarks. Do not choose a complex architecture because it looks more advanced.

### Rules, models and artificial intelligence

Industrial intelligence is not the same as artificial intelligence. Several mechanisms can support decisions, and they combine well.

| Approach | Strength | Limitation | Conveyor example |
|---|---|---|---|
| Fixed threshold | Simple, explainable | Little context | Temperature exceeds a limit |
| Stateful rule | Explicit sequences and conditions | Grows complex | Sustained abnormal temperature |
| Statistics | Detects deviation from normal | Sensitive to operating changes | Unusual drive share |
| Physics-based model | Encodes physical relationships | Needs modeling and calibration | Expected power demand |
| Machine learning | Finds complex patterns | Needs representative data and validation | Unusual vibration signatures |
| AI agent | Coordinates evidence, tools and investigation | Adds uncertainty and governance needs | Investigate a developing abnormality |

A physics model can estimate expected behavior, statistics can flag deviations, a rule can decide when to investigate, an agent can gather evidence and write the assessment, and a validated controller keeps control of the machine. Assign each responsibility to a suitable mechanism. Using AI where a deterministic rule works only adds complexity.

## When Things Go Wrong

An industrial architecture must say what happens when it stops behaving as intended. The hard part is not restarting software. It is establishing what happened in the physical world while the software was unavailable or wrong.

### The physical process does not wait

If the link between the conveyor gateway and the diagnostic application fails, the application stops receiving data—but the conveyor keeps running. When the link returns, the application cannot simply resume its old picture. It must find out the current state, which observations it missed, whether behavior changed and whether its earlier conclusions still hold. **Restoring a connection does not restore understanding.**

### Stale data

The last reading was 65 °C. Communication then stops, and the dashboard keeps showing 65 °C.

<figure class="ix-fig" data-ix="freshness">
<div class="ix-grid">
<div class="ix-readout" style="--ix-c: var(--ix-line)"><span class="ix-k">Motor 02 temperature · misleading</span><span class="ix-v">65.0 °C</span><span class="ix-s" style="color: var(--ix-teal)">Normal</span><span class="ix-m">No information about when this was observed.</span></div>
<div class="ix-readout" data-ix-card style="--ix-c: var(--ix-amber)"><span class="ix-k">Motor 02 temperature · honest</span><span class="ix-v">65.0 °C</span><span class="ix-s" data-ix-state>Stale — 17 minutes old</span><div class="ix-gauge" style="--limit: 25%"><i data-ix-gauge style="--w: 100%; --ix-c: var(--ix-amber)"></i><b></b></div><span class="ix-m" data-ix-msg>Current temperature is unknown. The last known value is still shown.</span></div>
</div>
<div class="ix-controls ix-live" hidden><button type="button" class="ix-btn" data-ix-receive>Receive a new observation</button><span class="ix-m" style="font-size:.85rem;color:var(--ix-sub)">Freshness limit for this example: 5 s</span></div>
<figcaption><b>Figure 1.31 — The same value presented two ways.</b> The honest card ages in real time: after the 5-second limit used in this example, the value stays visible but is marked stale.</figcaption>
</figure>

The old value is not false. The failure is presenting history as the current physical condition. A trustworthy system shows the last known value, its age, its quality and the resulting uncertainty. **Unknown is a legitimate industrial state, and it must never silently become "normal."**

Order matters too. If readings taken at 10:00:00, 10:00:01 and 10:00:02 (65, 67 and 70 °C) arrive in the order 65, 70, 67, an application that trusts arrival order concludes the temperature fell. It rose. Systems must distinguish when something was observed from when it was received.

### Uncertain command outcomes

Suppose an application requests an authorized operation, the controller executes it, and the connection fails before the acknowledgement returns.

<figure class="ix-fig ix-anim" data-ix-anim>
<svg class="ix-svg ix-narrow ix-seqdiag" viewBox="0 0 560 330" role="img" aria-labelledby="f132t">
<title id="f132t">Sequence: the IIoT application sends an authorized request to the control system, which may execute it. The acknowledgement is lost when the connection fails, so the application ends in an unknown state.</title>
<defs><marker id="f132a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0 10 5 0 10z" class="f-teal"/></marker></defs>
<rect x="20" y="10" width="200" height="48" rx="8" class="box"/><text x="120" y="40" text-anchor="middle">IIoT application</text>
<rect x="340" y="10" width="200" height="48" rx="8" class="box"/><text x="440" y="40" text-anchor="middle">Control system</text>
<path d="M120 58v262M440 58v262" class="ln ln-dash" stroke-width="1.25"/>
<path d="M120 104H434" class="ln s-teal ix-req" stroke-width="2.5" marker-end="url(#f132a)" style="--ix-len: 320; stroke-dasharray: 320"/>
<text x="280" y="92" text-anchor="middle" class="t-s t-teal">Authorized request</text>
<g class="ix-exec"><rect x="416" y="126" width="48" height="64" rx="6" class="box-amber"/><text x="404" y="164" text-anchor="end" class="t-s">Possible execution</text></g>
<path d="M440 214H240" class="ln s-amber ln-dash ix-ack" stroke-width="2.5" style="--ix-len: 200"/>
<text x="340" y="204" text-anchor="middle" class="t-s t-amber ix-ack-t">Acknowledgement</text>
<g class="ix-lost"><path d="M226 202l20 20M246 202l-20 20" class="ln s-red" stroke-width="3.5"/><text x="236" y="244" text-anchor="middle" class="t-s t-red">Connection lost</text></g>
<g class="ix-unknown"><rect x="40" y="262" width="160" height="44" rx="8" class="box-amber"/><text x="120" y="290" text-anchor="middle" class="t-b">Outcome unknown</text></g>
</svg>
<figcaption><b>Figure 1.32 — A physical operation with an unknown outcome.</b> Before retrying, the application must observe the actual equipment state.</figcaption>
</figure>

Did the request arrive? Was it accepted? Executed? Did it achieve the intended physical result? A missing acknowledgement answers none of these. The application must not blindly retry after a timeout. It must reconcile the earlier request with the current equipment state and whether the operation still makes sense. Unique request identities and idempotency help, but only together with awareness of the physical state.

### Common failures and degraded modes

| Failure | Consequence | What recovery must show |
|---|---|---|
| Sensor failure or bad calibration | Wrong or missing measurements | Measurements are valid again |
| Gateway or network failure | Interrupted acquisition | Continuity and fresh data |
| Timestamp error or out-of-order delivery | Wrong event interpretation | Correct ordering, or ambiguity flagged |
| Duplicate messages | Repeated processing | Event identity and deduplication |
| Wrong asset mapping | Data attached to the wrong machine | Verified identity |
| Invalid analytical model | Wrong interpretation | Model validity re-established |
| Uncertain command outcome | Unknown physical result | Actual equipment state |

A process that restarts successfully has not proved that what it produces afterwards can be trusted.

Define degraded behavior explicitly rather than discovering it during an incident. With all data available, assessment is normal. When a non-essential measurement is missing, confidence drops. Without the operating mode, context-dependent analysis stops. Disconnected from the central platform, the gateway monitors and buffers locally if designed to. Without acquisition, the current condition is marked unknown. Without operational authority or control-system validation, new requests are refused or deferred.

## Safety, Security and Authority

Safety and cybersecurity are large disciplines of their own. This section covers the distinctions every engineer needs before connecting equipment or building industrial applications.

### Related properties, not substitutes

| Property | Central question |
|---|---|
| Reliability | Does the system perform its function consistently? |
| Availability | Is the function there when needed? |
| Safety | Are risks of unacceptable harm adequately reduced? |
| Security | Is it protected against unauthorized or malicious behavior? |
| Resilience | Can it withstand disruption and recover? |

A system can be reliable and unsafe if it consistently executes wrongly specified operations. It can be secure and unreliable. It can be highly available while delivering inaccurate observations. None of these properties replaces another.

### Functional safety

Functional safety depends on particular systems responding correctly to defined conditions: safety controllers, protective devices, interlocks. Their design follows hazard analysis, applicable standards and the industrial domain. A monitoring application is not automatically a safety function. Neither is a diagnostic model, nor an AI agent that detects unusual behavior. These distinctions must stay explicit.

### Cybersecurity

Connecting previously isolated equipment creates new communication paths and attack surfaces. The architecture must cover device identity, authentication, authorization, network segmentation, integrity of observations and commands, controlled remote access, validated software updates, logging, and recovery to trustworthy operation. NIST SP 800-82 Revision 3 remains a foundational OT security reference; an initial public draft of Revision 4 appeared on September 21, 2026 [3][15]. Later chapters treat threat models and security architecture in depth.

### Operational authority

Having technical access to a capability is not the same as being authorized to use it. An interface may allow reading and writing controller variables while the diagnostic application only needs to read. Granting write access because the interface supports it adds unnecessary authority.

<figure class="ix-fig">
<ol class="ix-stack ix-tight ix-narrow ix-authority">
<li class="ix-node ix-teal" style="margin-inline: 0 18%"><b>Observe</b><span>Read authorized operational information</span></li>
<li class="ix-node ix-teal" style="margin-inline: 6% 12%"><b>Recommend</b><span>Communicate an operational proposal</span></li>
<li class="ix-node ix-amber" style="margin-inline: 12% 6%"><b>Request</b><span>Submit a permitted operation for validation</span></li>
<li class="ix-node ix-amber" style="margin-inline: 18% 0"><b>Execute</b><span>Perform a validated physical operation</span></li>
</ol>
<figcaption><b>Figure 1.33 — Levels of operational authority.</b> Each level needs its own permissions and validation.</figcaption>
</figure>

Monitoring authority does not imply recommendation authority. Recommendation authority does not imply command authority. Command authority does not imply unrestricted execution. Each step is an explicit design decision.

### Industrial AI and human responsibility

Industrial AI can help observe, diagnose, predict and coordinate, but its output can be wrong, incomplete or unsuitable for the current equipment state. The architecture must prevent uncertain conclusions from bypassing control and safety responsibilities. An agent may find a plausible problem and propose an established response; execution remains subject to operational authority, validated interfaces and equipment constraints. **More intelligence does not justify weaker safeguards.**

People design, commission, operate and maintain these systems, and their responsibilities do not disappear when a task is automated. A good system shows them what was observed, why a condition was flagged, what information is missing, what consequences may follow, what response is proposed and which system would execute it. No one should have to trust an unexplained conclusion because it came from sophisticated technology.

## Design Principles

The chapter's concepts reduce to a set of reusable principles that return throughout the handbook.

1. **Start with the physical process.** A conveyor, a furnace and a robot may share networks, but their physical requirements differ. Begin there, not with a technology stack.
2. **Define responsibilities before components.** Decide what must be controlled, observed, stored, interpreted, authorized and verified, then choose components.
3. **Discover existing capabilities first.** Not every measurement needs a new sensor, every application a new platform, or every diagnosis a new AI model.
4. **Separate physical state, observations and inference,** and keep provenance accessible.
5. **Make context first-class.** Without identity, units, timestamps, quality and operating context, more data can increase uncertainty.
6. **Place computation by requirement.** Neither cloud-first nor edge-first is a universal principle.
7. **Design for disconnection.** Decide what keeps working, what is buffered and how to reconcile afterwards.
8. **Make uncertainty visible.** Unknown, stale, invalid and unavailable are different conditions. A missing value is not zero, and an unavailable sensor does not mean normal.
9. **Separate intelligence from authority,** and never bypass existing protection functions.
10. **Design for the lifecycle.** Replacing a motor may invalidate a diagnostic baseline even though its place in the conveyor is unchanged.
11. **Verify the physical outcome.** Successful communication does not prove execution, and execution does not prove the intended result.
12. **Measure value, not activity.** Connected assets and deployed models describe effort. Shorter interruptions, better reliability, lower energy use and better quality describe value.

A useful requirement can be tested. "The system shall provide intelligent monitoring" cannot. "Observations older than five seconds are marked stale" and "the diagnostic identity has no write access to equipment" can. A system that detects the abnormality but attaches it to the wrong drive has failed, and so has one that shows stale data as current.

## Summary

Industrial automation lets equipment perform physical work under control. Intelligent industrial systems add the ability to observe that work across system boundaries, give observations meaning through identity and context, interpret what is happening, and support decisions that remain governed by people and validated control systems.

The conveyor shows the core idea. Its controller worked, its total output never changed, and yet one drive was failing. The information existed in separate systems; what was missing was integration, context and interpretation.

| Do not confuse | With |
|---|---|
| Automation | Intelligence |
| Connectivity | Interoperability |
| A measurement | The physical state |
| Visibility | Understanding |
| Detection | Diagnosis or prediction |
| Intelligence | Authority to act |
| Successful execution | A successful physical outcome |
| Technical activity | Operational value |

## What Comes Next

This chapter established **what** intelligent industrial systems are. [Chapter 2](chapter-02-why-do-we-need-intelligent-industrial-systems.html) asks **why** industrial organizations need them: what conventional automation leaves unanswered, how equipment problems become operational problems, and how technical capability turns into operational value. Chapter 3 will then turn to the physical world these systems observe: machines, energy, motion, heat and degradation.

## Frequently Asked Questions

**Q: Does IIoT require the cloud or the public internet?**
No. Many IIoT systems run entirely on-site, with edge and on-premises computing. Cloud services are useful for fleet analytics and model training, but they are a placement choice, not a requirement.

**Q: Is IIoT the same as Industry 4.0?**
No. Industry 4.0 is the broader transformation of operations, engineering and value chains. IIoT is one of its key enablers: making industrial information available and useful across systems.

**Q: Will IIoT replace PLCs and SCADA?**
No. Controllers, drives and protection functions keep their responsibilities. A well-designed IIoT system reuses what exists and adds observation, context and interpretation around it.

**Q: Do I need AI to build an intelligent industrial system?**
Not necessarily. Thresholds, stateful rules, statistics and physics-based models solve many problems. Use machine learning or agents only where simpler mechanisms are not sufficient.

**Q: Why start with a read-only system?**
It lets you evaluate acquisition, context and diagnostic value without granting software any new authority over equipment. Write access is a separate, explicit design decision.

## Glossary Terms Introduced
- **IIoT**: Connecting industrial equipment and systems so that industrial information becomes available and useful across system boundaries.
- **Cyber-physical system (CPS)**: Computation coupled with a physical process, each continuously influencing the other.
- **OT (operational technology)**: Systems that observe, manage or interact with physical operations.
- **Interoperability**: Systems agreeing on meaning and behavior, not just exchanging messages.
- **Observed state**: The measurements, events and reported states available about equipment, as distinct from its physical and inferred state.
- **Brownfield**: Adding capabilities to an industrial environment that already runs.
- **Operational authority**: The explicit permission to recommend, request or execute operations on physical equipment.
- **Stale data**: A last known value whose age exceeds what a decision can tolerate.

## References and Further Reading

<ol class="ix-refs">
<li>[1] Forschungsunion and acatech (2013). <a href="https://en.acatech.de/publication/recommendations-for-implementing-the-strategic-initiative-industrie-4-0-final-report-of-the-industrie-4-0-working-group/">Recommendations for Implementing the Strategic Initiative INDUSTRIE 4.0</a>.<span>The founding report of the German Industrie 4.0 initiative.</span></li>
<li>[2] acatech (2020). <a href="https://en.acatech.de/publication/industrie-4-0-maturity-index-update-2020/">Industrie 4.0 Maturity Index — Update 2020</a>.<span>Six-stage framework for technological and organizational maturity.</span></li>
<li>[3] Stouffer, K. et al. (2023). <a href="https://csrc.nist.gov/pubs/sp/800/82/r3/final">Guide to Operational Technology (OT) Security</a>. NIST SP 800-82 Rev. 3.<span>Foundational guidance on OT environments and their security.</span></li>
<li>[4] Greer, C. et al. (2019). <a href="https://doi.org/10.6028/NIST.SP.1900-202">Cyber-Physical Systems and Internet of Things</a>. NIST SP 1900-202.<span>How CPS and IoT relate conceptually.</span></li>
<li>[5] European Commission. <a href="https://research-and-innovation.ec.europa.eu/research-area/industrial-research-and-innovation/industry-50_en">Industry 5.0</a>.<span>Human-centricity, sustainability and resilience.</span></li>
<li>[6] Hermann, M., Pentek, T. and Otto, B. (2016). <a href="https://doi.org/10.1109/HICSS.2016.488">Design Principles for Industrie 4.0 Scenarios</a>. HICSS.<span>The four design principles.</span></li>
<li>[7] Lee, J., Bagheri, B. and Kao, H.-A. (2015). <a href="https://doi.org/10.1016/j.mfglet.2014.12.001">A Cyber-Physical Systems Architecture for Industry 4.0-Based Manufacturing Systems</a>. Manufacturing Letters, 3, 18–23.<span>The 5C architecture.</span></li>
<li>[8] <a href="https://doi.org/10.3390/fi11070151">Structuring Reference Architectures for the Industrial Internet of Things</a>. Future Internet, 2019.<span>A comparison of IIoT reference architectures.</span></li>
<li>[9] OECD (2026). <a href="https://www.oecd.org/en/publications/investment-policy-framework-for-digital-transformation_e96b36f4-en/full-report/component-3.html">Investment Policy Framework for Digital Transformation</a>.<span>Distinguishes digitization, digitalization and transformation.</span></li>
<li>[10] ISA. <a href="https://www.isa.org/standards-and-publications/isa-standards/isa-95-standard">ISA-95 / IEC 62264</a>.<span>Integration of enterprise and control systems.</span></li>
<li>[11] ISA (2025). <a href="https://www.isa.org/news-press-releases/2025/april/update-to-isa-95-standard-addresses-integration-of">ANSI/ISA-95.00.01-2025 update</a>.<span>Part 1, models and terminology.</span></li>
<li>[12] DIN (2016). <a href="https://www.din.de/de/din-und-seine-partner/presse/mitteilungen/din-veroeffentlicht-din-spec-zu-rami4-0-157786">DIN SPEC 91345: RAMI 4.0</a>.<span>Reference Architecture Model Industrie 4.0.</span></li>
<li>[13] Industry IoT Consortium. <a href="https://www.iiconsortium.org/iira/">Industrial Internet Reference Architecture</a>.<span>Business, usage, functional and implementation viewpoints.</span></li>
<li>[14] OPC Foundation. <a href="https://opcfoundation.org/about/opc-technologies/opc-ua/ua-companion-specifications/">OPC UA Companion Specifications</a>.<span>Domain information models for semantic interoperability.</span></li>
<li>[15] NIST (2026). <a href="https://csrc.nist.gov/pubs/sp/800/82/r4/ipd">SP 800-82 Revision 4, initial public draft</a>.<span>Emerging OT security guidance; a draft at the time of writing.</span></li>
</ol>

The conveyor, its measurements and its thresholds are synthetic teaching examples. They show how observations, physical relationships, context and responsibilities combine into engineering reasoning, not that a particular diagnostic method works on real conveyors.

## Revision History
| Version | Date | Changes |
|---------|------|---------|
| v1.1 | 2026-12-08 | Website edition: condensed, figures rebuilt, interactive figures added, exercises and quizzes removed. |
| v1.0 | 2026-12-02 | Initial revised manuscript. |
