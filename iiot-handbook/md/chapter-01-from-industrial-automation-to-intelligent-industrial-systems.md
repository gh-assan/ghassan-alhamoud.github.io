# From Industrial Automation to Intelligent Industrial Systems

<p class="iiot-caption">PART I — FOUNDATIONS OF INDUSTRIAL SYSTEMS</p>

<div class="iiot-grid"><div class="iiot-card">Chapter identifier<p>IIOT-CH-001</p></div><div class="iiot-card">Version<p>1.0 — Revised manuscript</p></div><div class="iiot-card">Evidence date<p>December 2, 2026</p></div><div class="iiot-card">Estimated reading time<p>40–50 minutes</p></div><div class="iiot-card">Difficulty<p>Foundational</p></div><div class="iiot-card">Course alignment<p>Lecture 1 — Industry 4.0 Foundations</p></div></div><hr>Audience<p>Software engineers, industrial engineers, automation engineers, system architects, technical leaders, researchers and engineers building intelligent industrial systems.</p>

## 1. If You Only Read One Section

<p>The Industrial Internet of Things is not about connecting machines to the internet.</p>

<p>It is about extending industrial systems with the ability to observe physical processes, exchange meaningful information, understand operational conditions, make better decisions and, where appropriate, influence physical behavior.</p>

<p>Industrial machines have been automated for decades.</p>

<p>Factories already have sensors, controllers, communication networks, protection mechanisms and computerized production systems. Many operate continuously with relatively little human intervention.</p>

<p>Industry 4.0 did not invent these capabilities.</p>

<p>What changes is the scope within which information becomes available, the ability to establish relationships between previously isolated systems, and the ability to use that information to improve an entire industrial operation rather than merely control an individual machine.</p>

<p>Consider five statements about an industrial motor:</p>

<table><tbody><tr><th scope="col">Capability</th><th scope="col">Statement</th></tr><tr><td>Mechanization</td><td>The motor can perform mechanical work.</td></tr><tr><td>Automation</td><td>The motor can operate under programmable control.</td></tr><tr><td>Connectivity</td><td>Other systems can obtain information about the motor.</td></tr><tr><td>Intelligence</td><td>Systems can interpret the motor's behavior in context.</td></tr><tr><td>Adaptability</td><td>The operation can respond appropriately to changing motor conditions.</td></tr></tbody></table>

<p>Each capability builds upon the previous ones.</p>

<p>An intelligent industrial system does not eliminate the need for reliable mechanics, electronics, control engineering or human expertise. It depends on them.</p>

<p>The fundamental mental model we will use throughout this handbook is the following.</p>

<figure class="iiot-figure"><ol class="iiot-flow"><li>Physical process</li><li>Observe</li><li>Connect</li><li>Contextualize</li><li>Understand</li><li>Decide</li><li>Act</li><li>Verify outcome</li></ol><figcaption>Figure 1.1 — The industrial observation-to-action model. An IIoT system may implement only a subset of these capabilities.</figcaption></figure>

<p>The value of an industrial system does not come from the number of connected devices, the volume of collected data or the sophistication of its artificial intelligence.</p>

<p>It comes from the ability to improve physical and operational outcomes.</p>

<p>There is, however, a fundamental constraint that distinguishes industrial engineering from many other software domains.</p>

<p><strong>The physical world cannot be rolled back.</strong></p>

<p>A database transaction might be reversed. A software deployment might be restored to an earlier version. A failed computation might be retried.</p>

<p>A damaged machine, an overheated material, a contaminated production batch or a physical injury cannot be undone by restoring software state.</p>

<p>This does not mean that industrial systems cannot use modern software engineering techniques. It means those techniques must be adapted to a domain in which computation has physical consequences.</p>

<p>Throughout this handbook, we will repeatedly return to six engineering principles:</p>

<ul><li><p>Physical reality is not the same as its digital representation.</p></li><li><p>Connectivity is not the same as interoperability.</p></li><li><p>Observations are not the same as understanding.</p></li><li><p>Intelligence is not the same as operational authority.</p></li><li><p>Successful execution is not the same as a successful physical outcome.</p></li><li><p>Technical capabilities are not the same as operational value.</p></li></ul>

<p>These distinctions form the foundation of everything that follows.</p>

<hr>

## 2. Prerequisites and Learning Outcomes

### 2.1 Prerequisites

<p>This chapter assumes no previous experience in industrial automation, mechanical engineering or electrical engineering.</p>

<p>Familiarity with basic software engineering, networking, data processing and distributed systems is helpful.</p>

<p>Mathematical examples are intentionally limited to concepts that establish useful engineering intuition. Detailed physics, electronics, control theory and industrial communication will receive dedicated chapters.</p>

### 2.2 Learning outcomes

<p>After completing this chapter, the reader should be able to:</p>

<table><tbody><tr><th scope="col">Competency</th><th scope="col">Expected understanding</th></tr><tr><td>Historical foundations</td><td>Explain how Industry 1.0 through Industry 4.0 evolved</td></tr><tr><td>Terminology</td><td>Distinguish automation, M2M, IoT, IIoT, CPS and Industry 4.0</td></tr><tr><td>Digital transformation</td><td>Distinguish digitization, digitalization and transformation</td></tr><tr><td>System architecture</td><td>Identify the major responsibilities within an industrial system</td></tr><tr><td>Physical reasoning</td><td>Distinguish physical state from measured and inferred state</td></tr><tr><td>Integration</td><td>Explain the importance of interoperability and industrial context</td></tr><tr><td>Operational technology</td><td>Understand the differences between IT and OT</td></tr><tr><td>Industrial intelligence</td><td>Distinguish monitoring, diagnosis, prediction and adaptation</td></tr><tr><td>Engineering judgment</td><td>Identify appropriate system boundaries and deployment strategies</td></tr><tr><td>Failure reasoning</td><td>Understand the implications of stale data, uncertain state and unavailable systems</td></tr><tr><td>Verification</td><td>Define measurable requirements for a basic IIoT solution</td></tr></tbody></table>

<p>The objective is not to memorize every industrial abbreviation.</p>

<p>The objective is to develop a mental model that allows you to enter an unfamiliar industrial environment, identify its components, understand their responsibilities and reason about how new digital capabilities can be introduced.</p>

<hr>

## 3. Opening Problem: A Machine That Does Not Understand Its Own Condition

### 3.1 An ordinary industrial operation

<p>Imagine that you are responsible for a factory that uses a 60-meter conveyor belt to transport raw materials between two production stages.</p>

<p>The conveyor is powered by three electric motor drive systems.</p>

<p>Each drive contributes mechanical power to the movement of the belt. The conveyor has an existing automation system, protection mechanisms and an operator interface.</p>

<figure class="iiot-figure"><svg class="iiot-diagram" viewBox="0 0 640 220" role="img" aria-label="Three motor drives are coupled to a shared conveyor belt that moves material downstream."><g class="iiot-device"><rect x="38" y="12" width="154" height="45" rx="8"/><rect x="243" y="12" width="154" height="45" rx="8"/><rect x="448" y="12" width="154" height="45" rx="8"/><rect x="38" y="114" width="564" height="55" rx="27"/></g><g class="iiot-diagram-dashed"><path d="M115 57v57 M320 57v57 M525 57v57"/></g><g text-anchor="middle"><text x="115" y="41">Drive 1</text><text x="320" y="41">Drive 2</text><text x="525" y="41">Drive 3</text><text x="320" y="148">Shared conveyor belt</text><text x="320" y="205">Material flow →</text></g></svg><figcaption>Figure 1.2 — Conceptual multi-drive conveyor. Dashed connections represent functional drive relationships, not a detailed mechanical arrangement.</figcaption></figure>

<p>The conveyor has been operating for years.</p>

<p>It can start and stop. It can regulate speed. It can detect configured equipment faults. Operators can monitor its status.</p>

<p>From an automation perspective, it performs its intended function.</p>

<p>One morning, the second drive begins exhibiting abnormal behavior.</p>

<p>Its mechanical condition may be deteriorating. Its vibration characteristics are changing. Its temperature is increasing. Its contribution to the total drive effort is becoming different from what is expected under the current operating conditions.</p>

<p>The other drives may begin compensating.</p>

<p>The conveyor is still moving.</p>

<p>The material is still being transported.</p>

<p>The operator sees a production system that appears to be functioning normally.</p>

### 3.2 The information already exists

<p>Different components of the industrial environment may possess different parts of the relevant information.</p>

<table><tbody><tr><th scope="col">Component</th><th scope="col">Available information</th></tr><tr><td>Motor drive</td><td>Current, speed, estimated torque, drive status</td></tr><tr><td>Temperature sensor</td><td>Thermal observations</td></tr><tr><td>Vibration sensor</td><td>Mechanical vibration</td></tr><tr><td>PLC</td><td>Machine state, control conditions and operating mode</td></tr><tr><td>SCADA</td><td>Operator-visible measurements and alarms</td></tr><tr><td>Production system</td><td>Material flow and production requirements</td></tr><tr><td>Maintenance system</td><td>Previous failures, inspections and repairs</td></tr><tr><td>Enterprise system</td><td>Spare-parts availability and procurement</td></tr><tr><td>Equipment documentation</td><td>Rated operating characteristics and limitations</td></tr></tbody></table>

<p>The factory is not necessarily suffering from a lack of information.</p>

<p>It may be suffering from a lack of integration, context and collective understanding.</p>

<p>The systems were designed to perform different responsibilities. They do not automatically share an understanding of the relationships between their information.</p>

<p>A motor drive may know that its torque contribution has changed. A maintenance system may know that a bearing was replaced six months ago. A production system may know that the conveyor is operating under an increased load.</p>

<p>No individual system necessarily establishes the complete operational situation.</p>

<figure class="iiot-figure"><ol class="iiot-flow iiot-flow--group"><li>Drive and sensors</li><li>PLC and SCADA</li><li>Production records</li><li>Maintenance history</li><li>Equipment documentation</li></ol><figcaption>Figure 1.3 — Information silos in a conventional industrial environment.</figcaption></figure>

### 3.3 The architectural opportunity

<p>Now introduce an additional industrial capability.</p>

<p>A system continuously acquires authorized observations from the existing equipment. It understands that the three drives belong to the same conveyor and that their behavior must be interpreted in relation to material throughput, operating mode and equipment characteristics.</p>

<p>It detects that the behavior of one drive is diverging from the others.</p>

<p>It investigates whether the observed difference can be explained by changes in production, configuration, measurement quality or equipment condition.</p>

<p>It presents its findings to the responsible operator and maintenance engineer.</p>

<p>Where appropriate, it supports an approved response before the situation develops into a larger operational problem.</p>

<p>This new system does not necessarily replace anything.</p>

<p>It does not replace the PLC.</p>

<p>It does not replace the motor drives.</p>

<p>It does not replace protection mechanisms or maintenance engineers.</p>

<p>It introduces an additional capability: the ability to reason about the operation across its existing information boundaries.</p>

<p>This is the fundamental opportunity of IIoT.</p>

### 3.4 The question behind the handbook

<p>How do we design industrial systems that understand enough about their physical environment to support better operations without introducing unacceptable complexity, uncertainty or risk?</p>

<p>Answering that question requires knowledge from several disciplines.</p>

<p>Industrial automation. Mechanical engineering. Electronics. Networking. Distributed systems. Data engineering. Cybersecurity. Systems engineering. Operational management. Artificial intelligence.</p>

<p>The IIoT domain exists at the intersection of these disciplines.</p>

<p>It cannot be understood adequately from only one of them.</p>

<hr>

## 4. Foundational Concepts

### 4.1 The evolution of industrial systems

<p>Industrial revolutions are a useful way of understanding changes in the capabilities of production systems.</p>

<p>The boundaries between them are approximate. Industrial technologies do not disappear when a new industrial era begins. Steam-powered machinery, conventional electrical equipment, programmable automation and modern connected systems can coexist within the same industrial economy.</p>

<p><strong>Industry 1.0 — Mechanization</strong></p>Late 18th century onward<p>Machines powered by water and steam extend human mechanical capabilities. Production becomes less dependent on direct manual effort.</p><hr><p><strong>Industry 2.0 — Electrification and mass production</strong></p>Late 19th century onward<p>Electrical power, standardized components and organized assembly systems enable production at greater scale.</p><hr><p><strong>Industry 3.0 — Programmable automation</strong></p>Second half of the 20th century<p>Electronics, programmable controllers, computers and robotics enable automated production and increasingly sophisticated control.</p><hr><p><strong>Industry 4.0 — Connected cyber-physical systems</strong></p>2010s onward<p>Industrial assets, computational systems and organizations become more integrated through connected information, interoperability and data-driven capabilities.</p>

<p>The German Industrie 4.0 initiative was formalized in a series of recommendations presented at Hannover Messe on April 8, 2013. The initiative focused on connecting emerging digital capabilities with industrial production. <a href="https://en.acatech.de/publication/recommendations-for-implementing-the-strategic-initiative-industrie-4-0-final-report-of-the-industrie-4-0-working-group/">[1]</a></p>

<p>We can interpret the industrial revolutions as progressively extending the capabilities of an industrial organization.</p>

<table><tbody><tr><th scope="col">Industrial era</th><th scope="col">Primary capability being extended</th></tr><tr><td>Industry 1.0</td><td>Mechanical power</td></tr><tr><td>Industry 2.0</td><td>Production scale</td></tr><tr><td>Industry 3.0</td><td>Programmable control</td></tr><tr><td>Industry 4.0</td><td>Information integration and operational intelligence</td></tr></tbody></table>

<p>This is a conceptual interpretation rather than an exhaustive historical classification.</p>

<p>The interesting distinction is between Industry 3.0 and Industry 4.0.</p>

<p>Industry 3.0 made machines programmable.</p>

<p>Industry 4.0 seeks to make industrial systems interoperable and their operational information broadly usable across equipment, software and organizational boundaries.</p>

<p>A production line does not become an Industry 4.0 production line simply because it contains robots.</p>

<p>Robots have been used in manufacturing for decades.</p>

<p>The question is how their operation integrates with other machines, production requirements, maintenance processes, engineering models and enterprise decisions.</p>

### 4.2 What is industrial automation?

<p>Industrial automation uses control systems to operate physical equipment and processes with reduced manual intervention.</p>

<p>Examples include regulating motor speed, maintaining furnace temperature, positioning robotic equipment, controlling industrial valves and sorting packages.</p>

<p>A conventional control system may operate through feedback.</p>

<figure class="iiot-figure"><ol class="iiot-flow"><li>Setpoint</li><li>Controller</li><li>Actuator</li><li>Physical process</li><li>Sensor feedback to controller</li></ol><figcaption>Figure 1.4 — A simplified closed-loop industrial control system.</figcaption></figure>

<p>Suppose our conveyor is expected to move at a speed of 2 meters per second.</p>

<p>The actual measured speed is 1.8 meters per second.</p>

<p>The control error is:</p>

<p class="iiot-equation">e(t) = r(t) − y(t)</p>

<p class="iiot-equation">e(t) = 2.0 − 1.8 = 0.2 m/s</p>

<p>The controller uses the difference between the desired and measured behavior to determine an appropriate control response.</p>

<p>The controller may execute entirely within local industrial infrastructure. It does not need the internet, cloud computing or machine learning.</p>

<p>This is industrial automation.</p>

<p>We will study control systems in depth later in the handbook. For now, the important point is that feedback, sensing and automated decision-making existed before IIoT.</p>

### 4.3 Machine-to-machine communication

<p>Machine-to-machine communication, commonly abbreviated as M2M, refers to automated communication between devices or machines.</p>

<p>Consider two conveyor systems connected in sequence.</p>

<p>The downstream conveyor may expose its availability to the upstream conveyor. If the downstream conveyor cannot receive additional material, the upstream control system may adjust its operation according to predefined control logic.</p>

<figure class="iiot-figure"><ol class="iiot-flow"><li>Downstream conveyor</li><li>Availability signal</li><li>Upstream controller</li><li>Conditional feed</li></ol><figcaption>Figure 1.5 — Direct exchange of machine-level information.</figcaption></figure>

<p>This is machine-to-machine communication.</p>

<p>Historically, M2M systems have often been designed for specific applications, device relationships or communication arrangements.</p>

<p>IIoT typically extends this idea toward broader integration, reusable information and multiple application consumers.</p>

<p>The distinction is not absolute. Modern M2M systems can use internet protocols, gateways, centralized applications and sophisticated architectures.</p>

<p>The important conceptual difference is the scope of integration.</p>

<table><tbody><tr><th scope="col">Question</th><th scope="col">Typical M2M emphasis</th><th scope="col">Typical IIoT emphasis</th></tr><tr><td>Who communicates?</td><td>Devices and machines</td><td>Devices, services, applications and organizations</td></tr><tr><td>Why?</td><td>Coordination or remote observation</td><td>Integration and broader operational capabilities</td></tr><tr><td>Who consumes information?</td><td>Predetermined participants</td><td>Potentially multiple authorized consumers</td></tr><tr><td>How reusable is information?</td><td>Often application-specific</td><td>Often intended for broader reuse</td></tr><tr><td>Is the internet mandatory?</td><td>No</td><td>No</td></tr></tbody></table>

<p>IIoT did not make M2M obsolete. M2M communication remains one of its possible building blocks.</p>

### 4.4 What is the Internet of Things?

<p>The Internet of Things extends digital communication and computational capabilities to identifiable physical objects.</p>

<p>A thermostat, electricity meter, vehicle, wearable device or environmental sensor can participate in an IoT system.</p>

<p>A typical IoT system involves:</p>

<p><strong>Thing</strong></p>Physical entity<p><strong>Connection</strong></p>Communication<p><strong>Service</strong></p>Digital capability

<p>A thing does not necessarily communicate directly over the public internet.</p>

<p>It may use a local wired network, a wireless connection, an industrial fieldbus or an intermediary gateway.</p>

<p>The key capability is making physical objects and their information accessible to digital systems through communication interfaces.</p>

### 4.5 What is the Industrial Internet of Things?

<p>IIoT applies connected-device and information-system capabilities to industrial environments.</p>

<p>These environments include manufacturing, energy production, mining, transportation, logistics, agriculture, utilities and other infrastructure.</p>

<p>The distinguishing characteristic is not simply that the equipment is industrial.</p>

<p>It is the combination of operational requirements, physical consequences, heterogeneous infrastructure and equipment lifecycles.</p>

<p>Consider two temperature-monitoring applications.</p>

<div class="iiot-grid"><div class="iiot-card"><p><strong>Residential thermostat</strong></p><p>Measures indoor temperature to support comfort and energy management.</p></div><div class="iiot-card"><p><strong>Industrial bearing sensor</strong></p><p>Observes equipment temperature to support reliability and operational decisions.</p></div></div>

<p>Both applications may use similar sensing principles.</p>

<p>Their engineering requirements can be substantially different.</p>

<table><tbody><tr><th scope="col">Dimension</th><th scope="col">Typical consumer IoT</th><th scope="col">Typical IIoT</th></tr><tr><td>Objective</td><td>Consumer services and convenience</td><td>Operational performance</td></tr><tr><td>Failure consequences</td><td>Often inconvenience</td><td>Production loss, damage or safety risks</td></tr><tr><td>Lifetime</td><td>Frequently several years</td><td>Potentially decades</td></tr><tr><td>Physical environment</td><td>Often relatively controlled</td><td>Dust, heat, vibration and interference</td></tr><tr><td>Timing</td><td>Frequently flexible</td><td>Process-dependent deadlines</td></tr><tr><td>Integration</td><td>Consumer product ecosystems</td><td>Existing heterogeneous infrastructure</td></tr><tr><td>Updates</td><td>Often frequent and remote</td><td>Controlled and validated changes</td></tr><tr><td>Maintenance</td><td>Replacement or servicing</td><td>Planned equipment lifecycle activities</td></tr><tr><td>Connectivity loss</td><td>Application disruption</td><td>Must consider ongoing physical operations</td></tr></tbody></table>

<p>These are tendencies, not absolute distinctions. Some consumer devices are safety-critical, and some industrial applications are noncritical.</p>

<p>The engineering requirements must come from the specific system.</p>

### 4.6 What is Industry 4.0?

<p>Industry 4.0 is a broader industrial transformation concept.</p>

<p>It encompasses connected industrial assets, cyber-physical systems, digital engineering, interoperable production systems, organizational processes and the integration of industrial value chains.</p>

<p>IIoT is an important technological enabler of Industry 4.0, but the terms are not interchangeable.</p>

<figure class="iiot-figure"><ol class="iiot-flow iiot-flow--group"><li>Automation: operate equipment</li><li>IIoT: integrate industrial information</li><li>Industry 4.0: transform operations</li></ol><figcaption>Figure 1.6 — A conceptual relationship between industrial capabilities. This is not a formal taxonomy or strict set-inclusion definition.</figcaption></figure>

<p>Industrial automation asks:</p>

<p><em>How do we operate and control this physical process?</em></p>

<p>IIoT asks:</p>

<p><em>How do we make industrial information available and useful across systems?</em></p>

<p>Industry 4.0 asks:</p>

<p><em>How do we transform industrial operations through integrated digital and physical capabilities?</em></p>

<p>The questions are related but operate at different scopes.</p>

