# Sensors, Actuators and Embedded Systems

## If You Only Read One Section

> **A reading is not the physical world. It is the end of a chain.** Every link in that chain—where the sensor sits, how it is wired, how fast it is sampled, how the firmware handles it—decides what the number can and cannot tell us.

At 10:00, Drive 2 contributes about 5 kW. Drives 1 and 3 carry most of the load. The belt still moves at 2 m/s. [Chapter 3](chapter-03-how-does-the-physical-world-actually-work.html) left us with several physical explanations. The drive could be limiting its torque. The motor could be losing cooling. Something between the motor shaft and the belt could have changed.

Now suppose we can install **one** instrument before the next shift. Where should it go?

A second temperature probe would check the first. An airflow sensor would test the cooling explanation. A speed sensor after the coupling would show whether motion reaches the machinery. Each instrument answers a different question. **Instrumentation starts with the question, not the sensor catalogue.**

Every measurement travels the same path.

<figure class="ix-fig ix-anim" data-ix-anim>
<ol class="ix-row ix-snake ix-seq" style="--ix-dur: 7s">
<li class="ix-node ix-amber"><b>Physical quantity</b><span>Heat, motion, force</span></li>
<li class="ix-node"><b>Sensor</b><span>Turns it into an electrical effect</span></li>
<li class="ix-node"><b>Conditioning</b><span>Wiring, amplifying, filtering</span></li>
<li class="ix-node"><b>Converter</b><span>Electrical signal → numbers</span></li>
<li class="ix-node ix-teal"><b>Firmware</b><span>Timing, checks, features</span></li>
<li class="ix-node ix-violet"><b>Record</b><span>What software receives</span></li>
</ol>
<figcaption><b>Figure 4.1 — The measurement chain.</b> Each step can add error, delay or blind spots. The record at the end inherits all of them.</figcaption>
</figure>

Actions travel the other way, and they also have stages. The controller **accepts** a command. The mechanism **moves**. The process **responds**. Those are three different facts, they happen at different times, and each needs its own evidence.

This chapter follows both directions: how sensors turn physics into data, how embedded devices keep that data honest, and how actuators turn a decision back into physical change.

## The Opening Problem: Which Side of the Coupling?

Here are the synthetic observations from earlier chapters.

| Time | Drive 2 estimated output | Bearing temperature | Vibration |
|---|---:|---:|---:|
| 08:00 | 20 kW | 58 °C | 2.0 mm/s |
| 09:00 | 16 kW | 66 °C | 3.2 mm/s |
| 10:00 | 5 kW | 78 °C | 6.1 mm/s |

The drive reports a normal motor speed, and the belt is moving. Can we rule out a problem in the transmission?

Not yet. Drives 1 and 3 still move the shared belt. The belt can turn Drive 2's pulley even if Drive 2 pushes very little.

<figure class="ix-fig ix-anim" data-ix-anim>
<svg class="ix-svg" viewBox="0 0 640 250" role="img" aria-labelledby="f43t">
<title id="f43t">One belt driven by three pulleys. Drives 1 and 3 push the belt. Drive 2's pulley turns at the same speed, carried along by the belt, so its rotation says nothing about how much it is pushing.</title>
<path d="M70 70H570A30 30 0 0 1 570 130H70A30 30 0 0 1 70 70" fill="none" stroke="var(--ix-ink)" stroke-width="4" stroke-dasharray="12 10" class="ix-beltmove" style="animation-duration: .5s"/>
<text x="320" y="40" text-anchor="middle" class="t-s">One belt moves at 2 m/s</text>
<g class="ix-spin" style="animation-duration: 1.4s"><circle cx="170" cy="158" r="24" class="box-teal"/><path d="M170 138V178M150 158H190" class="ln s-teal" stroke-width="2"/></g>
<g class="ix-spin" style="animation-duration: 1.4s"><circle cx="320" cy="158" r="24" class="box-amber"/><path d="M320 138V178M300 158H340" class="ln s-amber" stroke-width="2"/></g>
<g class="ix-spin" style="animation-duration: 1.4s"><circle cx="470" cy="158" r="24" class="box-teal"/><path d="M470 138V178M450 158H490" class="ln s-teal" stroke-width="2"/></g>
<text x="170" y="208" text-anchor="middle" class="t-b">Drive 1</text><text x="170" y="228" text-anchor="middle" class="t-s t-teal">Pushing hard</text>
<text x="320" y="208" text-anchor="middle" class="t-b">Drive 2</text><text x="320" y="228" text-anchor="middle" class="t-s t-amber">Turning, pushing little</text>
<text x="470" y="208" text-anchor="middle" class="t-b">Drive 3</text><text x="470" y="228" text-anchor="middle" class="t-s t-teal">Pushing hard</text>
</svg>
<figcaption><b>Figure 4.2 — A turning pulley does not prove useful work.</b> All three pulleys spin at the same speed. Only a measurement of force or torque would show the difference.</figcaption>
</figure>

So where would you look? If you suspect the motor and gearbox have lost their speed relationship, measure rotation on **both sides** of that joint. If you need to know how much effort crosses it, speed alone will never tell you. Chapter 3 showed that power needs both torque and speed. That physics now tells us what an instrument must observe.

## Measurement Foundations

### Say exactly what you want to measure

"Measure the bearing temperature" sounds clear. It is not. Which temperature? The rolling contact, the outer ring, or the outside of the housing? At what position, and under what load?

Metrologists call the intended quantity the **measurand** [1]. For a first installation, a good choice is the *surface temperature at a marked point on the drive-end bearing housing*. It is easy to reach, and the same point can be used on the other two drives.

<figure class="ix-fig">
<svg class="ix-svg ix-narrow" viewBox="0 0 600 280" role="img" aria-labelledby="f45t">
<title id="f45t">Cross-section of a bearing inside its housing, with three possible places to measure "bearing temperature": the rolling contact deep inside, the outer ring, and the outside surface of the housing where a probe can be attached.</title>
<circle cx="170" cy="140" r="125" class="box"/>
<circle cx="170" cy="140" r="84" class="metal"/><circle cx="170" cy="140" r="70" class="f-paper" stroke="var(--ix-line)" stroke-width="1.5"/>
<g class="f-paper" stroke="var(--ix-ink)" stroke-width="1.5"><circle cx="230" cy="140" r="10"/><circle cx="212.4" cy="182.4" r="10"/><circle cx="170" cy="200" r="10"/><circle cx="127.6" cy="182.4" r="10"/><circle cx="110" cy="140" r="10"/><circle cx="127.6" cy="97.6" r="10"/><circle cx="170" cy="80" r="10"/><circle cx="212.4" cy="97.6" r="10"/></g>
<circle cx="170" cy="140" r="50" class="metal"/><circle cx="170" cy="140" r="32" class="metal-dark"/>
<rect x="252" y="40" width="22" height="14" rx="3" transform="rotate(-45 263 47)" class="f-teal"/>
<circle cx="250" cy="140" r="6" class="f-amber"/>
<circle cx="170" cy="210" r="6" class="f-red"/>
<g class="ln"><path d="M276 40 330 40M256 140H330M176 214 330 236"/></g>
<text x="338" y="38" class="t-b t-teal">Housing surface</text><text x="338" y="56" class="t-xs">Easy to reach · our probe</text>
<text x="338" y="138" class="t-b t-amber">Outer ring</text><text x="338" y="156" class="t-xs">Needs a sensor inside</text>
<text x="338" y="234" class="t-b t-red">Rolling contact</text><text x="338" y="252" class="t-xs">Where damage starts · out of reach</text>
</svg>
<figcaption><b>Figure 4.3 — Three "bearing temperatures".</b> They are different quantities, and they can differ by many degrees. A record should say which one it holds.</figcaption>
</figure>

Placement matters as much as quality. A perfectly calibrated probe can still read low if it touches a curved housing badly and sits in moving air. Better calibration fixes one problem; better contact fixes another.

### A trend and a limit need different evidence

Two questions sound similar but are not.

<figure class="ix-fig">
<div class="ix-cols ix-2">
<div class="ix-box ix-col" style="--ix-c: var(--ix-teal)"><p class="ix-head">Did the temperature rise?<span>58 °C → 60 °C, same probe</span></p><ul class="ix-list" style="--ix-c: var(--ix-teal)"><li>A constant offset cancels out</li><li>Only short-term noise matters</li><li>Strong evidence of change</li></ul></div>
<div class="ix-box ix-col" style="--ix-c: var(--ix-amber)"><p class="ix-head">Did it cross 60 °C?<span>The absolute value</span></p><ul class="ix-list" style="--ix-c: var(--ix-amber)"><li>Every offset counts</li><li>Mounting is often the biggest error</li><li>Weaker evidence, same data</li></ul></div>
</div>
<figcaption><b>Figure 4.4 — The same readings answer one question well and the other poorly.</b> More converter resolution does little if mounting dominates the error.</figcaption>
</figure>

Replace the probe between two readings and the trend argument breaks. A new position or a new layer of thermal paste can shift the offset. Readings compare fairly only when the instrument, the method and the place stay the same [2]. So the stored history must show every replacement.

### What commissioning can show

A new installation should be tested before anyone trusts it.

| Property | How you check it |
|---|---|
| Accuracy | Compare with a trusted reference across the working range |
| Repeatability | Repeat under the same conditions |
| Response time | Apply a known change and watch how long the reading takes |
| Hysteresis | Approach the same value from above and from below |
| Drift | Return to the reference after weeks or months |

**Calibration** compares an instrument with a reference. **Adjustment** changes the instrument [1]. Keep the readings from before an adjustment, so a problem found today can be traced back to older data.

### Each instrument sees one boundary

An instrument can be perfect and still answer the wrong question.

<figure class="ix-fig">
<div class="ix-grid ix-4">
<div class="ix-box"><p class="ix-head">Drive electronics<span>Sees: current, estimated motor torque</span></p><p class="ix-note" style="color: var(--ix-amber); font-size: .85rem">Not: output after the gearbox</p></div>
<div class="ix-box"><p class="ix-head">Motor housing<span>Sees: surface temperature, motion</span></p><p class="ix-note" style="color: var(--ix-amber); font-size: .85rem">Not: winding or contact temperature</p></div>
<div class="ix-box"><p class="ix-head">Driven shaft<span>Sees: speed at that shaft</span></p><p class="ix-note" style="color: var(--ix-amber); font-size: .85rem">Not: belt speed if it slips</p></div>
<div class="ix-box"><p class="ix-head">Inlet scale<span>Sees: material entering now</span></p><p class="ix-note" style="color: var(--ix-amber); font-size: .85rem">Not: material leaving now</p></div>
</div>
<figcaption><b>Figure 4.5 — What each measurement point can and cannot see.</b> The illustrative Drive 2 installation has a housing probe, a housing accelerometer and a motor-side speed sensor, plus the drive's own estimate.</figcaption>
</figure>

## How Sensors Turn Physics into Signals

### Temperature sensors

An **RTD** (resistance temperature detector) is a metal element whose resistance rises with temperature. The common Pt100 is 100 Ω at 0 °C. The catch is the wiring: the instrument measures the sensor *and* its wires. With only two wires, a little lead resistance looks like a few degrees of extra temperature, and that error changes as the cable warms.

<figure class="ix-fig">
<div class="ix-cols">
<svg class="ix-svg" viewBox="0 0 213 190" role="img" aria-labelledby="f48a">
<title id="f48a">Two wires join the RTD to the meter, so wire resistance is counted as temperature.</title>
<text x="106" y="26" text-anchor="middle" class="t-b">2 wires</text><rect x="16" y="60" width="40" height="60" rx="6" class="box-amber"/><text x="36" y="95" text-anchor="middle" class="t-xs">RTD</text><rect x="150" y="50" width="50" height="80" rx="6" class="box-teal"/><text x="175" y="95" text-anchor="middle" class="t-xs">Meter</text><path d="M56 75H150M56 105H150" class="ln" stroke-width="2.5"/><text x="106" y="160" text-anchor="middle" class="t-s t-amber">Wires read as heat</text><text x="106" y="180" text-anchor="middle" class="t-xs">Simple, least accurate</text>
</svg>
<svg class="ix-svg" viewBox="0 0 213 190" role="img" aria-labelledby="f48b">
<title id="f48b">Three wires let the meter estimate the wire effect and remove it.</title>
<text x="106" y="26" text-anchor="middle" class="t-b">3 wires</text><rect x="16" y="60" width="40" height="60" rx="6" class="box-amber"/><text x="36" y="95" text-anchor="middle" class="t-xs">RTD</text><rect x="150" y="50" width="50" height="80" rx="6" class="box-teal"/><text x="175" y="95" text-anchor="middle" class="t-xs">Meter</text><path d="M56 70H150M56 90H150M56 110H150" class="ln" stroke-width="2.5"/><text x="106" y="160" text-anchor="middle" class="t-s ">Wire effect removed</text><text x="106" y="180" text-anchor="middle" class="t-xs">If the wires match</text>
</svg>
<svg class="ix-svg" viewBox="0 0 213 190" role="img" aria-labelledby="f48c">
<title id="f48c">Four wires: current flows on one pair and voltage is sensed on the other, so the wires barely matter.</title>
<text x="106" y="26" text-anchor="middle" class="t-b">4 wires</text><rect x="16" y="60" width="40" height="60" rx="6" class="box-amber"/><text x="36" y="95" text-anchor="middle" class="t-xs">RTD</text><rect x="150" y="50" width="50" height="80" rx="6" class="box-teal"/><text x="175" y="95" text-anchor="middle" class="t-xs">Meter</text><path d="M56 66H150M56 114H150" class="ln s-violet" stroke-width="2.5"/><path d="M56 82H150M56 98H150" class="ln s-teal" stroke-width="2.5"/><text x="106" y="160" text-anchor="middle" class="t-s t-teal">Wires barely matter</text><text x="106" y="180" text-anchor="middle" class="t-xs">Current pair, sensing pair</text>
</svg>
</div>
<figcaption><b>Figure 4.6 — The same sensor, three wiring choices.</b> More wires let the meter separate the sensor from its cable [3].</figcaption>
</figure>

