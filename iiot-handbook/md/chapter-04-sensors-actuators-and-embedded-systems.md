# Sensors, Actuators and Embedded Systems

## If You Only Read One Section

> **A reading is not the physical world. It is the end of a chain.** Every link in that chain—where the sensor sits, how it is wired, how fast it is sampled, how the firmware handles it—decides what the number can and cannot tell us.

At 10:00, Drive 2 contributes about 5 kW. Drives 1 and 3 carry most of the load. The belt still moves at 2 m/s. [Chapter 3](chapter-03-how-does-the-physical-world-actually-work.html) left us with several physical explanations. The drive could be limiting its torque. The motor could be losing cooling. Something between the motor shaft and the belt could have changed.

Now suppose we can install **one** instrument before the next shift. Where should it go?

A second temperature probe would check the first. An airflow sensor would test the cooling explanation. A speed sensor after the coupling would show whether motion reaches the machinery. Each instrument answers a different question. **Instrumentation starts with the question, not the sensor catalogue.**

Every measurement travels the same path.

<figure class="ix-fig ix-anim" data-ix-anim>
<ol class="ix-row ix-seq" style="--ix-dur: 7s">
<li class="ix-node ix-amber"><b>Physical quantity</b><span>Heat, motion, force</span></li>
<li class="ix-node"><b>Sensor</b><span>Turns it into an electrical effect</span></li>
<li class="ix-node"><b>Conditioning</b><span>Wiring, amplifying, filtering</span></li>
<li class="ix-node"><b>Converter</b><span>Electrical signal → numbers</span></li>
<li class="ix-node ix-teal"><b>Firmware</b><span>Timing, checks, features</span></li>
<li class="ix-node ix-violet"><b>Record</b><span>What software receives</span></li>
</ol>
<figcaption><b>Figure 4.1 — The measurement chain.</b> Each step can add error, delay or blind spots. The record at the end inherits all of them.</figcaption>
</figure>

Actions travel the other way, and they also have more than one stage.

<figure class="ix-fig">
<ol class="ix-row">
<li class="ix-node ix-violet"><b>Command accepted</b><span>The controller says yes</span></li>
<li class="ix-node ix-amber"><b>Mechanism moved</b><span>The motor or valve actually changed</span></li>
<li class="ix-node ix-teal"><b>Process responded</b><span>Flow, motion or product changed where it matters</span></li>
</ol>
<figcaption><b>Figure 4.2 — Three different facts about one action.</b> Each needs its own evidence, and each happens at a different time.</figcaption>
</figure>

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
<figcaption><b>Figure 4.3 — A turning pulley does not prove useful work.</b> All three pulleys spin at the same speed. Only a measurement of force or torque would show the difference.</figcaption>
</figure>

So where would you look? If you suspect the motor and gearbox have lost their speed relationship, measure rotation on **both sides** of that joint. If you need to know how much effort crosses it, speed alone will never tell you. Chapter 3 showed that power needs both torque and speed. That physics now tells us what an instrument must observe.

<figure class="ix-fig">
<div class="ix-grid ix-4">
<div class="ix-node ix-plain"><b>Second temperature probe</b><span>Is the first reading right?</span></div>
<div class="ix-node ix-plain"><b>Airflow sensor</b><span>Is cooling weaker?</span></div>
<div class="ix-node ix-plain"><b>Speed on both sides</b><span>Is the coupling slipping?</span></div>
<div class="ix-node ix-plain"><b>Torque sensor</b><span>How much effort crosses the shaft?</span></div>
</div>
<figcaption><b>Figure 4.4 — Four instruments, four questions.</b> None of them answers all four.</figcaption>
</figure>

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
<figcaption><b>Figure 4.5 — Three "bearing temperatures".</b> They are different quantities, and they can differ by many degrees. A record should say which one it holds.</figcaption>
</figure>

Placement matters as much as quality. A perfectly calibrated probe can still read low if it touches a curved housing badly and sits in moving air. Better calibration fixes one problem; better contact fixes another.

### A trend and a limit need different evidence

Two questions sound similar but are not.

<figure class="ix-fig">
<div class="ix-cols ix-2">
<div class="ix-box ix-col" style="--ix-c: var(--ix-teal)"><p class="ix-head">Did the temperature rise?<span>58 °C → 60 °C, same probe</span></p><ul class="ix-list" style="--ix-c: var(--ix-teal)"><li>A constant offset cancels out</li><li>Only short-term noise matters</li><li>Strong evidence of change</li></ul></div>
<div class="ix-box ix-col" style="--ix-c: var(--ix-amber)"><p class="ix-head">Did it cross 60 °C?<span>The absolute value</span></p><ul class="ix-list" style="--ix-c: var(--ix-amber)"><li>Every offset counts</li><li>Mounting is often the biggest error</li><li>Weaker evidence, same data</li></ul></div>
</div>
<figcaption><b>Figure 4.6 — The same readings answer one question well and the other poorly.</b> More converter resolution does little if mounting dominates the error.</figcaption>
</figure>

Replace the probe between two readings and the trend argument breaks. A new position or a new layer of thermal paste can shift the offset. A data model that hides the replacement makes the comparison look stronger than it is [2].

### What commissioning can show

A new installation should be tested before anyone trusts it.

| Property | How you check it |
|---|---|
| Accuracy | Compare with a trusted reference across the working range |
| Repeatability | Repeat under the same conditions |
| Response time | Apply a known change and watch how long the reading takes |
| Hysteresis | Approach the same value from above and from below |
| Drift | Return to the reference after weeks or months |

**Calibration** compares an instrument with a reference. **Adjustment** changes the instrument. Keep the readings from before an adjustment, so a problem found today can be traced back to older data [1].

### Each instrument sees one boundary

An instrument can be perfect and still answer the wrong question.

<figure class="ix-fig">
<div class="ix-grid ix-4">
<div class="ix-box"><p class="ix-head">Drive electronics<span>Sees: current, estimated motor torque</span></p><p class="ix-note" style="color: var(--ix-amber); font-size: .85rem">Not: output after the gearbox</p></div>
<div class="ix-box"><p class="ix-head">Motor housing<span>Sees: surface temperature, motion</span></p><p class="ix-note" style="color: var(--ix-amber); font-size: .85rem">Not: winding or contact temperature</p></div>
<div class="ix-box"><p class="ix-head">Driven shaft<span>Sees: speed at that shaft</span></p><p class="ix-note" style="color: var(--ix-amber); font-size: .85rem">Not: belt speed if it slips</p></div>
<div class="ix-box"><p class="ix-head">Inlet scale<span>Sees: material entering now</span></p><p class="ix-note" style="color: var(--ix-amber); font-size: .85rem">Not: material leaving now</p></div>
</div>
<figcaption><b>Figure 4.7 — What each measurement point can and cannot see.</b> The illustrative Drive 2 installation has a housing probe, a housing accelerometer and a motor-side speed sensor, plus the drive's own estimate.</figcaption>
</figure>

## How Sensors Turn Physics into Signals

### Temperature sensors

An **RTD** (resistance temperature detector) is a metal element whose resistance rises with temperature. The common Pt100 is 100 Ω at 0 °C. The catch is the wiring: the instrument measures the sensor *and* its wires. With only two wires, a little lead resistance looks like a few degrees of extra temperature, and that error changes as the cable warms.