### 4.7 Digitization, digitalization and digital transformation

<p>These three terms are frequently used interchangeably, even though they describe different kinds of change.</p>

<p>The distinction is useful when evaluating industrial projects. OECD publications also distinguish the conversion of information, the use of digital technologies and the broader changes resulting from their adoption. <a href="https://www.oecd.org/en/publications/investment-policy-framework-for-digital-transformation_e96b36f4-en/full-report/component-3.html">[9]</a></p>

#### Digitization

<p>Digitization converts information from a non-digital representation into a digital representation.</p>

<p>Examples include converting paper maintenance records into structured documents, digitizing equipment drawings or converting an analog sensor signal into numerical samples.</p>

<p>The information becomes digitally accessible.</p>

<p>The operational process may remain unchanged.</p>

#### Digitalization

<p>Digitalization uses digital information and technologies to change or improve an existing process.</p>

<p>Instead of manually inspecting a motor's temperature once per shift, an organization might continuously collect temperature observations and automatically notify maintenance personnel when configured abnormal conditions occur.</p>

<p>The maintenance process changes because digital capabilities are introduced.</p>

#### Digital transformation

<p>Digital transformation describes broader changes to how an organization operates, makes decisions, manages responsibilities and creates value through digital capabilities.</p>

<p>The organization might move from predominantly scheduled inspections toward evidence-driven maintenance planning.</p>

<p>Production scheduling, spare-parts procurement, equipment engineering and maintenance workflows may become integrated.</p>

<p>The change is no longer limited to the acquisition or processing of information. It affects how the organization operates.</p>

<h3><strong>01</strong></h3><p><strong>Digitization</strong></p><p>Paper inspection records become digital records.</p>Information changes<h3><strong>02</strong></h3><p><strong>Digitalization</strong></p><p>Digital measurements automatically support maintenance workflows.</p>Processes change<h3><strong>03</strong></h3><p><strong>Digital transformation</strong></p><p>Maintenance, production and procurement become coordinated around equipment condition.</p>The operating model changes

<p>Buying a digital product does not, by itself, establish digital transformation.</p>

<p>Transformation must be visible in the behavior and capabilities of the organization.</p>

<p>We will study its economics, organizational implications and implementation roadmap in Chapter 2.</p>

### 4.8 Cyber-physical systems

<p>A Cyber-Physical System (CPS) integrates computational processes with physical processes.</p>

<p>The computation observes or influences physical behavior, and physical behavior influences subsequent computation.</p>

<p>Consider a temperature-controlled industrial furnace.</p>

<figure class="iiot-figure"><ol class="iiot-flow"><li>Physical process</li><li>Measurements</li><li>Computation</li><li>Control inputs</li><li>Physical process</li></ol><figcaption>Figure 1.7 — Interaction between computational and physical systems.</figcaption></figure>

<p>The physical system contains heating elements, insulation, material and air.</p>

<p>The computational system receives temperature observations, evaluates control logic and determines how to regulate the heating elements.</p>

<p>The two systems continuously influence one another.</p>

<p>A simplified mathematical model expresses this relationship as:</p>

<p class="iiot-equation">x<sub>k+1</sub> = f(x<sub>k</sub>, u<sub>k</sub>, d<sub>k</sub>)</p>

<p class="iiot-equation">y<sub>k</sub> = h(x<sub>k</sub>) + v<sub>k</sub></p>

<p>Where:</p>

<table><tbody><tr><th scope="col">Symbol</th><th scope="col">Meaning</th></tr><tr><td>xkx_k</td><td>Physical state at a given time</td></tr><tr><td>uku_k</td><td>Control input</td></tr><tr><td>dkd_k</td><td>External disturbance</td></tr><tr><td>yky_k</td><td>Measurement</td></tr><tr><td>vkv_k</td><td>Measurement noise</td></tr><tr><td>ff</td><td>Model of physical evolution</td></tr><tr><td>hh</td><td>Model of the observation process</td></tr></tbody></table>

<p>We introduce this representation for one reason.</p>

<p>It establishes that the physical state and the measured state are different things.</p>

<p>A bearing has an actual physical condition. A vibration sensor produces observations influenced by that condition, the equipment's operating environment, mounting characteristics and other sources of vibration.</p>

<p>The measurement is evidence about physical reality. It is not physical reality itself.</p>

<p>This distinction is fundamental to monitoring, estimation, digital twins, predictive maintenance and industrial artificial intelligence.</p>

### 4.9 Smart factories

<p>A smart factory is not necessarily a factory with no humans.</p>

<p>It is an industrial environment in which production systems, equipment, information systems and people can coordinate using reliable, connected digital capabilities.</p>

<p>Consider a factory producing several variants of the same product.</p>

<p>In a conventional environment, changing the product variant may require manual configuration, separate production instructions, physical inspections and coordination between multiple departments.</p>

<p>In a more digitally integrated environment, the production order may be associated with an approved product configuration, equipment parameters, quality requirements and traceability records.</p>

<p>The relevant systems coordinate those responsibilities through established interfaces.</p>

<figure class="iiot-figure"><ol class="iiot-flow"><li>Production order</li><li>Approved configuration</li><li>Equipment and people</li><li>Quality records</li><li>Traceability</li></ol><figcaption>Figure 1.8 — Conceptual smart-factory integration.</figcaption></figure>

<p>A smart factory may support flexible production, improved traceability, condition-based maintenance and more informed operational decisions.</p>

<p>The important property is coordinated behavior, not the number of technologies deployed.</p>

### 4.10 Smart and connected products

<p>Industry 4.0 extends beyond the factory.</p>

<p>Industrial manufacturers can also introduce digital capabilities into the products they sell.</p>

<p>A conventional industrial pump is delivered to a customer with a known set of mechanical and electrical characteristics.</p>

<p>A connected pump may additionally expose operational measurements, equipment status, configuration information and diagnostic capabilities to authorized systems.</p>

<p>The manufacturer's relationship with the product can continue beyond its initial sale.</p>

<p>Connected products can support remote diagnostics, service planning, lifecycle analysis and usage-based services.</p>

<p>However, connectivity also introduces responsibilities: product cybersecurity, data ownership, software updates, customer permissions and long-term support.</p>

<p>A connected product is not merely a traditional product with an added communication module.</p>

<p>It becomes part of a larger operational and digital ecosystem.</p>

### 4.11 Industry 4.0 design principles

<p>In 2016, Mario Hermann, Tobias Pentek and Boris Otto published research identifying design principles for Industry 4.0 scenarios. Their work provides a useful conceptual framework, although these principles should not be mistaken for mandatory compliance requirements. <a href="https://doi.org/10.1109/HICSS.2016.488">[6]</a></p>

<div class="iiot-grid"><div class="iiot-card"><p><strong>Interconnection</strong></p><p>Enable equipment, applications and people to exchange relevant information through appropriate interfaces.</p></div><div class="iiot-card"><p><strong>Information transparency</strong></p><p>Make physical behavior understandable through meaningful and trustworthy digital representations.</p></div><div class="iiot-card"><p><strong>Technical assistance</strong></p><p>Support people in understanding complex situations, making decisions and performing industrial tasks.</p></div><div class="iiot-card"><p><strong>Decentralized decisions</strong></p><p>Allow suitable responsibilities to be performed locally within established operational constraints.</p></div></div>

<p>For our conveyor, interconnection makes drive information available. Transparency relates measurements to equipment conditions. Technical assistance helps engineers investigate the abnormality. Decentralized decision-making allows suitable functions to execute near the equipment.</p>

<p>The fourth principle requires particular care.</p>

<p>Decentralized decision-making does not mean unrestricted machine autonomy.</p>

<p>It means locating decision responsibilities appropriately, with explicitly defined limits, coordination mechanisms and authority.</p>

### 4.12 Industry 5.0

<p>Industry 5.0 introduces an additional perspective on industrial development.</p>

<p>The European Commission describes it through three complementary objectives: human-centricity, sustainability and resilience. <a href="https://research-and-innovation.ec.europa.eu/research-area/industrial-research-and-innovation/industry-50_en">[5]</a></p>

<div class="iiot-grid"><div class="iiot-card"><p><strong>Human-centricity</strong></p>Support and empower people</div><div class="iiot-card"><p><strong>Sustainability</strong></p>Reduce environmental impact</div><div class="iiot-card"><p><strong>Resilience</strong></p>Withstand and recover from disruptions</div></div>

<p>Industry 5.0 should not be interpreted as a universally established historical successor that makes Industry 4.0 obsolete.</p>

<p>It is a complementary industrial policy and development perspective.</p>

<p>For engineering purposes, it introduces useful questions.</p>

<p>Does this technology empower operators or create unnecessary cognitive burden?</p>

<p>Does it improve resource efficiency or merely increase computational and infrastructure requirements?</p>

<p>Does it help the operation withstand disturbances or introduce new dependencies?</p>

<p>We will revisit these questions in Chapter 2, where industrial performance and transformation objectives are examined in detail.</p>

### 4.13 Information Technology and Operational Technology

<p>Software engineers entering the industrial domain encounter two important terms: Information Technology (IT) and Operational Technology (OT).</p>

<p>IT primarily concerns information processing, computation and organizational information systems.</p>

<p>OT concerns technologies that observe, manage or interact with physical operations.</p>

<p>NIST SP 800-82 Revision 3 provides a broad treatment of OT environments, including industrial control, transportation and building automation systems. <a href="https://csrc.nist.gov/pubs/sp/800/82/r3/final">[3]</a></p>

<table><tbody><tr><th scope="col">Dimension</th><th scope="col">Information Technology</th><th scope="col">Operational Technology</th></tr><tr><td>Typical components</td><td>Applications, servers, databases</td><td>Controllers, drives, industrial equipment</td></tr><tr><td>Primary objective</td><td>Reliable information processing</td><td>Reliable physical operation</td></tr><tr><td>Operating environment</td><td>Offices and computing infrastructure</td><td>Factories, production facilities and infrastructure</td></tr><tr><td>Failure consequences</td><td>Information or service disruption</td><td>Potential physical and production consequences</td></tr><tr><td>Deployment</td><td>Often continuous</td><td>Frequently coordinated with maintenance windows</td></tr><tr><td>Hardware lifecycle</td><td>Usually shorter</td><td>Often significantly longer</td></tr><tr><td>Testing</td><td>Software and integration testing</td><td>Software, hardware and process validation</td></tr><tr><td>Recovery</td><td>Restore application functionality</td><td>Re-establish acceptable physical conditions</td></tr><tr><td>Timing</td><td>Application-dependent</td><td>Frequently constrained by process dynamics</td></tr></tbody></table>

<p>Consider a web application and an industrial conveyor controller.</p>

<p>A web application may tolerate a two-second delay while processing a request.</p>

<p>For a conveyor controller, two seconds may be acceptable for some supervisory operations and unacceptable for certain control or protection functions.</p>

<p>The requirements are different because the underlying processes are different.</p>

<p>Similarly, restarting a server might be an ordinary recovery mechanism in an IT environment.</p>

<p>Restarting an industrial controller without understanding the current equipment state, configured restart behavior and process requirements may introduce additional operational risk.</p>

#### IT/OT convergence

<p>Traditionally, industrial automation and enterprise computing were managed as relatively separate environments.</p>

<p>IIoT introduces more integration between them.</p>

<figure class="iiot-figure"><ol class="iiot-flow"><li>OT systems</li><li>Governed interfaces</li><li>IT applications</li><li>Production and enterprise decisions</li></ol><figcaption>Figure 1.9 — IT/OT convergence through governed integration.</figcaption></figure>

<p>The opportunity is substantial. Industrial data can support enterprise decisions, and enterprise context can improve industrial operations.</p>

<p>But convergence does not mean flattening the network, eliminating security boundaries or allowing business applications to directly control machinery.</p>

<p>The architectural objective is to integrate information and capabilities while preserving the responsibilities and constraints of the physical operation.</p>

### 4.14 Industrial system components

<p>Before discussing how industrial architectures work, we need a common vocabulary for their building blocks.</p>

<p><strong>Physical asset</strong></p><p>An identifiable physical entity managed within an operation, such as a motor, pump, gearbox, conveyor or production machine.</p><hr><p><strong>Sensor</strong></p><p>A device that produces a signal in response to a physical quantity, such as temperature, pressure, vibration or position.</p><hr><p><strong>Actuator</strong></p><p>A component that converts a control input into physical action. Examples include motors, valves and hydraulic or pneumatic cylinders.</p><hr><p><strong>Programmable Logic Controller (PLC)</strong></p><p>An industrial computer designed to execute equipment and process control logic.</p><hr><p><strong>Variable Frequency Drive (VFD)</strong></p><p>An electronic motor-control device that regulates an AC motor through controlled electrical supply characteristics.</p><hr><p><strong>Human-Machine Interface (HMI)</strong></p><p>An interface through which an operator observes and interacts with equipment.</p><hr><p><strong>SCADA</strong></p><p>Supervisory Control and Data Acquisition. Provides industrial monitoring, visualization, alarm handling and authorized supervisory operations.</p><hr><p><strong>Industrial gateway</strong></p><p>Connects equipment, networks or protocols and may perform acquisition, buffering, processing and security-related functions.</p>

<p>Each component represents a responsibility.</p>

<p>A gateway does not become an industrial controller simply because it can execute software.</p>

<p>An HMI does not become a protection system simply because it can display an emergency alarm.</p>

<p>A sensor does not necessarily know the condition of an asset simply because it measures one of its physical characteristics.</p>

<p>Understanding responsibilities is more important than understanding product categories.</p>

### 4.15 Industrial information systems

<p>Above and alongside the equipment-control systems, industrial organizations operate several types of information systems.</p>

<table><tbody><tr><th scope="col">System</th><th scope="col">Primary responsibility</th><th scope="col">Typical question</th></tr><tr><td>PLC</td><td>Equipment and process control</td><td>How should the machine operate?</td></tr><tr><td>DCS</td><td>Distributed process control</td><td>How should the process be regulated?</td></tr><tr><td>SCADA</td><td>Supervisory monitoring and control</td><td>What is happening across the operation?</td></tr><tr><td>Historian</td><td>Historical operational information</td><td>What happened over time?</td></tr><tr><td>MES</td><td>Manufacturing execution</td><td>What is being produced, where and how?</td></tr><tr><td>MOM</td><td>Manufacturing operations management</td><td>How are production activities coordinated?</td></tr><tr><td>CMMS</td><td>Maintenance management</td><td>What maintenance work is required?</td></tr><tr><td>EAM</td><td>Asset lifecycle management</td><td>How should the assets be managed?</td></tr><tr><td>ERP</td><td>Enterprise resource planning</td><td>What resources does the organization need?</td></tr><tr><td>IIoT platform</td><td>Industrial data and application integration</td><td>How can industrial information be used?</td></tr><tr><td>Digital twin</td><td>Digital representation of assets or processes</td><td>How does the represented system behave?</td></tr></tbody></table>

<p>Commercial systems frequently combine several of these responsibilities.</p>

<p>A modern SCADA product may provide historical storage. An industrial data platform may include asset management and analytics. An enterprise platform may contain maintenance-management functionality.</p>

<p>The responsibility model remains useful even when product boundaries overlap.</p>

### 4.16 Enabling technologies

<p>Industry 4.0 is enabled by a combination of established and emerging technologies.</p>

<p>No industrial organization needs to deploy every technology in the following table.</p>

<table><tbody><tr><th scope="col">Technology</th><th scope="col">Capability introduced or extended</th></tr><tr><td>Sensors and embedded systems</td><td>Observe physical conditions</td></tr><tr><td>Industrial controllers</td><td>Execute equipment-control responsibilities</td></tr><tr><td>Industrial networks</td><td>Exchange operational information</td></tr><tr><td>Standardized interfaces</td><td>Improve integration and interoperability</td></tr><tr><td>Edge computing</td><td>Process information near equipment</td></tr><tr><td>Cloud computing</td><td>Provide remote and scalable computing capabilities</td></tr><tr><td>Industrial data platforms</td><td>Integrate and contextualize information</td></tr><tr><td>Advanced analytics</td><td>Identify patterns and operational relationships</td></tr><tr><td>Artificial intelligence</td><td>Support estimation, interpretation and decision-making</td></tr><tr><td>Digital twins</td><td>Represent and investigate physical system behavior</td></tr><tr><td>Robotics</td><td>Automate physical activities</td></tr><tr><td>Additive manufacturing</td><td>Enable alternative production methods</td></tr><tr><td>Augmented reality</td><td>Provide contextual information to personnel</td></tr><tr><td>Cybersecurity</td><td>Protect industrial information and operational capabilities</td></tr></tbody></table>

<p>These technologies are not the objective of industrial transformation.</p>

<p>They are tools that can be combined to solve particular problems.</p>

<p>A factory that solves an important maintenance problem with a simple sensor and a reliable statistical model may achieve more operational value than a factory that deploys an expensive AI platform without clearly defined objectives.</p>

### 4.17 Greenfield and brownfield industrial environments

<p>A greenfield project builds an industrial environment from the beginning.</p>

<p>A brownfield project introduces new capabilities into an existing environment.</p>

<table><tbody><tr><th scope="col">Dimension</th><th scope="col">Greenfield</th><th scope="col">Brownfield</th></tr><tr><td>Infrastructure</td><td>Newly designed</td><td>Already operational</td></tr><tr><td>Equipment selection</td><td>Relatively flexible</td><td>Constrained by installed equipment</td></tr><tr><td>Integration</td><td>Planned from the beginning</td><td>Requires adaptation</td></tr><tr><td>Existing data</td><td>Initially limited</td><td>Potentially available but fragmented</td></tr><tr><td>Deployment</td><td>Part of the construction project</td><td>Must coexist with production</td></tr><tr><td>Technology diversity</td><td>Can be deliberately managed</td><td>Often accumulated over decades</td></tr></tbody></table>

<p>The distinction is important because many valuable IIoT opportunities are brownfield opportunities.</p>

<p>The factory already exists. The machines already operate. Significant capital has already been invested.</p>

<p>The engineering problem is how to introduce better digital capabilities without unnecessarily replacing equipment that performs its physical responsibilities correctly.</p>

<p>Our conveyor is a brownfield example.</p>

<p>Its control system already works. We are extending its observability and operational intelligence.</p>

<hr>

## 5. System Boundaries and Assumptions

<p>Before designing an industrial system, establish what belongs inside the system boundary and what does not.</p>

<p>Without a defined boundary, discussions about architecture become ambiguous.</p>

### 5.1 What system are we actually designing?

<p>For the conveyor example, there are several possible systems we could be discussing.</p>

<p>The physical conveyor is a system.</p>

<p>Its automation infrastructure is a system.</p>

<p>The factory's production operation is a system.</p>

<p>The proposed IIoT solution is another system.</p>

<p>Each has different responsibilities.</p>

<figure class="iiot-figure"><ol class="iiot-flow"><li>Existing equipment: drives, PLC and protection</li><li>Authorized observations</li><li>Read-only IIoT: acquisition, context and diagnosis</li></ol><figcaption>Figure 1.10 — Simplified boundaries of the proposed system and the existing equipment.</figcaption></figure>

<p>Our proposed IIoT system is initially responsible for acquiring, contextualizing, storing and interpreting operational observations.</p>

<p>It is not responsible for directly regulating motor torque, implementing emergency-stop functions or replacing validated machine-control logic.</p>

<p>This distinction is deliberate.</p>

### 5.2 Responsibilities and authority

<table><tbody><tr><th scope="col">Responsibility</th><th scope="col">Responsible component</th></tr><tr><td>Execute local motor-control logic</td><td>Existing drives and controllers</td></tr><tr><td>Execute established machine sequences</td><td>Existing PLC</td></tr><tr><td>Perform safety-related functions</td><td>Existing validated safety architecture</td></tr><tr><td>Acquire authorized measurements</td><td>IIoT acquisition system</td></tr><tr><td>Preserve operational data and context</td><td>IIoT data services</td></tr><tr><td>Detect unusual behavior</td><td>Diagnostic application</td></tr><tr><td>Investigate potential explanations</td><td>Analytics and engineering personnel</td></tr><tr><td>Authorize operational changes</td><td>Responsible operational authority</td></tr><tr><td>Execute approved machine operations</td><td>Existing control system</td></tr><tr><td>Verify physical outcomes</td><td>Appropriate observations and responsible personnel</td></tr></tbody></table>

<p>This table defines conceptual ownership. It does not imply a particular hardware architecture or certify that any specific installation is safe.</p>

<p>The important design principle is that responsibilities must not become ambiguous merely because multiple systems can access the same information.</p>

### 5.3 Assumptions used in this chapter

<p>Our worked example assumes:</p>

<table><tbody><tr><th scope="col">Assumption</th><th scope="col">Implication</th></tr><tr><td>Three nominally identical drives</td><td>Equal load sharing is a useful illustrative baseline</td></tr><tr><td>Existing automation remains operational</td><td>The IIoT system extends rather than replaces it</td></tr><tr><td>Authorized measurement interfaces are available</td><td>Existing data can be acquired</td></tr><tr><td>Additional sensors may be installed</td><td>Missing observations can be introduced</td></tr><tr><td>The initial deployment is read-only</td><td>Diagnostic functionality is evaluated independently of operational authority</td></tr><tr><td>Operational conditions can be identified</td><td>Comparisons can account for load and operating mode</td></tr><tr><td>The example measurements are synthetic</td><td>They demonstrate reasoning, not validated equipment behavior</td></tr></tbody></table>