The measuring current also warms the RTD a little. In a stirred calibration bath that heat escapes easily; in still air it does not. So a bench calibration and a field installation can behave differently.

<figure class="ix-fig">
<div class="ix-cols">
<div class="ix-left"><svg class="ix-svg" viewBox="0 0 213 138" role="img" aria-labelledby="f49a">
<title id="f49a">A metal probe with a connection head at one end and a small metal coil hidden near the tip.</title>
<rect x="14" y="44" width="46" height="62" rx="8" class="metal"/><rect x="60" y="62" width="130" height="26" rx="12" class="box"/><path d="M60 71H126M60 79H120" class="ln"/><path d="M128 75l4 -8l4 8l4 -8l4 8l4 -8l4 8l4 -8l4 8l4 -8l4 8" class="ln s-amber" stroke-width="2.5"/><text x="150" y="40" text-anchor="middle" class="t-xs t-amber">Coil in the tip</text><text x="37" y="124" text-anchor="middle" class="t-xs">Head</text>
</svg>
<p class="ix-note" style="margin-top: .4rem; font-size: .9rem"><b>RTD</b><br>A metal coil whose resistance rises with heat<br><span style="color: var(--ix-amber)">Watch: wiring and self-heating</span></p></div>
<div class="ix-left"><svg class="ix-svg" viewBox="0 0 213 138" role="img" aria-labelledby="f49b">
<title id="f49b">Two different metal wires joined at a hot tip, with their other ends connected to an instrument.</title>
<rect x="10" y="42" width="44" height="66" rx="6" class="box"/><path d="M54 60C100 50 140 60 182 75" class="ln s-teal" stroke-width="3.5"/><path d="M54 92C100 100 140 90 182 75" class="ln s-amber" stroke-width="3.5"/><circle cx="184" cy="75" r="8" class="f-red"/><text x="176" y="52" text-anchor="middle" class="t-xs t-red">Hot tip</text><text x="32" y="124" text-anchor="middle" class="t-xs">Cold end</text><text x="118" y="42" text-anchor="middle" class="t-xs">Metal 1</text><text x="118" y="116" text-anchor="middle" class="t-xs">Metal 2</text>
</svg>
<p class="ix-note" style="margin-top: .4rem; font-size: .9rem"><b>Thermocouple</b><br>Two joined metals make a tiny voltage<br><span style="color: var(--ix-amber)">Watch: the cold-end temperature</span></p></div>
<div class="ix-left"><svg class="ix-svg" viewBox="0 0 213 138" role="img" aria-labelledby="f49c">
<title id="f49c">A thermal camera looking at a hot housing. A matte patch reads correctly; a shiny patch of the same temperature appears cooler.</title>
<rect x="10" y="56" width="50" height="38" rx="6" class="metal"/><rect x="60" y="64" width="12" height="22" class="metal-dark"/><path d="M72 70 140 34M72 80 140 116" class="ln ln-dash"/><rect x="140" y="30" width="60" height="44" class="box-amber"/><rect x="140" y="76" width="60" height="44" class="box"/><path d="M145 92 153 81M187 115 195 104" class="ln"/><text x="170" y="56" text-anchor="middle" class="t-xs">80 °C</text><text x="170" y="102" text-anchor="middle" class="t-xs" style="fill: var(--ix-ink)">45 °C?</text><text x="170" y="22" text-anchor="middle" class="t-xs">Matte</text><text x="170" y="134" text-anchor="middle" class="t-xs">Shiny</text><text x="35" y="112" text-anchor="middle" class="t-xs">Camera</text>
</svg>
<p class="ix-note" style="margin-top: .4rem; font-size: .9rem"><b>Thermal camera</b><br>Sees infrared light from the surface<br><span style="color: var(--ix-amber)">Watch: shiny metal and reflections</span></p></div>
</div>
<figcaption><b>Figure 4.7 — Three ways to sense temperature, three different traps.</b> A thermocouple depends on the temperature where its wires meet the instrument [4]. Shiny metal acts like a mirror, so a camera may show the cooler surroundings instead of the hot metal [5]. Illustrative values.</figcaption>
</figure>

### The 4–20 mA current loop

Factories often send a measurement as an electrical current. A transmitter near the sensor sets the current between 4 and 20 mA. For our probe, 4 mA means 0 °C and 20 mA means 100 °C. A current is not lost along a long cable the way a voltage can be, and a value near 0 mA means a broken wire rather than a cold bearing [6].

There is one condition. The loop must have **enough supply voltage** to push the current through everything in its path: the transmitter, any safety barrier, the cable and the receiver. The higher the current, the more voltage it needs. So a loop can work fine in the middle of its range and fail near the top—exactly where the bearing is hottest.

<figure class="ix-fig" data-ix="loop">
<p class="ix-title">Current loop explorer · 0–100 °C sent as 4–20 mA</p>
<div class="ix-grid ix-pair">
<div class="ix-readout"><span class="ix-k">Bearing is at</span><span class="ix-v" data-ix-temp>78 °C</span></div>
<div class="ix-readout"><span class="ix-k">Loop current</span><span class="ix-v" data-ix-ma>16.5 mA</span></div>
<div class="ix-readout" style="--ix-c: var(--ix-teal)"><span class="ix-k">Dashboard shows</span><span class="ix-v" data-ix-reads>78 °C</span></div>
<div class="ix-readout" style="--ix-c: var(--ix-teal)"><span class="ix-k">Voltage to spare</span><span class="ix-v" data-ix-margin>0.8 V</span></div>
</div>
<div class="ix-track"><p>Voltage the loop needs, against the supply (dashed line)</p><div class="ix-lane"><span class="ix-seg" style="--w: 61.54%; --ix-c: var(--ix-violet)">Transmitter and barrier</span><span class="ix-seg" data-ix-drop style="--w: 18.38%; --ix-c: var(--ix-teal)">Wiring</span><span class="ix-mark" data-ix-supply style="--at: 83.08%"></span></div><div class="ix-scale"><span>0 V</span><span>13 V</span><span>26 V</span></div></div>
<p class="ix-status" data-ix-status style="--ix-c: var(--ix-teal)"><b>Enough voltage.</b> The loop delivers the full 16.5 mA, so the dashboard matches the bearing.</p>
<div class="ix-controls ix-live" hidden>
<label>Bearing <input type="range" min="0" max="100" step="1" value="78" data-ix-temp-in aria-label="Bearing temperature in degrees Celsius"> <output>78 °C</output></label>
<label>Supply <input type="range" min="20" max="26" step="0.1" value="21.6" data-ix-supply-in aria-label="Loop supply voltage"> <output>21.6 V</output></label>
<button type="button" class="ix-btn" data-ix-diag aria-pressed="false">Send fault signal · 22 mA</button>
</div>
<figcaption><b>Figure 4.8 — A loop that passes at mid-range can fail at the top.</b> Slide the bearing to 100 °C on the weak 21.6 V supply: the dashboard stops short. Then send the fault signal and see it disguised as a normal temperature. Simplified model with illustrative values; a real transmitter may drop out instead, and real budgets use the manufacturers' worst-case figures.</figcaption>
</figure>

Two lessons follow. The supply must cover every voltage drop around the loop [6], so test near full scale and at its lowest expected supply, not just at room conditions. And check the whole chain together: a transmitter may signal a fault with a current of 21 mA or more [7], and a weak supply or a receiver that stops at 20 mA can turn that fault into a believable temperature.

Some signals are sent as a voltage instead, such as 0–10 V. That works over short local wiring, but the receiver measures against its own ground. If the two grounds differ by a fraction of a volt, the reading shifts by a few percent. Nothing looks broken; every value is simply a little wrong. Differential inputs and isolation help, within limits [8].

### From signal to numbers

An **analog-to-digital converter** (ADC) turns a voltage into a number. A typical one splits its range into thousands of steps, far finer than the error of the sensor in front of it. **Extra digits only help if every earlier stage kept the signal accurate.**

Many converters serve several channels one after another. That is fine for a slow temperature. It is not fine when two signals must be compared at the same instant, such as voltage and current when computing electrical power. A tiny delay becomes a large phase error at higher frequencies [9].

<figure class="ix-fig">
<div class="ix-cols ix-2">
<svg class="ix-svg" viewBox="0 0 320 215" role="img" aria-labelledby="f412a">
<title id="f412a">Voltage is sampled first and current a moment later, so the two samples come from different instants.</title>
<text x="160" y="22" text-anchor="middle" class="t-b">One after another</text><path d="M30 80.0L32 77.5L34 75.0L36 72.6L38 70.2L40 67.9L42 65.8L44 63.7L46 61.8L48 60.1L50 58.6L52 57.3L54 56.2L56 55.3L58 54.6L60 54.2L62 54.0L64 54.1L66 54.4L68 54.9L70 55.7L72 56.7L74 57.9L76 59.3L78 61.0L80 62.8L82 64.7L84 66.8L86 69.0L88 71.4L90 73.8L92 76.2L94 78.7L96 81.3L98 83.8L100 86.2L102 88.6L104 91.0L106 93.2L108 95.3L110 97.2L112 99.0L114 100.7L116 102.1L118 103.3L120 104.3L122 105.1L124 105.6L126 105.9L128 106.0L130 105.8L132 105.4L134 104.7L136 103.8L138 102.7L140 101.4L142 99.9L144 98.2L146 96.3L148 94.2L150 92.1L152 89.8L154 87.4L156 85.0L158 82.5L160 80.0L162 77.5L164 75.0L166 72.6L168 70.2L170 67.9L172 65.8L174 63.7L176 61.8L178 60.1L180 58.6L182 57.3L184 56.2L186 55.3L188 54.6L190 54.2L192 54.0L194 54.1L196 54.4L198 54.9L200 55.7L202 56.7L204 57.9L206 59.3L208 61.0L210 62.8L212 64.7L214 66.8L216 69.0L218 71.4L220 73.8L222 76.2L224 78.7L226 81.3L228 83.8L230 86.2L232 88.6L234 91.0L236 93.2L238 95.3L240 97.2L242 99.0L244 100.7L246 102.1L248 103.3L250 104.3L252 105.1L254 105.6L256 105.9L258 106.0L260 105.8L262 105.4L264 104.7L266 103.8L268 102.7L270 101.4L272 99.9L274 98.2L276 96.3L278 94.2L280 92.1L282 89.8L284 87.4L286 85.0L288 82.5L290 80.0" class="series s-teal"/><path d="M30 166.7L32 164.8L34 162.6L36 160.4L38 158.0L40 155.6L42 153.1L44 150.6L46 148.1L48 145.6L50 143.1L52 140.8L54 138.5L56 136.3L58 134.2L60 132.3L62 130.5L64 129.0L66 127.6L68 126.4L70 125.5L72 124.8L74 124.3L76 124.0L78 124.0L80 124.3L82 124.8L84 125.5L86 126.4L88 127.6L90 129.0L92 130.6L94 132.3L96 134.2L98 136.3L100 138.5L102 140.8L104 143.2L106 145.6L108 148.1L110 150.6L112 153.2L114 155.6L116 158.1L118 160.4L120 162.7L122 164.8L124 166.8L126 168.6L128 170.3L130 171.8L132 173.0L134 174.1L136 174.9L138 175.5L140 175.9L142 176.0L144 175.9L146 175.5L148 174.9L150 174.1L152 173.0L154 171.7L156 170.3L158 168.6L160 166.7L162 164.8L164 162.6L166 160.4L168 158.0L170 155.6L172 153.1L174 150.6L176 148.1L178 145.6L180 143.1L182 140.8L184 138.5L186 136.3L188 134.2L190 132.3L192 130.5L194 129.0L196 127.6L198 126.4L200 125.5L202 124.8L204 124.3L206 124.0L208 124.0L210 124.3L212 124.8L214 125.5L216 126.4L218 127.6L220 129.0L222 130.6L224 132.3L226 134.2L228 136.3L230 138.5L232 140.8L234 143.2L236 145.6L238 148.1L240 150.6L242 153.2L244 155.6L246 158.1L248 160.4L250 162.7L252 164.8L254 166.8L256 168.6L258 170.3L260 171.8L262 173.0L264 174.1L266 174.9L268 175.5L270 175.9L272 176.0L274 175.9L276 175.5L278 174.9L280 174.1L282 173.0L284 171.7L286 170.3L288 168.6L290 166.7" class="series s-amber"/><path d="M110 44V184" class="ln ln-dash s-teal"/><path d="M136 44V184" class="ln ln-dash s-amber"/><text x="123" y="204" text-anchor="middle" class="t-xs">small delay</text>
</svg>
<svg class="ix-svg" viewBox="320 0 320 215" role="img" aria-labelledby="f412b">
<title id="f412b">Voltage and current are sampled at the same instant.</title>
<text x="480" y="22" text-anchor="middle" class="t-b">At the same instant</text><path d="M350 80.0L352 77.5L354 75.0L356 72.6L358 70.2L360 67.9L362 65.8L364 63.7L366 61.8L368 60.1L370 58.6L372 57.3L374 56.2L376 55.3L378 54.6L380 54.2L382 54.0L384 54.1L386 54.4L388 54.9L390 55.7L392 56.7L394 57.9L396 59.3L398 61.0L400 62.8L402 64.7L404 66.8L406 69.0L408 71.4L410 73.8L412 76.2L414 78.7L416 81.3L418 83.8L420 86.2L422 88.6L424 91.0L426 93.2L428 95.3L430 97.2L432 99.0L434 100.7L436 102.1L438 103.3L440 104.3L442 105.1L444 105.6L446 105.9L448 106.0L450 105.8L452 105.4L454 104.7L456 103.8L458 102.7L460 101.4L462 99.9L464 98.2L466 96.3L468 94.2L470 92.1L472 89.8L474 87.4L476 85.0L478 82.5L480 80.0L482 77.5L484 75.0L486 72.6L488 70.2L490 67.9L492 65.8L494 63.7L496 61.8L498 60.1L500 58.6L502 57.3L504 56.2L506 55.3L508 54.6L510 54.2L512 54.0L514 54.1L516 54.4L518 54.9L520 55.7L522 56.7L524 57.9L526 59.3L528 61.0L530 62.8L532 64.7L534 66.8L536 69.0L538 71.4L540 73.8L542 76.2L544 78.7L546 81.3L548 83.8L550 86.2L552 88.6L554 91.0L556 93.2L558 95.3L560 97.2L562 99.0L564 100.7L566 102.1L568 103.3L570 104.3L572 105.1L574 105.6L576 105.9L578 106.0L580 105.8L582 105.4L584 104.7L586 103.8L588 102.7L590 101.4L592 99.9L594 98.2L596 96.3L598 94.2L600 92.1L602 89.8L604 87.4L606 85.0L608 82.5L610 80.0" class="series s-teal"/><path d="M350 166.7L352 164.8L354 162.6L356 160.4L358 158.0L360 155.6L362 153.1L364 150.6L366 148.1L368 145.6L370 143.1L372 140.8L374 138.5L376 136.3L378 134.2L380 132.3L382 130.5L384 129.0L386 127.6L388 126.4L390 125.5L392 124.8L394 124.3L396 124.0L398 124.0L400 124.3L402 124.8L404 125.5L406 126.4L408 127.6L410 129.0L412 130.6L414 132.3L416 134.2L418 136.3L420 138.5L422 140.8L424 143.2L426 145.6L428 148.1L430 150.6L432 153.2L434 155.6L436 158.1L438 160.4L440 162.7L442 164.8L444 166.8L446 168.6L448 170.3L450 171.8L452 173.0L454 174.1L456 174.9L458 175.5L460 175.9L462 176.0L464 175.9L466 175.5L468 174.9L470 174.1L472 173.0L474 171.7L476 170.3L478 168.6L480 166.7L482 164.8L484 162.6L486 160.4L488 158.0L490 155.6L492 153.1L494 150.6L496 148.1L498 145.6L500 143.1L502 140.8L504 138.5L506 136.3L508 134.2L510 132.3L512 130.5L514 129.0L516 127.6L518 126.4L520 125.5L522 124.8L524 124.3L526 124.0L528 124.0L530 124.3L532 124.8L534 125.5L536 126.4L538 127.6L540 129.0L542 130.6L544 132.3L546 134.2L548 136.3L550 138.5L552 140.8L554 143.2L556 145.6L558 148.1L560 150.6L562 153.2L564 155.6L566 158.1L568 160.4L570 162.7L572 164.8L574 166.8L576 168.6L578 170.3L580 171.8L582 173.0L584 174.1L586 174.9L588 175.5L590 175.9L592 176.0L594 175.9L596 175.5L598 174.9L600 174.1L602 173.0L604 171.7L606 170.3L608 168.6L610 166.7" class="series s-amber"/><path d="M430 44V184" class="ln ln-dash s-violet" stroke-width="2"/><text x="430" y="204" text-anchor="middle" class="t-xs">one shared instant</text>
</svg>
</div>
<ul class="ix-legend"><li style="--ix-c: var(--ix-teal)">Voltage</li><li style="--ix-c: var(--ix-amber)">Current</li></ul>
<figcaption><b>Figure 4.9 — Sampling channels in turn versus together.</b> For power, the samples must describe the same moment. For a slow temperature, the delay is harmless.</figcaption>
</figure>