<figure class="ix-fig">
<svg class="ix-svg" viewBox="0 0 640 210" role="img" aria-labelledby="f48t">
<title id="f48t">Three ways to connect an RTD to a meter. With two wires, the wire resistance is counted as temperature. With three wires, the meter estimates the wire effect and removes it. With four wires, current flows on one pair and the voltage is sensed on the other pair, so the wires barely matter.</title>
<g><text x="105" y="26" text-anchor="middle" class="t-b">2 wires</text><rect x="16" y="60" width="40" height="60" rx="6" class="box-amber"/><text x="36" y="95" text-anchor="middle" class="t-xs">RTD</text><rect x="150" y="50" width="50" height="80" rx="6" class="box-teal"/><text x="175" y="95" text-anchor="middle" class="t-xs">Meter</text><path d="M56 75H150M56 105H150" class="ln" stroke-width="2.5"/><text x="105" y="160" text-anchor="middle" class="t-s t-amber">Wires read as heat</text><text x="105" y="180" text-anchor="middle" class="t-xs">Simple, least accurate</text></g>
<g><text x="320" y="26" text-anchor="middle" class="t-b">3 wires</text><rect x="231" y="60" width="40" height="60" rx="6" class="box-amber"/><text x="251" y="95" text-anchor="middle" class="t-xs">RTD</text><rect x="365" y="50" width="50" height="80" rx="6" class="box-teal"/><text x="390" y="95" text-anchor="middle" class="t-xs">Meter</text><path d="M271 70H365M271 90H365M271 110H365" class="ln" stroke-width="2.5"/><text x="320" y="160" text-anchor="middle" class="t-s">Wire effect removed</text><text x="320" y="180" text-anchor="middle" class="t-xs">If the wires match</text></g>
<g><text x="535" y="26" text-anchor="middle" class="t-b">4 wires</text><rect x="446" y="60" width="40" height="60" rx="6" class="box-amber"/><text x="466" y="95" text-anchor="middle" class="t-xs">RTD</text><rect x="580" y="50" width="50" height="80" rx="6" class="box-teal"/><text x="605" y="95" text-anchor="middle" class="t-xs">Meter</text><path d="M486 66H580M486 114H580" class="ln s-violet" stroke-width="2.5"/><path d="M486 82H580M486 98H580" class="ln s-teal" stroke-width="2.5"/><text x="535" y="160" text-anchor="middle" class="t-s t-teal">Wires barely matter</text><text x="535" y="180" text-anchor="middle" class="t-xs">Current pair, sensing pair</text></g>
</svg>
<figcaption><b>Figure 4.8 — The same sensor, three wiring choices.</b> More wires let the meter separate the sensor from its cable [3].</figcaption>
</figure>

The measuring current also warms the RTD a little. In a stirred calibration bath that heat escapes easily; in still air it does not. So a bench calibration and a field installation can behave differently.

<figure class="ix-fig">
<div class="ix-grid ix-3">
<div class="ix-node ix-plain"><b>RTD</b><span>Resistance changes with temperature</span><small>Watch: wiring, self-heating</small></div>
<div class="ix-node ix-plain"><b>Thermocouple</b><span>Two metals make a small voltage</span><small>Watch: the cold-end temperature</small></div>
<div class="ix-node ix-plain"><b>Thermal camera</b><span>Sees infrared radiation</span><small>Watch: shiny surfaces, reflections</small></div>
</div>
<figcaption><b>Figure 4.9 — Three ways to sense temperature, three different traps.</b> A thermocouple depends on the temperature where its wires meet the instrument; a camera can see shiny metal as cooler than it is [3][4].</figcaption>
</figure>

### The 4–20 mA current loop

Factories often send a measurement as an electrical current. A transmitter near the sensor sets the current between 4 and 20 mA. For our probe, 4 mA means 0 °C and 20 mA means 100 °C. A current is not lost along a long cable the way a voltage can be, and a value near 0 mA means a broken wire rather than a cold motor [5].

There is one condition. The loop must have **enough supply voltage** to push the current through everything in its path: the transmitter, any safety barrier, the cable and the receiver. The higher the current, the more voltage it needs. So a loop can work fine in the middle of its range and fail near the top—exactly where the motor is hottest.

<figure class="ix-fig" data-ix="loop">
<p class="ix-title">Current loop explorer · 0–100 °C sent as 4–20 mA</p>
<div class="ix-grid">
<div class="ix-readout"><span class="ix-k">Temperature</span><span class="ix-v" data-ix-temp>78 °C</span></div>
<div class="ix-readout"><span class="ix-k">Loop current</span><span class="ix-v" data-ix-ma>16.5 mA</span></div>
<div class="ix-readout"><span class="ix-k">At the receiver</span><span class="ix-v" data-ix-rv>4.12 V</span></div>
<div class="ix-readout" style="--ix-c: var(--ix-teal)"><span class="ix-k">Voltage to spare</span><span class="ix-v" data-ix-margin>+0.82 V</span></div>
</div>
<div class="ix-track"><p>Voltage the loop needs, against the supply (dashed line)</p><div class="ix-lane"><span class="ix-seg" style="--w: 61.54%; --ix-c: var(--ix-violet)">Transmitter and barrier</span><span class="ix-seg" data-ix-drop style="--w: 18.38%; --ix-c: var(--ix-teal)">Wiring</span><span class="ix-mark" data-ix-supply style="--at: 83.08%"></span></div><div class="ix-scale"><span>0 V</span><span>13 V</span><span>26 V</span></div></div>
<p class="ix-status" data-ix-status style="--ix-c: var(--ix-teal)"><b>Enough voltage.</b> The loop can drive 16.5 mA with 0.82 V to spare.</p>
<div class="ix-controls ix-live" hidden>
<label>Temperature <input type="range" min="0" max="100" step="1" value="78" data-ix-temp-in aria-label="Measured temperature in degrees Celsius"> <output>78 °C</output></label>
<label>Supply <input type="range" min="20" max="26" step="0.1" value="21.6" data-ix-supply-in aria-label="Loop supply voltage"> <output>21.6 V</output></label>
<button type="button" class="ix-btn" data-ix-diag aria-pressed="false">Send fault signal · 22 mA</button>
</div>
<figcaption><b>Figure 4.10 — A loop that passes at mid-range can fail at the top.</b> Slide the temperature to 100 °C with a low 21.6 V supply, then try the fault signal. Illustrative values; real budgets use the manufacturers' worst-case figures.</figcaption>
</figure>

Two lessons follow. Test a loop near full scale and at its lowest expected supply, not just at room conditions. And check the whole chain together: a 22 mA fault signal can push the receiver past the converter's input range, so software never sees the fault at all [5][6].

Some signals are sent as a voltage instead, such as 0–10 V. That works over short local wiring, but the receiver measures against its own ground. If the two grounds differ by a fraction of a volt, the reading shifts by a few percent. Differential inputs and isolation help, within limits [7].