<p>These assumptions define the educational scope.</p>

<p>A real installation may have unequal rated drive powers, complex load-sharing strategies, different sensor placement, changing material properties and mechanical arrangements that require substantially more detailed analysis.</p>

<p>We will study those physical and engineering considerations in later chapters.</p>

### 5.4 What is deliberately outside this chapter?

<p>We will not yet design a motor controller, derive conveyor mechanics, select an industrial communication protocol, implement a production-grade data platform or define a functional safety architecture.</p>

<p>Those subjects deserve their own treatment.</p>

<p>Chapter 1 establishes the relationships between them.</p>

<hr>

## 6. How It Works

### 6.1 A conceptual architecture for intelligent industrial systems

<p>An industrial architecture contains several interacting responsibilities.</p>

<p>The following model will be used throughout the handbook.</p>

<figure class="iiot-figure"><ol class="iiot-flow"><li>Physical</li><li>Automation</li><li>Connectivity</li><li>Data</li><li>Application</li><li>Business</li></ol><figcaption>Figure 1.11 — The handbook conceptual architecture. This is a responsibility model, not a standardized network topology or safety design.</figcaption></figure>

<p>Each layer addresses a different engineering question.</p>

#### Physical layer

<p>What is actually happening?</p>

<p>Equipment interacts with materials, energy and its environment according to physical laws.</p>

#### Automation layer

<p>How should the equipment operate?</p>

<p>Controllers and drives implement machine behavior, sequencing and regulation.</p>

#### Connectivity layer

<p>How can relevant equipment information be obtained and exchanged?</p>

<p>Industrial networks, interfaces and gateways provide communication capabilities.</p>

#### Data layer

<p>How can the information become meaningful, reliable and reusable?</p>

<p>Data services establish asset identity, context, historical continuity and information quality.</p>

#### Application layer

<p>How can the information support understanding and operational decisions?</p>

<p>Applications provide monitoring, analytics, diagnosis, planning and decision support.</p>

#### Business layer

<p>Why do these capabilities matter?</p>

<p>The industrial organization establishes operational objectives, priorities and measures of success.</p>

<p>These are functional responsibilities.</p>

<p>A particular implementation may combine several layers into the same physical device or distribute a single responsibility across multiple systems.</p>

### 6.2 From physical phenomenon to digital observation

<p>Consider the temperature of a motor bearing.</p>

<p>A software application might receive the following:</p>

```json
{
  "temperature": 78.4
}
```

<p>The value appears simple.</p>

<p>The process that produced it is not.</p>

<p>1</p><p><strong>Physical phenomenon</strong></p><p>Heat develops within the equipment.</p><p>2</p><p><strong>Sensing</strong></p><p>A sensor responds to temperature.</p><p>3</p><p><strong>Signal conditioning</strong></p><p>Electronics prepare the signal for acquisition.</p><p>4</p><p><strong>Digitization</strong></p><p>The signal is represented numerically.</p><p>5</p><p><strong>Acquisition</strong></p><p>A device obtains the numerical observation.</p><p>6</p><p><strong>Communication</strong></p><p>The observation is transferred to another system.</p><p>7</p><p><strong>Contextualization</strong></p><p>Identity, units, timing and quality are associated with it.</p><p>8</p><p><strong>Consumption</strong></p><p>An application displays, stores or evaluates it.</p>

<p>Each transition introduces possible errors.</p>

<p>The sensor might be mounted incorrectly. Its calibration might be unsuitable. The signal might be noisy. Its numerical representation might be incorrectly scaled. Communication might be interrupted. The observation might arrive later than expected.</p>

<p>By the time a value reaches a dashboard, a considerable engineering process has already taken place.</p>

<p>A more useful observation representation would be:</p>

```json
{
  "asset_id": "plant-01/conveyor-01/drive-02",
  "measurement": "bearing_temperature",
  "value": 78.4,
  "unit": "degC",
  "source_timestamp": "2026-12-02T09:30:01Z",
  "ingestion_timestamp": "2026-12-02T09:30:01.120Z",
  "quality": "good",
  "source_id": "sensor-017"
}
```

<p>This is an illustrative information contract rather than a standardized message format.</p>

<p>The important distinction is that the second representation contains enough context to begin interpreting the observation.</p>

<p>We know what was observed, which equipment it refers to, when it was observed and what quality information is available.</p>

<p>The first representation is only a number.</p>

### 6.3 Industrial information has different semantics

<p>Industrial systems produce several categories of information.</p>

<p>They should not be treated as interchangeable.</p>

<table><tbody><tr><th scope="col">Category</th><th scope="col">Example</th><th scope="col">Meaning</th></tr><tr><td>Measurement</td><td>Temperature is 78.4°C</td><td>Observed quantity</td></tr><tr><td>State</td><td>Conveyor is running</td><td>Reported operational condition</td></tr><tr><td>Event</td><td>Drive entered fault mode</td><td>Something occurred</td></tr><tr><td>Alarm</td><td>Bearing temperature high</td><td>Condition requiring attention</td></tr><tr><td>Command</td><td>Request a controlled operation</td><td>Intended action</td></tr><tr><td>Configuration</td><td>Configured operating speed</td><td>System parameters</td></tr><tr><td>Metadata</td><td>Motor rated power is 30 kW</td><td>Asset description</td></tr><tr><td>Estimate</td><td>Bearing condition is deteriorating</td><td>Inferred information</td></tr><tr><td>Prediction</td><td>Risk of failure may increase</td><td>Assessment of future behavior</td></tr><tr><td>Maintenance record</td><td>Bearing replaced</td><td>Recorded historical activity</td></tr><tr><td>Quality information</td><td>Temperature measurement is stale</td><td>Observation trustworthiness</td></tr></tbody></table>

<p>A measurement describes an observation.</p>

<p>An alarm communicates a condition that requires attention under established alarm-management rules.</p>

<p>A prediction describes a possible future condition.</p>

<p>A command requests an operation.</p>

<p>If we represent all of these simply as generic messages without preserving their semantics, we make the industrial system increasingly difficult to understand and verify.</p>

### 6.4 Physical state, observed state and inferred state

<p>Suppose an industrial application receives a motor temperature observation of 78.4°C.</p>

<p>What does the application actually know?</p>

<p>It knows that a source reported a value.</p>

<p>It may know where the source is installed, when the measurement was acquired and whether its quality checks passed.</p>

<p>It does not necessarily know the highest temperature anywhere inside the motor. It does not necessarily know whether a bearing is damaged.</p>

<figure class="iiot-figure"><ol class="iiot-flow iiot-flow--group"><li>Actual bearing condition</li><li>Observed temperature and vibration</li><li>Inferred equipment condition</li></ol><figcaption>Figure 1.12 — The distinction between physical reality, available evidence and computational interpretation.</figcaption></figure>

<p>This distinction has direct architectural consequences.</p>

<p>Applications must preserve the provenance of observations.</p>

<p>Diagnostic conclusions should remain associated with the evidence supporting them.</p>

<p>Inferred information should not silently overwrite measured information.</p>

<p>An industrial system becomes more trustworthy when it can explain which information it directly observed and which information it derived.</p>

### 6.5 Asset identity and industrial context

<p>Imagine receiving the following observation:</p>

```text
Current = 42 A
```

<p>Is it normal?</p>

<p>We cannot answer without context.</p>

<p>We need to know which motor produced the observation, its rated characteristics, its current operating mode, the measurement location, the surrounding process conditions and the quality of the information.</p>

<p>The same current may be acceptable for one motor, abnormal for another and difficult to interpret for a third.</p>

<p>An asset model helps establish this context.</p>

<figure class="iiot-figure"><ol class="iiot-flow"><li>Plant</li><li>Conveyor</li><li>Drive 1, Drive 2 and Drive 3</li><li>Measurement points</li></ol><figcaption>Figure 1.13 — A simplified asset hierarchy for the conveyor. The precise sensor relationships depend on installation and equipment design.</figcaption></figure>

<p>A hierarchy describes containment relationships.</p>

<p>Industrial systems also require functional relationships.</p>

<p>For example, Drive 1 and Drive 2 may contribute to the movement of the same belt. An upstream conveyor may supply material to a downstream conveyor. A cooling system may support several production machines.</p>

<p>Understanding these relationships helps applications investigate how a local abnormality may affect a larger operation.</p>

<p>A collection of sensor identifiers is not yet a representation of an industrial system.</p>

### 6.6 Connectivity and interoperability

<p>Two systems can successfully communicate without understanding each other.</p>

<p>Consider two messages:</p>

```text
System A: temperature = 80
System B: temperature = 80
```

<p>System A reports degrees Celsius.</p>

<p>System B reports degrees Fahrenheit.</p>

<p>Both messages are valid. Both may have been delivered successfully.</p>

<p>They describe different physical conditions.</p>

<p>We can distinguish several dimensions of interoperability.</p>

<table><tbody><tr><th scope="col">Dimension</th><th scope="col">Engineering question</th></tr><tr><td>Connectivity</td><td>Can the systems reach one another?</td></tr><tr><td>Transport</td><td>Can they reliably exchange messages?</td></tr><tr><td>Syntax</td><td>Can they interpret the message structure?</td></tr><tr><td>Semantics</td><td>Do they agree on the meaning of the information?</td></tr><tr><td>Behavior</td><td>Do they agree on the meaning and consequences of operations?</td></tr><tr><td>Organization</td><td>Can the responsible parties coordinate their use?</td></tr></tbody></table>

<p>Industrial integration requires more than transport compatibility.</p>

<p>Technologies such as OPC UA address communication and information modeling, with companion specifications allowing industrial domains to establish shared representations. <a href="https://opcfoundation.org/about/opc-technologies/opc-ua/ua-companion-specifications/">[14]</a></p>

<p>However, selecting a protocol does not automatically establish agreement on equipment identity, units, operating modes, permissions or operational responsibilities.</p>

<p>Those remain engineering concerns.</p>

### 6.7 Industrial timing requirements

<p>Industrial systems operate across several different time scales.</p>

<p>A motor drive may perform internal regulation at sub-millisecond intervals.</p>

<p>A machine-control application may coordinate operations within milliseconds.</p>

<p>A supervisory system may acquire process information every second.</p>

<p>A maintenance application may evaluate equipment trends over several hours.</p>

<p>A production planning system may operate over days or weeks.</p>

<figure class="iiot-figure"><svg class="iiot-diagram" viewBox="0 0 640 132" role="img" aria-label="Logarithmic timing axis spanning a tenth of a millisecond to one day."><g class="iiot-axis"><path d="M56 48H580 M56 43v11 M114.6 43v11 M290.4 43v11 M498.8 43v11 M580 43v11"/></g><g text-anchor="middle"><text x="56" y="80">0.1 ms</text><text x="114.6" y="111">1 ms</text><text x="290.4" y="80">1 s</text><text x="498.8" y="111">1 h</text><text x="580" y="80">1 day</text></g></svg><ol class="iiot-flow"><li>Drive regulation: sub-millisecond intervals</li><li>Machine control: milliseconds</li><li>Supervision: seconds</li><li>Maintenance analysis: hours</li><li>Planning: days or weeks</li></ol><figcaption>Figure 1.14 — Logarithmic timing illustration. Actual deadlines depend on the process; some functions operate outside the displayed range.</figcaption></figure>

<p>Real-time does not mean fast in an absolute sense.</p>

<p>Real-time means satisfying the timing requirements of the relevant process.</p>

<p>A computational result that arrives after its deadline can be operationally incorrect even when its numerical result is correct.</p>

<p>The appropriate architecture therefore depends on more than computational performance.</p>

<p>It also depends on latency, timing variability, availability and the consequences of missed deadlines.</p>

### 6.8 Edge, on-premises and cloud computing

<p>Industrial computational workloads can execute in several locations.</p>

<figure class="iiot-figure"><ol class="iiot-flow"><li>Equipment control</li><li>Edge computing</li><li>On-premises systems</li><li>Cloud or enterprise services</li></ol><figcaption>Figure 1.15 — Industrial computing distribution. Edge computing may itself be part of an on-premises environment.</figcaption></figure>

<p>Edge computing places capabilities near the physical equipment.</p>

<p>On-premises computing places capabilities within infrastructure managed by the industrial organization or at its operational site.</p>

<p>Cloud computing provides computational capabilities through remotely managed infrastructure.</p>

<p>These are not mutually exclusive architectural categories.</p>

<p>A factory may perform high-frequency data acquisition at the edge, maintain its historian on-premises and use remote infrastructure for cross-site analytics.</p>

<p>The appropriate placement depends on:</p>

<table><tbody><tr><th scope="col">Requirement</th><th scope="col">Architectural implication</th></tr><tr><td>Bounded response time</td><td>Consider local execution</td></tr><tr><td>Unreliable external connectivity</td><td>Preserve necessary local capabilities</td></tr><tr><td>High-frequency measurements</td><td>Consider processing and buffering near acquisition</td></tr><tr><td>Sensitive industrial data</td><td>Establish acceptable data-location boundaries</td></tr><tr><td>Computationally expensive analysis</td><td>Evaluate available computing resources</td></tr><tr><td>Cross-site coordination</td><td>Consider shared services</td></tr></tbody></table>

<p>Cloud computing is useful in industrial systems.</p>

<p>It is not a prerequisite for IIoT.</p>

### 6.9 Vertical, horizontal and lifecycle integration

<p>Industry 4.0 integration occurs across multiple dimensions.</p>

#### Vertical integration

<p>Vertical integration connects responsibilities across different functional levels within an industrial organization.</p>

<p>For example, equipment information becomes available to production systems, maintenance workflows and enterprise planning.</p>

#### Horizontal integration

<p>Horizontal integration connects related production stages, sites, suppliers or organizations.</p>

<p>For example, a supplier's material availability may influence production planning, while downstream equipment availability may influence upstream operation.</p>

#### Lifecycle integration

<p>Lifecycle integration connects information across design, manufacturing, commissioning, operation, maintenance and retirement.</p>

<p>For example, engineering documentation, equipment configuration, maintenance history and current operational observations can be associated with the same physical asset.</p>

<figure class="iiot-figure"><ol class="iiot-flow iiot-flow--group"><li>Horizontal: across operations and organizations</li><li>Vertical: across equipment and business systems</li><li>Lifecycle: from design to operation and service</li></ol><figcaption>Figure 1.16 — Three dimensions of industrial integration.</figcaption></figure>

<p>These dimensions describe integration objectives rather than mandatory communication paths.</p>

<p>Every information exchange still requires appropriate access, ownership, security and operational boundaries.</p>

### 6.10 Industrial reference architectures

<p>Industrial engineers do not need to invent every conceptual model from the beginning.</p>

<p>Several established reference architectures help structure industrial systems.</p>

<p>At this stage, our objective is to understand why these frameworks exist and what questions they address.</p>

#### ISA-95 / IEC 62264

<p>ISA-95 concerns the integration of enterprise and manufacturing-control systems. The 2025 edition of ANSI/ISA-95.00.01 updates the models and terminology in Part 1 of the standard. <a href="https://www.isa.org/standards-and-publications/isa-standards/isa-95-standard">[10]</a></p>

<p>4</p><p><strong>Business planning and logistics</strong></p>Enterprise planning activities<hr><p>3</p><p><strong>Manufacturing operations management</strong></p>Production and operational coordination<hr><p>2</p><p><strong>Monitoring and supervisory control</strong></p>Process monitoring and control activities<hr><p>1</p><p><strong>Sensing and manipulating</strong></p>Interaction with physical processes<hr><p>0</p><p><strong>Physical production process</strong></p>Equipment, materials and physical transformation

<p>ISA-95 provides a functional perspective on industrial operations and information exchanges.</p>

<p>Its hierarchy should not be confused with a mandatory network topology. Functional levels and cybersecurity zones describe different architectural concerns.</p>

#### RAMI 4.0

<p>The Reference Architecture Model Industrie 4.0 organizes industrial architecture across three dimensions.</p>

<p>It was published by DIN in 2016 as DIN SPEC 91345. din.de</p>

<table><tbody><tr><th scope="col">Dimension</th><th scope="col">Purpose</th></tr><tr><td>Architecture layers</td><td>Organize responsibilities from physical assets to business</td></tr><tr><td>Lifecycle and value stream</td><td>Represent development and operational lifecycle</td></tr><tr><td>Hierarchy levels</td><td>Relate assets to broader industrial environments</td></tr></tbody></table>

<p>Its six architecture layers are Asset, Integration, Communication, Information, Functional and Business.</p>

<p>RAMI 4.0 is especially useful for understanding that industrial assets have several dimensions of representation. An asset belongs to an operational hierarchy, has digital information and participates in a lifecycle.</p>

#### IIRA

<p>The Industrial Internet Reference Architecture structures architectural reasoning through four viewpoints.</p>

<table><tbody><tr><th scope="col">Viewpoint</th><th scope="col">Central question</th></tr><tr><td>Business</td><td>Why is the system needed?</td></tr><tr><td>Usage</td><td>How will stakeholders use it?</td></tr><tr><td>Functional</td><td>What responsibilities must it perform?</td></tr><tr><td>Implementation</td><td>How will those responsibilities be realized?</td></tr></tbody></table>

<p>This separation is valuable because it discourages premature implementation decisions.</p>

<p>Choosing a message broker, programming language or cloud provider before understanding the intended industrial operation reverses the appropriate design sequence.</p>

#### The 5C architecture

<p>Jay Lee, Behrad Bagheri and Hung-An Kao proposed a five-level cyber-physical architecture for Industry 4.0 manufacturing systems in research published in 2015. <a href="https://doi.org/10.1016/j.mfglet.2014.12.001">[7]</a></p>

<figure class="iiot-figure"><ol class="iiot-flow"><li><strong>Connection.</strong> Acquire machine observations.</li><li><strong>Conversion.</strong> Transform data into useful information.</li><li><strong>Cyber.</strong> Integrate the computational representation.</li><li><strong>Cognition.</strong> Interpret information and support decisions.</li><li><strong>Configuration.</strong> Adapt and provide feedback.</li></ol><figcaption>Figure 1.17 — Conceptual representation of the 5C architecture.</figcaption></figure>

<p>The 5C architecture helps explain the progression from machine connectivity to computational interpretation and feedback.</p>

<p>These reference architectures are complementary.</p>

<p>ISA-95 addresses functional integration. RAMI 4.0 provides a multidimensional asset-oriented perspective. IIRA organizes architectural viewpoints. The 5C model describes a progression toward cyber-physical intelligence.</p>

<p>We will examine them more systematically in the dedicated industrial architecture chapters.</p>

### 6.11 From connected machines to adaptive operations

<p>The acatech Industrie 4.0 Maturity Index provides a useful framework for understanding the evolution of industrial digital capabilities.</p>

<p>First published in 2017 and updated in 2020, the framework considers organizational structure, culture, resources and information systems rather than technology alone. <a href="https://en.acatech.de/publication/industrie-4-0-maturity-index-update-2020/">[2]</a></p>

<figure class="iiot-figure"><ol class="iiot-flow"><li>Computerization</li><li>Connectivity</li><li>Visibility</li><li>Transparency</li><li>Predictive capacity</li><li>Adaptability</li></ol><figcaption>Figure 1.18 — The six stages of the acatech maturity model. The sequence illustrates maturity stages.</figcaption></figure>

<p>We can apply these stages conceptually to the conveyor.</p>

<table><tbody><tr><th scope="col">Stage</th><th scope="col">Conveyor capability</th></tr><tr><td>Computerization</td><td>Programmable equipment control</td></tr><tr><td>Connectivity</td><td>Authorized exchange of equipment information</td></tr><tr><td>Visibility</td><td>Engineers can observe operational measurements</td></tr><tr><td>Transparency</td><td>Systems help explain changing equipment behavior</td></tr><tr><td>Predictive capacity</td><td>Models estimate possible future conditions</td></tr><tr><td>Adaptability</td><td>The operation responds through established mechanisms</td></tr></tbody></table>

<p>The most difficult transition is often the transition from visibility to transparency.</p>

<p>Displaying a motor temperature is relatively straightforward.</p>

<p>Understanding why it is increasing requires additional information about equipment behavior, operating conditions, physical relationships and measurement reliability.</p>

<p>Similarly, predicting that an abnormal condition may develop does not establish how the industrial operation should respond.</p>

<p>Each stage introduces additional engineering responsibilities.</p>

<p>The full organizational maturity assessment and industrial transformation roadmap will be developed in Chapter 2.</p>

<hr>

## 7. Worked Example: From a Connected Conveyor to an Intelligent Conveyor

<p>We now have enough foundational concepts to design a conceptual IIoT solution.</p>

<p>We will follow the engineering process from physical equipment to operational understanding.</p>

<p>The objective is not to build a complete production system in this chapter. It is to understand the intermediate decisions that turn an existing automated machine into a more observable and intelligent industrial system.</p>

### 7.1 Establish the physical system

<p>Our conveyor has the following hypothetical characteristics.</p>