The output side has the same trap. A converter can produce exactly the signal it was told to [10]. That still does not prove the receiving drive understood it, or that anything moved.

### Position and speed: encoders

An **encoder** is a slotted disk on a shaft. A light or magnetic sensor counts the slots as they pass. Two sensors set slightly apart give two pulse trains, A and B. Which one leads tells the direction.

<figure class="ix-fig ix-anim" data-ix-anim>
<svg class="ix-svg" viewBox="0 0 640 220" role="img" aria-labelledby="f413t">
<title id="f413t">An encoder disk with slots spins past a sensor. Two square pulse trains, A and B, come out, with B slightly behind A. Counting pulses gives position; the order of A and B gives direction.</title>
<defs><clipPath id="f413c"><rect x="300" y="0" width="330" height="220"/></clipPath></defs>
<g class="ix-spin" style="animation-duration: 3s"><circle cx="130" cy="110" r="80" class="box"/><circle cx="130" cy="110" r="66" fill="none" stroke="var(--ix-ink)" stroke-width="14" stroke-dasharray="10.37 10.37"/><circle cx="130" cy="110" r="14" class="metal-dark"/></g>
<rect x="196" y="40" width="28" height="22" rx="4" class="box-teal"/><text x="236" y="56" class="t-xs">Sensor</text>
<g clip-path="url(#f413c)">
<path class="ln s-teal ix-wave" style="--ix-shift: -40px; animation-duration: .9s" stroke-width="2.5" d="M300 50L320 50L320 80L340 80L340 50L360 50L360 80L380 80L380 50L400 50L400 80L420 80L420 50L440 50L440 80L460 80L460 50L480 50L480 80L500 80L500 50L520 50L520 80L540 80L540 50L560 50L560 80L580 80L580 50L600 50L600 80L620 80L620 50L640 50L640 80L660 80L660 50L680 50L680 80L680 80"/>
<path class="ln s-amber ix-wave" style="--ix-shift: -40px; animation-duration: .9s" stroke-width="2.5" d="M300 160L310 160L310 130L330 130L330 160L350 160L350 130L370 130L370 160L390 160L390 130L410 130L410 160L430 160L430 130L450 130L450 160L470 160L470 130L490 130L490 160L510 160L510 130L530 130L530 160L550 160L550 130L570 130L570 160L590 160L590 130L610 130L610 160L630 160L630 130L650 130L650 160L670 160L670 130L680 130"/>
</g>
<text x="292" y="72" text-anchor="end" class="t-b t-teal">A</text><text x="292" y="152" text-anchor="end" class="t-b t-amber">B</text>
<text x="465" y="200" text-anchor="middle" class="t-xs">B a quarter-step behind A: the shaft turns forward</text>
</svg>
<figcaption><b>Figure 4.10 — An incremental encoder.</b> Count the edges for position; compare A and B for direction [11].</figcaption>
</figure>

Turning counts into speed is easy at high speed and surprisingly hard at low speed. If you count edges in a short fixed window, a slow shaft produces less than one edge per window. The reading then jumps between zero and a large step. Timing the gap *between* edges works much better when the shaft is slow.

<figure class="ix-fig" data-ix="encoder">
<p class="ix-title">Speed measurement explorer · 240 counts per turn, 10 ms window</p>
<div class="ix-grid ix-pair">
<div class="ix-readout"><span class="ix-k">Shaft speed</span><span class="ix-v" data-ix-rpm>1,500 rpm</span></div>
<div class="ix-readout"><span class="ix-k">Counts per window</span><span class="ix-v" data-ix-counts>60</span></div>
<div class="ix-readout" style="--ix-c: var(--ix-amber)"><span class="ix-k">Counting reads</span><span class="ix-v" data-ix-gate>1,500 rpm</span></div>
<div class="ix-readout" style="--ix-c: var(--ix-teal)"><span class="ix-k">Gap between edges</span><span class="ix-v" data-ix-interval>0.17 ms</span></div>
</div>
<p class="ix-status" data-ix-status style="--ix-c: var(--ix-teal)"><b>Counting works.</b> One count is 25 rpm, small next to 1,500 rpm.</p>
<div class="ix-controls ix-live" hidden>
<label>Shaft speed <input type="range" min="5" max="1500" step="5" value="1500" data-ix-slider aria-label="Shaft speed in revolutions per minute"> <output>1,500 rpm</output></label>
<button type="button" class="ix-btn" data-ix-preset="1500">1,500 rpm</button>
<button type="button" class="ix-btn" data-ix-preset="150">150 rpm</button>
<button type="button" class="ix-btn" data-ix-preset="15">15 rpm</button>
</div>
<figcaption><b>Figure 4.11 — Fast shafts suit counting; slow shafts suit timing.</b> Try 15 rpm: the counting method can only say 0 or 25 rpm. When the shaft stops there is no next edge, so a timing method needs a timeout.</figcaption>
</figure>

An incremental encoder only knows how far it moved since start-up, so after a restart the machine may need to find a reference point again. An **absolute encoder** reports its position directly. Neither can tell you whether a coupling further down the line is still intact.

### Vibration starts at the mounting

An **accelerometer** measures how fast a surface speeds up and slows down as it shakes. What it reports depends on how it is attached. Bolted to a solid housing, it follows the machine. Stuck to a thin fan guard, it also picks up the guard's own rattling.

<figure class="ix-fig ix-anim" data-ix-anim>
<div class="ix-cols ix-2">
<svg class="ix-svg" viewBox="0 0 320 225" role="img" aria-labelledby="f415a">
<title id="f415a">An accelerometer bolted to a solid housing shows a modest, regular signal.</title>
<defs><clipPath id="f415l"><rect x="20" y="115" width="280" height="110"/></clipPath></defs><rect x="40" y="40" width="200" height="56" rx="6" class="metal"/><rect x="128" y="22" width="26" height="18" rx="3" class="box-teal"/><text x="140" y="16" text-anchor="middle" class="t-xs">Sensor</text><text x="140" y="74" text-anchor="middle" class="t-s" style="fill: var(--ix-ink)">Solid housing</text><g clip-path="url(#f415l)"><path class="series s-teal ix-wave" style="--ix-shift: -40px; stroke-width: 2.25" d="M20 170.0L22 166.9L24 164.1L26 161.9L28 160.5L30 160.0L32 160.5L34 161.9L36 164.1L38 166.9L40 170.0L42 173.1L44 175.9L46 178.1L48 179.5L50 180.0L52 179.5L54 178.1L56 175.9L58 173.1L60 170.0L62 166.9L64 164.1L66 161.9L68 160.5L70 160.0L72 160.5L74 161.9L76 164.1L78 166.9L80 170.0L82 173.1L84 175.9L86 178.1L88 179.5L90 180.0L92 179.5L94 178.1L96 175.9L98 173.1L100 170.0L102 166.9L104 164.1L106 161.9L108 160.5L110 160.0L112 160.5L114 161.9L116 164.1L118 166.9L120 170.0L122 173.1L124 175.9L126 178.1L128 179.5L130 180.0L132 179.5L134 178.1L136 175.9L138 173.1L140 170.0L142 166.9L144 164.1L146 161.9L148 160.5L150 160.0L152 160.5L154 161.9L156 164.1L158 166.9L160 170.0L162 173.1L164 175.9L166 178.1L168 179.5L170 180.0L172 179.5L174 178.1L176 175.9L178 173.1L180 170.0L182 166.9L184 164.1L186 161.9L188 160.5L190 160.0L192 160.5L194 161.9L196 164.1L198 166.9L200 170.0L202 173.1L204 175.9L206 178.1L208 179.5L210 180.0L212 179.5L214 178.1L216 175.9L218 173.1L220 170.0L222 166.9L224 164.1L226 161.9L228 160.5L230 160.0L232 160.5L234 161.9L236 164.1L238 166.9L240 170.0L242 173.1L244 175.9L246 178.1L248 179.5L250 180.0L252 179.5L254 178.1L256 175.9L258 173.1L260 170.0L262 166.9L264 164.1L266 161.9L268 160.5L270 160.0L272 160.5L274 161.9L276 164.1L278 166.9L280 170.0L282 173.1L284 175.9L286 178.1L288 179.5L290 180.0L292 179.5L294 178.1L296 175.9L298 173.1L300 170.0L302 166.9L304 164.1L306 161.9L308 160.5L310 160.0L312 160.5L314 161.9L316 164.1L318 166.9L320 170.0L322 173.1L324 175.9L326 178.1L328 179.5L330 180.0L332 179.5L334 178.1L336 175.9L338 173.1L340 170.0"/></g>
</svg>
<svg class="ix-svg" viewBox="320 0 320 225" role="img" aria-labelledby="f415b">
<title id="f415b">The same accelerometer on a thin guard shows a much larger signal, because the guard vibrates on its own.</title>
<defs><clipPath id="f415r"><rect x="340" y="115" width="280" height="110"/></clipPath></defs><path d="M360 80Q460 60 560 80" fill="none" stroke="var(--ix-line)" stroke-width="3"/><rect x="448" y="52" width="26" height="18" rx="3" class="box-amber"/><text x="460" y="44" text-anchor="middle" class="t-xs">Sensor</text><text x="460" y="104" text-anchor="middle" class="t-s">Thin fan guard</text><g clip-path="url(#f415r)"><path class="series s-amber ix-wave" style="--ix-shift: -40px; stroke-width: 2.25" d="M340 161.4L342 150.1L344 149.4L346 154.6L348 157.2L350 152.4L352 143.2L354 138.2L356 144.1L358 160.3L360 178.6L362 189.9L364 190.6L366 185.4L368 182.8L370 187.6L372 196.8L374 201.8L376 195.9L378 179.7L380 161.4L382 150.1L384 149.4L386 154.6L388 157.2L390 152.4L392 143.2L394 138.2L396 144.1L398 160.3L400 178.6L402 189.9L404 190.6L406 185.4L408 182.8L410 187.6L412 196.8L414 201.8L416 195.9L418 179.7L420 161.4L422 150.1L424 149.4L426 154.6L428 157.2L430 152.4L432 143.2L434 138.2L436 144.1L438 160.3L440 178.6L442 189.9L444 190.6L446 185.4L448 182.8L450 187.6L452 196.8L454 201.8L456 195.9L458 179.7L460 161.4L462 150.1L464 149.4L466 154.6L468 157.2L470 152.4L472 143.2L474 138.2L476 144.1L478 160.3L480 178.6L482 189.9L484 190.6L486 185.4L488 182.8L490 187.6L492 196.8L494 201.8L496 195.9L498 179.7L500 161.4L502 150.1L504 149.4L506 154.6L508 157.2L510 152.4L512 143.2L514 138.2L516 144.1L518 160.3L520 178.6L522 189.9L524 190.6L526 185.4L528 182.8L530 187.6L532 196.8L534 201.8L536 195.9L538 179.7L540 161.4L542 150.1L544 149.4L546 154.6L548 157.2L550 152.4L552 143.2L554 138.2L556 144.1L558 160.3L560 178.6L562 189.9L564 190.6L566 185.4L568 182.8L570 187.6L572 196.8L574 201.8L576 195.9L578 179.7L580 161.4L582 150.1L584 149.4L586 154.6L588 157.2L590 152.4L592 143.2L594 138.2L596 144.1L598 160.3L600 178.6L602 189.9L604 190.6L606 185.4L608 182.8L610 187.6L612 196.8L614 201.8L616 195.9L618 179.7L620 161.4L622 150.1L624 149.4L626 154.6L628 157.2L630 152.4L632 143.2L634 138.2L636 144.1L638 160.3L640 178.6L642 189.9L644 190.6L646 185.4L648 182.8L650 187.6L652 196.8L654 201.8L656 195.9L658 179.7L660 161.4"/></g>
</svg>
</div>
<figcaption><b>Figure 4.12 — The mount is part of the measurement.</b> Same machine, same moment, very different signals. Brackets, glue and magnets all change what reaches the sensor [12][13].</figcaption>
</figure>