<figure class="ix-fig">
<ol class="ix-row">
<li class="ix-node"><b>Sensor sends 5.0 V</b><span>Relative to its own ground</span></li>
<li class="ix-node ix-amber"><b>Grounds differ by 0.3 V</b><span>Different panels, shared currents</span></li>
<li class="ix-node ix-red"><b>Receiver reads 5.3 V</b><span>3% of span, wrong and steady</span></li>
</ol>
<figcaption><b>Figure 4.11 — A ground difference becomes a measurement error.</b> Nothing looks broken; the trend is simply offset.</figcaption>
</figure>

### From signal to numbers

An **analog-to-digital converter** (ADC) turns a voltage into a number. A typical one splits its range into thousands of steps, far finer than the error of the sensor in front of it. **Extra digits only help if every earlier stage kept the signal accurate.**

Many converters serve several channels one after another. That is fine for a slow temperature. It is not fine when two signals must be compared at the same instant, such as voltage and current when computing electrical power. A tiny delay becomes a large phase error at higher frequencies [8].

<figure class="ix-fig">
<svg class="ix-svg" viewBox="0 0 640 220" role="img" aria-labelledby="f412t">
<title id="f412t">Two pairs of waves for voltage and current. On the left the converter samples voltage first and current a moment later, so the two samples come from different instants. On the right both are sampled at the same instant.</title>
<text x="160" y="22" text-anchor="middle" class="t-b">One after another</text><text x="480" y="22" text-anchor="middle" class="t-b">At the same instant</text>
<path d="M30 80.0L32 77.5L34 75.0L36 72.6L38 70.2L40 67.9L42 65.8L44 63.7L46 61.8L48 60.1L50 58.6L52 57.3L54 56.2L56 55.3L58 54.6L60 54.2L62 54.0L64 54.1L66 54.4L68 54.9L70 55.7L72 56.7L74 57.9L76 59.3L78 61.0L80 62.8L82 64.7L84 66.8L86 69.0L88 71.4L90 73.8L92 76.2L94 78.7L96 81.3L98 83.8L100 86.2L102 88.6L104 91.0L106 93.2L108 95.3L110 97.2L112 99.0L114 100.7L116 102.1L118 103.3L120 104.3L122 105.1L124 105.6L126 105.9L128 106.0L130 105.8L132 105.4L134 104.7L136 103.8L138 102.7L140 101.4L142 99.9L144 98.2L146 96.3L148 94.2L150 92.1L152 89.8L154 87.4L156 85.0L158 82.5L160 80.0L162 77.5L164 75.0L166 72.6L168 70.2L170 67.9L172 65.8L174 63.7L176 61.8L178 60.1L180 58.6L182 57.3L184 56.2L186 55.3L188 54.6L190 54.2L192 54.0L194 54.1L196 54.4L198 54.9L200 55.7L202 56.7L204 57.9L206 59.3L208 61.0L210 62.8L212 64.7L214 66.8L216 69.0L218 71.4L220 73.8L222 76.2L224 78.7L226 81.3L228 83.8L230 86.2L232 88.6L234 91.0L236 93.2L238 95.3L240 97.2L242 99.0L244 100.7L246 102.1L248 103.3L250 104.3L252 105.1L254 105.6L256 105.9L258 106.0L260 105.8L262 105.4L264 104.7L266 103.8L268 102.7L270 101.4L272 99.9L274 98.2L276 96.3L278 94.2L280 92.1L282 89.8L284 87.4L286 85.0L288 82.5L290 80.0" class="series s-teal" stroke-width="2.5"/><path d="M30 166.7L32 164.8L34 162.6L36 160.4L38 158.0L40 155.6L42 153.1L44 150.6L46 148.1L48 145.6L50 143.1L52 140.8L54 138.5L56 136.3L58 134.2L60 132.3L62 130.5L64 129.0L66 127.6L68 126.4L70 125.5L72 124.8L74 124.3L76 124.0L78 124.0L80 124.3L82 124.8L84 125.5L86 126.4L88 127.6L90 129.0L92 130.6L94 132.3L96 134.2L98 136.3L100 138.5L102 140.8L104 143.2L106 145.6L108 148.1L110 150.6L112 153.2L114 155.6L116 158.1L118 160.4L120 162.7L122 164.8L124 166.8L126 168.6L128 170.3L130 171.8L132 173.0L134 174.1L136 174.9L138 175.5L140 175.9L142 176.0L144 175.9L146 175.5L148 174.9L150 174.1L152 173.0L154 171.7L156 170.3L158 168.6L160 166.7L162 164.8L164 162.6L166 160.4L168 158.0L170 155.6L172 153.1L174 150.6L176 148.1L178 145.6L180 143.1L182 140.8L184 138.5L186 136.3L188 134.2L190 132.3L192 130.5L194 129.0L196 127.6L198 126.4L200 125.5L202 124.8L204 124.3L206 124.0L208 124.0L210 124.3L212 124.8L214 125.5L216 126.4L218 127.6L220 129.0L222 130.6L224 132.3L226 134.2L228 136.3L230 138.5L232 140.8L234 143.2L236 145.6L238 148.1L240 150.6L242 153.2L244 155.6L246 158.1L248 160.4L250 162.7L252 164.8L254 166.8L256 168.6L258 170.3L260 171.8L262 173.0L264 174.1L266 174.9L268 175.5L270 175.9L272 176.0L274 175.9L276 175.5L278 174.9L280 174.1L282 173.0L284 171.7L286 170.3L288 168.6L290 166.7" class="series s-amber" stroke-width="2.5"/>
<path d="M350 80.0L352 77.5L354 75.0L356 72.6L358 70.2L360 67.9L362 65.8L364 63.7L366 61.8L368 60.1L370 58.6L372 57.3L374 56.2L376 55.3L378 54.6L380 54.2L382 54.0L384 54.1L386 54.4L388 54.9L390 55.7L392 56.7L394 57.9L396 59.3L398 61.0L400 62.8L402 64.7L404 66.8L406 69.0L408 71.4L410 73.8L412 76.2L414 78.7L416 81.3L418 83.8L420 86.2L422 88.6L424 91.0L426 93.2L428 95.3L430 97.2L432 99.0L434 100.7L436 102.1L438 103.3L440 104.3L442 105.1L444 105.6L446 105.9L448 106.0L450 105.8L452 105.4L454 104.7L456 103.8L458 102.7L460 101.4L462 99.9L464 98.2L466 96.3L468 94.2L470 92.1L472 89.8L474 87.4L476 85.0L478 82.5L480 80.0L482 77.5L484 75.0L486 72.6L488 70.2L490 67.9L492 65.8L494 63.7L496 61.8L498 60.1L500 58.6L502 57.3L504 56.2L506 55.3L508 54.6L510 54.2L512 54.0L514 54.1L516 54.4L518 54.9L520 55.7L522 56.7L524 57.9L526 59.3L528 61.0L530 62.8L532 64.7L534 66.8L536 69.0L538 71.4L540 73.8L542 76.2L544 78.7L546 81.3L548 83.8L550 86.2L552 88.6L554 91.0L556 93.2L558 95.3L560 97.2L562 99.0L564 100.7L566 102.1L568 103.3L570 104.3L572 105.1L574 105.6L576 105.9L578 106.0L580 105.8L582 105.4L584 104.7L586 103.8L588 102.7L590 101.4L592 99.9L594 98.2L596 96.3L598 94.2L600 92.1L602 89.8L604 87.4L606 85.0L608 82.5L610 80.0" class="series s-teal" stroke-width="2.5"/><path d="M350 166.7L352 164.8L354 162.6L356 160.4L358 158.0L360 155.6L362 153.1L364 150.6L366 148.1L368 145.6L370 143.1L372 140.8L374 138.5L376 136.3L378 134.2L380 132.3L382 130.5L384 129.0L386 127.6L388 126.4L390 125.5L392 124.8L394 124.3L396 124.0L398 124.0L400 124.3L402 124.8L404 125.5L406 126.4L408 127.6L410 129.0L412 130.6L414 132.3L416 134.2L418 136.3L420 138.5L422 140.8L424 143.2L426 145.6L428 148.1L430 150.6L432 153.2L434 155.6L436 158.1L438 160.4L440 162.7L442 164.8L444 166.8L446 168.6L448 170.3L450 171.8L452 173.0L454 174.1L456 174.9L458 175.5L460 175.9L462 176.0L464 175.9L466 175.5L468 174.9L470 174.1L472 173.0L474 171.7L476 170.3L478 168.6L480 166.7L482 164.8L484 162.6L486 160.4L488 158.0L490 155.6L492 153.1L494 150.6L496 148.1L498 145.6L500 143.1L502 140.8L504 138.5L506 136.3L508 134.2L510 132.3L512 130.5L514 129.0L516 127.6L518 126.4L520 125.5L522 124.8L524 124.3L526 124.0L528 124.0L530 124.3L532 124.8L534 125.5L536 126.4L538 127.6L540 129.0L542 130.6L544 132.3L546 134.2L548 136.3L550 138.5L552 140.8L554 143.2L556 145.6L558 148.1L560 150.6L562 153.2L564 155.6L566 158.1L568 160.4L570 162.7L572 164.8L574 166.8L576 168.6L578 170.3L580 171.8L582 173.0L584 174.1L586 174.9L588 175.5L590 175.9L592 176.0L594 175.9L596 175.5L598 174.9L600 174.1L602 173.0L604 171.7L606 170.3L608 168.6L610 166.7" class="series s-amber" stroke-width="2.5"/>
<path d="M110 44V184" class="ln ln-dash s-teal"/><path d="M136 44V184" class="ln ln-dash s-amber"/>
<text x="123" y="204" text-anchor="middle" class="t-xs">small delay</text>
<path d="M430 44V184" class="ln ln-dash s-violet" stroke-width="2"/>
<text x="430" y="204" text-anchor="middle" class="t-xs">one shared instant</text>
<path d="M320 30V200" class="ln ln-dash"/>
</svg>
<ul class="ix-legend"><li style="--ix-c: var(--ix-teal)">Voltage</li><li style="--ix-c: var(--ix-amber)">Current</li></ul>
<figcaption><b>Figure 4.12 — Sampling channels in turn versus together.</b> For power, the samples must describe the same moment. For a slow temperature, the delay is harmless.</figcaption>
</figure>