<table><tbody><tr><th scope="col">Property</th><th scope="col">Value</th></tr><tr><td>Conveyor length</td><td>60 m</td></tr><tr><td>Number of motor drives</td><td>3</td></tr><tr><td>Rated mechanical power per motor</td><td>30 kW</td></tr><tr><td>Total rated motor power</td><td>90 kW</td></tr><tr><td>Nominal belt speed</td><td>2 m/s</td></tr><tr><td>Nominal material throughput</td><td>300 tonnes/hour</td></tr><tr><td>Typical operating schedule</td><td>16 hours/day</td></tr></tbody></table>

<p>The conveyor already has programmable control, motor drives, protection mechanisms and an operator interface.</p>

<p>We will initially assume that the drives are intended to contribute approximately equal mechanical power under comparable steady-state operating conditions.</p>

<p>In a real installation, this assumption must be verified against its mechanical design, drive configuration and operating requirements.</p>

### 7.2 Define the operational problem

<p>A technology-oriented project might begin with the following requirement:</p>

<blockquote><p>Install vibration sensors and connect the conveyor to an IIoT platform.</p></blockquote>

<p>This is not a particularly useful requirement.</p>

<p>It describes a potential implementation without establishing what problem the implementation must solve.</p>

<p>A better operational objective is:</p>

<blockquote><p>Identify developing abnormalities in the conveyor's drive systems early enough to support an appropriate engineering assessment and operational response.</p></blockquote>

<p>This objective introduces several engineering questions.</p>

<p>What information reveals abnormal behavior?</p>

<p>What information distinguishes a normal production change from an equipment problem?</p>

<p>How quickly must abnormalities become visible?</p>

<p>How can the system communicate uncertainty?</p>

<p>Who is responsible for determining an appropriate response?</p>

<p>These questions determine the architecture.</p>

### 7.3 Discover available information

<p>Before installing additional hardware, we should understand what information the existing equipment already provides.</p>

<table><tbody><tr><th scope="col">Information</th><th scope="col">Potential source</th><th scope="col">Purpose</th></tr><tr><td>Motor current</td><td>VFD</td><td>Understand electrical loading</td></tr><tr><td>Estimated torque</td><td>VFD</td><td>Estimate mechanical contribution</td></tr><tr><td>Motor rotational speed</td><td>VFD or encoder</td><td>Understand motor behavior</td></tr><tr><td>Belt speed</td><td>Existing speed sensor</td><td>Establish conveyor motion</td></tr><tr><td>Drive status</td><td>VFD</td><td>Establish drive operating condition</td></tr><tr><td>Operating mode</td><td>PLC</td><td>Interpret equipment behavior</td></tr><tr><td>Production throughput</td><td>Belt scale or production system</td><td>Establish material loading</td></tr><tr><td>Bearing temperature</td><td>Existing or additional sensor</td><td>Investigate thermal condition</td></tr><tr><td>Mechanical vibration</td><td>Existing or additional accelerometer</td><td>Investigate mechanical behavior</td></tr><tr><td>Maintenance history</td><td>CMMS or maintenance records</td><td>Establish historical context</td></tr></tbody></table>

<p>Some measurements may already exist but be inaccessible through the available interfaces.</p>

<p>Some may be accessible but insufficiently reliable for the intended diagnostic purpose.</p>

<p>Some may need additional hardware.</p>

<p>The acquisition strategy should follow this investigation.</p>

### 7.4 Establish comparable operating conditions

<p>Industrial equipment behavior changes for legitimate reasons.</p>

<p>Motor power increases when the conveyor transports more material. Temperature changes with operating duration and ambient conditions. Vibration characteristics may change with rotational speed and loading.</p>

<p>Therefore, the comparison must account for operational context.</p>

<p>For our simplified example, assume:</p>

<table><tbody><tr><th scope="col">Context</th><th scope="col">Condition</th></tr><tr><td>Belt speed</td><td>Approximately constant</td></tr><tr><td>Material throughput</td><td>Approximately 300 tonnes/hour</td></tr><tr><td>Operating mode</td><td>Steady production</td></tr><tr><td>Drive configuration</td><td>Unchanged</td></tr><tr><td>Measurement quality</td><td>Valid</td></tr><tr><td>Drive power ratings</td><td>Identical</td></tr></tbody></table>

<p>Without these assumptions, the measurements in the following example would be more difficult to interpret.</p>

<p>This is an important principle in industrial analytics.</p>

<p><strong>Compare equipment behavior under comparable operating conditions.</strong></p>

### 7.5 Observe the individual drives

<p>Suppose the estimated mechanical output power of each drive changes over time.</p>

<table><tbody><tr><th scope="col">Time</th><th scope="col">Drive 1</th><th scope="col">Drive 2</th><th scope="col">Drive 3</th><th scope="col">Total</th></tr><tr><td>08:00</td><td>20 kW</td><td>20 kW</td><td>20 kW</td><td>60 kW</td></tr><tr><td>08:30</td><td>21 kW</td><td>19 kW</td><td>20 kW</td><td>60 kW</td></tr><tr><td>09:00</td><td>22 kW</td><td>16 kW</td><td>22 kW</td><td>60 kW</td></tr><tr><td>09:30</td><td>25 kW</td><td>10 kW</td><td>25 kW</td><td>60 kW</td></tr><tr><td>10:00</td><td>28 kW</td><td>5 kW</td><td>27 kW</td><td>60 kW</td></tr></tbody></table>

<figure class="iiot-figure"><div class="iiot-chart" data-iiot-lab="chart"><h4>Estimated mechanical output power</h4><div class="iiot-chart-legend" data-enhanced hidden><label><input type="checkbox" data-series-toggle="0" checked> Drive 1</label><label><input type="checkbox" data-series-toggle="1" checked> Drive 2</label><label><input type="checkbox" data-series-toggle="2" checked> Drive 3</label><label><input type="checkbox" data-series-toggle="3" checked> Rated motor power</label></div><svg viewBox="0 0 606 244" role="img" aria-label="Estimated mechanical output power, synthetic observations"><line class="iiot-axis" x1="72" y1="202.0" x2="552" y2="202.0"/><text x="62" y="206.0" text-anchor="end">0 kW</text><line class="iiot-axis" x1="72" y1="160.5" x2="552" y2="160.5"/><text x="62" y="164.5" text-anchor="end">10 kW</text><line class="iiot-axis" x1="72" y1="119.0" x2="552" y2="119.0"/><text x="62" y="123.0" text-anchor="end">20 kW</text><line class="iiot-axis" x1="72" y1="77.5" x2="552" y2="77.5"/><text x="62" y="81.5" text-anchor="end">30 kW</text><line class="iiot-axis" x1="72" y1="36.0" x2="552" y2="36.0"/><text x="62" y="40.0" text-anchor="end">40 kW</text><text x="72" y="226" text-anchor="middle">08:00</text><text x="192" y="226" text-anchor="middle">08:30</text><text x="312" y="226" text-anchor="middle">09:00</text><text x="432" y="226" text-anchor="middle">09:30</text><text x="552" y="226" text-anchor="middle">10:00</text><polyline data-series="0" class="iiot-series iiot-series--0" points="72,119 192,114.85 312,110.7 432,98.25 552,85.8"/><polyline data-series="1" class="iiot-series iiot-series--1" points="72,119 192,123.15 312,135.6 432,160.5 552,181.25"/><polyline data-series="2" class="iiot-series iiot-series--2" points="72,119 192,119 312,110.7 432,98.25 552,89.95"/><polyline data-series="3" class="iiot-series iiot-series--3" points="72,77.5 192,77.5 312,77.5 432,77.5 552,77.5"/></svg><details><summary>View chart data</summary><table><thead><tr><th scope="col">Time</th><th scope="col">Drive 1 (kW)</th><th scope="col">Drive 2 (kW)</th><th scope="col">Drive 3 (kW)</th><th scope="col">Rated motor power (kW)</th></tr></thead><tbody><tr><th scope="row">08:00</th><td>20</td><td>20</td><td>20</td><td>30</td></tr><tr><th scope="row">08:30</th><td>21</td><td>19</td><td>20</td><td>30</td></tr><tr><th scope="row">09:00</th><td>22</td><td>16</td><td>22</td><td>30</td></tr><tr><th scope="row">09:30</th><td>25</td><td>10</td><td>25</td><td>30</td></tr><tr><th scope="row">10:00</th><td>28</td><td>5</td><td>27</td><td>30</td></tr></tbody></table></details></div><figcaption>Figure 1.19 — One drive contributes progressively less while the other drives compensate. This pattern is a hypothetical scenario, not a universal signature of mechanical degradation.</figcaption></figure>

<p>The total estimated output power remains constant.</p>

<p>The conveyor continues operating.</p>

<p>Production throughput remains approximately unchanged.</p>

<p>If the monitoring system only evaluates total power or production throughput, it may conclude that the conveyor is operating normally.</p>

<p>However, the distribution of power across the individual drives has changed significantly.</p>

<p>Drive 2 is contributing less, while Drives 1 and 3 are approaching their rated output.</p>

<p>An important change in the internal system is hidden by a stable aggregate measurement.</p>

<p>This is a recurring problem in industrial observability.</p>

### 7.6 Derive a useful diagnostic indicator

<p>We can calculate the relative contribution of each drive.</p>

<p class="iiot-equation">s<sub>i</sub> = P<sub>i</sub> / (∑<sub>j=1</sub><sup>n</sup> P<sub>j</sub>)</p>

<p>Where:</p>

<ul><li><p>PiP_i is the estimated mechanical output power of drive ii.</p></li><li><p>nn is the number of drives.</p></li><li><p>sis_i is the fraction of total output contributed by the drive.</p></li></ul>

<p>For three drives sharing the load equally:</p>

<p class="iiot-equation">s<sub>expected</sub> = 1 / 3 ≈ 33.3%</p>

<p>At 10:00, Drive 2 contributes:</p>

<p class="iiot-equation">s<sub>2</sub> = 5 / 60 ≈ 8.3%</p>

<p>Drives 1 and 3 contribute:</p>

<p class="iiot-equation">s<sub>1</sub> = 28 / 60 ≈ 46.7%</p>

<p class="iiot-equation">s<sub>3</sub> = 27 / 60 = 45.0%</p>

<div class="iiot-card"><h3><strong>Expected vs. observed drive contributions</strong></h3>At 10:00<p><strong>Drive 1</strong></p><p>46.7%</p>Expected contribution: 33.3%<p><strong>Drive 2</strong></p><p>8.3%</p>Expected contribution: 33.3%<p><strong>Drive 3</strong></p><p>45.0%</p>Expected contribution: 33.3%</div>

<p>We can also introduce a simple load-spread indicator:</p>

<p class="iiot-equation">I = (P<sub>max</sub> − P<sub>min</sub>) / P<sub>mean</sub></p>

<p>For our observations:</p>

<p class="iiot-equation">P<sub>mean</sub> = (28 + 5 + 27) / 3 = 20 kW</p>

<p class="iiot-equation">I = (28 − 5) / 20 = 1.15</p>

<p>The difference between the highest and lowest drive contributions equals 115% of the mean contribution.</p>

<p>This indicator is intentionally simple.</p>

<p>It is not an industry-standard overload threshold, a protection function or proof of a particular mechanical fault.</p>

<p>Its purpose is to demonstrate how related measurements can produce additional information about a physical system.</p>

<section class="iiot-lab" data-iiot-lab="loads"><h4>Interactive laboratory: Load sharing</h4><p>Adjust the estimated mechanical output of the three drives. Observe how the total power can remain unchanged while the internal load distribution changes.</p><form data-enhanced hidden><label class="iiot-field" data-unit="kW">Drive 1 output<output>28 kW</output><input type="range" name="drive1" min="0" max="40" step="1" value="28"></label><label class="iiot-field" data-unit="kW">Drive 2 output<output>5 kW</output><input type="range" name="drive2" min="0" max="40" step="1" value="5"></label><label class="iiot-field" data-unit="kW">Drive 3 output<output>27 kW</output><input type="range" name="drive3" min="0" max="40" step="1" value="27"></label><div class="iiot-actions"><button type="button" class="iiot-button" data-preset="20,20,20">Balanced operation</button><button type="button" class="iiot-button" data-preset="28,5,27">Developing abnormality</button><button type="button" class="iiot-button" data-preset="30,0,30">One drive contributes no power</button></div></form><p class="iiot-result" data-result aria-live="polite">Total motor output: 60 kW · Load-spread indicator: 115.0% · Drive shares: 46.7%, 8.3%, 45.0%.</p><p>Rated motor power in this example is 30 kW per drive. Motor nameplate ratings alone do not define every permissible operating condition.</p></section>

<p>Observe that the balanced scenario and the scenario in which Drive 2 contributes no power both produce 60 kW of total estimated output.</p>

<p>Their internal conditions are substantially different.</p>

<p>This does not establish that the conveyor can safely operate with two drives. That depends on the engineered mechanical arrangement, control strategy and permitted operating conditions.</p>

<p>It establishes that aggregate observations can hide important equipment-level changes.</p>

### 7.7 Introduce additional evidence

<p>An abnormal distribution of drive power is not a confirmed diagnosis.</p>

<p>We need additional observations.</p>

<p>Suppose we observe the following synthetic measurements from Drive 2.</p>

<table><tbody><tr><th scope="col">Time</th><th scope="col">Estimated output</th><th scope="col">Bearing temperature</th><th scope="col">Vibration RMS</th></tr><tr><td>08:00</td><td>20 kW</td><td>58°C</td><td>2.0 mm/s</td></tr><tr><td>08:30</td><td>19 kW</td><td>61°C</td><td>2.4 mm/s</td></tr><tr><td>09:00</td><td>16 kW</td><td>66°C</td><td>3.2 mm/s</td></tr><tr><td>09:30</td><td>10 kW</td><td>72°C</td><td>4.7 mm/s</td></tr><tr><td>10:00</td><td>5 kW</td><td>78°C</td><td>6.1 mm/s</td></tr></tbody></table>

<figure class="iiot-figure"><div class="iiot-chart" data-iiot-lab="chart"><h4>Drive 2 temperature trend</h4><div class="iiot-chart-legend" data-enhanced hidden><label><input type="checkbox" data-series-toggle="0" checked> Temperature</label></div><svg viewBox="0 0 606 244" role="img" aria-label="Drive 2 temperature trend, synthetic observations"><line class="iiot-axis" x1="72" y1="202.0" x2="552" y2="202.0"/><text x="62" y="206.0" text-anchor="end">50 °C</text><line class="iiot-axis" x1="72" y1="160.5" x2="552" y2="160.5"/><text x="62" y="164.5" text-anchor="end">60 °C</text><line class="iiot-axis" x1="72" y1="119.0" x2="552" y2="119.0"/><text x="62" y="123.0" text-anchor="end">70 °C</text><line class="iiot-axis" x1="72" y1="77.5" x2="552" y2="77.5"/><text x="62" y="81.5" text-anchor="end">80 °C</text><line class="iiot-axis" x1="72" y1="36.0" x2="552" y2="36.0"/><text x="62" y="40.0" text-anchor="end">90 °C</text><text x="72" y="226" text-anchor="middle">08:00</text><text x="192" y="226" text-anchor="middle">08:30</text><text x="312" y="226" text-anchor="middle">09:00</text><text x="432" y="226" text-anchor="middle">09:30</text><text x="552" y="226" text-anchor="middle">10:00</text><polyline data-series="0" class="iiot-series iiot-series--0" points="72,168.8 192,156.35 312,135.6 432,110.7 552,85.8"/></svg><details><summary>View chart data</summary><table><thead><tr><th scope="col">Time</th><th scope="col">Temperature (°C)</th></tr></thead><tbody><tr><th scope="row">08:00</th><td>58</td></tr><tr><th scope="row">08:30</th><td>61</td></tr><tr><th scope="row">09:00</th><td>66</td></tr><tr><th scope="row">09:30</th><td>72</td></tr><tr><th scope="row">10:00</th><td>78</td></tr></tbody></table></details></div><div class="iiot-chart" data-iiot-lab="chart"><h4>Drive 2 vibration trend</h4><div class="iiot-chart-legend" data-enhanced hidden><label><input type="checkbox" data-series-toggle="0" checked> Vibration</label></div><svg viewBox="0 0 606 244" role="img" aria-label="Drive 2 vibration trend, synthetic observations"><line class="iiot-axis" x1="72" y1="202.0" x2="552" y2="202.0"/><text x="62" y="206.0" text-anchor="end">0 mm/s</text><line class="iiot-axis" x1="72" y1="160.5" x2="552" y2="160.5"/><text x="62" y="164.5" text-anchor="end">2 mm/s</text><line class="iiot-axis" x1="72" y1="119.0" x2="552" y2="119.0"/><text x="62" y="123.0" text-anchor="end">4 mm/s</text><line class="iiot-axis" x1="72" y1="77.5" x2="552" y2="77.5"/><text x="62" y="81.5" text-anchor="end">6 mm/s</text><line class="iiot-axis" x1="72" y1="36.0" x2="552" y2="36.0"/><text x="62" y="40.0" text-anchor="end">8 mm/s</text><text x="72" y="226" text-anchor="middle">08:00</text><text x="192" y="226" text-anchor="middle">08:30</text><text x="312" y="226" text-anchor="middle">09:00</text><text x="432" y="226" text-anchor="middle">09:30</text><text x="552" y="226" text-anchor="middle">10:00</text><polyline data-series="0" class="iiot-series iiot-series--0" points="72,160.5 192,152.2 312,135.6 432,104.475 552,75.425"/></svg><details><summary>View chart data</summary><table><thead><tr><th scope="col">Time</th><th scope="col">Vibration (mm/s)</th></tr></thead><tbody><tr><th scope="row">08:00</th><td>2</td></tr><tr><th scope="row">08:30</th><td>2.4</td></tr><tr><th scope="row">09:00</th><td>3.2</td></tr><tr><th scope="row">09:30</th><td>4.7</td></tr><tr><th scope="row">10:00</th><td>6.1</td></tr></tbody></table></details></div><figcaption>Figure 1.20 — Synthetic correlated observations. Neither temperature nor vibration values represent validated alarm thresholds. Vibration interpretation also requires measurement direction, frequency range, sensor placement and equipment context.</figcaption></figure>

<p>The additional evidence makes the situation more interesting.</p>

<p>The motor's estimated output decreases while temperature and measured vibration increase.</p>

<p>Under the stated operating assumptions, this deserves investigation.</p>

<p>However, several possible explanations remain.</p>

<table><tbody><tr><th scope="col">Hypothesis</th><th scope="col">Additional evidence needed</th></tr><tr><td>Mechanical degradation</td><td>Vibration spectrum, inspection and component history</td></tr><tr><td>Drive torque limitation</td><td>Drive diagnostics and configured limits</td></tr><tr><td>Electrical abnormality</td><td>Electrical measurements and drive status</td></tr><tr><td>Mechanical coupling problem</td><td>Shaft and belt speed relationships</td></tr><tr><td>Incorrect configuration</td><td>Parameter and configuration history</td></tr><tr><td>Measurement error</td><td>Independent observations and quality checks</td></tr><tr><td>Intentional operating change</td><td>PLC state and operator activity</td></tr></tbody></table>

<p>The system should preserve these as hypotheses until additional evidence supports or eliminates them.</p>

<p>Anomaly detection identifies that something differs from an expected pattern.</p>

<p>Diagnosis investigates why.</p>

<p>Prediction estimates how the condition may evolve.</p>

<p>These are different capabilities.</p>

### 7.8 Design the initial IIoT architecture

<p>We can now derive the required system components.</p>

<figure class="iiot-figure"><ol class="iiot-flow"><li>Drives, PLC and sensors</li><li>Read-only acquisition</li><li>Asset context and history</li><li>Diagnostic application</li><li>Operator and maintenance review</li></ol><figcaption>Figure 1.21 — An initial monitoring and diagnostic architecture for the conveyor.</figcaption></figure>

<p>The system is initially read-only.</p>

<p>This allows us to evaluate data acquisition, asset context and diagnostic usefulness without granting additional software authority over the equipment.</p>

<p>The existing industrial control system retains its responsibilities.</p>

<p>The IIoT solution introduces new ones.</p>

### 7.9 Estimate the information requirements

<p>Not all industrial measurements produce similar data volumes.</p>

<p>Suppose we collect 12 scalar measurements from each of our three drives once per second.</p>

<p>With an eight-byte numerical representation:</p>

<p class="iiot-equation">3 × 12 × 1 × 8 = 288 bytes/s</p>

<p>Over 24 hours:</p>

<p class="iiot-equation">288 × 86,400 = 24,883,200 bytes</p>

<p>Approximately 24.88 MB per day.</p>

<p>Now assume that we introduce three triaxial accelerometers, each acquiring 12,800 samples per second on each axis with a 16-bit sample representation.</p>

<p class="iiot-equation">3 × 3 × 12,800 × 2</p>

<p class="iiot-equation">= 230,400 bytes/s</p>

<p>Approximately 19.91 GB per day of continuous raw observations.</p>