Alarms usually use **vibration velocity** (mm/s), but the sensor measures acceleration. Converting between them depends strongly on frequency. An acceleration that means 6.4 mm/s at a slow 25 Hz shake means only 0.16 mm/s at a fast 1,000 Hz buzz. So a velocity value only makes sense together with the range of frequencies it includes.

### Sampling, and frequencies that never happened

Firmware does not see a continuous signal. It sees samples, taken at regular instants. If the signal changes too fast between samples, the samples can trace out a slower wave that was never there. This is **aliasing**.

<figure class="ix-fig" data-ix="alias">
<p class="ix-title">Sampling explorer · 10 ms of a vibration signal</p>
<svg class="ix-svg" viewBox="0 0 600 210" role="img" aria-labelledby="f417t">
<title id="f417t">A fast 900 hertz wave sampled 1,000 times per second. The sample points line up exactly with a slow 100 hertz wave, drawn dashed, so the samples cannot tell the two apart.</title>
<path d="M40 100H580" class="grid"/><path d="M40 190H580M40 190V20" class="axis"/>
<text x="580" y="206" text-anchor="end" class="t-xs">10 ms</text><text x="40" y="206" class="t-xs">0</text>
<polyline data-ix-true points="40.0,30.0 41.8,31.2 43.6,34.9 45.4,40.9 47.2,49.0 49.0,58.9 50.8,70.2 52.6,82.6 54.4,95.6 56.2,108.8 58.0,121.6 59.8,133.7 61.6,144.6 63.4,153.9 65.2,161.3 67.0,166.6 68.8,169.4 70.6,169.9 72.4,167.8 74.2,163.3 76.0,156.6 77.8,147.9 79.6,137.5 81.4,125.8 83.2,113.1 85.0,100.0 86.8,86.9 88.6,74.2 90.4,62.5 92.2,52.1 94.0,43.4 95.8,36.7 97.6,32.2 99.4,30.1 101.2,30.6 103.0,33.4 104.8,38.7 106.6,46.1 108.4,55.4 110.2,66.3 112.0,78.4 113.8,91.2 115.6,104.4 117.4,117.4 119.2,129.8 121.0,141.1 122.8,151.0 124.6,159.1 126.4,165.1 128.2,168.8 130.0,170.0 131.8,168.8 133.6,165.1 135.4,159.1 137.2,151.0 139.0,141.1 140.8,129.8 142.6,117.4 144.4,104.4 146.2,91.2 148.0,78.4 149.8,66.3 151.6,55.4 153.4,46.1 155.2,38.7 157.0,33.4 158.8,30.6 160.6,30.1 162.4,32.2 164.2,36.7 166.0,43.4 167.8,52.1 169.6,62.5 171.4,74.2 173.2,86.9 175.0,100.0 176.8,113.1 178.6,125.8 180.4,137.5 182.2,147.9 184.0,156.6 185.8,163.3 187.6,167.8 189.4,169.9 191.2,169.4 193.0,166.6 194.8,161.3 196.6,153.9 198.4,144.6 200.2,133.7 202.0,121.6 203.8,108.8 205.6,95.6 207.4,82.6 209.2,70.2 211.0,58.9 212.8,49.0 214.6,40.9 216.4,34.9 218.2,31.2 220.0,30.0 221.8,31.2 223.6,34.9 225.4,40.9 227.2,49.0 229.0,58.9 230.8,70.2 232.6,82.6 234.4,95.6 236.2,108.8 238.0,121.6 239.8,133.7 241.6,144.6 243.4,153.9 245.2,161.3 247.0,166.6 248.8,169.4 250.6,169.9 252.4,167.8 254.2,163.3 256.0,156.6 257.8,147.9 259.6,137.5 261.4,125.8 263.2,113.1 265.0,100.0 266.8,86.9 268.6,74.2 270.4,62.5 272.2,52.1 274.0,43.4 275.8,36.7 277.6,32.2 279.4,30.1 281.2,30.6 283.0,33.4 284.8,38.7 286.6,46.1 288.4,55.4 290.2,66.3 292.0,78.4 293.8,91.2 295.6,104.4 297.4,117.4 299.2,129.8 301.0,141.1 302.8,151.0 304.6,159.1 306.4,165.1 308.2,168.8 310.0,170.0 311.8,168.8 313.6,165.1 315.4,159.1 317.2,151.0 319.0,141.1 320.8,129.8 322.6,117.4 324.4,104.4 326.2,91.2 328.0,78.4 329.8,66.3 331.6,55.4 333.4,46.1 335.2,38.7 337.0,33.4 338.8,30.6 340.6,30.1 342.4,32.2 344.2,36.7 346.0,43.4 347.8,52.1 349.6,62.5 351.4,74.2 353.2,86.9 355.0,100.0 356.8,113.1 358.6,125.8 360.4,137.5 362.2,147.9 364.0,156.6 365.8,163.3 367.6,167.8 369.4,169.9 371.2,169.4 373.0,166.6 374.8,161.3 376.6,153.9 378.4,144.6 380.2,133.7 382.0,121.6 383.8,108.8 385.6,95.6 387.4,82.6 389.2,70.2 391.0,58.9 392.8,49.0 394.6,40.9 396.4,34.9 398.2,31.2 400.0,30.0 401.8,31.2 403.6,34.9 405.4,40.9 407.2,49.0 409.0,58.9 410.8,70.2 412.6,82.6 414.4,95.6 416.2,108.8 418.0,121.6 419.8,133.7 421.6,144.6 423.4,153.9 425.2,161.3 427.0,166.6 428.8,169.4 430.6,169.9 432.4,167.8 434.2,163.3 436.0,156.6 437.8,147.9 439.6,137.5 441.4,125.8 443.2,113.1 445.0,100.0 446.8,86.9 448.6,74.2 450.4,62.5 452.2,52.1 454.0,43.4 455.8,36.7 457.6,32.2 459.4,30.1 461.2,30.6 463.0,33.4 464.8,38.7 466.6,46.1 468.4,55.4 470.2,66.3 472.0,78.4 473.8,91.2 475.6,104.4 477.4,117.4 479.2,129.8 481.0,141.1 482.8,151.0 484.6,159.1 486.4,165.1 488.2,168.8 490.0,170.0 491.8,168.8 493.6,165.1 495.4,159.1 497.2,151.0 499.0,141.1 500.8,129.8 502.6,117.4 504.4,104.4 506.2,91.2 508.0,78.4 509.8,66.3 511.6,55.4 513.4,46.1 515.2,38.7 517.0,33.4 518.8,30.6 520.6,30.1 522.4,32.2 524.2,36.7 526.0,43.4 527.8,52.1 529.6,62.5 531.4,74.2 533.2,86.9 535.0,100.0 536.8,113.1 538.6,125.8 540.4,137.5 542.2,147.9 544.0,156.6 545.8,163.3 547.6,167.8 549.4,169.9 551.2,169.4 553.0,166.6 554.8,161.3 556.6,153.9 558.4,144.6 560.2,133.7 562.0,121.6 563.8,108.8 565.6,95.6 567.4,82.6 569.2,70.2 571.0,58.9 572.8,49.0 574.6,40.9 576.4,34.9 578.2,31.2 580.0,30.0" class="series s-teal" style="stroke-width: 1.25; stroke-opacity: .7"/>
<polyline data-ix-alias points="40.0,30.0 41.8,30.0 43.6,30.1 45.4,30.1 47.2,30.2 49.0,30.4 50.8,30.6 52.6,30.8 54.4,31.0 56.2,31.2 58.0,31.5 59.8,31.8 61.6,32.2 63.4,32.6 65.2,33.0 67.0,33.4 68.8,33.9 70.6,34.4 72.4,34.9 74.2,35.5 76.0,36.1 77.8,36.7 79.6,37.3 81.4,38.0 83.2,38.7 85.0,39.4 86.8,40.1 88.6,40.9 90.4,41.7 92.2,42.5 94.0,43.4 95.8,44.2 97.6,45.1 99.4,46.1 101.2,47.0 103.0,48.0 104.8,49.0 106.6,50.0 108.4,51.0 110.2,52.1 112.0,53.2 113.8,54.3 115.6,55.4 117.4,56.5 119.2,57.7 121.0,58.9 122.8,60.1 124.6,61.3 126.4,62.5 128.2,63.7 130.0,65.0 131.8,66.3 133.6,67.6 135.4,68.9 137.2,70.2 139.0,71.5 140.8,72.9 142.6,74.2 144.4,75.6 146.2,77.0 148.0,78.4 149.8,79.8 151.6,81.2 153.4,82.6 155.2,84.0 157.0,85.4 158.8,86.9 160.6,88.3 162.4,89.8 164.2,91.2 166.0,92.7 167.8,94.1 169.6,95.6 171.4,97.1 173.2,98.5 175.0,100.0 176.8,101.5 178.6,102.9 180.4,104.4 182.2,105.9 184.0,107.3 185.8,108.8 187.6,110.2 189.4,111.7 191.2,113.1 193.0,114.6 194.8,116.0 196.6,117.4 198.4,118.8 200.2,120.2 202.0,121.6 203.8,123.0 205.6,124.4 207.4,125.8 209.2,127.1 211.0,128.5 212.8,129.8 214.6,131.1 216.4,132.4 218.2,133.7 220.0,135.0 221.8,136.3 223.6,137.5 225.4,138.7 227.2,139.9 229.0,141.1 230.8,142.3 232.6,143.5 234.4,144.6 236.2,145.7 238.0,146.8 239.8,147.9 241.6,149.0 243.4,150.0 245.2,151.0 247.0,152.0 248.8,153.0 250.6,153.9 252.4,154.9 254.2,155.8 256.0,156.6 257.8,157.5 259.6,158.3 261.4,159.1 263.2,159.9 265.0,160.6 266.8,161.3 268.6,162.0 270.4,162.7 272.2,163.3 274.0,163.9 275.8,164.5 277.6,165.1 279.4,165.6 281.2,166.1 283.0,166.6 284.8,167.0 286.6,167.4 288.4,167.8 290.2,168.2 292.0,168.5 293.8,168.8 295.6,169.0 297.4,169.2 299.2,169.4 301.0,169.6 302.8,169.8 304.6,169.9 306.4,169.9 308.2,170.0 310.0,170.0 311.8,170.0 313.6,169.9 315.4,169.9 317.2,169.8 319.0,169.6 320.8,169.4 322.6,169.2 324.4,169.0 326.2,168.8 328.0,168.5 329.8,168.2 331.6,167.8 333.4,167.4 335.2,167.0 337.0,166.6 338.8,166.1 340.6,165.6 342.4,165.1 344.2,164.5 346.0,163.9 347.8,163.3 349.6,162.7 351.4,162.0 353.2,161.3 355.0,160.6 356.8,159.9 358.6,159.1 360.4,158.3 362.2,157.5 364.0,156.6 365.8,155.8 367.6,154.9 369.4,153.9 371.2,153.0 373.0,152.0 374.8,151.0 376.6,150.0 378.4,149.0 380.2,147.9 382.0,146.8 383.8,145.7 385.6,144.6 387.4,143.5 389.2,142.3 391.0,141.1 392.8,139.9 394.6,138.7 396.4,137.5 398.2,136.3 400.0,135.0 401.8,133.7 403.6,132.4 405.4,131.1 407.2,129.8 409.0,128.5 410.8,127.1 412.6,125.8 414.4,124.4 416.2,123.0 418.0,121.6 419.8,120.2 421.6,118.8 423.4,117.4 425.2,116.0 427.0,114.6 428.8,113.1 430.6,111.7 432.4,110.2 434.2,108.8 436.0,107.3 437.8,105.9 439.6,104.4 441.4,102.9 443.2,101.5 445.0,100.0 446.8,98.5 448.6,97.1 450.4,95.6 452.2,94.1 454.0,92.7 455.8,91.2 457.6,89.8 459.4,88.3 461.2,86.9 463.0,85.4 464.8,84.0 466.6,82.6 468.4,81.2 470.2,79.8 472.0,78.4 473.8,77.0 475.6,75.6 477.4,74.2 479.2,72.9 481.0,71.5 482.8,70.2 484.6,68.9 486.4,67.6 488.2,66.3 490.0,65.0 491.8,63.7 493.6,62.5 495.4,61.3 497.2,60.1 499.0,58.9 500.8,57.7 502.6,56.5 504.4,55.4 506.2,54.3 508.0,53.2 509.8,52.1 511.6,51.0 513.4,50.0 515.2,49.0 517.0,48.0 518.8,47.0 520.6,46.1 522.4,45.1 524.2,44.2 526.0,43.4 527.8,42.5 529.6,41.7 531.4,40.9 533.2,40.1 535.0,39.4 536.8,38.7 538.6,38.0 540.4,37.3 542.2,36.7 544.0,36.1 545.8,35.5 547.6,34.9 549.4,34.4 551.2,33.9 553.0,33.4 554.8,33.0 556.6,32.6 558.4,32.2 560.2,31.8 562.0,31.5 563.8,31.2 565.6,31.0 567.4,30.8 569.2,30.6 571.0,30.4 572.8,30.2 574.6,30.1 576.4,30.1 578.2,30.0 580.0,30.0" class="series s-amber" stroke-dasharray="8 6"/>
<g data-ix-dots fill="var(--ix-ink)"><circle cx="40.0" cy="30.0" r="5"/><circle cx="94.0" cy="43.4" r="5"/><circle cx="148.0" cy="78.4" r="5"/><circle cx="202.0" cy="121.6" r="5"/><circle cx="256.0" cy="156.6" r="5"/><circle cx="310.0" cy="170.0" r="5"/><circle cx="364.0" cy="156.6" r="5"/><circle cx="418.0" cy="121.6" r="5"/><circle cx="472.0" cy="78.4" r="5"/><circle cx="526.0" cy="43.4" r="5"/><circle cx="580.0" cy="30.0" r="5"/></g>
</svg>
<ul class="ix-legend"><li style="--ix-c: var(--ix-teal)">Real signal</li><li style="--ix-c: var(--ix-ink)">Samples</li><li class="ix-dash" style="--ix-c: var(--ix-amber)">What the samples suggest</li></ul>
<div class="ix-grid ix-3 ix-pair" style="margin-top: .75rem">
<div class="ix-readout"><span class="ix-k">Real signal</span><span class="ix-v" data-ix-f>900 Hz</span></div>
<div class="ix-readout"><span class="ix-k">Sample rate</span><span class="ix-v" data-ix-rate>1,000 /s</span></div>
<div class="ix-readout" style="--ix-c: var(--ix-amber)"><span class="ix-k">Appears as</span><span class="ix-v" data-ix-fa>100 Hz</span></div>
</div>
<p class="ix-status" data-ix-status style="--ix-c: var(--ix-amber)"><b>Aliased.</b> The 900 Hz signal gives exactly the same samples as a 100 Hz signal. Nothing done later can tell them apart.</p>
<div class="ix-controls ix-live" hidden>
<label>Signal <input type="range" min="50" max="6000" step="50" value="900" data-ix-slider aria-label="Real signal frequency in hertz"> <output>900 Hz</output></label>
<button type="button" class="ix-btn" data-ix-fs="1000" aria-pressed="true">1,000 samples/s</button>
<button type="button" class="ix-btn" data-ix-fs="6400" aria-pressed="false">6,400 samples/s</button>
</div>
<figcaption><b>Figure 4.13 — A frequency that never occurred.</b> Switch to 6,400 samples/s and the 900 Hz signal is captured faithfully. Then slide to 5,500 Hz: it folds back to 900 Hz and impersonates the real thing.</figcaption>
</figure>