The output side has the same trap. A converter can produce exactly the signal it was told to. That still does not prove the receiving drive understood it, or that anything moved [9].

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
<figcaption><b>Figure 4.13 — An incremental encoder.</b> Count the edges for position; compare A and B for direction [10].</figcaption>
</figure>

Turning counts into speed is easy at high speed and surprisingly hard at low speed. If you count edges in a short fixed window, a slow shaft produces less than one edge per window. The reading then jumps between zero and a large step. Timing the gap *between* edges works much better when the shaft is slow.

<figure class="ix-fig" data-ix="encoder">
<p class="ix-title">Speed measurement explorer · 240 counts per turn, 10 ms window</p>
<div class="ix-grid">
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
<figcaption><b>Figure 4.14 — Fast shafts suit counting; slow shafts suit timing.</b> Try 15 rpm: the counting method can only say 0 or 25 rpm. When the shaft stops there is no next edge, so a timing method needs a timeout.</figcaption>
</figure>

An incremental encoder only knows how far it moved since start-up, so after a restart the machine may need to find a reference point again. An **absolute encoder** reports its position directly. Neither can tell you whether a coupling further down the line is still intact.

### Vibration starts at the mounting

An **accelerometer** measures how fast a surface speeds up and slows down as it shakes. What it reports depends on how it is attached. Bolted to a solid housing, it follows the machine. Stuck to a thin fan guard, it also picks up the guard's own rattling.