<div class="iiot-card"><h3><strong>Daily raw measurement volume</strong></h3>Scalar measurements<p class="iiot-reading"><strong>24.88 MB</strong></p>Raw vibration<p class="iiot-reading"><strong>19.91 GB</strong></p><hr><p>Scalar measurements</p><p>1×</p><p>Raw vibration measurements</p><p>800×</p>The difference is 800× in this illustrative configuration. Metadata, protocol overhead and compression are excluded.</div>

<p>The immediate architectural question is not which database should store this information.</p>

<p>It is whether all of the information needs to be transmitted and retained continuously.</p>

<p>Raw observations may be essential for some investigations. For routine monitoring, locally derived characteristics may be sufficient. Relevant raw data could also be preserved around detected abnormalities.</p>

<p>The correct strategy depends on the intended diagnostic capabilities.</p>

<section class="iiot-lab" data-iiot-lab="volume"><h4>Interactive laboratory: Industrial data volume</h4><p>Calculate the raw data produced by triaxial vibration sensors.</p><form data-enhanced hidden><label class="iiot-field" data-unit="">Number of sensors<output>3</output><input type="range" name="sensors" min="1" max="30" step="1" value="3"></label><label class="iiot-select">Sampling frequency per axis<select name="rate"><option value="1000">1,000 Hz</option><option value="3200">3,200 Hz</option><option value="6400">6,400 Hz</option><option value="12800" selected>12,800 Hz</option><option value="25600">25,600 Hz</option><option value="51200">51,200 Hz</option></select></label><label class="iiot-select">Sample representation<select name="bits"><option value="8">8-bit</option><option value="16" selected>16-bit</option><option value="24">24-bit</option><option value="32">32-bit</option></select></label><label class="iiot-field" data-unit="hours/day">Recording duration<output>24 hours/day</output><input type="range" name="hours" min="1" max="24" step="1" value="24"></label></form><p class="iiot-result" data-result aria-live="polite">1.84 Mbps · 19.91 GB/day · 597.2 GB in 30 days · 115,200 scalar samples/s.</p><p>Continuous uncompressed recording; excludes timestamp, message and storage-system overhead.</p></section>

<p>We will study sampling, signal processing and industrial data engineering in dedicated chapters.</p>

<p>For now, the example illustrates why different observations require different acquisition and processing strategies.</p>

### 7.10 Produce an operational situation assessment

<p>At this point, the IIoT system can combine measurements, relationships and operating context.</p>

<p>Its output should not simply be another raw alarm.</p>

<p>It can present an assessment.</p>

<aside class="iiot-figure"><div class="iiot-card">Plant 01 / Conveyor 01<h4><strong>Drive-system abnormality</strong></h4>Investigation required<div class="iiot-grid"><div class="iiot-card">Drive 1<p><strong>28</strong><strong> kW</strong></p>93% rated output</div><div class="iiot-card">Drive 2<p><strong>5</strong><strong> kW</strong></p>17% rated output</div><div class="iiot-card">Drive 3<p><strong>27</strong><strong> kW</strong></p>90% rated output</div></div><hr><p><strong>Observed evidence</strong></p><p>Drive 2 contributes progressively less estimated output. Drives 1 and 3 compensate. Drive 2 temperature and vibration observations are increasing.</p><p><strong>Operational context</strong></p><p>Production throughput and belt speed remain approximately constant. No intended operating-mode change has been identified.</p><p><strong>Potential explanations</strong></p><p>Mechanical degradation, drive limitation, configuration abnormality or measurement problems.</p><p><strong>Operational concern</strong></p><p>The remaining drives have reduced nominal power margin. Continued deterioration may affect equipment availability.</p><p><strong>Recommended investigation</strong></p><p>Validate measurements, inspect drive diagnostics, examine vibration characteristics and involve the responsible maintenance personnel.</p><hr><p>Read-only assessment</p>Root cause is unconfirmed. No equipment command has been executed.</div></aside>

<p>Notice what the system does not claim.</p>

<p>It does not claim to know precisely when equipment failure will occur.</p>

<p>It does not claim that a particular bearing is defective without adequate evidence.</p>

<p>It does not assume that detecting an abnormality establishes the appropriate physical intervention.</p>

<p>It communicates observations, interpretation, uncertainty and operational implications.</p>

<p>That is already a useful form of industrial intelligence.</p>

### 7.11 From intelligence to operational action

<p>An industrial application may eventually support more than observation and diagnosis.</p>

<p>It may support operational decisions and request established procedures.</p>

<p>This introduces the concept of operational authority.</p>

<figure class="iiot-figure"><ol class="iiot-flow"><li>Evidence</li><li>Inference</li><li>Recommendation</li><li>Authorization</li><li>Execution</li><li>Verification</li></ol><figcaption>Figure 1.22 — The governed transition from industrial intelligence to physical action.</figcaption></figure>

<p>For the conveyor, an approved operational response might involve investigating whether continued operation is permitted, coordinating related production equipment and performing an engineered procedure when appropriate.</p>

<p>The exact response must come from the equipment design, hazard assessment, operational procedures and responsible industrial engineers.</p>

<p>The IIoT system should not invent machine-control sequences simply because it has access to equipment measurements.</p>

<p>The ability to reason about an operation does not establish authority to control it.</p>

### 7.12 Evaluate whether the original objective has been achieved

<p>Our objective was to detect developing drive-system abnormalities early enough to support useful investigation and an appropriate response.</p>

<p>The proposed architecture enables us to:</p>

<table><tbody><tr><th scope="col">Capability</th><th scope="col">Outcome</th></tr><tr><td>Acquire individual drive measurements</td><td>Internal behavior becomes observable</td></tr><tr><td>Associate measurements with assets</td><td>Equipment relationships become explicit</td></tr><tr><td>Establish comparable conditions</td><td>Observations become more interpretable</td></tr><tr><td>Detect load redistribution</td><td>Hidden internal changes become visible</td></tr><tr><td>Correlate additional observations</td><td>Diagnostic hypotheses become better informed</td></tr><tr><td>Present uncertainty</td><td>Operators can distinguish evidence from conclusions</td></tr><tr><td>Preserve historical information</td><td>Incidents can be investigated retrospectively</td></tr><tr><td>Support governed workflows</td><td>Operational responses can be coordinated</td></tr></tbody></table>

<p>We have not established that the system prevents actual conveyor failures.</p>

<p>That requires validation against representative equipment behavior and real operational outcomes.</p>

<p>The architecture creates the capability to investigate the problem. Verification establishes whether that capability is effective.</p>

<hr>

## 8. Alternatives and Trade-offs

<p>Industrial architecture is the process of selecting responsibilities and their implementations under constraints.</p>

<p>There is rarely a universally correct architecture.</p>

### 8.1 Define identical requirements

<p>To compare alternatives fairly, we need to evaluate them against the same objectives.</p>

<p>Assume that our conveyor solution must:</p>

<ul><li><p>Detect developing drive abnormalities within an operationally useful interval.</p></li><li><p>Preserve existing control and protection responsibilities.</p></li><li><p>Continue essential local monitoring during external network interruptions.</p></li><li><p>Provide historical information for investigation.</p></li><li><p>Support equipment from multiple manufacturers.</p></li><li><p>Introduce minimal disruption to production.</p></li></ul>

<p>We can now evaluate different approaches.</p>

### 8.2 Alternative A — Extend the existing automation environment

<div class="iiot-card">Additional measurements and diagnostic logic remain within the existing automation environment.</div>

<p>This approach extends the existing PLC, SCADA or associated industrial software.</p>

<p>It may be sufficient when the diagnostic problem is local, the relevant information is already available and the necessary functionality fits the existing infrastructure.</p>

<p>Its advantage is operational familiarity.</p>

<p>Its limitation is that additional analytical and integration responsibilities may become difficult to accommodate in systems primarily designed for control or supervision.</p>

### 8.3 Alternative B — Dedicated edge monitoring

<div class="iiot-card">Specialized acquisition and analytics execute close to the equipment.</div>

<p>This approach introduces a dedicated device for data acquisition, local processing and diagnostics.</p>

<p>It is particularly useful when specialized measurements or local operation are important.</p>

<p>However, an additional industrial device introduces responsibilities for installation, updates, configuration, cybersecurity and lifecycle management.</p>

<p>The solution is not necessarily simpler merely because it operates locally.</p>

### 8.4 Alternative C — Centralized IIoT platform

<div class="iiot-card">Information is integrated and evaluated through shared central services.</div>

<p>A centralized platform can support historical analysis, standardized asset representation and cross-equipment intelligence.</p>

<p>The platform may execute on-premises or remotely.</p>

<p>Its limitations depend on network availability, deployment architecture and the consequences of losing access to central services.</p>

### 8.5 Alternative D — Hybrid architecture

<div class="iiot-card">Responsibilities are distributed according to operational requirements.</div>

<p>A hybrid architecture may combine edge acquisition, local diagnostic capabilities, site-level integration and remote analytical services.</p>

<p>It allows the implementation to accommodate different timing, data and availability requirements.</p>

<p>Its principal cost is additional distributed-system complexity.</p>

### 8.6 Compare the approaches

<table><tbody><tr><th scope="col">Criterion</th><th scope="col">Existing automation</th><th scope="col">Dedicated edge</th><th scope="col">Central platform</th><th scope="col">Hybrid</th></tr><tr><td>Local diagnostic capability</td><td>Implementation-dependent</td><td>Strong</td><td>Network-dependent</td><td>Strong if designed appropriately</td></tr><tr><td>Existing equipment integration</td><td>Often strong</td><td>Adapter-dependent</td><td>Adapter-dependent</td><td>Adapter-dependent</td></tr><tr><td>High-frequency acquisition</td><td>Hardware-dependent</td><td>Often strong</td><td>Gateway-dependent</td><td>Often strong</td></tr><tr><td>Historical analysis</td><td>System-dependent</td><td>Storage-dependent</td><td>Strong</td><td>Strong</td></tr><tr><td>Cross-site analytics</td><td>Limited by implementation</td><td>Requires integration</td><td>Strong</td><td>Strong</td></tr><tr><td>External network independence</td><td>Usually strong</td><td>Usually strong</td><td>Deployment-dependent</td><td>Design-dependent</td></tr><tr><td>Deployment complexity</td><td>Low to medium</td><td>Medium</td><td>Medium</td><td>High</td></tr><tr><td>Lifecycle management</td><td>Existing processes</td><td>Additional devices</td><td>Central services</td><td>Distributed infrastructure</td></tr></tbody></table>

<p>These are qualitative architectural tendencies rather than product benchmarks.</p>

<p>For a simple industrial problem, extending existing automation may be sufficient.</p>

<p>For specialized local diagnostics, a dedicated edge system may be appropriate.</p>

<p>For integration across a large equipment fleet, centralized services may be valuable.</p>

<p>For environments combining local response requirements with broader analytical capabilities, a hybrid architecture may be justified.</p>

<p>Do not choose a complex architecture simply because it appears more advanced.</p>

### 8.7 Rules, models and artificial intelligence

<p>Industrial intelligence is not synonymous with artificial intelligence.</p>

<p>Useful industrial decisions can be supported by several approaches.</p>

<table><tbody><tr><th scope="col">Approach</th><th scope="col">Strength</th><th scope="col">Limitation</th><th scope="col">Example</th></tr><tr><td>Fixed threshold</td><td>Simple and explainable</td><td>Limited context</td><td>Temperature exceeds configured limit</td></tr><tr><td>Stateful rule</td><td>Represents explicit sequences and conditions</td><td>Complexity grows with rules</td><td>Sustained abnormal temperature</td></tr><tr><td>Statistical analysis</td><td>Identifies changes from expected behavior</td><td>Sensitive to operating-condition changes</td><td>Unusual drive contribution</td></tr><tr><td>Physics-based model</td><td>Represents physical relationships</td><td>Requires modeling and calibration</td><td>Estimate conveyor power demand</td></tr><tr><td>Machine learning</td><td>Recognizes complex patterns</td><td>Requires representative data and validation</td><td>Detect unusual vibration characteristics</td></tr><tr><td>AI agent</td><td>Coordinates evidence, tools and investigation</td><td>Introduces uncertainty and governance concerns</td><td>Investigate a developing equipment abnormality</td></tr></tbody></table>

<p>The approaches can coexist.</p>

<p>A physical model may estimate expected behavior.</p>

<p>Statistical analysis may identify deviations.</p>

<p>A rule engine may determine when an observation requires investigation.</p>

<p>An AI agent may coordinate diagnostic tools and communicate an assessment.</p>

<p>A validated industrial controller may retain responsibility for the physical operation.</p>

<p>The objective is to assign each responsibility to an appropriate mechanism.</p>

<p>Using AI where a simple deterministic rule adequately solves the problem introduces unnecessary complexity.</p>

<hr>

## 9. Failure and Recovery

<p>An industrial architecture must describe what happens when the system stops behaving as intended.</p>

<p>The difficult part is not merely recovering software functionality.</p>

<p>It is establishing what happened in the physical world while the software was unavailable or incorrect.</p>

### 9.1 The physical process continues independently

<p>Imagine that the network connection between our conveyor gateway and its diagnostic application fails.</p>

<p>The diagnostic application stops receiving information.</p>

<p>The conveyor may continue operating.</p>

<p>When the network connection returns, the application cannot simply resume its previous understanding of the equipment.</p>

<p>It must establish the current operational state.</p>

<p>It must determine whether observations were missed, whether equipment behavior changed, and whether earlier diagnostic conclusions remain applicable.</p>

<p>Restoring a network connection does not automatically restore operational understanding.</p>

### 9.2 Stale data

<p>Suppose the last observed motor temperature was 65°C.</p>

<p>Communication stops for 17 minutes.</p>

<p>The dashboard continues displaying 65°C.</p>

<div class="iiot-grid"><div class="iiot-card"><div class="iiot-card">Motor 02 temperature<p class="iiot-reading"><strong>65.0°C</strong></p><p>Normal</p><hr><p>Incorrect presentation: no information about observation freshness.</p></div></div><div class="iiot-card"><div class="iiot-card">Motor 02 temperature<p class="iiot-reading"><strong>65.0°C</strong></p><p>Stale — 17 minutes old</p><hr><p>Current equipment temperature is unknown.</p></div></div></div>

<p>The historical value is not necessarily false.</p>

<p>The failure is presenting historical information as a current physical condition.</p>

<p>A trustworthy industrial system distinguishes at least the last known observation, its age, its quality and the uncertainty about current equipment state.</p>

<p>Unknown is a legitimate industrial state.</p>

<p>It should not silently become normal.</p>

### 9.3 Delayed and out-of-order information

<p>Consider the following observations.</p>

<table><tbody><tr><th scope="col">Event time</th><th scope="col">Temperature</th><th scope="col">Arrival time</th></tr><tr><td>10:00:00</td><td>65°C</td><td>10:00:01</td></tr><tr><td>10:00:01</td><td>67°C</td><td>10:00:05</td></tr><tr><td>10:00:02</td><td>70°C</td><td>10:00:03</td></tr></tbody></table>

<p>The application receives observations in this order:</p>

<p>65°C, 70°C, 67°C.</p>

<p>If the application treats arrival order as physical observation order, it may conclude that temperature has decreased.</p>

<p>In event-time order, the observations show an increase.</p>

<p>This illustrates why industrial information systems must distinguish when a physical observation occurred from when an application received it.</p>

<p>Timestamp synchronization and uncertainty will be covered in the industrial communication and data engineering chapters.</p>

### 9.4 Common failure modes

<table><tbody><tr><th scope="col">Failure</th><th scope="col">Operational consequence</th><th scope="col">Recovery evidence</th></tr><tr><td>Sensor failure</td><td>Incorrect or unavailable measurements</td><td>Measurement validity</td></tr><tr><td>Incorrect calibration</td><td>Systematic observation errors</td><td>Validated calibration</td></tr><tr><td>Gateway failure</td><td>Acquisition interruption</td><td>Device health and acquisition continuity</td></tr><tr><td>Network interruption</td><td>Unavailable remote information</td><td>Connection and current data freshness</td></tr><tr><td>Timestamp error</td><td>Incorrect event interpretation</td><td>Established time quality</td></tr><tr><td>Duplicate messages</td><td>Incorrect counts or repeated processing</td><td>Event identity and deduplication</td></tr><tr><td>Out-of-order delivery</td><td>Incorrect state reconstruction</td><td>Correct ordering or recognized ambiguity</td></tr><tr><td>Incorrect asset mapping</td><td>Data associated with the wrong equipment</td><td>Verified identity and mapping</td></tr><tr><td>Analytics failure</td><td>Loss of diagnostic capabilities</td><td>Restored processing and coverage</td></tr><tr><td>Invalid analytical model</td><td>Incorrect interpretation</td><td>Re-established model validity</td></tr><tr><td>Unauthorized command</td><td>Potential process disruption</td><td>Containment and authority integrity</td></tr><tr><td>Uncertain command outcome</td><td>Unknown physical result</td><td>Actual equipment state</td></tr><tr><td>Power failure</td><td>Equipment and computational interruption</td><td>Verified restart and recovery conditions</td></tr></tbody></table>

<p>Each failure requires different recovery evidence.</p>

<p>A successful process restart is not proof that the information produced afterward is trustworthy.</p>

### 9.5 Uncertain operational outcomes

<p>Suppose an industrial application requests an authorized operation.</p>

<p>The control system may execute the operation, but the communication connection fails before the acknowledgement reaches the requesting application.</p>

<figure class="iiot-figure"><ol class="iiot-flow"><li>Issue approved operation</li><li>Connection interrupted</li><li>Outcome unknown</li><li>Observe physical state before retrying</li></ol><figcaption>Figure 1.23 — An uncertain physical operation following a communication interruption.</figcaption></figure>

<p>The requesting application now faces several distinct questions.</p>

<p>Did the request reach the controller?</p>

<p>Did the controller accept it?</p>

<p>Did the controller execute it?</p>

<p>Did the execution achieve the intended physical outcome?</p>

<p>The absence of an acknowledgement does not answer any of these questions conclusively.</p>

<p>The application should not blindly retry an operational command because a communication timeout occurred.</p>

<p>It must reconcile the previous request, current equipment state and continued applicability of the operation.</p>

<p>Distributed systems techniques such as unique request identities and idempotency are useful, but they must be combined with physical-state awareness.</p>

### 9.6 Degraded operation

<p>Industrial systems should define how their capabilities change when dependencies fail.</p>

<p>For the conveyor, a conceptual degraded-operation policy might look like this:</p>

<table><tbody><tr><th scope="col">Condition</th><th scope="col">IIoT capability</th></tr><tr><td>All observations available</td><td>Normal assessment</td></tr><tr><td>One nonessential measurement unavailable</td><td>Reduced diagnostic confidence</td></tr><tr><td>Equipment operating mode unavailable</td><td>Context-dependent analysis restricted</td></tr><tr><td>Gateway disconnected from central platform</td><td>Local monitoring and buffering, if implemented</td></tr><tr><td>Acquisition unavailable</td><td>Current equipment condition marked unknown</td></tr><tr><td>Operational authority unavailable</td><td>New action requests prevented</td></tr><tr><td>Required control-system validation unavailable</td><td>Operational requests rejected or deferred</td></tr></tbody></table>

<p>The correct behavior depends on the safety and operational requirements of the installation.</p>

<p>The important principle is to define degraded modes explicitly rather than discovering them during an incident.</p>

<hr>

## 10. Safety, Security and Operational Constraints

<p>Safety and cybersecurity are substantial engineering disciplines.</p>

<p>This chapter introduces the architectural distinctions that every industrial engineer should understand before designing connected equipment or intelligent industrial applications.</p>

### 10.1 Reliability, availability, safety and security

<p>These properties are related but not interchangeable.</p>

<table><tbody><tr><th scope="col">Property</th><th scope="col">Central question</th></tr><tr><td>Reliability</td><td>Does the system perform its intended function consistently?</td></tr><tr><td>Availability</td><td>Is the required function accessible when needed?</td></tr><tr><td>Safety</td><td>Are risks of unacceptable harm appropriately reduced?</td></tr><tr><td>Security</td><td>Is the system protected against unauthorized or malicious behavior?</td></tr><tr><td>Resilience</td><td>Can the system withstand disruption and recover appropriately?</td></tr></tbody></table>

<p>A system can be reliable but unsafe if it consistently executes incorrectly specified operations.</p>

<p>A system can be secure against unauthorized access but unreliable because its equipment frequently fails.</p>

<p>A system can be highly available while providing inaccurate observations.</p>

<p>Therefore, none of these properties can serve as a substitute for the others.</p>

### 10.2 Functional safety

<p>Functional safety concerns safety that depends on the correct behavior of particular systems or equipment in response to defined conditions.</p>

<p>Industrial environments may use safety-related controllers, protective devices, interlocks and other engineered mechanisms.</p>

<p>The required design depends on hazard analysis, applicable standards, equipment characteristics and the industrial domain.</p>

<p>A normal monitoring application is not automatically a safety function.</p>

<p>A diagnostic machine learning model is not automatically a safety function.</p>

<p>An AI agent that detects unusual behavior is not automatically part of a validated safety-related control system.</p>

<p>These distinctions must remain explicit.</p>

### 10.3 Cybersecurity

<p>Connecting previously isolated equipment introduces new communication paths and potentially new attack surfaces.</p>

<p>An industrial system must consider:</p>