Once the samples are taken, no clever software can undo aliasing. The fix must come *before* sampling: a filter that removes the frequencies the sample rate cannot handle [14]. Some digital sensors include filtering inside the chip [15]. Others can still alias, so check the datasheet. Lowering the rate later in firmware is another sampling step, and it needs its own filter.

### Reading a spectrum

A **spectrum** (from an FFT) splits vibration into the frequencies it contains. Suppose there is a peak at 50 Hz. A 1,500 rpm motor turns 25 times a second, so 50 Hz could be twice the shaft speed. It could also be electrical interference from the 50 Hz supply, or a nearby machine.

A simple test helps: change the speed and see which peaks move.

<figure class="ix-fig">
<div class="ix-cols ix-2">
<svg class="ix-svg" viewBox="0 0 320 210" role="img" aria-labelledby="f419a">
<title id="f419a">At 1,500 rpm there is one peak at 50 hertz.</title>
<text x="160" y="22" text-anchor="middle" class="t-b">At 1,500 rpm</text><path d="M30 180H290M30 180V40" class="axis"/>
<path d="M30 176H110L120 170L130 176H186L190 60L194 176H290" class="series s-teal" stroke-width="2"/>
<text x="190" y="52" text-anchor="middle" class="t-xs">50 Hz</text><text x="120" y="162" text-anchor="middle" class="t-xs">25 Hz</text>
<text x="290" y="200" text-anchor="end" class="t-xs">Frequency</text>
</svg>
<svg class="ix-svg" viewBox="320 0 320 210" role="img" aria-labelledby="f419b">
<title id="f419b">At 1,440 rpm one peak has moved to 48 hertz with the shaft, and a smaller one has stayed at 50 hertz.</title>
<text x="480" y="22" text-anchor="middle" class="t-b">At 1,440 rpm</text><path d="M350 180H610M350 180V40" class="axis"/>
<path d="M350 176H426L435 170L444 176H496L500 80L504 176H508L512 130L516 176H610" class="series s-teal" stroke-width="2"/>
<text x="490" y="72" text-anchor="end" class="t-xs t-teal">48 Hz · moved</text><text x="520" y="122" class="t-xs t-amber">50 Hz · stayed</text>
<text x="610" y="200" text-anchor="end" class="t-xs">Frequency</text>
</svg>
</div>
<figcaption><b>Figure 4.14 — Peaks that follow the shaft move with speed; peaks from fixed sources do not.</b> Here both were hiding in one peak. Illustrative spectra.</figcaption>
</figure>

A spectrum also depends on how long the recording is and how it was processed. Longer recordings separate nearby frequencies better [16]. The processing changes the picture too, so store its settings with the result [17]. And remember that a single overall number can hide a short, sharp impact. A vibration limit copied from another machine is only an assumption until it is checked [18].

### Choose the instrument by the physical question

<figure class="ix-fig">
<div class="ix-grid ix-3">
<div class="ix-node ix-plain ix-left"><b>Is cooling water flowing?</b><span>Flowmeter, not a pressure gauge: a pressurized pipe can have no flow.</span></div>
<div class="ix-node ix-plain ix-left"><b>How much is on the belt?</b><span>Belt scale: load cells plus belt speed. Check for build-up.</span></div>
<div class="ix-node ix-plain ix-left"><b>Is the part the right way round?</b><span>Proximity sensors detect presence; a camera can check orientation.</span></div>
<div class="ix-node ix-plain ix-left"><b>Is the motor current changing?</b><span>Current transformer, Hall sensor or drive value: each sees a different boundary.</span></div>
<div class="ix-node ix-plain ix-left"><b>Is the oil degrading?</b><span>Particle, water or dielectric sensors each follow a different property.</span></div>
<div class="ix-node ix-plain ix-left"><b>Is an air leak growing?</b><span>Ultrasonic sensing, checked against neighboring noise.</span></div>
</div>
<figcaption><b>Figure 4.15 — Start from the question, then pick the physics that answers it.</b></figcaption>
</figure>

One warning about corroboration. A drive calculates torque from motor data stored inside it, so wrong data gives wrong torque [19]. Two values that come from the same drive model will agree with each other even when both are wrong. **Agreement only counts as confirmation when the measurement paths are independent.**

## Embedded Systems: Where Timing Lives

### Microcontrollers and processors

A **microcontroller** is a small computer with timers, converters and input pins built in. It is good at doing simple things at exactly the right moment. A **processor** running a full operating system is good at storage, screens and networking, but cannot promise the same exact timing. Many devices use both: the microcontroller samples and checks, the processor stores and uploads. **Sampling must never wait for a network request.**

### Hardware keeps time; software follows

For our vibration channel, a hardware **timer** triggers each sample. A **DMA** controller (direct memory access) copies the samples into memory without the processor's help. When a block is full, it raises a signal and starts filling a second block. Software processes the full block while the next one fills.

<figure class="ix-fig ix-anim" data-ix-anim>
<svg class="ix-svg ix-compact" viewBox="0 0 340 120" role="img" aria-labelledby="f422t">
<title id="f422t">Two memory blocks take turns. While hardware fills one with samples, software processes the other, and finishes before the first is full.</title>
<text x="10" y="37" class="t-b">Block A</text><rect x="82" y="16" width="238" height="34" rx="6" class="box"/><g><rect x="82" y="16" width="238" height="34" rx="6" class="f-teal ix-buf-fill" style="--s: .6; fill-opacity: .4"/><rect x="82" y="16" width="238" height="34" rx="6" class="f-violet ix-buf-drain" style="--s: 0; fill-opacity: .45"/><text x="201" y="38" text-anchor="middle" class="t-s ix-buf-filling" style="--o: 1; fill: var(--ix-ink)">Filling with samples</text><text x="201" y="38" text-anchor="middle" class="t-s ix-buf-working" style="--o: 0; fill: var(--ix-ink)">Software is processing</text></g><text x="10" y="89" class="t-b">Block B</text><rect x="82" y="68" width="238" height="34" rx="6" class="box"/><g class="ix-buf-b"><rect x="82" y="68" width="238" height="34" rx="6" class="f-teal ix-buf-fill" style="--s: 0; fill-opacity: .4"/><rect x="82" y="68" width="238" height="34" rx="6" class="f-violet ix-buf-drain" style="--s: .45; fill-opacity: .45"/><text x="201" y="90" text-anchor="middle" class="t-s ix-buf-filling" style="--o: 0; fill: var(--ix-ink)">Filling with samples</text><text x="201" y="90" text-anchor="middle" class="t-s ix-buf-working" style="--o: 1; fill: var(--ix-ink)">Software is processing</text></g>
</svg>
<ul class="ix-legend"><li style="--ix-c: var(--ix-teal)">Hardware fills</li><li style="--ix-c: var(--ix-violet)">Software empties</li></ul>
<figcaption><b>Figure 4.16 — Double buffering.</b> The software has until block B fills to finish with block A. Miss that deadline and samples are overwritten [20].</figcaption>
</figure>

That deadline is what matters, not the average load. A processor that is idle most of the time can still lose data if one slow storage write blocks it at the wrong moment.

### Two clocks, one timeline

Many digital sensors collect samples in their own small memory (a **FIFO**) and hand them over in batches. Now there are two clocks: the sensor's sample clock and the host's clock. If the host stamps every sample in a batch with the time it *read* them, the even spacing disappears.

<figure class="ix-fig">
<svg class="ix-svg" viewBox="0 0 640 190" role="img" aria-labelledby="f423t">
<title id="f423t">Top row: samples evenly spaced in time, as the sensor took them. Bottom row: the same samples all stamped with the moment the host read the batch, piled up at a few instants with gaps between.</title>
<text x="20" y="50" class="t-b">As sampled</text><text x="20" y="68" class="t-xs">Sensor clock</text>
<path d="M150 56H620" class="axis"/>
<g class="f-teal"><circle cx="160" cy="56" r="5"/><circle cx="190" cy="56" r="5"/><circle cx="220" cy="56" r="5"/><circle cx="250" cy="56" r="5"/><circle cx="280" cy="56" r="5"/><circle cx="310" cy="56" r="5"/><circle cx="340" cy="56" r="5"/><circle cx="370" cy="56" r="5"/><circle cx="400" cy="56" r="5"/><circle cx="430" cy="56" r="5"/><circle cx="460" cy="56" r="5"/><circle cx="490" cy="56" r="5"/><circle cx="520" cy="56" r="5"/><circle cx="550" cy="56" r="5"/><circle cx="580" cy="56" r="5"/><circle cx="610" cy="56" r="5"/></g>
<text x="20" y="140" class="t-b">As read</text><text x="20" y="158" class="t-xs">Host clock</text>
<path d="M150 146H620" class="axis"/>
<g class="f-amber"><circle cx="370" cy="146" r="5"/><circle cx="370" cy="134" r="5"/><circle cx="370" cy="122" r="5"/><circle cx="370" cy="110" r="5"/><circle cx="370" cy="98" r="5"/><circle cx="370" cy="86" r="5"/><circle cx="610" cy="146" r="5"/><circle cx="610" cy="134" r="5"/><circle cx="610" cy="122" r="5"/><circle cx="610" cy="110" r="5"/><circle cx="610" cy="98" r="5"/><circle cx="610" cy="86" r="5"/></g>
<text x="370" y="176" text-anchor="middle" class="t-xs">batch read</text><text x="604" y="176" text-anchor="end" class="t-xs">batch read</text>
</svg>
<figcaption><b>Figure 4.17 — Stamping samples with the read time destroys their spacing.</b> Keep the sensor's timebase, a sequence number and overflow flags with every block [15].</figcaption>
</figure>

Clocks also drift apart. Left uncorrected, a small drift adds up over minutes, enough to place an impact in the wrong machine cycle.

### When storage stalls

Our three-axis vibration recording produces a steady stream of data. If storage briefly stops accepting writes, that data must wait in a queue. When storage resumes, the queue drains—but acquisition never pauses, so draining takes longer than the stall itself.

<figure class="ix-fig" data-ix="stall">
<p class="ix-title">Storage stall explorer · vibration data waiting in a 128 kB queue</p>
<div class="ix-grid ix-3 ix-pair">
<div class="ix-readout"><span class="ix-k">Data waiting</span><span class="ix-v" data-ix-backlog>76.8 kB</span></div>
<div class="ix-readout"><span class="ix-k">Time to catch up</span><span class="ix-v" data-ix-recovery>4.0 s</span></div>
<div class="ix-readout" style="--ix-c: var(--ix-teal)"><span class="ix-k">Data lost</span><span class="ix-v" data-ix-lost>0.0 kB</span></div>
</div>
<div class="ix-track"><p>Queue used</p><div class="ix-gauge" style="height: 1.4rem"><i data-ix-gauge style="--w: 60%; --ix-c: var(--ix-teal)"></i></div><div class="ix-scale"><span>Empty</span><span>Full</span></div></div>
<p class="ix-status" data-ix-status style="--ix-c: var(--ix-teal)"><b>Nothing lost, yet.</b> The queue holds the backlog and needs 4.0 s to drain. Another stall in that time could still overflow it.</p>
<div class="ix-controls ix-live" hidden>
<label>Storage stall <input type="range" min="0" max="5" step="0.1" value="2" data-ix-slider aria-label="Storage stall in seconds"> <output>2.0 s</output></label>
</div>
<figcaption><b>Figure 4.18 — A two-second stall costs four seconds of recovery.</b> Push the stall past about three seconds and samples are lost. Illustrative sizes.</figcaption>
</figure>