<figure class="ix-fig ix-anim" data-ix-anim>
<svg class="ix-svg" viewBox="0 0 640 230" role="img" aria-labelledby="f415t">
<title id="f415t">The same accelerometer in two places. Bolted to a solid housing it shows a modest, regular signal. Fixed to a thin guard it shows a much larger signal, because the guard vibrates on its own.</title>
<defs><clipPath id="f415l"><rect x="20" y="120" width="280" height="110"/></clipPath><clipPath id="f415r"><rect x="340" y="120" width="280" height="110"/></clipPath></defs>
<rect x="40" y="40" width="200" height="56" rx="6" class="metal"/><rect x="128" y="22" width="26" height="18" rx="3" class="box-teal"/>
<text x="140" y="16" text-anchor="middle" class="t-xs">Sensor</text><text x="140" y="74" text-anchor="middle" class="t-s">Solid housing</text>
<path d="M360 80Q460 60 560 80" fill="none" stroke="var(--ix-line)" stroke-width="3"/><rect x="448" y="48" width="26" height="18" rx="3" class="box-amber"/>
<text x="460" y="42" text-anchor="middle" class="t-xs">Sensor</text><text x="460" y="104" text-anchor="middle" class="t-s">Thin fan guard</text>
<g clip-path="url(#f415l)"><path class="series s-teal ix-wave" style="--ix-shift: -40px" stroke-width="2.25" d="M20 170.0L22 166.9L24 164.1L26 161.9L28 160.5L30 160.0L32 160.5L34 161.9L36 164.1L38 166.9L40 170.0L42 173.1L44 175.9L46 178.1L48 179.5L50 180.0L52 179.5L54 178.1L56 175.9L58 173.1L60 170.0L62 166.9L64 164.1L66 161.9L68 160.5L70 160.0L72 160.5L74 161.9L76 164.1L78 166.9L80 170.0L82 173.1L84 175.9L86 178.1L88 179.5L90 180.0L92 179.5L94 178.1L96 175.9L98 173.1L100 170.0L102 166.9L104 164.1L106 161.9L108 160.5L110 160.0L112 160.5L114 161.9L116 164.1L118 166.9L120 170.0L122 173.1L124 175.9L126 178.1L128 179.5L130 180.0L132 179.5L134 178.1L136 175.9L138 173.1L140 170.0L142 166.9L144 164.1L146 161.9L148 160.5L150 160.0L152 160.5L154 161.9L156 164.1L158 166.9L160 170.0L162 173.1L164 175.9L166 178.1L168 179.5L170 180.0L172 179.5L174 178.1L176 175.9L178 173.1L180 170.0L182 166.9L184 164.1L186 161.9L188 160.5L190 160.0L192 160.5L194 161.9L196 164.1L198 166.9L200 170.0L202 173.1L204 175.9L206 178.1L208 179.5L210 180.0L212 179.5L214 178.1L216 175.9L218 173.1L220 170.0L222 166.9L224 164.1L226 161.9L228 160.5L230 160.0L232 160.5L234 161.9L236 164.1L238 166.9L240 170.0L242 173.1L244 175.9L246 178.1L248 179.5L250 180.0L252 179.5L254 178.1L256 175.9L258 173.1L260 170.0L262 166.9L264 164.1L266 161.9L268 160.5L270 160.0L272 160.5L274 161.9L276 164.1L278 166.9L280 170.0L282 173.1L284 175.9L286 178.1L288 179.5L290 180.0L292 179.5L294 178.1L296 175.9L298 173.1L300 170.0L302 166.9L304 164.1L306 161.9L308 160.5L310 160.0L312 160.5L314 161.9L316 164.1L318 166.9L320 170.0L322 173.1L324 175.9L326 178.1L328 179.5L330 180.0L332 179.5L334 178.1L336 175.9L338 173.1L340 170.0"/></g>
<g clip-path="url(#f415r)"><path class="series s-amber ix-wave" style="--ix-shift: -40px" stroke-width="2.25" d="M340 161.4L342 150.1L344 149.4L346 154.6L348 157.2L350 152.4L352 143.2L354 138.2L356 144.1L358 160.3L360 178.6L362 189.9L364 190.6L366 185.4L368 182.8L370 187.6L372 196.8L374 201.8L376 195.9L378 179.7L380 161.4L382 150.1L384 149.4L386 154.6L388 157.2L390 152.4L392 143.2L394 138.2L396 144.1L398 160.3L400 178.6L402 189.9L404 190.6L406 185.4L408 182.8L410 187.6L412 196.8L414 201.8L416 195.9L418 179.7L420 161.4L422 150.1L424 149.4L426 154.6L428 157.2L430 152.4L432 143.2L434 138.2L436 144.1L438 160.3L440 178.6L442 189.9L444 190.6L446 185.4L448 182.8L450 187.6L452 196.8L454 201.8L456 195.9L458 179.7L460 161.4L462 150.1L464 149.4L466 154.6L468 157.2L470 152.4L472 143.2L474 138.2L476 144.1L478 160.3L480 178.6L482 189.9L484 190.6L486 185.4L488 182.8L490 187.6L492 196.8L494 201.8L496 195.9L498 179.7L500 161.4L502 150.1L504 149.4L506 154.6L508 157.2L510 152.4L512 143.2L514 138.2L516 144.1L518 160.3L520 178.6L522 189.9L524 190.6L526 185.4L528 182.8L530 187.6L532 196.8L534 201.8L536 195.9L538 179.7L540 161.4L542 150.1L544 149.4L546 154.6L548 157.2L550 152.4L552 143.2L554 138.2L556 144.1L558 160.3L560 178.6L562 189.9L564 190.6L566 185.4L568 182.8L570 187.6L572 196.8L574 201.8L576 195.9L578 179.7L580 161.4L582 150.1L584 149.4L586 154.6L588 157.2L590 152.4L592 143.2L594 138.2L596 144.1L598 160.3L600 178.6L602 189.9L604 190.6L606 185.4L608 182.8L610 187.6L612 196.8L614 201.8L616 195.9L618 179.7L620 161.4L622 150.1L624 149.4L626 154.6L628 157.2L630 152.4L632 143.2L634 138.2L636 144.1L638 160.3L640 178.6L642 189.9L644 190.6L646 185.4L648 182.8L650 187.6L652 196.8L654 201.8L656 195.9L658 179.7L660 161.4"/>
</g>
<path d="M320 20V220" class="ln ln-dash"/>
</svg>
<figcaption><b>Figure 4.15 — The mount is part of the measurement.</b> Same machine, same moment, very different signals. Brackets, glue and magnets all change what reaches the sensor [11][12].</figcaption>
</figure>

Alarms usually use **vibration velocity** (mm/s), but the sensor measures acceleration. Converting between them depends strongly on frequency. The same acceleration means a lot of movement at a slow shake and very little at a fast buzz.

<figure class="ix-fig">
<div class="ix-grid">
<div class="ix-readout" style="--ix-c: var(--ix-teal)"><span class="ix-k">Slow shake · 25 Hz</span><span class="ix-v">6.4 mm/s</span><span class="ix-m">Same acceleration: large movement</span></div>
<div class="ix-readout" style="--ix-c: var(--ix-amber)"><span class="ix-k">Fast buzz · 1,000 Hz</span><span class="ix-v">0.16 mm/s</span><span class="ix-m">Same acceleration: tiny movement</span></div>
</div>
<figcaption><b>Figure 4.16 — One acceleration, two very different velocities.</b> Both come from 1 m/s² of acceleration. Which frequencies are included decides what the velocity number means.</figcaption>
</figure>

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
<div class="ix-grid ix-3" style="margin-top: .75rem">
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
<figcaption><b>Figure 4.17 — A frequency that never occurred.</b> Switch to 6,400 samples/s and the 900 Hz signal is captured faithfully. Then slide to 5,500 Hz: it folds back to 900 Hz and impersonates the real thing.</figcaption>
</figure>

Once the samples are taken, no clever software can undo aliasing. The fix must come *before* sampling: a filter that removes the frequencies the sample rate cannot handle [8][12].

<figure class="ix-fig">
<ol class="ix-row">
<li class="ix-node ix-amber"><b>Real vibration</b><span>Includes fast components you did not ask for</span></li>
<li class="ix-node ix-teal"><b>Filter first</b><span>Removes what sampling cannot represent</span></li>
<li class="ix-node"><b>Then sample</b><span>Fast enough for the band you need</span></li>
</ol>
<figcaption><b>Figure 4.18 — Filter, then sample.</b> Digital sensors do this inside the chip, and lowering the rate in firmware is another sampling step that needs its own filter [13].</figcaption>
</figure>

### Reading a spectrum

A **spectrum** (from an FFT) splits vibration into the frequencies it contains. Suppose there is a peak at 50 Hz. A 1,500 rpm motor turns 25 times a second, so 50 Hz could be twice the shaft speed. It could also come from the 50 Hz electrical supply or a nearby machine.

A simple test helps: change the speed and see which peaks move.

<figure class="ix-fig">
<svg class="ix-svg" viewBox="0 0 640 230" role="img" aria-labelledby="f419t">
<title id="f419t">Two vibration spectra. At 1,500 rpm there is a peak at 50 hertz. At 1,440 rpm one peak moves to 48 hertz, so it follows the shaft, while a smaller peak stays at 50 hertz, so it comes from a fixed source such as the electrical supply.</title>
<g><text x="160" y="22" text-anchor="middle" class="t-b">At 1,500 rpm</text><path d="M30 180H290M30 180V40" class="axis"/>
<path d="M30 176H110L120 170L130 176H186L190 60L194 176H290" class="series s-teal" stroke-width="2"/>
<text x="190" y="52" text-anchor="middle" class="t-xs">50 Hz</text><text x="120" y="162" text-anchor="middle" class="t-xs">25 Hz</text>
<text x="290" y="200" text-anchor="end" class="t-xs">Frequency</text></g>
<g><text x="480" y="22" text-anchor="middle" class="t-b">At 1,440 rpm</text><path d="M350 180H610M350 180V40" class="axis"/>
<path d="M350 176H426L435 170L444 176H496L500 80L504 176H508L512 130L516 176H610" class="series s-teal" stroke-width="2"/>
<text x="490" y="72" text-anchor="end" class="t-xs t-teal">48 Hz · moved</text><text x="520" y="122" class="t-xs t-amber">50 Hz · stayed</text>
<text x="610" y="200" text-anchor="end" class="t-xs">Frequency</text></g>
<path d="M320 30V200" class="ln ln-dash"/>
</svg>
<figcaption><b>Figure 4.19 — Peaks that follow the shaft move with speed; peaks from fixed sources do not.</b> Here both were hiding in one peak. Illustrative spectra.</figcaption>
</figure>