<table><tbody><tr><th scope="col">Concern</th><th scope="col">Architectural implication</th></tr><tr><td>Device identity</td><td>Establish which devices participate</td></tr><tr><td>Authentication</td><td>Verify the identity of communicating entities</td></tr><tr><td>Authorization</td><td>Restrict operations to appropriate responsibilities</td></tr><tr><td>Network segmentation</td><td>Limit unnecessary communication paths</td></tr><tr><td>Information integrity</td><td>Protect observations and commands against modification</td></tr><tr><td>Remote access</td><td>Establish controlled access mechanisms</td></tr><tr><td>Software updates</td><td>Validate and manage equipment changes</td></tr><tr><td>Logging and auditing</td><td>Preserve evidence of significant activity</td></tr><tr><td>Recovery</td><td>Establish trustworthy operation following incidents</td></tr></tbody></table>

<p>NIST SP 800-82 Revision 3 remains an important foundational reference for OT security. NIST released an initial public draft of Revision 4 on September 21, 2026; it is referenced here as emerging guidance rather than a finalized replacement. <a href="https://csrc.nist.gov/pubs/sp/800/82/r4/ipd">[15]</a></p>

<p>The relevant standards, threat models and security architectures will receive dedicated treatment later in the handbook.</p>

### 10.4 Operational authority

<p>A system may have technical access to a capability without having authorization to use it.</p>

<p>For example, an industrial interface may support reading and writing controller variables.</p>

<p>The diagnostic application might only require reading.</p>

<p>Granting write access because the interface supports it introduces unnecessary authority.</p>

<figure class="iiot-figure"><ol class="iiot-flow iiot-flow--group"><li>Read-only monitoring</li><li>Advisory recommendations</li><li>Authorized supervisory operations</li><li>Bounded automation</li></ol><figcaption>Figure 1.24 — Increasing operational authority requires separately established permissions and validation.</figcaption></figure>

<p>The transition between these capabilities should be an explicit architectural decision.</p>

<p>Monitoring authority does not imply recommendation authority.</p>

<p>Recommendation authority does not imply command authority.</p>

<p>Command authority does not imply unrestricted execution.</p>

### 10.5 Industrial AI and safety boundaries

<p>Industrial AI applications can provide useful capabilities for observation, diagnosis, prediction and operational coordination.</p>

<p>Their output may nevertheless be incorrect, incomplete or inappropriate for the current equipment condition.</p>

<p>The architecture should therefore prevent uncertain analytical conclusions from bypassing established control and safety responsibilities.</p>

<p>This principle applies particularly to general-purpose AI agents.</p>

<p>An agent may identify a plausible problem, investigate observations and propose an established response.</p>

<p>The execution of a physical operation must remain subject to the appropriate operational authority, validated interfaces and equipment constraints.</p>

<p><strong>More intelligence does not justify weaker safeguards.</strong></p>

### 10.6 Human responsibilities

<p>Industrial systems are designed, commissioned, operated and maintained by people.</p>

<p>Human responsibilities do not disappear when an additional capability becomes automated.</p>

<p>An intelligent industrial system should help responsible personnel understand:</p>

<ul><li><p>What was observed.</p></li><li><p>Why a condition was identified.</p></li><li><p>Which information is missing.</p></li><li><p>What operational consequences may follow.</p></li><li><p>What response is being proposed.</p></li><li><p>Which system is responsible for execution.</p></li></ul>

<p>The operator should not need to trust an unexplained conclusion merely because it was produced by sophisticated technology.</p>

<hr>

## 11. Design Guidance

<p>We can now translate the foundational concepts into reusable engineering principles.</p>

<p>These principles will reappear throughout the handbook.</p>

### 11.1 Start with the physical process

<p>Do not begin with a technology stack.</p>

<p>Understand the physical operation, its intended behavior, important constraints and failure consequences.</p>

<p>A conveyor, furnace and industrial robot may use similar networking technologies.</p>

<p>Their physical and operational requirements are substantially different.</p>

<p>The architecture must begin with those requirements.</p>

### 11.2 Define responsibilities before components

<p>Establish what needs to be controlled, observed, stored, interpreted, authorized and verified.</p>

<p>Only then determine which components will perform those responsibilities.</p>

<p>Selecting components before defining responsibilities frequently creates overlapping functionality and unclear ownership.</p>

### 11.3 Discover existing capabilities first

<p>In brownfield environments, investigate existing controllers, equipment interfaces, sensors, historians and operational systems before introducing additional infrastructure.</p>

<p>Not every measurement requires a new sensor.</p>

<p>Not every application requires a new platform.</p>

<p>Not every diagnostic problem requires a new AI model.</p>

### 11.4 Separate physical state, observations and inference

<p>Preserve the distinction between what exists physically, what has been measured and what has been inferred.</p>

<p>Make the provenance of important information accessible.</p>

<p>An inferred condition should not silently become an established physical fact.</p>

### 11.5 Make context a first-class concern

<p>Measurements need meaningful identity, units, timestamps, quality information and operating context.</p>

<p>Equipment relationships must be represented explicitly where they affect interpretation.</p>

<p>Without context, collecting more data may increase uncertainty rather than reduce it.</p>

### 11.6 Place computation according to requirements

<p>Use local, site-level or remote computing according to timing, availability, bandwidth, governance and operational requirements.</p>

<p>Do not treat cloud-first, edge-first or on-premises-first as universal architectural principles.</p>

<p>The correct placement follows from the required behavior.</p>

### 11.7 Design for disconnected operation

<p>Determine what functionality must remain available when communication fails.</p>

<p>Establish which observations can be buffered, which capabilities become unavailable and what reconciliation is required when the connection returns.</p>

<p>Physical operations must not become unnecessarily dependent on remote services.</p>

### 11.8 Make uncertainty visible

<p>Unknown, stale, invalid and unavailable are different information conditions.</p>

<p>The system should communicate these distinctions.</p>

<p>A missing observation should not automatically become zero.</p>

<p>An unavailable sensor should not silently imply normal operation.</p>

<p>A diagnostic hypothesis should not appear as a confirmed fault.</p>

### 11.9 Separate intelligence from authority

<p>Identify which systems may observe, recommend, authorize, request and execute operations.</p>

<p>Apply permissions and validation according to those responsibilities.</p>

<p>Do not grant additional equipment authority merely because an application has demonstrated useful analytical capabilities.</p>

### 11.10 Preserve existing protection responsibilities

<p>An IIoT deployment should not bypass established interlocks, protective functions or validated equipment-control mechanisms.</p>

<p>Changes that affect those responsibilities require the appropriate engineering and validation processes.</p>

### 11.11 Design for the equipment lifecycle

<p>Industrial assets are commissioned, maintained, modified, replaced and eventually retired.</p>

<p>Their configurations, characteristics and digital representations change.</p>

<p>A trustworthy industrial application must accommodate those changes.</p>

<p>For example, replacing a motor may invalidate an existing diagnostic baseline even though its logical location within the conveyor remains unchanged.</p>

### 11.12 Verify the physical outcome

<p>Successful communication is not proof of successful execution.</p>

<p>Successful execution is not proof that the intended physical result occurred.</p>

<p>Design mechanisms that establish the actual outcome using appropriate observations and operational evidence.</p>

### 11.13 Measure value rather than technical activity

<p>The number of connected assets, collected measurements and deployed analytical models describes technical activity.</p>

<p>It does not necessarily describe industrial value.</p>

<p>The appropriate measure is whether the resulting system improves meaningful operational outcomes.</p>

<p>These outcomes may include reduced interruption duration, improved equipment reliability, more effective maintenance, lower energy consumption or better production quality.</p>

<p>The detailed economic and operational evaluation of these outcomes belongs to Chapter 2.</p>

<hr>

## 12. Verification and Measurable Acceptance Criteria

<p>Engineering requirements should be verifiable.</p>

<p>A requirement such as &quot;the system shall provide intelligent monitoring&quot; does not establish what successful monitoring actually means.</p>

<p>We need to define observable behavior and appropriate evidence.</p>

### 12.1 Translate capabilities into testable requirements

<p>For the initial read-only conveyor deployment, we can establish a set of educational acceptance criteria.</p>

<p>The numerical values below are illustrative project assumptions. They are not industry-wide requirements or certified safety thresholds.</p>

<table><tbody><tr><th scope="col">ID</th><th scope="col">Requirement</th><th scope="col">Illustrative acceptance criterion</th></tr><tr><td>AC-01</td><td>Equipment identity</td><td>All three drive measurements are associated with the correct asset</td></tr><tr><td>AC-02</td><td>Measurement semantics</td><td>Units, measurement type and source are preserved</td></tr><tr><td>AC-03</td><td>Acquisition frequency</td><td>Configured scalar measurements are acquired at 1 Hz</td></tr><tr><td>AC-04</td><td>Data completeness</td><td>At least 99.5% of expected valid observations arrive within the defined test interval</td></tr><tr><td>AC-05</td><td>Freshness</td><td>Observations older than 5 seconds are marked stale for the laboratory scenario</td></tr><tr><td>AC-06</td><td>Diagnostic detection</td><td>The defined synthetic load-sharing abnormality is detected within 10 seconds after the specified persistence interval</td></tr><tr><td>AC-07</td><td>Diagnostic uncertainty</td><td>An abnormality is not presented as a confirmed root cause</td></tr><tr><td>AC-08</td><td>Historical recovery</td><td>Buffered observations are recoverable after a simulated connection interruption</td></tr><tr><td>AC-09</td><td>Read-only boundary</td><td>No equipment-writing capability is available through the tested diagnostic identity</td></tr><tr><td>AC-10</td><td>Failure transparency</td><td>Missing observations are explicitly represented</td></tr><tr><td>AC-11</td><td>Recovery</td><td>Current observations and operational context are re-established after reconnection</td></tr><tr><td>AC-12</td><td>Traceability</td><td>Diagnostic assessments can be associated with their supporting observations</td></tr></tbody></table>

<p>Notice that these requirements contain more than analytical functionality.</p>

<p>They cover information meaning, identity, timing, reliability, recovery and authority.</p>

<p>A system that detects the specified abnormality but associates it with the wrong drive has failed.</p>

<p>A system that detects it correctly but presents stale observations as current information has also failed.</p>

### 12.2 Verify the information contract

<p>Suppose our application receives the following record:</p>

```json
{
  "asset_id": "conveyor-01/drive-02",
  "measurement": "estimated_output_power",
  "value": 16.0,
  "unit": "kW",
  "source_timestamp": "2026-12-02T09:00:00Z",
  "quality": "good"
}
```

<p>The test should establish that the application:</p>

<table><tbody><tr><th scope="col">Check</th><th scope="col">Expected result</th></tr><tr><td>Asset identity</td><td>Resolves to Drive 2</td></tr><tr><td>Measurement type</td><td>Interpreted as estimated mechanical output</td></tr><tr><td>Numerical representation</td><td>Preserves 16.0</td></tr><tr><td>Unit</td><td>Interpreted as kilowatts</td></tr><tr><td>Timestamp</td><td>Retains the source observation time</td></tr><tr><td>Quality</td><td>Remains available to consuming applications</td></tr><tr><td>Provenance</td><td>Can be traced to the appropriate acquisition source</td></tr></tbody></table>

<p>The complete implementation may introduce additional information.</p>

<p>The important requirement is that meaning survives the integration process.</p>

### 12.3 Verify diagnostic behavior

<p>An illustrative diagnostic rule for our equal-drive synthetic scenario could be:</p>

<p>Detect an abnormal condition when the load-spread indicator exceeds a configured value while comparable operating conditions remain valid for a specified duration.</p>

<p>We might select the following parameters for a laboratory:</p>

<table><tbody><tr><th scope="col">Parameter</th><th scope="col">Laboratory value</th></tr><tr><td>Minimum total estimated output</td><td>30 kW</td></tr><tr><td>Load-spread threshold</td><td>50%</td></tr><tr><td>Persistence interval</td><td>30 seconds</td></tr><tr><td>Maximum observation age</td><td>5 seconds</td></tr></tbody></table>

<p>The parameters are intentionally artificial. Actual values require equipment-specific engineering and validation.</p>

<p>We should test the diagnostic logic under several conditions.</p>

<table><tbody><tr><th scope="col">Test scenario</th><th scope="col">Expected behavior</th></tr><tr><td>Balanced load at 60 kW</td><td>No abnormality</td></tr><tr><td>Balanced load at 45 kW</td><td>No abnormality</td></tr><tr><td>Temporary imbalance lasting 5 seconds</td><td>No sustained abnormality</td></tr><tr><td>Sustained imbalance under valid conditions</td><td>Abnormality identified</td></tr><tr><td>Imbalance during an excluded operating mode</td><td>Assessment restricted or deferred</td></tr><tr><td>Missing Drive 2 measurement</td><td>Insufficient evidence</td></tr><tr><td>Stale Drive 2 measurement</td><td>Insufficient current evidence</td></tr><tr><td>Incorrect measurement unit</td><td>Reject or correctly normalize</td></tr><tr><td>Network interruption</td><td>Enter defined degraded mode</td></tr></tbody></table>

<p>A useful test suite contains both positive and negative cases.</p>

<p>Detecting expected failures is not sufficient. The system must also avoid incorrectly identifying ordinary operation as a failure.</p>

### 12.4 Verify recovery

<p>A recovery experiment should determine more than whether an application reconnects.</p>

<p>It should establish whether:</p>

<ol><li><p>Missing information is identified.</p></li><li><p>Available buffered observations are recovered.</p></li><li><p>Duplicate observations are handled.</p></li><li><p>Historical and current observations remain distinguishable.</p></li><li><p>Current equipment context is re-established.</p></li><li><p>Previously generated assessments are re-evaluated where necessary.</p></li></ol>

<p>The successful result is restored operational understanding, not simply restored connectivity.</p>

### 12.5 Verify operational usefulness

<p>A technically correct diagnosis may still be operationally unhelpful.</p>

<p>For example, if it identifies an abnormality after a machine has already shut down, its value as an early warning may be limited.</p>

<p>The initial system should therefore be evaluated against measurable operational characteristics.</p>

<table><tbody><tr><th scope="col">Measure</th><th scope="col">Purpose</th></tr><tr><td>Detection lead time</td><td>How much useful warning is provided?</td></tr><tr><td>Detection precision</td><td>How often are reported abnormalities relevant?</td></tr><tr><td>Detection recall</td><td>How many relevant abnormalities are identified?</td></tr><tr><td>False-alarm frequency</td><td>How much unnecessary investigation is created?</td></tr><tr><td>Data availability</td><td>How consistently is the required information accessible?</td></tr><tr><td>Diagnostic traceability</td><td>Can engineers understand the evidence?</td></tr><tr><td>Operator usefulness</td><td>Does the assessment support an appropriate investigation?</td></tr><tr><td>Deployment impact</td><td>Does the solution avoid unnecessary production disruption?</td></tr></tbody></table>

<p>Representative field data and defined event labels are needed before these measures can establish real-world effectiveness.</p>

<p>They cannot be established from the synthetic example alone.</p>

<hr>

## 13. Experiments and Reproducible Exercises

<p>Understanding industrial systems requires more than reading about their architecture.</p>

<p>This section introduces small experiments that can be reproduced without industrial equipment.</p>

<p>The experiments deliberately use synthetic observations. They are intended to establish engineering intuition before we begin working with physical devices and industrial protocols in later chapters.</p>

### 13.1 Laboratory 1 — The hidden internal state

<p><strong>Objective:</strong> Demonstrate that identical aggregate observations can represent different internal equipment conditions.</p>

#### Experimental setup

<p>Consider three motor drives, each rated at 30 kW.</p>

<p>Evaluate the following scenarios.</p>

<table><tbody><tr><th scope="col">Scenario</th><th scope="col">Drive 1</th><th scope="col">Drive 2</th><th scope="col">Drive 3</th></tr><tr><td>A — Balanced operation</td><td>20 kW</td><td>20 kW</td><td>20 kW</td></tr><tr><td>B — Reduced production</td><td>15 kW</td><td>15 kW</td><td>15 kW</td></tr><tr><td>C — Developing imbalance</td><td>28 kW</td><td>5 kW</td><td>27 kW</td></tr><tr><td>D — One drive unavailable</td><td>30 kW</td><td>0 kW</td><td>30 kW</td></tr></tbody></table>

<p>Calculate total output, individual contributions and the load-spread indicator for each scenario.</p>

<section class="iiot-lab" data-iiot-lab="scenarios"><h4>Experiment: Aggregate vs. internal observations</h4><p>Compare total output with each drive’s contribution.</p><form data-enhanced hidden><label class="iiot-select">Operating scenario<select name="scenario"><option value="20,20,20" selected>A — Balanced</option><option value="15,15,15">B — Reduced production</option><option value="28,5,27">C — Developing imbalance</option><option value="30,0,30">D — Drive unavailable</option></select></label></form><p class="iiot-result" data-result aria-live="polite">Total output: 60 kW · Load-spread indicator: 0% · Drive outputs: 20, 20, 20 kW.</p></section>

#### Expected results

<table><tbody><tr><th scope="col">Scenario</th><th scope="col">Total output</th><th scope="col">Load-spread indicator</th></tr><tr><td>A</td><td>60 kW</td><td>0%</td></tr><tr><td>B</td><td>45 kW</td><td>0%</td></tr><tr><td>C</td><td>60 kW</td><td>115%</td></tr><tr><td>D</td><td>60 kW</td><td>150%</td></tr></tbody></table>

#### Interpretation

<p>Scenarios A, C and D have identical total output but substantially different internal conditions.</p>

<p>Scenario B has lower output but no load imbalance.</p>

<p>An application that interprets every reduction in aggregate power as an equipment fault would incorrectly classify Scenario B.</p>

<p>An application that only evaluates aggregate output may fail to identify Scenarios C and D.</p>

#### Acceptance criteria

<p>The reader should be able to explain why an aggregate measurement does not uniquely establish the state of a multi-component physical system.</p>

<hr>

### 13.2 Laboratory 2 — Build a simple industrial observation model

<p><strong>Objective:</strong> Understand why industrial information requires context.</p>

#### Experimental input

<p>Consider three observations.</p>

```json
[
  {
    "temperature": 80
  },
  {
    "temperature": 80
  },
  {
    "temperature": 80
  }
]
```

<p>All three observations appear identical.</p>

<p>Now associate them with additional information.</p>

<table><tbody><tr><th scope="col">Asset</th><th scope="col">Value</th><th scope="col">Unit</th><th scope="col">Observation age</th></tr><tr><td>Motor A</td><td>80</td><td>°C</td><td>1 second</td></tr><tr><td>Motor B</td><td>80</td><td>°F</td><td>1 second</td></tr><tr><td>Motor C</td><td>80</td><td>°C</td><td>20 minutes</td></tr></tbody></table>

<p>Convert Motor B's observation to Celsius.</p>

<p class="iiot-equation">T<sub>C</sub> = (T<sub>F</sub> − 32) × 5 / 9</p>

<p class="iiot-equation">T<sub>C</sub> = (80 − 32) × 5 / 9 ≈ 26.7 °C</p>

#### Expected interpretation

<table><tbody><tr><th scope="col">Asset</th><th scope="col">Interpretation</th></tr><tr><td>Motor A</td><td>Recent observation of 80°C</td></tr><tr><td>Motor B</td><td>Recent observation of approximately 26.7°C</td></tr><tr><td>Motor C</td><td>Historical observation of 80°C; current temperature unknown</td></tr></tbody></table>

<p>The original three observations contained identical values but did not contain identical information.</p>

#### Practical task

<p>Design a structured observation format that preserves asset identity, measurement type, numerical value, unit, source timestamp, source identity and quality.</p>

<p>The format should allow an application to distinguish all three observations correctly.</p>

#### Acceptance criteria

<p>An application must not compare Motor A directly with Motor B without appropriate unit normalization. It must not treat Motor C's historical observation as a verified current condition.</p>

<hr>

### 13.3 Laboratory 3 — Data freshness and observation uncertainty

<p><strong>Objective:</strong> Understand how information validity changes over time even when its stored value does not change.</p>

<p>Assume that the monitoring application receives a temperature observation at time zero.</p>

<p>The configured freshness interval for this synthetic experiment is five seconds.</p>

<p>The observation remains stored when new observations stop arriving.</p>

<section class="iiot-lab" data-iiot-lab="freshness"><h4>Experiment: Observation freshness</h4><p>Change the age of an observation and compare it with the configured decision limit.</p><form data-enhanced hidden><label class="iiot-field" data-unit="°C">Last measured temperature<output>65 °C</output><input type="range" name="temperature" min="20" max="100" step="1" value="65"></label><label class="iiot-field" data-unit="s">Time since observation<output>2 s</output><input type="range" name="age" min="0" max="60" step="1" value="2"></label><label class="iiot-field" data-unit="s">Configured freshness limit<output>5 s</output><input type="range" name="limit" min="1" max="30" step="1" value="5"></label><button type="button" class="iiot-button" data-receive="">Receive a new observation</button></form><p class="iiot-result" data-result aria-live="polite">65 °C · 2 seconds old · Fresh. Usable subject to other quality checks.</p></section>

#### Experimental procedure

<p>Increase the observation age without changing the last measured temperature.</p>

<p>Observe that the stored value remains identical while its suitability for current-state reasoning changes.</p>