Make the queue visible: how full it is, whether it overflowed, and what the device does when it does. A window with missing samples should be marked incomplete, not analyzed as if it were whole.

### Watchdogs and restarts

A **watchdog** is a timer that resets the device if the software stops showing signs of progress [21]. Choose the progress that matters. A networking task can stay healthy while acquisition has quietly stopped.

Restarts need care too. A short power dip can reset the processor while the sensor stays powered, still holding old samples and old settings.

<figure class="ix-fig ix-anim" data-ix-anim>
<ol class="ix-stack ix-tight ix-narrow ix-seq" style="--ix-dur: 7s">
<li class="ix-node ix-red"><b>Power dips</b><span>Processor resets; sensor may not</span></li>
<li class="ix-node ix-amber"><b>Check the sensor</b><span>Identity, settings, clock</span></li>
<li class="ix-node ix-amber"><b>Discard old data</b><span>Drop stale samples and half-filled windows</span></li>
<li class="ix-node ix-teal"><b>Start a new session</b><span>New boot identity, fresh sequence numbers</span></li>
<li class="ix-node ix-violet"><b>Then report</b><span>Only fresh, complete observations</span></li>
</ol>
<figcaption><b>Figure 4.19 — A safe restart.</b> Record why the device reset, and test the behavior with repeated interruptions. Many chips can report the cause of the last reset [22].</figcaption>
</figure>

### Out of the lab, into the plant

A prototype that works on the bench meets a harsher world on the machine. A sealed box cannot shed its own heat. Water and dust find the cable entries. Vibration loosens connectors and mounts. Drives create electrical noise that exposes weak grounding. Standards cover programmable controllers, electrical noise, enclosures and environmental testing; explosive atmospheres need their own assessment [23][24][25][26].

## Actuators: From Accepted Command to Physical Result

An **actuator** uses energy to change the physical process. A contactor switches a motor on. A drive changes its speed. A cylinder pushes a gate. A valve lets more or less fluid through. Sensors ask "what is happening?" Actuators make something happen, and every one of them has a gap between being told and doing.

Suppose operations asks the feeder to send less material. The controller accepts the request and lowers the speed reference. The feeder shaft slows within seconds. The material already on the conveyor, however, keeps arriving at the discharge for another half-minute.

<figure class="ix-fig ix-anim" data-ix-anim>
<ol class="ix-row ix-seq" style="--ix-dur: 7s">
<li class="ix-node ix-violet"><b>Request accepted</b><small>Milliseconds</small></li>
<li class="ix-node"><b>Drive changes torque</b><small>Milliseconds</small></li>
<li class="ix-node ix-amber"><b>Feeder shaft slows</b><small>Seconds</small></li>
<li class="ix-node ix-amber"><b>Less material enters</b><small>Seconds</small></li>
<li class="ix-node ix-teal"><b>Discharge changes</b><small>About 30 s later</small></li>
</ol>
<figcaption><b>Figure 4.20 — One action, five moments.</b> "Did it work?" has a different answer at each step.</figcaption>
</figure>

### Motors: switch or steer

The simplest actuator is a **contactor**, a heavy-duty switch. A small control current pulls metal contacts together, and the motor gets full power. It knows two states: on and off. Contacts can weld together or fail to close, so a second set of contacts usually reports back what the first set did. That confirms the switch, not the motor: a tripped breaker or a broken belt can still leave the load standing.

A **variable-speed drive** can steer the motor as well as switch it. It turns the mains supply into a steady voltage, then cuts that voltage into fast pulses that act on the motor like a new wave. Change the wave, and the motor changes speed [27].

<figure class="ix-fig ix-anim" data-ix-anim>
<div class="ix-cols">
<svg class="ix-svg" viewBox="0 0 200 160" role="img" aria-labelledby="f4d1">
<title id="f4d1">The mains supply: a smooth wave at a fixed frequency.</title>
<defs><clipPath id="f4d1c"><rect x="10" y="25" width="180" height="100"/></clipPath></defs><text x="100" y="16" text-anchor="middle" class="t-b">1 · Mains in</text><path d="M10 75H190" class="grid"/><g clip-path="url(#f4d1c)"><path d="M0 75.0L4 64.5L8 55.0L12 47.5L16 42.7L20 41.0L24 42.7L28 47.5L32 55.0L36 64.5L40 75.0L44 85.5L48 95.0L52 102.5L56 107.3L60 109.0L64 107.3L68 102.5L72 95.0L76 85.5L80 75.0L84 64.5L88 55.0L92 47.5L96 42.7L100 41.0L104 42.7L108 47.5L112 55.0L116 64.5L120 75.0L124 85.5L128 95.0L132 102.5L136 107.3L140 109.0L144 107.3L148 102.5L152 95.0L156 85.5L160 75.0L164 64.5L168 55.0L172 47.5L176 42.7L180 41.0L184 42.7L188 47.5L192 55.0L196 64.5L200 75.0L204 85.5L208 95.0L212 102.5L216 107.3L220 109.0L224 107.3L228 102.5L232 95.0L236 85.5L240 75.0L244 64.5L248 55.0L252 47.5L256 42.7L260 41.0L264 42.7L268 47.5L272 55.0L276 64.5L280 75.0" class="series ix-wave" style="stroke: var(--ix-line); --ix-shift: -80px; animation-duration: 2.4s; stroke-width: 2"/></g><text x="100" y="146" text-anchor="middle" class="t-s">Fixed 50 Hz wave</text>
</svg>
<svg class="ix-svg" viewBox="0 0 200 160" role="img" aria-labelledby="f4d2">
<title id="f4d2">Inside the drive the wave is turned into a steady voltage.</title>
<defs><clipPath id="f4d2c"><rect x="10" y="25" width="180" height="100"/></clipPath></defs><text x="100" y="16" text-anchor="middle" class="t-b">2 · Made steady</text><path d="M10 75H190" class="grid"/><g clip-path="url(#f4d2c)"><path d="M10 45H190" class="series s-amber" style="stroke-width: 2.5"/></g><text x="100" y="146" text-anchor="middle" class="t-s">Steady stored voltage</text>
</svg>
<svg class="ix-svg" viewBox="0 0 200 160" role="img" aria-labelledby="f4d3">
<title id="f4d3">The drive switches the steady voltage on and off in fast pulses. Their changing width acts on the motor like a new wave of adjustable frequency.</title>
<defs><clipPath id="f4d3c"><rect x="10" y="25" width="180" height="100"/></clipPath></defs><text x="100" y="16" text-anchor="middle" class="t-b">3 · Pulses out</text><path d="M10 75H190" class="grid"/><g clip-path="url(#f4d3c)"><path d="M0 75H3.3V35H6.7V75H10.8V35H19.2V75H20.8V35H29.2V75H33.3V35H36.7V75H43.3V115H46.7V75H50.8V115H59.2V75H60.8V115H69.2V75H73.3V115H76.7V75H83.3V35H86.7V75H90.8V35H99.2V75H100.8V35H109.2V75H113.3V35H116.7V75H123.3V115H126.7V75H130.8V115H139.2V75H140.8V115H149.2V75H153.3V115H156.7V75H163.3V35H166.7V75H170.8V35H179.2V75H180.8V35H189.2V75H193.3V35H196.7V75H203.3V115H206.7V75H210.8V115H219.2V75H220.8V115H229.2V75H233.3V115H236.7V75H243.3V35H246.7V75H250.8V35H259.2V75H260.8V35H269.2V75H280" class="series s-teal ix-wave" style="--ix-shift: -80px; animation-duration: 2.4s; stroke-width: 2"/><path d="M0 75.0L4 67.0L8 59.7L12 54.0L16 50.3L20 49.0L24 50.3L28 54.0L32 59.7L36 67.0L40 75.0L44 83.0L48 90.3L52 96.0L56 99.7L60 101.0L64 99.7L68 96.0L72 90.3L76 83.0L80 75.0L84 67.0L88 59.7L92 54.0L96 50.3L100 49.0L104 50.3L108 54.0L112 59.7L116 67.0L120 75.0L124 83.0L128 90.3L132 96.0L136 99.7L140 101.0L144 99.7L148 96.0L152 90.3L156 83.0L160 75.0L164 67.0L168 59.7L172 54.0L176 50.3L180 49.0L184 50.3L188 54.0L192 59.7L196 67.0L200 75.0L204 83.0L208 90.3L212 96.0L216 99.7L220 101.0L224 99.7L228 96.0L232 90.3L236 83.0L240 75.0L244 67.0L248 59.7L252 54.0L256 50.3L260 49.0L264 50.3L268 54.0L272 59.7L276 67.0L280 75.0" class="ln ln-dash s-violet ix-wave" style="--ix-shift: -80px; animation-duration: 2.4s"/></g><text x="100" y="146" text-anchor="middle" class="t-s">Acts like a new, adjustable wave</text>
</svg>
</div>
<figcaption><b>Figure 4.21 — Inside a variable-speed drive.</b> Wider pulses push harder. By reshaping the pulses, the drive sets the speed and effort of the motor. The same fast switching is a source of the electrical noise that nearby sensors must survive.</figcaption>
</figure>

The drive also has limits of its own. When it reaches its current or temperature limit, it protects itself by giving less effort than it was asked for. From outside, that looks like a weak motor. This is exactly the first question we have about Drive 2, and the drive's own status can answer it.

When position matters, as in a robot arm, a **servo** adds a position sensor and corrects itself continuously. It is only as good as the place where it measures. A sensor on the motor shaft cannot see a loose coupling behind it.

### Cylinders: fast, simple and easy to misread

A **pneumatic cylinder** uses compressed air to push a piston. A small electric valve decides which side gets the air. It is cheap, quick and strong enough for gates, clamps and pushers. Its sensor often sits on the cylinder itself, and that is where the trap lies.

<figure class="ix-fig ix-anim" data-ix-anim>
<div class="ix-cols ix-2">
<svg class="ix-svg" viewBox="0 0 320 190" role="img" aria-labelledby="f4c1">
<title id="f4c1">Air pushes the piston out. The rod carries the gate to its closed position.</title>
<text x="160" y="18" text-anchor="middle" class="t-b">Linkage intact</text><rect x="20" y="60" width="130" height="50" rx="4" class="box"/><path d="M32 34V56" class="ln s-teal" stroke-width="2.5"/><path d="M32 60 27 51H37Z" class="f-teal"/><text x="42" y="44" class="t-xs">Air in</text><rect x="236" y="50" width="12" height="70" rx="2" fill="none" class="ln ln-dash"/><text x="242" y="42" text-anchor="middle" class="t-xs">closed position</text><g class="ix-stroke"><rect x="40" y="62" width="10" height="46" class="metal-dark"/><rect x="50" y="81" width="126" height="8" class="metal"/><rect x="176" y="50" width="12" height="70" rx="2" class="box-teal"/></g><g class="ix-after-stroke"><text x="20" y="150" class="t-s">Cylinder switch: extended</text><text x="20" y="172" class="t-b t-teal">Gate: closed</text></g>
</svg>
<svg class="ix-svg" viewBox="0 0 320 190" role="img" aria-labelledby="f4c2">
<title id="f4c2">The same cylinder extends, but the pin joining rod and gate is broken. The gate stays open although the cylinder switch reports extended.</title>
<text x="160" y="18" text-anchor="middle" class="t-b">Linkage broken</text><rect x="20" y="60" width="130" height="50" rx="4" class="box"/><path d="M32 34V56" class="ln s-teal" stroke-width="2.5"/><path d="M32 60 27 51H37Z" class="f-teal"/><text x="42" y="44" class="t-xs">Air in</text><rect x="236" y="50" width="12" height="70" rx="2" fill="none" class="ln ln-dash"/><text x="242" y="42" text-anchor="middle" class="t-xs">closed position</text><rect x="176" y="50" width="12" height="70" rx="2" class="box-amber"/><g class="ix-stroke"><rect x="40" y="62" width="10" height="46" class="metal-dark"/><rect x="50" y="81" width="126" height="8" class="metal"/><circle cx="176" cy="85" r="5" class="f-red"/></g><g class="ix-after-stroke"><text x="20" y="150" class="t-s">Cylinder switch: extended</text><text x="20" y="172" class="t-b t-red">Gate: still open</text></g>
</svg>
</div>
<figcaption><b>Figure 4.22 — The same signal, two different gates.</b> The switch on the cylinder reports "extended" both times. Only a sensor on the gate itself tells them apart.</figcaption>
</figure>

Hydraulic cylinders work the same way with oil, and with far greater force. Both can hold pressure after the machine stops, so "switched off" does not mean "safe to touch".

### Valves: position is not flow

A **control valve** has three parts worth knowing. The actuator on top moves a **stem**. The stem lifts a **plug**. The gap under the plug lets the fluid through. Many valves have a **positioner** that measures the stem and corrects it, but the process cares about the flow.