A spectrum also depends on how long the recording is and how it was processed. Longer recordings separate nearby frequencies better. Store the processing settings with the result [14]. And remember that a single overall number can hide a short, sharp impact. A vibration limit copied from another machine is only an assumption until it is checked [15].

### Choose the instrument by the physical question

<figure class="ix-fig">
<div class="ix-grid ix-3">
<div class="ix-node ix-plain ix-left"><b>Is cooling water flowing?</b><span>Flowmeter, not a pressure gauge: a pressurized pipe can have no flow.</span></div>
<div class="ix-node ix-plain ix-left"><b>How much is on the belt?</b><span>Belt scale: load cells plus belt speed. Check for build-up.</span></div>
<div class="ix-node ix-plain ix-left"><b>Is the part the right way round?</b><span>Proximity sensors detect presence; a camera can check orientation.</span></div>
<div class="ix-node ix-plain ix-left"><b>Is the motor current changing?</b><span>Current transformer, Hall sensor or drive value: each sees a different boundary.</span></div>
<div class="ix-node ix-plain ix-left"><b>Is the oil degrading?</b><span>Particle, water or dielectric sensors each follow a different property.</span></div>
<div class="ix-node ix-plain ix-left"><b>Is an air leak growing?</b><span>Ultrasonic sensing, checked against neighbouring noise.</span></div>
</div>
<figcaption><b>Figure 4.20 — Start from the question, then pick the physics that answers it.</b></figcaption>
</figure>

One warning about corroboration. Two values that come from the same drive model will agree with each other even when both are wrong. **Agreement only counts as confirmation when the measurement paths are independent** [16].

## Embedded Systems: Where Timing Lives

### Microcontrollers and processors

A **microcontroller** is a small computer with timers, converters and input pins built in. It is good at doing simple things at exactly the right moment. A **processor** running a full operating system is good at storage, screens and networking, but cannot promise the same exact timing. Many devices use both.

<figure class="ix-fig">
<div class="ix-cols ix-2">
<div class="ix-box ix-col" style="--ix-c: var(--ix-teal)"><p class="ix-head">Microcontroller</p><ul class="ix-list" style="--ix-c: var(--ix-teal)"><li>Triggers sampling on time</li><li>Checks every block</li><li>Keeps working when the network does not</li></ul></div>
<div class="ix-box ix-col" style="--ix-c: var(--ix-violet)"><p class="ix-head">Application processor</p><ul class="ix-list" style="--ix-c: var(--ix-violet)"><li>Stores and uploads data</li><li>Runs user interfaces</li><li>Talks to the plant network</li></ul></div>
</div>
<figcaption><b>Figure 4.21 — Split the work by timing needs.</b> Sampling must never wait for a network request.</figcaption>
</figure>

### Hardware keeps time; software follows

For our vibration channel, a hardware **timer** triggers each sample. A **DMA** controller (direct memory access) copies the samples into memory without the processor's help. When a block is full, it raises a signal and starts filling a second block. Software processes the full block while the next one fills.

<figure class="ix-fig ix-anim" data-ix-anim>
<ol class="ix-row ix-seq" style="--ix-dur: 7s">
<li class="ix-node ix-teal"><b>Timer ticks</b><span>Exactly on schedule</span></li>
<li class="ix-node"><b>Converter samples</b><span>One value per tick</span></li>
<li class="ix-node"><b>DMA fills block A</b><span>No processor needed</span></li>
<li class="ix-node ix-amber"><b>Block A full</b><span>Switch to block B</span></li>
<li class="ix-node ix-violet"><b>Task processes A</b><span>Before B is full</span></li>
</ol>
<figcaption><b>Figure 4.22 — Double buffering.</b> The software has until block B fills to finish with block A. Miss that deadline and samples are overwritten [13][17].</figcaption>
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
<figcaption><b>Figure 4.23 — Stamping samples with the read time destroys their spacing.</b> Keep the sensor's timebase, a sequence number and overflow flags with every block [13][18].</figcaption>
</figure>

Clocks also drift apart. Left uncorrected, a small drift adds up over minutes, enough to place an impact in the wrong machine cycle.

### When storage stalls

Our three-axis vibration recording produces a steady stream of data. If storage briefly stops accepting writes, that data must wait in a queue. When storage resumes, the queue drains—but acquisition never pauses, so draining takes longer than the stall itself.

<figure class="ix-fig" data-ix="stall">
<p class="ix-title">Storage stall explorer · vibration data waiting in a 128 kB queue</p>
<div class="ix-grid ix-3">
<div class="ix-readout"><span class="ix-k">Data waiting</span><span class="ix-v" data-ix-backlog>76.8 kB</span></div>
<div class="ix-readout"><span class="ix-k">Time to catch up</span><span class="ix-v" data-ix-recovery>4.0 s</span></div>
<div class="ix-readout" style="--ix-c: var(--ix-red)"><span class="ix-k">Data lost</span><span class="ix-v" data-ix-lost>0.0 kB</span></div>
</div>
<div class="ix-track"><p>Queue used</p><div class="ix-gauge" style="height: 1.4rem"><i data-ix-gauge style="--w: 60%; --ix-c: var(--ix-teal)"></i></div><div class="ix-scale"><span>Empty</span><span>Full</span></div></div>
<p class="ix-status" data-ix-status style="--ix-c: var(--ix-teal)"><b>Nothing lost, yet.</b> The queue holds the backlog and needs 4.0 s to drain. Another stall in that time could still overflow it.</p>
<div class="ix-controls ix-live" hidden>
<label>Storage stall <input type="range" min="0" max="5" step="0.1" value="2" data-ix-slider aria-label="Storage stall in seconds"> <output>2.0 s</output></label>
</div>
<figcaption><b>Figure 4.24 — A two-second stall costs four seconds of recovery.</b> Push the stall past about three seconds and samples are lost. Illustrative sizes.</figcaption>
</figure>

Make the queue visible: how full it is, whether it overflowed, and what the device does when it does. A window with missing samples should be marked incomplete, not analysed as if it were whole.

### Watchdogs and restarts

A **watchdog** is a timer that resets the device if the software stops showing signs of progress. Choose the progress that matters. A networking task can stay healthy while acquisition has quietly stopped.

Restarts need care too. A short power dip can reset the processor while the sensor stays powered, still holding old samples and old settings.