<p>Now simulate the arrival of a new observation.</p>

#### Expected conclusion

<p>Information has temporal validity.</p>

<p>The freshness of an observation is independent of its numerical value. Freshness alone also does not establish that the sensor or measurement is accurate.</p>

<hr>

### 13.4 Laboratory 4 — Implement a minimal diagnostic application

<p><strong>Objective:</strong> Implement a simple data-driven industrial diagnostic mechanism.</p>

<p>The following example uses Python and requires no external dependencies.</p>

<p>It operates exclusively on synthetic observations. It has no connection to physical equipment and cannot issue equipment commands.</p>

#### Implementation

```python
from dataclasses import dataclass
from typing import Optional


@dataclass
class DriveObservation:
    asset_id: str
    power_kw: Optional[float]
    age_seconds: float
    quality: str = "good"


EXPECTED_DRIVES = {
    "drive-01",
    "drive-02",
    "drive-03"
}

MAX_AGE_SECONDS = 5
MIN_TOTAL_POWER_KW = 30
SPREAD_THRESHOLD = 0.5


def assess_drives(observations, operating_mode):

    # Establish comparable operating conditions.
    if operating_mode != "steady_production":
        return {
            "status": "NOT_APPLICABLE",
            "reason": "Operating conditions are not comparable"
        }

    # Validate asset identity and detect missing
    # or duplicated observations.
    asset_ids = {o.asset_id for o in observations}

    if (
        len(observations) != 3
        or asset_ids != EXPECTED_DRIVES
    ):
        return {
            "status": "INSUFFICIENT_EVIDENCE",
            "reason": "Missing or unexpected drive identity"
        }

    # Validate observation quality and freshness.
    for observation in observations:

        if observation.power_kw is None:
            return {
                "status": "INSUFFICIENT_EVIDENCE",
                "reason": "Power observation unavailable"
            }

        if observation.quality != "good":
            return {
                "status": "INSUFFICIENT_EVIDENCE",
                "reason": "Invalid observation quality"
            }

        if not (
            0 <= observation.age_seconds
            <= MAX_AGE_SECONDS
        ):
            return {
                "status": "INSUFFICIENT_EVIDENCE",
                "reason": "Observation timestamp unsuitable"
            }

        # This simplified experiment assumes
        # non-negative, finite output power.
        import math

        if (
            not math.isfinite(observation.power_kw)
            or observation.power_kw < 0
        ):
            return {
                "status": "NOT_APPLICABLE",
                "reason": "Power outside laboratory assumptions"
            }

    powers = [
        observation.power_kw
        for observation in observations
    ]

    total_power = sum(powers)

    if total_power < MIN_TOTAL_POWER_KW:
        return {
            "status": "NOT_APPLICABLE",
            "reason": "Total output below evaluation range"
        }

    mean_power = total_power / len(powers)

    spread = (
        max(powers) - min(powers)
    ) / mean_power

    contributions = {
        o.asset_id: round(
            o.power_kw / total_power * 100, 2
        )
        for o in observations
    }

    return {
        "status": (
            "ABNORMAL"
            if spread > SPREAD_THRESHOLD
            else "NO_IMBALANCE_DETECTED"
        ),
        "total_power_kw": total_power,
        "load_spread_percent": round(spread * 100, 2),
        "drive_contributions_percent": contributions,
        "root_cause": "UNCONFIRMED"
    }
```

#### Test the implementation

```python
observations = [
    DriveObservation("drive-01", 28, 1),
    DriveObservation("drive-02", 5, 1),
    DriveObservation("drive-03", 27, 1)
]

result = assess_drives(
    observations,
    operating_mode="steady_production"
)

print(result)
```

#### Expected result

```json
{
  "status": "ABNORMAL",
  "total_power_kw": 60,
  "load_spread_percent": 115.0,
  "drive_contributions_percent": {
    "drive-01": 46.67,
    "drive-02": 8.33,
    "drive-03": 45.0
  },
  "root_cause": "UNCONFIRMED"
}
```

#### Interactive test environment

<section class="iiot-lab" data-iiot-lab="diagnostic"><h4>Diagnostic application simulator</h4><p>Evaluate the same simplified diagnostic logic interactively.</p><form data-enhanced hidden><label class="iiot-select">Operating mode<select name="mode"><option value="steady_production" selected>Steady production</option><option value="startup">Startup</option><option value="stopping">Stopping</option><option value="maintenance">Maintenance</option></select></label><label class="iiot-field" data-unit="kW">Drive 1 output<output>28 kW</output><input type="range" name="drive1" min="0" max="40" step="1" value="28"></label><label class="iiot-field" data-unit="kW">Drive 2 output<output>5 kW</output><input type="range" name="drive2" min="0" max="40" step="1" value="5"></label><label class="iiot-field" data-unit="kW">Drive 3 output<output>27 kW</output><input type="range" name="drive3" min="0" max="40" step="1" value="27"></label><label><input type="checkbox" name="missing"> Simulate missing Drive 2 observation</label><label class="iiot-field" data-unit="s">Drive 2 observation age<output>1 s</output><input type="range" name="age" min="0" max="20" step="1" value="1"></label><button type="reset" class="iiot-button">Reset experiment</button></form><p class="iiot-result" data-result aria-live="polite">ABNORMAL · Total output: 60 kW · Load spread: 115.0% · Root cause: unconfirmed.</p></section>

#### Required test cases

<table><tbody><tr><th scope="col">Test</th><th scope="col">Expected status</th></tr><tr><td>20, 20, 20 kW</td><td>NO_IMBALANCE_DETECTED</td></tr><tr><td>15, 15, 15 kW</td><td>NO_IMBALANCE_DETECTED</td></tr><tr><td>28, 5, 27 kW</td><td>ABNORMAL</td></tr><tr><td>30, 0, 30 kW</td><td>ABNORMAL</td></tr><tr><td>Missing Drive 2 observation</td><td>INSUFFICIENT_EVIDENCE</td></tr><tr><td>Drive 2 observation older than five seconds</td><td>INSUFFICIENT_EVIDENCE</td></tr><tr><td>Duplicate drive identity</td><td>INSUFFICIENT_EVIDENCE</td></tr><tr><td>Starting mode</td><td>NOT_APPLICABLE</td></tr><tr><td>Total power below 30 kW</td><td>NOT_APPLICABLE</td></tr></tbody></table>

#### Limitations

<p>This application is intentionally incomplete.</p>

<p>It evaluates individual snapshots rather than continuous equipment behavior. It does not implement synchronized observation windows, a persistence interval, realistic power estimation, historical baselines or equipment-specific diagnostic models.</p>

<p>It also assumes that units and measurement semantics were validated before the values reached the application.</p>

<p>A useful follow-up exercise is to introduce the 30-second persistence requirement defined in Section 12.3.</p>

<p>The purpose of this laboratory is to demonstrate that reliable industrial reasoning begins with evidence validation, not with the diagnostic algorithm itself.</p>

<hr>

### 13.5 Laboratory 5 — Decompose an unfamiliar industrial system

<p><strong>Objective:</strong> Apply the architectural mental model to a different physical process.</p>

<p>Choose one of the following systems:</p>

<div class="iiot-grid"><div class="iiot-card"><p><strong>Industrial pumping station</strong></p></div><div class="iiot-card"><p><strong>Packaging machine</strong></p></div><div class="iiot-card"><p><strong>Warehouse sorting system</strong></p></div><div class="iiot-card"><p><strong>Industrial furnace</strong></p></div></div>

<p>Complete the following engineering assessment.</p>

<section class="iiot-lab" data-iiot-lab="worksheet"><h4>Industrial system assessment worksheet</h4><p>Use the selected example to document the physical system, its evidence, and its operational responsibilities.</p><form data-enhanced hidden><label class="iiot-select">Selected physical system<select name="system"><option value="Industrial pumping station" selected>Industrial pumping station</option><option value="Packaging machine">Packaging machine</option><option value="Warehouse sorting system">Warehouse sorting system</option><option value="Industrial furnace">Industrial furnace</option></select></label><label class="iiot-prompt">1. What physical work does the system perform?<textarea name="answer-1" rows="2"></textarea></label><label class="iiot-prompt">2. What are its important physical assets?<textarea name="answer-2" rows="2"></textarea></label><label class="iiot-prompt">3. Which physical quantities can be observed?<textarea name="answer-3" rows="2"></textarea></label><label class="iiot-prompt">4. Which important conditions cannot be directly observed?<textarea name="answer-4" rows="2"></textarea></label><label class="iiot-prompt">5. What mechanisms control its operation?<textarea name="answer-5" rows="2"></textarea></label><label class="iiot-prompt">6. What information is already available?<textarea name="answer-6" rows="2"></textarea></label><label class="iiot-prompt">7. What additional capabilities could IIoT provide?<textarea name="answer-7" rows="2"></textarea></label><label class="iiot-prompt">8. What failure modes must the architecture consider?<textarea name="answer-8" rows="2"></textarea></label><label class="iiot-prompt">9. What must remain operational without external connectivity?<textarea name="answer-9" rows="2"></textarea></label><label class="iiot-prompt">10. Which responsibilities and authority boundaries must be preserved?<textarea name="answer-10" rows="2"></textarea></label><button type="button" class="iiot-button" data-copy="">Copy completed assessment</button><textarea data-copy-fallback aria-label="Completed assessment" readonly hidden></textarea></form><p class="iiot-result" data-result aria-live="polite">Write your answers using the worksheet or the prompts below.</p><ol><li>What physical work does the system perform?</li><li>What are its important physical assets?</li><li>Which physical quantities can be observed?</li><li>Which important conditions cannot be directly observed?</li><li>What mechanisms control its operation?</li><li>What information is already available?</li><li>What additional capabilities could IIoT provide?</li><li>What failure modes must the architecture consider?</li><li>What must remain operational without external connectivity?</li><li>Which responsibilities and authority boundaries must be preserved?</li></ol></section>

#### Worked answer: Industrial pumping station

<table><tbody><tr><th scope="col">Engineering concern</th><th scope="col">Example assessment</th></tr><tr><td>Physical work</td><td>Move liquid through a piping system</td></tr><tr><td>Assets</td><td>Pumps, motors, valves, pipes and reservoirs</td></tr><tr><td>Observable quantities</td><td>Pressure, flow, temperature, motor current and vibration</td></tr><tr><td>Hidden conditions</td><td>Internal wear, developing cavitation damage and component degradation</td></tr><tr><td>Control</td><td>Local pump and process control systems</td></tr><tr><td>Existing information</td><td>Drive status, process measurements and operating modes</td></tr><tr><td>Additional IIoT capabilities</td><td>Condition monitoring, performance analysis and maintenance integration</td></tr><tr><td>Failure modes</td><td>Missing observations, leakage, blockage, equipment degradation and control-system faults</td></tr><tr><td>Disconnected operation</td><td>Existing local process-control responsibilities remain available as required</td></tr><tr><td>Authority boundary</td><td>Monitoring applications do not bypass established pump-control or protective functions</td></tr></tbody></table>

#### Acceptance criteria

<p>The reader should be able to produce a conceptual system model without prematurely selecting products, protocols or implementation technologies.</p>

<hr>

## 14. Summary and Related Chapters

### 14.1 The central mental model

<p>Industrial systems combine physical processes, computational processes, communication infrastructure and human responsibilities.</p>

<p>Their capabilities have developed progressively.</p>

<p><strong>Mechanization</strong></p><p>Extend the ability to perform physical work.</p><p><strong>Automation</strong></p><p>Execute and regulate physical operations.</p><p><strong>Connectivity</strong></p><p>Exchange operational information.</p><p><strong>Interoperability</strong></p><p>Exchange information with shared meaning.</p><p><strong>Intelligence</strong></p><p>Interpret conditions and support decisions.</p><p><strong>Adaptability</strong></p><p>Respond appropriately to changing conditions.</p>A conceptual capability progression, not a mandatory maturity sequence.

<p>Industrial automation provides programmable control.</p>

<p>IIoT extends the information and integration capabilities of industrial environments.</p>

<p>Industry 4.0 represents a broader transformation involving physical equipment, digital systems, production activities and organizations.</p>

<p>Industry 5.0 adds emphasis on people, sustainability and resilience.</p>

<p>The engineering objective is not to achieve the highest possible level of connectivity or autonomy.</p>

<p>It is to establish the capabilities that improve the intended industrial operation under its actual constraints.</p>

### 14.2 The most important distinctions

<table><tbody><tr><th scope="col">Do not confuse</th><th scope="col">With</th></tr><tr><td>Physical state</td><td>Digital representation</td></tr><tr><td>Measurement</td><td>Equipment condition</td></tr><tr><td>Connectivity</td><td>Interoperability</td></tr><tr><td>Anomaly</td><td>Diagnosis</td></tr><tr><td>Prediction</td><td>Certainty</td></tr><tr><td>Intelligence</td><td>Operational authority</td></tr><tr><td>Command acknowledgement</td><td>Physical outcome</td></tr><tr><td>Data availability</td><td>Data validity</td></tr><tr><td>Software recovery</td><td>Operational recovery</td></tr><tr><td>Technology deployment</td><td>Industrial transformation</td></tr><tr><td>Technical activity</td><td>Operational value</td></tr></tbody></table>

<p>These distinctions will remain relevant throughout the handbook, regardless of which industrial technologies we study.</p>

### 14.3 What comes next?

<p>Chapter 1 establishes what intelligent industrial systems are.</p>

<p>The next chapter addresses why industrial organizations need them.</p>

<p><strong>Chapter 2 — Industrial Operations, Economics and Digital Transformation</strong></p>

<p>We will investigate how industrial operations create value, how production performance is measured and how digital capabilities affect operational economics.</p>

<p>The chapter will introduce throughput, capacity, utilization, bottlenecks, production quality, downtime, maintenance strategies, CAPEX, OPEX, TCO and investment evaluation.</p>

<p>We will also investigate industrial digital maturity, transformation strategies, flexible manufacturing, mass customization and the organizational implications of Industry 4.0 and Industry 5.0.</p>

<p>Then we will return to the physical world.</p>

<p><strong>Chapter 3 — Industrial Systems and Physical Processes</strong></p>

<p>We will study the physical behavior of industrial equipment, energy, material movement, mechanical systems, thermal processes and equipment degradation.</p>

<p>This will establish the engineering foundation required to understand sensors, control systems, industrial communication, digital twins and industrial intelligence.</p>

### 14.4 Related chapters

<table><tbody><tr><th scope="col">Chapter or topic</th><th scope="col">Relationship</th></tr><tr><td>Chapter 2 — Industrial Operations, Economics and Digital Transformation</td><td>Operational objectives and measurable industrial value</td></tr><tr><td>Chapter 3 — Industrial Systems and Physical Processes</td><td>The physical behavior underlying observations</td></tr><tr><td>Chapter 4 — Sensors, Actuators and Embedded Systems</td><td>How physical observations and interventions become possible</td></tr><tr><td>Chapter 5 — Automation and Control Engineering</td><td>How equipment operates and responds</td></tr><tr><td>Industrial communication</td><td>How equipment and applications exchange information</td></tr><tr><td>Industrial architectures</td><td>How responsibilities and interfaces are organized</td></tr><tr><td>Edge and cloud computing</td><td>Where industrial computation executes</td></tr><tr><td>Industrial data engineering</td><td>How information becomes trustworthy and reusable</td></tr><tr><td>SCADA and industrial applications</td><td>How personnel observe and supervise operations</td></tr><tr><td>Digital twins</td><td>How physical behavior is digitally represented</td></tr><tr><td>Industrial AI</td><td>How equipment information becomes computational intelligence</td></tr><tr><td>Industrial agents</td><td>How intelligence supports coordinated, governed activities</td></tr><tr><td>Cybersecurity and functional safety</td><td>How industrial systems protect operations and people</td></tr></tbody></table>

<p>Numbering beyond the initial chapters will be established in the complete handbook plan.</p>

<hr>

## 15. Questions and Worked Answers

<p>The questions in this section are divided into three categories: Explain, Diagnose and Design.</p>

<p>The objective is to assess the ability to reason about industrial systems rather than simply recall definitions.</p>

### 15.1 Explain

#### Question 1

<p>A factory uses hundreds of automated machines, each controlled by a PLC. The machines exchange little operational information with enterprise applications.</p>

<p>Is the factory automated? Is it necessarily an Industry 4.0 environment?</p>

<p>Worked answer</p><p>The factory is automated because its machines operate through programmable control.</p><p>However, automation alone does not establish broader Industry 4.0 capabilities. We would need to investigate information integration, interoperability, organizational processes and the use of digital information across operational boundaries.</p>

#### Question 2

<p>Why is IIoT not equivalent to internet connectivity?</p>

<p>Worked answer</p><p>Public internet access is only one possible communication mechanism.</p><p>Industrial assets can exchange meaningful information through local networks and private infrastructure. IIoT concerns connected industrial capabilities, information integration and the use of operational information, not mandatory public internet exposure.</p>

#### Question 3

<p>What is the difference between digitization, digitalization and digital transformation?</p>

<p>Worked answer</p><p>Digitization changes the representation of information.</p><p>Digitalization changes processes through the use of digital capabilities.</p><p>Digital transformation describes broader changes to the organization's operating model, coordination and value creation.</p><p>A digital maintenance record is digitization. Automatically generating maintenance investigations from equipment observations is digitalization. Coordinating maintenance, production and procurement around equipment condition may contribute to digital transformation.</p>

#### Question 4

<p>Why is a sensor observation not equivalent to physical state?</p>

<p>Worked answer</p><p>A sensor observes a particular physical quantity through a measurement mechanism.</p><p>Its output depends on the measured condition, installation, calibration, noise, timing and environmental factors.</p><p>The observation provides evidence about physical state but may not establish that state completely or uniquely.</p>

#### Question 5

<p>Why should ISA-95 not be treated as a mandatory industrial network topology?</p>

<p>Worked answer</p><p>ISA-95 describes functional responsibilities and integration between industrial and enterprise activities.</p><p>Physical deployment, network segmentation and security zones address different architectural concerns. A functional hierarchy can inform network architecture without determining it completely.</p>

### 15.2 Diagnose

#### Question 6

<p>The total power consumed by a multi-drive system remains constant, but the contribution of one drive decreases significantly.</p>

<p>Can we conclude that the equipment is operating normally?</p>

<p>Worked answer</p><p>No.</p><p>A stable aggregate observation does not establish a stable internal system state.</p><p>The changed distribution should be evaluated against the intended load-sharing behavior, operating context, measurement quality and additional equipment observations.</p><p>The pattern may justify investigation without establishing a confirmed fault.</p>

#### Question 7

<p>An industrial dashboard displays a green status and a temperature of 65°C. The sensor has not communicated for 20 minutes.</p>

<p>What is the primary architectural problem?</p>

<p>Worked answer</p><p>The application is presenting historical information as though it establishes the current equipment condition.</p><p>It should preserve the last known observation while clearly representing its freshness and the uncertainty about current physical state.</p>

#### Question 8

<p>Two equipment systems communicate using the same message format. One reports pressure in bar and the other reports pressure in psi.</p>

<p>Are the systems interoperable?</p>

<p>Worked answer</p><p>They may have transport and syntactic interoperability.</p><p>Semantic interoperability requires understanding the measurement units and correctly interpreting or normalizing the observations.</p><p>Shared communication technology does not automatically establish shared meaning.</p>

#### Question 9

<p>An analytics application sends an authorized equipment request but receives no acknowledgement.</p>

<p>Should it immediately retry?</p>

<p>Worked answer</p><p>Not without establishing the relevant operation semantics and current equipment conditions.</p><p>The request may already have been executed. The application must reconcile the uncertain outcome and determine whether any subsequent request remains applicable and authorized.</p>

#### Question 10

<p>A machine learning model identifies abnormal vibration behavior.</p>

<p>Has the system diagnosed a bearing failure?</p>

<p>Worked answer</p><p>Not necessarily.</p><p>The observation establishes a deviation from the model's expected behavior, subject to the model's validity and information quality.</p><p>Confirming a particular mechanical fault requires additional diagnostic evidence.</p>

### 15.3 Design

#### Question 11

<p>Design an initial IIoT solution for 20 industrial pumps that already operate under local automation. The factory has unreliable internet connectivity.</p>

<p>Worked answer</p><p>Establish a read-only acquisition strategy using existing measurements where possible. Introduce additional condition-monitoring sensors where justified.</p><p>Perform essential acquisition and suitable diagnostic processing locally. Maintain local information buffering and establish meaningful pump identities, operating context and measurement quality.</p><p>Optional remote services may support broader analysis without becoming unnecessary dependencies of local equipment operation.</p><p>Existing control and protection responsibilities remain unchanged.</p><p>Evaluate the solution using information availability, diagnostic usefulness and representative operational evidence.</p>

#### Question 12

<p>Design an architecture that allows an industrial AI application to propose an equipment operation without granting unrestricted control.</p>

<p>Worked answer</p><p>Separate the application that produces the proposal from the mechanisms that authorize and execute it.</p><p>Expose only established operational interfaces. Validate application identity, permissions, current equipment state, required approvals and operational preconditions.</p><p>Preserve the responsibility of existing controllers and protection mechanisms.</p><p>Record the request, its authorization outcome, the execution result and appropriate physical outcome evidence.</p>