<figure class="ix-fig ix-anim" data-ix-anim data-ix="valve">
<p class="ix-title">Command and reality explorer · a control valve</p>
<svg class="ix-svg ix-compact" viewBox="0 46 340 246" role="img" aria-labelledby="f4vt">
<title id="f4vt">Cross-section of a control valve. An actuator on top moves a stem. The stem lifts a plug out of an opening inside the pipe, and fluid flows from left to right through the gap.</title>
<rect x="20" y="180" width="300" height="90" rx="4" class="box"/>
<path data-ix-stream d="M316 202H200Q170 202 170 226Q170 250 140 250H24" class="ln s-teal ix-beltmove" stroke-dasharray="12 10" style="stroke-width: 4.6px; animation-duration: 1s"/>
<path d="M110 180V225H148M192 225H230V270" fill="none" stroke="var(--ix-ink)" stroke-width="5"/>
<rect x="150" y="158" width="40" height="22" class="metal"/>
<g data-ix-stem-g transform="translate(0 -12.0)"><rect x="166" y="92" width="8" height="114" class="metal-dark"/><path d="M174 130H196" stroke="var(--ix-red)" stroke-width="3"/></g>
<g data-ix-plug-g transform="translate(0 -12.0)"><path d="M146 204H194V214L182 228H158L146 214Z" class="box-amber" style="stroke-width: 2.5"/></g>
<path d="M122 92C122 40 218 40 218 92Z" class="metal"/>
<path d="M202 130H210M202 118H210M202 106H210M206 106V130" class="ln"/>
<text x="216" y="135" class="t-xs">0%</text><text x="216" y="111" class="t-xs">100%</text>
<text x="112" y="70" text-anchor="end" class="t-s">Actuator</text><text x="156" y="130" text-anchor="end" class="t-s">Stem</text><text x="100" y="212" text-anchor="end" class="t-s">Plug</text><path d="M104 208 144 206" class="ln"/><text x="24" y="286" class="t-xs">Flow in</text><text x="318" y="174" text-anchor="end" class="t-xs">Flow out</text>
</svg>
<div class="ix-grid ix-3 ix-pair" style="margin-top: .75rem">
<div class="ix-readout"><span class="ix-k">Command</span><span class="ix-v" data-ix-cmd>50%</span></div>
<div class="ix-readout" style="--ix-c: var(--ix-teal)"><span class="ix-k">Stem position</span><span class="ix-v" data-ix-stem>50%</span></div>
<div class="ix-readout" style="--ix-c: var(--ix-teal)"><span class="ix-k">Flow</span><span class="ix-v" data-ix-flow>33%</span></div>
</div>
<p class="ix-status" data-ix-status style="--ix-c: var(--ix-teal)"><b>The valve follows the command.</b> Even so, 50% open gives 33% flow here: position and flow are different quantities.</p>
<div class="ix-controls ix-live" hidden>
<label>Command <input type="range" min="0" max="100" step="2" value="50" data-ix-slider aria-label="Commanded valve position in percent"> <output>50%</output></label>
<button type="button" class="ix-btn" data-ix-fault="healthy" aria-pressed="true">Healthy</button>
<button type="button" class="ix-btn" data-ix-fault="sticking" aria-pressed="false">Sticking stem</button>
<button type="button" class="ix-btn" data-ix-fault="loose" aria-pressed="false">Loose plug</button>
</div>
<figcaption><b>Figure 4.23 — Three numbers for one valve.</b> Pick a fault, then move the command. Position feedback catches the sticking stem. It misses the loose plug completely. Illustrative model; the relation between opening and flow depends on the valve and the process.</figcaption>
</figure>

The sticking case is called **stiction**: friction holds the stem still until the force builds up, and then it jumps too far [28]. Over time it draws a staircase.

<figure class="ix-fig">
<svg class="ix-svg" viewBox="0 0 640 250" role="img" aria-labelledby="f428t">
<title id="f428t">A commanded valve position rises smoothly over time. The actual stem position stays still, then jumps past the command, then stays still again, making a staircase that lags and overshoots.</title>
<path d="M60 210H610M60 210V20" class="axis"/>
<text x="610" y="232" text-anchor="end" class="t-xs">Time</text><text x="66" y="18" class="t-xs">Valve position</text>
<path d="M60 190L600 50" class="series s-violet" stroke-dasharray="9 6"/>
<path d="M60 190H200V140H330V98H460V58H600" class="series s-amber"/>
<text x="470" y="44" class="t-s t-violet">Commanded</text><text x="450" y="126" class="t-s t-amber">Actual: sticks, then jumps</text>
</svg>
<figcaption><b>Figure 4.24 — Stiction.</b> A controller will react to the jumps. That is why Chapter 5 starts from a verified measurement and actuator path.</figcaption>
</figure>

### Verify where it matters

| Device | What the command changes | What to check separately |
|---|---|---|
| Contactor | Electrical contacts | Did the equipment actually start or stop? |
| Drive and motor | Motor torque and speed | Motion or flow after the transmission |
| Servo | Regulated motion | Load-side position if the coupling can slip |
| Pneumatic cylinder | Air pressure and force | Gate position, in case the linkage is loose |
| Control valve | Stem position | Actual flow, which also depends on the process |

The pattern is the same in every row. **Put the feedback sensor as close as you can to the result you care about.** When that is not practical, write down what the signal you do have cannot tell you.

## Worked Example: Reconstructing the Drive 2 Evidence

We now return to the conveyor with better questions. The installation details below are illustrative extensions of the synthetic case.

### Start with what is already installed

At 10:00, the three drives still report 60 kW in total. Drive 2 provides about 8% of it. The conveyor can still meet demand, so there is time to investigate.

First, ask what each number on the dashboard actually covers.

<figure class="ix-fig">
<svg class="ix-svg" viewBox="0 0 640 210" role="img" aria-labelledby="f429t">
<title id="f429t">Three measurements shown together on a dashboard but covering different time windows around a half-hour mark: the drive estimate is averaged over a few minutes, the vibration value comes from a two-second recording, and the temperature changes slowly and lags behind events.</title>
<path d="M160 180H620" class="axis"/>
<g class="t-xs" text-anchor="middle"><text x="200" y="198">−5 min</text><text x="390" y="198">10:00</text><text x="580" y="198">+5 min</text></g>
<path d="M390 30V180" class="ln ln-dash"/>
<text x="20" y="54" class="t-b">Drive estimate</text><rect x="276" y="40" width="114" height="22" rx="4" class="box-teal"/><text x="333" y="56" text-anchor="middle" class="t-xs">averaged</text>
<text x="20" y="104" class="t-b">Vibration</text><rect x="386" y="90" width="8" height="22" rx="2" class="box-amber"/><text x="402" y="106" class="t-xs">2 s recording</text>
<text x="20" y="154" class="t-b">Temperature</text><path d="M160 160C260 158 330 148 390 140S540 132 620 130" class="series s-violet" stroke-width="2.5"/><text x="470" y="126" class="t-xs">slow, lags behind events</text>
</svg>
<figcaption><b>Figure 4.25 — Three values on one dashboard, three different windows of time.</b> They cannot prove which change came first.</figcaption>
</figure>

It is tempting to say vibration rose first and torque fell second. The half-hour data cannot show that.

### Did the temperature really change?

The raw loop history shows the current rising from 13.3 mA at 08:00 to 16.5 mA at 10:00. With the configured scale, that is 58 °C to 78 °C, so the conversion is right. The loop passed a full-range test at its lowest expected supply during commissioning. A second contact probe at a nearby marked point reads 77.5 °C.

So the housing is genuinely warm. That still does not tell us the temperature inside the bearing. To test the cooling explanation, the next step is to measure air temperature and airflow at the inlet and outlet of the motor's cooling path.

### Is the vibration record comparable?

The maintenance log shows that the accelerometer bracket was replaced at 09:15. Same sensor, same settings, new bracket. A test on a reference fixture shows the new bracket behaves like the old one at low frequencies, but roughly **doubles** the reading near 900 Hz.

Splitting the recording into frequency bands changes the story.

<figure class="ix-fig">
<div class="ix-track"><p>Low band, around shaft speed · comparable</p><div class="ix-lane"><span class="ix-seg" style="--w: 65.6%; --ix-c: var(--ix-teal)">2.0 → 4.0 mm/s</span></div></div>
<div class="ix-track"><p>High band, near 900 Hz · new bracket amplifies it</p><div class="ix-lane"><span class="ix-seg" style="--w: 75.6%; --ix-c: var(--ix-amber)">4.6 mm/s at 10:00</span></div></div>
<div class="ix-track"><p>Overall value on the dashboard</p><div class="ix-lane"><span class="ix-seg" style="--w: 100%; --ix-c: var(--ix-violet)">6.1 mm/s</span></div><div class="ix-scale"><span>0</span><span>6.1 mm/s</span></div></div>
<figcaption><b>Figure 4.26 — One overall number, two very different stories.</b> The low-band rise is real evidence. Much of the rest may come from the new bracket. Illustrative split, consistent with the original summary.</figcaption>
</figure>

Why not simply halve the high band to "correct" it? Because one fixture test describes one setup. A second reference sensor recording at the same time is much stronger evidence than a correction factor.

### Which observation is worth buying?

| Explanation | What to look for next |
|---|---|
| Drive torque limit | Drive status and limit history, with times and causes |
| Weaker cooling | Fan or airflow measurement, temperature at similar load |
| Transmission problem | Speed on both sides of the joint; torque if needed |
| Drive estimate wrong | An independent torque and speed measurement |
| Vibration recording error | A second reference sensor, raw recordings, mount check |

The cheapest strong step is to pull the drive's limit history and add cooling measurements. Together they test two explanations with what is mostly already there. If neither explains the shift, then consider instrumenting the transmission. A cramped shaft can make a theoretically ideal sensor impractical, and that belongs in the decision.

### Did the action work?

Suppose an authorized sequence cuts the feed from 300 to 200 t/h at 10:05:00. The inlet scale shows the change within seconds. The discharge does not.

<figure class="ix-fig" data-ix="transport">
<p class="ix-title">Transport explorer · feed cut from 300 to 200 t/h at 0 s</p>
<div class="ix-scale" style="font-size: .85rem"><span style="color: var(--ix-teal)">New, lighter loading</span><span>Old, heavier loading</span></div>
<svg class="ix-svg" viewBox="0 0 340 76" role="img" aria-labelledby="f431t">
<title id="f431t">A 60 meter belt moving left to right. Ten seconds after the feed cut, lighter new loading covers the first 20 meters while the heavier old loading still fills the rest and is still arriving at the discharge.</title>
<rect data-ix-new x="20" y="41.3" width="100" height="18.7" class="f-teal" style="fill-opacity: .45"/>
<rect data-ix-old x="120" y="32" width="200" height="28" class="material"/>
<path d="M20 61H320" stroke="var(--ix-ink)" stroke-width="2.5"/>
<path data-ix-front d="M120 8V72" class="ln ln-dash s-teal"/>
</svg>
<div class="ix-scale" style="font-size: .85rem"><span>Inlet</span><span>2 m/s →</span><span>Discharge · 60 m</span></div>
<div class="ix-grid ix-4 ix-pair" style="margin-top: .75rem">
<div class="ix-readout"><span class="ix-k">Time</span><span class="ix-v" data-ix-t>10 s</span></div>
<div class="ix-readout" style="--ix-c: var(--ix-teal)"><span class="ix-k">Inlet</span><span class="ix-v">200 t/h</span></div>
<div class="ix-readout" style="--ix-c: var(--ix-amber)"><span class="ix-k">Discharge</span><span class="ix-v" data-ix-dis>300 t/h</span></div>
<div class="ix-readout"><span class="ix-k">On the belt</span><span class="ix-v" data-ix-tonnes>2.22 t</span></div>
</div>
<p class="ix-status" data-ix-status style="--ix-c: var(--ix-amber)"><b>The discharge still sees the old loading.</b> The new material is 20 m along. A discharge check now would wrongly report that the action failed.</p>
<div class="ix-controls ix-live" hidden>
<label>Time <input type="range" min="0" max="40" step="1" value="10" data-ix-slider aria-label="Seconds after the feed cut"> <output>10 s</output></label>
</div>
<figcaption><b>Figure 4.27 — The inlet and the discharge verify different things, at different times.</b> Slide to 30 s, when the new loading reaches the discharge. Assumes constant belt speed and uniform loading.</figcaption>
</figure>

A check that expected the discharge to change immediately would raise a false alarm about the actuator. **Verification must allow for the time the physical process needs.**

## Alternatives and Trade-offs

### Catching a short event

Suppose the requirement is: keep 30 seconds before and 10 seconds after any unusual vibration event, while ordinary trends stay available.

<figure class="ix-fig">
<div class="ix-grid ix-3">
<div class="ix-node ix-plain ix-left"><b>Record everything</b><span>Every event is there for later searches.</span><small>Cost: storage, write load</small></div>
<div class="ix-node ix-teal ix-left"><b>Rolling buffer plus trigger</b><span>Keeps the last 30 s and saves it when triggered.</span><small>Risk: a missed trigger loses the event</small></div>
<div class="ix-node ix-plain ix-left"><b>Snapshots plus trends</b><span>Cheap and simple.</span><small>Risk: events between snapshots are gone</small></div>
</div>
<figcaption><b>Figure 4.28 — Three ways to keep vibration evidence.</b> For this requirement a rolling buffer fits, if the trigger is tested. The choice decides what you can prove after an incident.</figcaption>
</figure>

### Reuse a drive signal or add a sensor?

Reuse the drive's status when the question is whether a configured limit became active. Add a physical sensor when the question is about something outside the drive's own model. Before adding one, ask which shared dependency it removes, and whether its own installation adds a new one.

## Failure and Recovery

Many measurement failures look like plausible data.

| Failure | What the dashboard shows | Evidence of real recovery |
|---|---|---|
| Loop clips at the top of the range | A flat line at full scale | Current moves through the full range with headroom |
| Buffer overwritten | A believable spectrum from broken data | A complete new window with unbroken sequence numbers |
| Sensor mount changed | A step that looks like faster wear | A verified mount and a marked break in the history |
| Device clock reset | Recent-looking timestamps | New boot identity and a checked clock |
| Network replays old data | A burst of familiar values | History updated without overwriting current state |
| Gate linkage disconnected | Cylinder "fully extended" | Gate position checked, process responds |

Keep "last valid value" and "current evidence available" as two separate ideas. A device that has rebooted may talk again before it has a complete measurement window. A repaired sensor may report again before anyone has shown its readings match the old baseline.

## Safety, Security and Operational Constraints

[Chapter 1](chapter-01-from-industrial-automation-to-intelligent-industrial-systems.html) gave local control and protection their own responsibilities. That still holds. A monitoring device can record that a sensor is missing and say that the physical condition is unknown. Protective functions remain with the safety design [29]. Before anyone works on a machine, its energy must be isolated and the isolation checked [30]. **A drive reporting zero speed does not mean the machine is safe to approach.**