<figure class="ix-fig ix-anim" data-ix-anim>
<ol class="ix-stack ix-tight ix-narrow ix-seq" style="--ix-dur: 7s">
<li class="ix-node ix-red"><b>Power dips</b><span>Processor resets; sensor may not</span></li>
<li class="ix-node ix-amber"><b>Check the sensor</b><span>Identity, settings, clock</span></li>
<li class="ix-node ix-amber"><b>Discard old data</b><span>Drop stale samples and half-filled windows</span></li>
<li class="ix-node ix-teal"><b>Start a new session</b><span>New boot identity, fresh sequence numbers</span></li>
<li class="ix-node ix-violet"><b>Then report</b><span>Only fresh, complete observations</span></li>
</ol>
<figcaption><b>Figure 4.25 — A safe restart.</b> Record why the device reset, and test the behaviour with repeated interruptions [19].</figcaption>
</figure>

### Out of the lab, into the plant

A prototype that works on the bench meets a harsher world on the machine.

<figure class="ix-fig">
<div class="ix-grid ix-4">
<div class="ix-node ix-plain"><b>Heat</b><span>A sealed box cannot shed its own warmth</span></div>
<div class="ix-node ix-plain"><b>Water and dust</b><span>Cable entries decide the real protection</span></div>
<div class="ix-node ix-plain"><b>Vibration</b><span>Connectors and mounts loosen</span></div>
<div class="ix-node ix-plain"><b>Electrical noise</b><span>Drives expose weak grounding</span></div>
</div>
<figcaption><b>Figure 4.26 — What changes outside the lab.</b> Standards cover programmable controllers, EMC, enclosure protection and environmental testing; explosive atmospheres need their own assessment [7][21][22][23].</figcaption>
</figure>

## Actuators: From Accepted Command to Physical Result

An **actuator** uses energy to change the physical process: a contactor switches a motor, a drive changes its speed, a valve moves its stem, a cylinder pushes a gate. Every one of them has the same gap between being told and doing.

Suppose operations asks the feeder to send less material. The controller accepts the request and lowers the speed reference. The drive changes the motor's torque. The feeder shaft slows within seconds. The material on the conveyor, however, keeps arriving at the discharge for another half-minute.

<figure class="ix-fig ix-anim" data-ix-anim>
<ol class="ix-row ix-seq" style="--ix-dur: 7s">
<li class="ix-node ix-violet"><b>Request accepted</b><small>Milliseconds</small></li>
<li class="ix-node"><b>Drive changes torque</b><small>Milliseconds</small></li>
<li class="ix-node ix-amber"><b>Feeder shaft slows</b><small>Seconds</small></li>
<li class="ix-node ix-amber"><b>Less material enters</b><small>Seconds</small></li>
<li class="ix-node ix-teal"><b>Discharge changes</b><small>About 30 s later</small></li>
</ol>
<figcaption><b>Figure 4.27 — One action, five moments.</b> "Did it work?" has a different answer at each step.</figcaption>
</figure>

| Device | What the command changes | What to check separately |
|---|---|---|
| Contactor | Electrical contacts | Did the equipment actually start or stop? |
| Drive and motor | Motor torque and speed | Motion or flow after the transmission |
| Servo | Regulated motion | Load-side position if the coupling can slip |
| Pneumatic cylinder | Air pressure and force | Gate position, in case the linkage is loose |
| Control valve | Stem position | Actual flow, which also depends on the process |

Valves add a twist. Friction can hold a stem still until the force builds up, then let it jump too far. This is **stiction**.

<figure class="ix-fig">
<svg class="ix-svg" viewBox="0 0 640 250" role="img" aria-labelledby="f428t">
<title id="f428t">A commanded valve position rises smoothly over time. The actual stem position stays still, then jumps past the command, then stays still again, making a staircase that lags and overshoots.</title>
<path d="M60 210H610M60 210V20" class="axis"/>
<text x="610" y="232" text-anchor="end" class="t-xs">Time</text><text x="66" y="18" class="t-xs">Valve position</text>
<path d="M60 190L600 50" class="series s-violet" stroke-dasharray="9 6"/>
<path d="M60 190H200V140H330V98H460V58H600" class="series s-amber"/>
<text x="470" y="44" class="t-s t-violet">Commanded</text><text x="450" y="126" class="t-s t-amber">Actual: sticks, then jumps</text>
</svg>
<figcaption><b>Figure 4.28 — Stiction.</b> A controller will react to the jumps. That is why Chapter 5 starts from a verified measurement and actuator path [20].</figcaption>
</figure>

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
<figcaption><b>Figure 4.29 — Three values on one dashboard, three different windows of time.</b> They cannot prove which change came first.</figcaption>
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
<figcaption><b>Figure 4.30 — One overall number, two very different stories.</b> The low-band rise is real evidence. Much of the rest may come from the new bracket. Illustrative split, consistent with the original summary.</figcaption>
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
<svg class="ix-svg" viewBox="0 0 640 170" role="img" aria-labelledby="f431t">
<title id="f431t">A 60 metre belt moving left to right. Ten seconds after the feed cut, lighter new loading covers the first 20 metres while the heavier old loading still fills the rest and is still arriving at the discharge.</title>
<rect data-ix-new x="60" y="101.3" width="173.3" height="18.7" class="area-teal" style="fill-opacity: .45"/>
<rect data-ix-old x="233.3" y="92" width="346.7" height="28" class="material"/>
<path d="M60 120H580" stroke="var(--ix-ink)" stroke-width="4"/>
<path data-ix-front d="M233.3 66V136" class="ln ln-dash s-teal" stroke-width="2"/>
<text x="60" y="152" class="t-s">Inlet</text><text x="580" y="152" text-anchor="end" class="t-s">Discharge · 60 m</text>
<text x="60" y="44" class="t-xs t-teal">New, lighter loading</text><text x="580" y="44" text-anchor="end" class="t-xs">Old, heavier loading</text>
<text x="320" y="20" text-anchor="middle" class="t-s">Material moves at 2 m/s →</text>
</svg>
<div class="ix-grid ix-4" style="margin-top: .75rem">
<div class="ix-readout"><span class="ix-k">Time</span><span class="ix-v" data-ix-t>10 s</span></div>
<div class="ix-readout" style="--ix-c: var(--ix-teal)"><span class="ix-k">Inlet</span><span class="ix-v">200 t/h</span></div>
<div class="ix-readout" style="--ix-c: var(--ix-amber)"><span class="ix-k">Discharge</span><span class="ix-v" data-ix-dis>300 t/h</span></div>
<div class="ix-readout"><span class="ix-k">On the belt</span><span class="ix-v" data-ix-tonnes>2.22 t</span></div>
</div>
<p class="ix-status" data-ix-status style="--ix-c: var(--ix-amber)"><b>The discharge still sees the old loading.</b> The new material is 20 m along. A discharge check now would wrongly report that the action failed.</p>
<div class="ix-controls ix-live" hidden>
<label>Time <input type="range" min="0" max="40" step="1" value="10" data-ix-slider aria-label="Seconds after the feed cut"> <output>10 s</output></label>
</div>
<figcaption><b>Figure 4.31 — The inlet and the discharge verify different things, at different times.</b> Slide to 30 s, when the new loading reaches the discharge. Assumes constant belt speed and uniform loading.</figcaption>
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
<figcaption><b>Figure 4.32 — Three ways to keep vibration evidence.</b> For this requirement a rolling buffer fits, if the trigger is tested. The choice decides what you can prove after an incident.</figcaption>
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