#### Question 13

<p>An existing industrial application receives raw vibration data from 100 triaxial sensors at 25,600 samples per second per axis using 16-bit samples.</p>

<p>What should the architect investigate before selecting a central storage platform?</p>

<p>Worked answer</p><p>First calculate the raw information rate.</p><p class="iiot-equation">100 × 3 × 25,600 × 2 = 15,360,000 bytes/s</p><p>This corresponds to approximately 1.327 TB per day of continuous uncompressed recording.</p><p>The architect should investigate diagnostic requirements, required signal resolution, local processing, event-triggered recording, historical retention, bandwidth availability and the operational consequences of information loss.</p><p>Selecting storage before establishing these requirements may introduce unnecessary infrastructure and operational costs.</p>

### 15.4 Chapter assessment

<section class="iiot-lab" data-iiot-lab="assessment"><h4>Foundations assessment</h4><p>Choose one answer per question, then evaluate your responses.</p><form data-enhanced hidden><fieldset class="iiot-question" data-answer="1"><legend>1. Which statement best describes IIoT?</legend><label><input type="radio" name="question-1" value="0"> It replaces existing industrial automation.</label><label><input type="radio" name="question-1" value="1"> It extends industrial assets with connected information and operational capabilities.</label><label><input type="radio" name="question-1" value="2"> It requires every industrial device to access the public internet.</label><p data-feedback hidden></p></fieldset><fieldset class="iiot-question" data-answer="0"><legend>2. What distinguishes an inferred equipment condition from a measurement?</legend><label><input type="radio" name="question-2" value="0"> An inference interprets observations and may contain uncertainty.</label><label><input type="radio" name="question-2" value="1"> An inferred condition is always more accurate.</label><label><input type="radio" name="question-2" value="2"> There is no architectural distinction.</label><p data-feedback hidden></p></fieldset><fieldset class="iiot-question" data-answer="2"><legend>3. A connected sensor reports an old temperature. What should the application establish?</legend><label><input type="radio" name="question-3" value="0"> The machine is necessarily operating normally.</label><label><input type="radio" name="question-3" value="1"> The sensor value must be discarded in all circumstances.</label><label><input type="radio" name="question-3" value="2"> The observation&#x27;s freshness and whether it is suitable for the intended decision.</label><p data-feedback hidden></p></fieldset><fieldset class="iiot-question" data-answer="1"><legend>4. What should determine the location of an industrial computational workload?</legend><label><input type="radio" name="question-4" value="0"> The popularity of the deployment technology.</label><label><input type="radio" name="question-4" value="1"> Operational timing, reliability, data and governance requirements.</label><label><input type="radio" name="question-4" value="2"> All workloads should execute in the cloud.</label><p data-feedback hidden></p></fieldset><fieldset class="iiot-question" data-answer="2"><legend>5. A motor&#x27;s contribution decreases while total system output remains constant. What has been established?</legend><label><input type="radio" name="question-5" value="0"> The bearing has failed.</label><label><input type="radio" name="question-5" value="1"> The system is safe because total output is unchanged.</label><label><input type="radio" name="question-5" value="2"> The internal load distribution has changed and may require investigation.</label><p data-feedback hidden></p></fieldset><fieldset class="iiot-question" data-answer="0"><legend>6. What is required before an AI application can execute a physical operation?</legend><label><input type="radio" name="question-6" value="0"> Appropriate operational authority, validation and equipment constraints.</label><label><input type="radio" name="question-6" value="1"> A sufficiently sophisticated AI model.</label><label><input type="radio" name="question-6" value="2"> A successful network connection.</label><p data-feedback hidden></p></fieldset><fieldset class="iiot-question" data-answer="1"><legend>7. What establishes a successful industrial recovery?</legend><label><input type="radio" name="question-7" value="0"> The application process has restarted.</label><label><input type="radio" name="question-7" value="1"> The relevant functionality, information trustworthiness and operational state have been re-established.</label><label><input type="radio" name="question-7" value="2"> The network interface reports a connection.</label><p data-feedback hidden></p></fieldset><fieldset class="iiot-question" data-answer="2"><legend>8. What is the best measure of an IIoT project&#x27;s ultimate success?</legend><label><input type="radio" name="question-8" value="0"> Number of installed sensors.</label><label><input type="radio" name="question-8" value="1"> Volume of stored data.</label><label><input type="radio" name="question-8" value="2"> Improvement in the intended operational outcomes.</label><p data-feedback hidden></p></fieldset><div class="iiot-actions"><button type="button" class="iiot-button" data-evaluate="">Evaluate answers</button><button type="reset" class="iiot-button">Reset assessment</button></div></form><p class="iiot-result" data-result aria-live="polite">0 of 8 answered.</p><p>The preceding worked questions provide an offline alternative.</p></section>

<hr>

## 16. Frequently Asked Questions

<p><strong>Is IIoT a technology, an architecture or an engineering discipline?</strong></p>

<p>It can be understood as a domain of engineering that combines industrial connectivity, physical systems, computational infrastructure and applications. It encompasses multiple technologies and architectural approaches rather than one specific implementation.</p>

<p><strong>Can an industrial system be intelligent without using artificial intelligence?</strong></p>

<p>Yes. Deterministic logic, statistical analysis, physics-based models and established diagnostic methods can provide useful industrial intelligence.</p>

<p><strong>Is Industry 4.0 the same as smart manufacturing?</strong></p>

<p>The terms overlap significantly. Smart manufacturing emphasizes digitally enhanced manufacturing capabilities, while Industry 4.0 also encompasses broader integration, lifecycle and organizational transformation.</p>

<p><strong>Can a completely air-gapped factory implement IIoT?</strong></p>

<p>Yes, provided that the relevant assets and applications can communicate through authorized internal infrastructure. Public internet access is not a mandatory requirement.</p>

<p><strong>Does every machine need an IIoT gateway?</strong></p>

<p>No. Existing equipment may already provide appropriate information interfaces. Gateways are useful when protocol adaptation, local processing, isolation, buffering or integration is required.</p>

<p><strong>Does IIoT replace SCADA?</strong></p>

<p>No. SCADA has established supervisory responsibilities. IIoT may extend SCADA capabilities, integrate supervisory information with other systems or overlap with selected functionality.</p>

<p><strong>Is MQTT enough to build an IIoT system?</strong></p>

<p>No. MQTT can provide useful message transport, but an industrial system also needs appropriate information semantics, equipment identity, timing, quality, cybersecurity and operational behavior.</p>

<p><strong>Are MQTT and OPC UA competitors?</strong></p>

<p>They can overlap in certain communication scenarios, but their scope differs. MQTT provides publish-subscribe messaging, while OPC UA provides industrial communication and information-modeling capabilities. Architectures can use both.</p>

<p><strong>Does IIoT require a digital twin?</strong></p>

<p>No. A digital twin is useful when digitally representing, investigating or simulating equipment behavior provides additional value.</p>

<p><strong>What is the difference between a connected machine and a smart machine?</strong></p>

<p>A connected machine exposes or exchanges information. A smart machine or associated system introduces capabilities to interpret information, coordinate behavior or support adaptive decisions. The term smart should always be qualified by the actual capabilities provided.</p>

<p><strong>Is cloud computing better than edge computing?</strong></p>

<p>Neither is universally better. Their suitability depends on operational timing, availability, data volume, computational needs, governance and deployment constraints.</p>

<p><strong>What is the difference between monitoring and predictive maintenance?</strong></p>

<p>Monitoring makes equipment behavior observable. Predictive maintenance uses information and analytical methods to support maintenance decisions based on expected future equipment conditions or risks.</p>

<p><strong>Does anomaly detection establish equipment failure?</strong></p>

<p>No. An anomaly establishes a deviation from an expected behavior model. Further investigation is needed to determine its cause, significance and appropriate response.</p>

<p><strong>Can AI agents replace industrial controllers?</strong></p>

<p>General-purpose AI agents should not be treated as substitutes for validated industrial control and protection mechanisms. They can provide complementary capabilities such as investigation, diagnostics, planning and governed coordination.</p>

<p><strong>Is autonomous operation the ultimate objective of every industrial system?</strong></p>

<p>No. Appropriate autonomy depends on the operation, requirements, consequences, engineering evidence and available safeguards. In some cases, improving human decision-making is the more valuable capability.</p>

<p><strong>How should an organization begin an IIoT project?</strong></p>

<p>Begin with a clearly defined operational problem. Investigate existing equipment and available information, establish measurable requirements, introduce the minimum useful capabilities and validate their operational effectiveness.</p>

<hr>

## 17. Glossary

<table><tbody><tr><th scope="col">Term</th><th scope="col">Definition</th></tr><tr><td><strong>Actuator</strong></td><td>Component that converts a control input into physical action</td></tr><tr><td><strong>Anomaly</strong></td><td>Observation or behavior that differs from expected conditions</td></tr><tr><td><strong>Asset</strong></td><td>Identifiable physical or logical entity managed within an industrial operation</td></tr><tr><td><strong>Asset model</strong></td><td>Digital representation of industrial entities, characteristics and relationships</td></tr><tr><td><strong>Availability</strong></td><td>Ability of a required capability to be accessible when needed</td></tr><tr><td><strong>Brownfield</strong></td><td>Existing operational environment into which new capabilities are introduced</td></tr><tr><td><strong>CMMS</strong></td><td>Computerized Maintenance Management System</td></tr><tr><td><strong>Connectivity</strong></td><td>Ability of systems or devices to establish communication</td></tr><tr><td><strong>Control loop</strong></td><td>Mechanism that uses process information to regulate behavior</td></tr><tr><td><strong>CPS</strong></td><td>Cyber-Physical System</td></tr><tr><td><strong>Data quality</strong></td><td>Characteristics determining whether information is suitable for its intended use</td></tr><tr><td><strong>Data freshness</strong></td><td>Age and temporal suitability of an observation</td></tr><tr><td><strong>DCS</strong></td><td>Distributed Control System</td></tr><tr><td><strong>Diagnosis</strong></td><td>Investigation or identification of the cause of an observed condition</td></tr><tr><td><strong>Digital transformation</strong></td><td>Broader organizational and operational changes enabled by digital capabilities</td></tr><tr><td><strong>Digital twin</strong></td><td>Digital representation associated with a physical entity or process</td></tr><tr><td><strong>Digitalization</strong></td><td>Use of digital technologies and information to improve or change processes</td></tr><tr><td><strong>Digitization</strong></td><td>Conversion of information into a digital representation</td></tr><tr><td><strong>EAM</strong></td><td>Enterprise Asset Management</td></tr><tr><td><strong>Edge computing</strong></td><td>Computation performed near physical equipment or data sources</td></tr><tr><td><strong>ERP</strong></td><td>Enterprise Resource Planning</td></tr><tr><td><strong>Event</strong></td><td>Representation of something that occurred</td></tr><tr><td><strong>Functional safety</strong></td><td>Safety dependent on correct system or equipment behavior in response to defined conditions</td></tr><tr><td><strong>Gateway</strong></td><td>System connecting devices, networks or communication technologies</td></tr><tr><td><strong>Greenfield</strong></td><td>Environment designed or constructed from the beginning</td></tr><tr><td><strong>Historian</strong></td><td>System for storing and retrieving time-oriented operational information</td></tr><tr><td><strong>HMI</strong></td><td>Human-Machine Interface</td></tr><tr><td><strong>ICS</strong></td><td>Industrial Control System</td></tr><tr><td><strong>IIRA</strong></td><td>Industrial Internet Reference Architecture</td></tr><tr><td><strong>IIoT</strong></td><td>Industrial Internet of Things</td></tr><tr><td><strong>Industry 4.0</strong></td><td>Industrial transformation through connected digital and physical capabilities</td></tr><tr><td><strong>Industry 5.0</strong></td><td>Complementary industrial perspective emphasizing people, sustainability and resilience</td></tr><tr><td><strong>Inference</strong></td><td>Information derived through interpretation of available evidence</td></tr><tr><td><strong>Interoperability</strong></td><td>Ability of systems to exchange and appropriately use information</td></tr><tr><td><strong>IoT</strong></td><td>Internet of Things</td></tr><tr><td><strong>IT</strong></td><td>Information Technology</td></tr><tr><td><strong>M2M</strong></td><td>Machine-to-Machine communication</td></tr><tr><td><strong>MES</strong></td><td>Manufacturing Execution System</td></tr><tr><td><strong>MOM</strong></td><td>Manufacturing Operations Management</td></tr><tr><td><strong>Observability</strong></td><td>Ability to obtain useful information about system behavior; formal definitions depend on the discipline</td></tr><tr><td><strong>OPC UA</strong></td><td>OPC Unified Architecture</td></tr><tr><td><strong>Operational authority</strong></td><td>Established permission and responsibility to perform or authorize operational activities</td></tr><tr><td><strong>OT</strong></td><td>Operational Technology</td></tr><tr><td><strong>Physical state</strong></td><td>Actual condition of a physical system at a given time</td></tr><tr><td><strong>PLC</strong></td><td>Programmable Logic Controller</td></tr><tr><td><strong>Prediction</strong></td><td>Assessment of possible future behavior or conditions</td></tr><tr><td><strong>Provenance</strong></td><td>Information describing the origin and relevant history of data</td></tr><tr><td><strong>RAMI 4.0</strong></td><td>Reference Architecture Model Industrie 4.0</td></tr><tr><td><strong>Real-time</strong></td><td>Operation subject to relevant timing requirements and deadlines</td></tr><tr><td><strong>Reliability</strong></td><td>Ability to perform a required function consistently under stated conditions</td></tr><tr><td><strong>Resilience</strong></td><td>Ability to withstand disruption and recover appropriately</td></tr><tr><td><strong>SCADA</strong></td><td>Supervisory Control and Data Acquisition</td></tr><tr><td><strong>Semantic interoperability</strong></td><td>Ability to exchange information with sufficiently shared meaning</td></tr><tr><td><strong>Sensor</strong></td><td>Device producing a signal in response to a physical quantity</td></tr><tr><td><strong>Setpoint</strong></td><td>Desired target value of a controlled process</td></tr><tr><td><strong>Smart factory</strong></td><td>Industrial environment using integrated digital capabilities to coordinate and improve operations</td></tr><tr><td><strong>Telemetry</strong></td><td>Remotely acquired observations about a system</td></tr><tr><td><strong>VFD</strong></td><td>Variable Frequency Drive</td></tr></tbody></table>

<hr>

## 18. References and Further Reading

<p>The research foundation of this chapter prioritizes original institutional publications, academic research and established industrial architecture references.</p>

<p>The sources have different purposes and should not be interpreted as having identical normative status.</p>

### 18.1 Foundational institutional publications

<p><strong>[1] Recommendations for Implementing the Strategic Initiative INDUSTRIE 4.0</strong></p>Forschungsunion and acatech · April 2013<p>Foundational report explaining the original German Industrie 4.0 initiative and its industrial transformation objectives.</p><a href="https://en.acatech.de/publication/recommendations-for-implementing-the-strategic-initiative-industrie-4-0-final-report-of-the-industrie-4-0-working-group/">Original publication</a><hr><p><strong>[2] Industrie 4.0 Maturity Index: Managing the Digital Transformation of Companies</strong></p>acatech · 2020 update<p>A framework for understanding technological and organizational industrial maturity.</p><a href="https://en.acatech.de/publication/industrie-4-0-maturity-index-update-2020/">Original publication</a><hr><p><strong>[3] Guide to Operational Technology (OT) Security</strong></p>NIST SP 800-82 Revision 3 · September 2023<p>Foundational guidance for OT environments, industrial control systems, risk and cybersecurity requirements.</p><a href="https://csrc.nist.gov/pubs/sp/800/82/r3/final">Official publication</a><hr><p><strong>[4] Cyber-Physical Systems and Internet of Things</strong></p>NIST SP 1900-202 · 2019<p>Research examining the conceptual relationship between cyber-physical systems and IoT.</p><a href="https://doi.org/10.6028/NIST.SP.1900-202">Official publication</a><hr><p><strong>[5] Industry 5.0</strong></p>European Commission · Industrial research and innovation<p>Policy and research perspective emphasizing human-centricity, sustainability and resilience.</p><a href="https://research-and-innovation.ec.europa.eu/research-area/industrial-research-and-innovation/industry-50_en">Official resource</a>

### 18.2 Academic research

<table><tbody><tr><th scope="col">Reference</th><th scope="col">Contribution</th></tr><tr><td>[6] Hermann, M., Pentek, T., and Otto, B. (2016). <a href="https://doi.org/10.1109/HICSS.2016.488">Design Principles for Industrie 4.0 Scenarios</a>. HICSS.</td><td>Conceptual design principles for Industry 4.0</td></tr><tr><td>[7] Lee, J., Bagheri, B., and Kao, H.-A. (2015). <a href="https://doi.org/10.1016/j.mfglet.2014.12.001">A Cyber-Physical Systems Architecture for Industry 4.0-Based Manufacturing Systems</a>. Manufacturing Letters, 3, 18–23.</td><td>The 5C cyber-physical architecture</td></tr><tr><td>[8] <a href="https://doi.org/10.3390/fi11070151">Structuring Reference Architectures for the Industrial Internet of Things</a>. Future Internet, 2019.</td><td>Comparative industrial reference architecture research</td></tr><tr><td>[9] <a href="https://www.oecd.org/en/publications/investment-policy-framework-for-digital-transformation_e96b36f4-en/full-report/component-3.html">OECD Investment Policy Framework for Digital Transformation</a>. OECD, 2026.</td><td>Distinctions between digitization, digitalization and transformation</td></tr></tbody></table>

### 18.3 Architecture and standards

<table><tbody><tr><th scope="col">Reference</th><th scope="col">Scope and status</th></tr><tr><td>[10] <a href="https://www.isa.org/standards-and-publications/isa-standards/isa-95-standard">ISA-95 / IEC 62264</a></td><td>Enterprise and manufacturing-control system integration; standards family</td></tr><tr><td>[11] <a href="https://www.isa.org/news-press-releases/2025/april/update-to-isa-95-standard-addresses-integration-of">ANSI/ISA-95.00.01-2025</a></td><td>2025 update to Part 1, Models and Terminology</td></tr><tr><td>[12] <a href="https://www.din.de/de/din-und-seine-partner/presse/mitteilungen/din-veroeffentlicht-din-spec-zu-rami4-0-157786">DIN SPEC 91345:2016-04</a></td><td>Historical publication of RAMI 4.0</td></tr><tr><td>[13] <a href="https://www.iiconsortium.org/iira/">Industrial Internet Reference Architecture (IIRA)</a></td><td>Cross-industry architecture reference framework</td></tr><tr><td>[14] <a href="https://opcfoundation.org/about/opc-technologies/opc-ua/ua-companion-specifications/">OPC UA Companion Specifications</a></td><td>Domain-specific information models supporting semantic interoperability</td></tr><tr><td>[15] <a href="https://csrc.nist.gov/pubs/sp/800/82/r4/ipd">NIST SP 800-82 Revision 4 — Initial Public Draft</a></td><td>Emerging OT security guidance; draft at the evidence date</td></tr></tbody></table>

### 18.4 How to interpret the evidence in this chapter

<p>Not every statement in an engineering handbook has the same evidential status.</p>

<table><tbody><tr><th scope="col">Evidence category</th><th scope="col">Treatment in this chapter</th></tr><tr><td>Established definitions</td><td>Based on institutional and technical references</td></tr><tr><td>Historical information</td><td>Based on documented industrial initiatives</td></tr><tr><td>Architecture frameworks</td><td>Attributed to their respective organizations or researchers</td></tr><tr><td>Engineering principles</td><td>Derived from architectural reasoning and industrial requirements</td></tr><tr><td>Conveyor specifications</td><td>Explicitly hypothetical</td></tr><tr><td>Measurement datasets</td><td>Synthetic educational observations</td></tr><tr><td>Diagnostic thresholds</td><td>Laboratory assumptions</td></tr><tr><td>Acceptance criteria</td><td>Illustrative project requirements</td></tr><tr><td>Handbook diagrams</td><td>Original conceptual representations</td></tr></tbody></table>

<p>The worked example is not evidence that a specific diagnostic method can reliably predict failures in real multi-drive conveyors.</p>

<p>Its purpose is to demonstrate how industrial observations, physical relationships, context and architectural responsibilities can be combined into useful engineering reasoning.</p>

<hr>

## 19. Revision History

<table><tbody><tr><th scope="col">Version</th><th scope="col">Date</th><th scope="col">Changes</th></tr><tr><td>0.1</td><td>2026-12-02</td><td>Initial chapter draft introducing industrial automation, IIoT and intelligent industrial systems</td></tr><tr><td>1.0</td><td>2026-12-02</td><td>Complete structural revision; expanded historical and conceptual foundations, M2M, digital transformation terminology, smart factories, connected products, Industry 5.0, system boundaries, verification requirements, laboratories and worked answers</td></tr></tbody></table>

<hr>

<p><em>End of Chapter 1 — From Industrial Automation to Intelligent Industrial Systems.</em></p>

<p><strong>Next chapter: Industrial Operations, Economics and Digital Transformation.</strong></p>