Settings change the meaning of data. Ranges, filters, firmware and actuator permissions should be changed only by authorized people, with a record of who changed what and when. A wrong scaling factor produces a smooth, believable trend in the wrong units.

## Design Guidance

**Write the measurement as a sentence.**

> To tell **these explanations** apart, observe **this quantity** at **this location**, during **these conditions**, with **this timing and accuracy**.

**Record enough to replay the measurement.** A value, unit and timestamp are not enough.

```json
{ "asset": "conveyor-01/drive-02", "point": "DE bearing housing", "axis": "radial",
  "quantity": "velocity_rms", "band_hz": [10, 1000], "value": 6.1, "unit": "mm/s",
  "sensor": "acc-0417", "mount": "bracket-v2 since 09:15", "window_s": 2,
  "sample_rate": 6400, "firmware": "2.3.1", "quality": "mount_changed" }
```

**Define three expected events for every action**: accepted by the controller, changed at the mechanism, and seen in the process. Time each from the right physical moment.

**Test the hard cases**, not just the easy ones: full scale at low supply, strong signals outside the wanted band, slow storage during fast acquisition, an acknowledged command with no motion, and a process with a real transport delay.

### A checklist for one measurement point

Use this for any sensor you add to a real machine.

**Before you choose**

- Which two explanations should this measurement tell apart?
- What exactly is measured, where, and under which load?
- Does it have to show a change, or whether a limit was crossed?
- How fast can the quantity change, and how fast must you know?

**When you install**

- Mark the point and take a photo, so the next person uses the same spot.
- Check the contact or the mounting surface, not only the sensor.
- Check wiring, grounding and supply voltage under the worst expected conditions.
- Record sensor, mount, range, filter and firmware version.

**Before you trust it**

- Compare with an independent reference at low, middle and high values.
- Trigger the fault signal and confirm that the dashboard shows a fault.
- Unplug the sensor, then restart the device. Does anyone see the gap?
- For an actuator, block or disconnect the feedback in a safe, authorized test. Does the system notice?

**While it runs**

- Mark every change of sensor, mount or setting in the history.
- Show the age and quality of a value next to the value.
- Repeat the comparison with the reference on a fixed schedule.

## Summary

We started with a warm housing, rising vibration and a falling drive estimate. We ended with sharper evidence. The housing temperature really rose. The low-band vibration rose in a way we can compare. Part of the high reading may come from a new bracket. And the drive's limits and the transmission deserve the next look.

The ideas transfer to any machine. Define the measurand before choosing the sensor. Every measurement sees one boundary. Wiring, loops and grounds shape the signal before it is a number. Sampling can invent frequencies that never happened, and only filtering before sampling prevents it. Embedded devices must protect timing, sequence and completeness. An action has three separate outcomes, and each takes its own time.

<figure class="ix-fig">
<ol class="ix-stack ix-tight ix-narrow">
<li class="ix-node ix-amber"><b>A physical question</b><span>Which explanation are we testing?</span></li>
<li class="ix-node"><b>The right measurand and boundary</b><span>What, where, under which conditions</span></li>
<li class="ix-node"><b>A trustworthy chain</b><span>Sensor, signal, sampling, firmware</span></li>
<li class="ix-node ix-teal"><b>Comparable evidence</b><span>With its context and quality recorded</span></li>
<li class="ix-node ix-violet"><b>Verified actions</b><span>Accepted, moved, responded</span></li>
</ol>
<figcaption><b>Figure 4.29 — From a physical question to trustworthy evidence.</b></figcaption>
</figure>

| Do not confuse | With |
|---|---|
| The reading | The physical quantity |
| Housing temperature | Bearing temperature |
| A trend | Crossing a limit |
| A turning pulley | Useful work |
| More digits | More accuracy |
| A sampled frequency | A real frequency |
| Read time | Sample time |
| Two agreeing values | Independent confirmation |
| Command accepted | Process responded |
| Device reconnected | Evidence recovered |

**Sensors and actuators are where software meets physics. Getting this boundary right is what makes everything built on top of it trustworthy.**

## What Comes Next

We can now measure the conveyor and act on it with care. The next question is how to do that continuously and automatically. If belt speed starts to fall when material arrives, how should a controller respond, using samples that are delayed, drives that can saturate, and a feeder and conveyor that react on different timescales? **[Chapter 5 — Industrial Automation and Control Engineering](chapter-05-industrial-automation-and-control-engineering.html)** starts there.

## Frequently Asked Questions

**Q: Does a faster sample rate always give a better diagnosis?**
No. Decide which frequencies you need and how small a signal you must detect. Then choose the sensor, mounting, filter and rate together.

**Q: If the valve position is accurate, is the flow accurate?**
Not necessarily. Flow also depends on pressure and the fluid. If you need flow, measure flow.

**Q: Why keep raw recordings if we already store the summary values?**
Raw recordings can be reprocessed when settings change, and they show details a summary hides, such as short impacts.

**Q: Two systems report the same motor torque. Is that confirmation?**
Only if they measure it independently. Two readouts of the same drive estimate will always agree.

**Q: Can I copy vibration limits from another site?**
Treat them as a starting assumption. Limits depend on the machine, the mounting and how the value was processed.

## Glossary Terms Introduced
- **Measurand**: The exact quantity you intend to measure, including where and under which conditions.
- **Calibration**: Comparing an instrument with a trusted reference and recording the result.
- **RTD**: A temperature sensor whose resistance changes with temperature.
- **4–20 mA loop**: A way to send a measurement as an electrical current; near 0 mA means a fault.
- **ADC**: Analog-to-digital converter; turns a voltage into numbers.
- **Encoder**: A sensor that counts the rotation of a shaft.
- **Aliasing**: A fast signal that, once sampled, looks like a slower one.
- **FIFO**: A small memory where a sensor queues samples before they are read.
- **DMA**: Hardware that moves data into memory without the processor.
- **Watchdog**: A timer that resets a device when it stops making progress.
- **Actuator**: A device that uses energy to change a physical process.
- **Stiction**: Friction that holds a mechanism still until it suddenly jumps.

## References and Further Reading

<ol class="ix-refs">
<li>[1] JCGM. International Vocabulary of Metrology, 3rd ed.: <a href="https://jcgm.bipm.org/vim/en/2.3.html">measurand</a>, <a href="https://jcgm.bipm.org/vim/en/2.39.html">calibration</a>, <a href="https://jcgm.bipm.org/vim/en/3.11.html">adjustment</a>.<span>The standard definitions of these three words.</span></li>
<li>[2] JCGM. International Vocabulary of Metrology, 3rd ed.: <a href="https://jcgm.bipm.org/vim/en/2.20.html">repeatability condition</a>.<span>What must stay the same for repeated readings to be comparable.</span></li>
<li>[3] Texas Instruments. <a href="https://www.ti.com/lit/an/sbaa275a/sbaa275a.pdf">A Basic Guide to RTD Measurements</a> (SBAA275A).<span>Excitation, two-, three- and four-wire circuits.</span></li>
<li>[4] NI. <a href="https://download.ni.com/support/manuals/373322c.pdf">cFP-CB Operating Instructions and Specifications</a>.<span>A hardware example of thermocouple cold-junction compensation.</span></li>
<li>[5] FLIR. <a href="https://www.flir.com/discover/professional-tools/how-does-emissivity-affect-thermal-imaging/">How Does Emissivity Affect Thermal Imaging?</a>.<span>Why polished metal misleads a thermal camera.</span></li>
<li>[6] NI. <a href="https://www.ni.com/en/shop/data-acquisition/fundamentals--system-design--and-setup-for-the-4-to-20-ma-curren.html">4–20 mA Current Loop Fundamentals</a>.<span>Loop design, voltage headroom and receiver resistors.</span></li>
<li>[7] Beckhoff. <a href="https://infosys.beckhoff.com/content/1033/ioanalogmanual/3904850187.html">NAMUR basic information</a>.<span>The current ranges used for measurements and for fault signals.</span></li>
<li>[8] NI. <a href="https://www.ni.com/en/shop/data-acquisition/measurement-fundamentals/analog-fundamentals/grounding-considerations-for-improved-measurements.html">Grounding Considerations for Improved Measurements</a>.<span>Ground differences, differential inputs, isolation and their limits.</span></li>
<li>[9] Texas Instruments. <a href="https://edgeworker.ti.com/lit/pdf/sbaa487">Application note SBAA487</a>.<span>Phase error when voltage and current are sampled in turn.</span></li>
<li>[10] Texas Instruments. <a href="https://www.ti.com/tool/TIDA-00760">Multi-channel analog output module for PLCs</a> (TIDA-00760).<span>How an output code becomes a field signal.</span></li>
<li>[11] NI. <a href="https://www.ni.com/en/support/documentation/supplemental/21/using-quadrature-encoders-with-e-series-daq-boards.html">Using Quadrature Encoders with E Series DAQ Boards</a> (archived).<span>Counting pulses, and finding direction from channels A and B.</span></li>
<li>[12] ISO 5348:2021. <a href="https://www.iso.org/standard/78160.html">Mechanical mounting of accelerometers</a>.<span>How mounting changes vibration measurements.</span></li>
<li>[13] NI. <a href="https://www.ni.com/en/shop/data-acquisition/sensor-fundamentals/measuring-vibration-with-accelerometers.html">Measuring Vibration with Accelerometers</a>.<span>How stud, adhesive and magnet mounts change the usable range.</span></li>
<li>[14] NI. <a href="https://www.ni.com/en/shop/data-acquisition/measurement-fundamentals/analog-fundamentals/anti-aliasing-filters-and-their-usage-explained.html">Anti-Aliasing Filters and Their Usage Explained</a>.<span>Why the filter must come before the sampling.</span></li>
<li>[15] STMicroelectronics. <a href="https://www.st.com/resource/en/application_note/dm00683267-iis3dwb-ultrawide-bandwidth-lownoise-3axis-digital-vibration-sensor-stmicroelectronics.pdf">IIS3DWB application note</a> (AN5444).<span>A real sensor's FIFO, timestamps and bandwidth.</span></li>
<li>[16] NI. <a href="https://www.ni.com/en-th/innovations/white-papers/06/benefits-of-deep-memory-in-high-speed-digitizers.html">Benefits of Deep Memory in High-Speed Digitizers</a>.<span>Recording length and frequency resolution.</span></li>
<li>[17] NI. <a href="https://www.ni.com/en/shop/data-acquisition/measurement-fundamentals/analog-fundamentals/understanding-ffts-and-windowing.html">Understanding FFTs and Windowing</a>.<span>Leakage and windows.</span></li>
<li>[18] ISO 20816-1. <a href="https://www.iso.org/standard/89921.html">Measurement and evaluation of machine vibration</a>.<span>General guidance on evaluating machine vibration.</span></li>
<li>[19] SEW-EURODRIVE. <a href="https://download.sew-eurodrive.com/download/html/33093997/en-EN/46049203979.html">Characteristic values for accuracy of torque and speed</a>.<span>Why calculated torque is only as good as the motor data.</span></li>
<li>[20] STMicroelectronics. <a href="https://www.st.com/resource/en/application_note/dm00046011-using-the-stm32f2-stm32f4-and-stm32f7-series-dma-controller-stmicroelectronics.pdf">Using the STM32F2, STM32F4 and STM32F7 Series DMA controller</a> (AN4031).<span>Software processes one memory area while hardware fills the other.</span></li>
<li>[21] Zephyr Project. <a href="https://docs.zephyrproject.org/latest/services/task_wdt/index.html">Task Watchdog</a>.<span>Supervising several tasks with one watchdog.</span></li>
<li>[22] Zephyr Project. <a href="https://docs.zephyrproject.org/latest/hardware/peripherals/hwinfo.html">Hardware Information</a>.<span>Reading why a device was reset.</span></li>
<li>[23] IEC 61326-1:2020. <a href="https://webstore.iec.ch/en/publication/67782">EMC requirements for measurement, control and laboratory equipment</a>.<span>Scope of electromagnetic compatibility requirements.</span></li>
<li>[24] IEC. <a href="https://webstore.iec.ch/en/publication/31007">IEC 61131-2</a> and <a href="https://webstore.iec.ch/en/publication/2447">IEC 60529</a>.<span>Programmable-controller equipment requirements and enclosure protection.</span></li>
<li>[25] IEC 60068-2-64. <a href="https://webstore.iec.ch/en/publication/104354">Environmental testing — broadband random vibration</a>.<span>An example environmental test method.</span></li>
<li>[26] European Union. <a href="https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32014L0034">Directive 2014/34/EU</a>.<span>Equipment for potentially explosive atmospheres.</span></li>
<li>[27] US Department of Energy. <a href="https://www.energy.gov/sites/default/files/2014/04/f15/amo_motors_guidebook_web.pdf">Motor systems guidebook</a>.<span>How a variable-speed drive builds its output.</span></li>
<li>[28] Control Design. <a href="https://www.controldesign.com/valves/article/11378007/whats-your-flow-control-valve-telling-you">What's Your Flow Control Valve Telling You?</a>.<span>How a sticking valve holds still and then jumps.</span></li>
<li>[29] ISO 13849-1:2023. <a href="https://www.iso.org/standard/73481.html">Safety-related parts of control systems</a>.<span>Scope of safety-related control design.</span></li>
<li>[30] OSHA. <a href="https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.147">29 CFR 1910.147</a>.<span>Isolating hazardous energy, and verifying it, before work starts.</span></li>
</ol>

The conveyor, its observations and the installation details in this chapter are synthetic teaching examples. Drawings are simplified, and the interactive explorers are educational models, not engineering tools. Standards are described by their published scope; their full texts were not reviewed clause by clause.

## Revision History
| Version | Date | Changes |
|---------|------|---------|
| v1.0 | 2026-12-14 | Initial website edition, condensed from the manuscript (version 2.0, December 2026). |