[Chapter 1](chapter-01-from-industrial-automation-to-intelligent-industrial-systems.html) gave local control and protection their own responsibilities. That still holds. A monitoring device can record that a sensor is missing and say that the physical condition is unknown. Protective functions remain with the safety design. **A drive reporting zero speed does not mean the machine is safe to approach** [24].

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
<figcaption><b>Figure 4.33 — From a physical question to trustworthy evidence.</b></figcaption>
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

We can now measure the conveyor and act on it with care. The next question is how to do that continuously and automatically. If belt speed starts to fall when material arrives, how should a controller respond, using samples that are delayed, drives that can saturate, and a feeder and conveyor that react on different timescales? **Chapter 5 — Industrial Automation and Control Engineering** starts there.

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
<li>[1] JCGM. <a href="https://jcgm.bipm.org/vim/en/2.39.html">International Vocabulary of Metrology</a>, 3rd ed.<span>Defines the measurand, uncertainty and calibration.</span></li>
<li>[2] NIST. <a href="https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-5-combined-standard-uncertainty">Technical Note 1297</a>.<span>How measurement uncertainty is evaluated and combined.</span></li>
<li>[3] Texas Instruments. <a href="https://www.ti.com/lit/an/sbaa275a/sbaa275a.pdf">A Basic Guide to RTD Measurements</a> (SBAA275A).<span>Excitation, two-, three- and four-wire circuits.</span></li>
<li>[4] NI. <a href="https://download.ni.com/support/manuals/373322c.pdf">cFP-CB Operating Instructions and Specifications</a>.<span>A hardware example of thermocouple cold-junction compensation.</span></li>
<li>[5] NI. <a href="https://www.ni.com/en/shop/data-acquisition/fundamentals--system-design--and-setup-for-the-4-to-20-ma-curren.html">4–20 mA Current Loop Fundamentals</a>.<span>Loop design, voltage headroom and receiver resistors.</span></li>
<li>[6] Endress+Hauser. <a href="https://bdih-download.endress.com/file/72bfa04ac358e00078414ad9ff89c7c4/BA01209ODE_0821.pdf#page=120">Universal Data Manager ORSG35</a>.<span>An example of configuring a receiver for NAMUR NE 43 fault signals.</span></li>
<li>[7] IEC 61326-1:2020. <a href="https://webstore.iec.ch/en/publication/67782">EMC requirements for measurement, control and laboratory equipment</a>.<span>Scope of electromagnetic compatibility requirements.</span></li>
<li>[8] Analog Devices. <a href="https://www.analog.com/media/en/technical-documentation/application-notes/an-282.pdf">Fundamentals of Sampled Data Systems</a> (AN-282).<span>Sampling, quantization and input filtering.</span></li>
<li>[9] Texas Instruments. <a href="https://www.ti.com/tool/TIDA-00760">Multi-channel analog output module for PLCs</a> (TIDA-00760).<span>How an output code becomes a field signal.</span></li>
<li>[10] NI. <a href="https://knowledge.ni.com/KnowledgeArticleDetails?id=kA03q000000x1riCAA&amp;l=en-US">Hardware Encoder Measurements</a>.<span>Pulse counting and quadrature decoding.</span></li>
<li>[11] ISO 5348:2021. <a href="https://www.iso.org/standard/78160.html">Mechanical mounting of accelerometers</a>.<span>How mounting changes vibration measurements.</span></li>
<li>[12] Analog Devices. <a href="https://www.analog.com/en/resources/technical-articles/elusive-tones-aliasing-effects-in-digital-mems-accelerometers-in-condition-monitoring.html">Elusive Tones: Aliasing Effects in Digital MEMS Accelerometers</a>.<span>Internal sampling and aliasing in digital vibration sensors.</span></li>
<li>[13] STMicroelectronics. <a href="https://www.st.com/resource/en/application_note/dm00683267-iis3dwb-ultrawide-bandwidth-lownoise-3axis-digital-vibration-sensor-stmicroelectronics.pdf">IIS3DWB application note</a> (AN5444).<span>A real sensor's FIFO, timestamps and bandwidth.</span></li>
<li>[14] NI. <a href="https://www.ni.com/en/shop/data-acquisition/measurement-fundamentals/analog-fundamentals/understanding-ffts-and-windowing.html">Understanding FFTs and Windowing</a>.<span>Recording length, leakage and windows.</span></li>
<li>[15] ISO 20816-1. <a href="https://www.iso.org/standard/89921.html">Measurement and evaluation of machine vibration</a>.<span>General guidance on evaluating machine vibration.</span></li>
<li>[16] US Department of Energy. <a href="https://www.energy.gov/sites/default/files/2014/04/f15/amo_motors_guidebook_web.pdf">Motor systems guidebook</a>; Fluke, <a href="https://media.fluke.com/3af89dee-c7a5-4f55-a21a-b10600677b82_original%20file.pdf">drive measurements</a>.<span>Power boundaries in drive systems and measuring drive outputs.</span></li>
<li>[17] Zephyr Project. <a href="https://docs.zephyrproject.org/latest/hardware/peripherals/dma.html">Direct Memory Access</a>.<span>DMA, memory ownership and cache responsibilities.</span></li>
<li>[18] Beckhoff. <a href="https://infosys.beckhoff.com/content/1033/ep3751-0260/18408847755.html">Oversampling</a>.<span>Several samples acquired within one communication cycle.</span></li>
<li>[19] Zephyr Project. <a href="https://docs.zephyrproject.org/latest/services/task_wdt/index.html">Task Watchdog</a>.<span>Supervising several tasks with one watchdog.</span></li>
<li>[20] Emerson. <a href="https://www.emerson.com/is/content/emerson/it/final-control/flow-controls/valves/documents/control-valve-handbook-en-3661206.pdf#page=37">Control Valve Handbook</a>, chapter 2.<span>Dead band, friction and valve response.</span></li>
<li>[21] IEC. <a href="https://webstore.iec.ch/en/publication/31007">IEC 61131-2</a> and <a href="https://webstore.iec.ch/en/publication/2447">IEC 60529</a>.<span>Programmable-controller equipment requirements and enclosure protection.</span></li>
<li>[22] IEC 60068-2-64. <a href="https://webstore.iec.ch/en/publication/104354">Environmental testing — broadband random vibration</a>.<span>An example environmental test method.</span></li>
<li>[23] European Union. <a href="https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32014L0034">Directive 2014/34/EU</a>.<span>Equipment for potentially explosive atmospheres.</span></li>
<li>[24] ISO 13849-1:2023, <a href="https://www.iso.org/standard/73481.html">safety-related parts of control systems</a>; OSHA, <a href="https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.147">29 CFR 1910.147</a>.<span>Safety-related control and hazardous-energy control.</span></li>
</ol>

The conveyor, its observations and the installation details in this chapter are synthetic teaching examples. Drawings are simplified, and the interactive explorers are educational models, not engineering tools. Standards are described by their published scope; their full texts were not reviewed clause by clause.

## Revision History
| Version | Date | Changes |
|---------|------|---------|
| v1.0 | 2026-12-14 | Initial website edition, condensed from the manuscript (version 2.0, December 2026). |
