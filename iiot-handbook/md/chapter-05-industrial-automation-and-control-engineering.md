# Industrial Automation and Control Engineering

## If You Only Read One Section

> **Automation does two jobs. It holds a quantity where it should be, and it decides what may happen next.** The first job is regulation. The second is sequencing. Most surprises on a machine come from confusing a request, a permission and a result.

Material lands on our conveyor and the belt starts to slow down. The drives push harder. The belt returns to 2 m/s. Nobody touched a button.

That is **regulation**: measure, compare, correct, and repeat.

But another machine sits upstream, and it feeds material onto the belt. May it start before the belt is up to speed? Should it keep going when a drive reports a fault? When the fault disappears, may everything start moving again on its own? Those questions belong to **sequencing**.

<figure class="ix-fig">
<div class="ix-cols ix-2">
<svg class="ix-svg" viewBox="0 0 320 170" role="img" aria-labelledby="f5s1">
<title id="f5s1">Regulation. The belt speed dips when material arrives and returns to its target.</title>
<text x="160" y="20" text-anchor="middle" class="t-b">Regulation</text><path d="M20 58.3H300" class="ln ln-dash"/><text x="300" y="50" text-anchor="end" class="t-xs">target</text><polyline points="20.0,58.3 22.3,58.3 24.7,58.3 27.0,58.3 29.3,58.3 31.7,58.3 34.0,58.3 36.3,58.3 38.7,58.3 41.0,58.3 43.3,58.3 45.7,73.5 48.0,83.5 50.3,89.4 52.7,92.4 55.0,93.4 57.3,93.1 59.7,91.8 62.0,90.0 64.3,87.9 66.7,85.6 69.0,83.3 71.3,81.0 73.7,78.9 76.0,76.8 78.3,74.9 80.7,73.2 83.0,71.6 85.3,70.2 87.7,68.9 90.0,67.7 92.3,66.6 94.7,65.7 97.0,64.9 99.3,64.1 101.7,63.4 104.0,62.8 106.3,62.3 108.7,61.9 111.0,61.4 113.3,61.1 115.7,60.8 118.0,60.5 120.3,60.2 122.7,60.0 125.0,59.8 127.3,59.6 129.7,59.5 132.0,59.3 134.3,59.2 136.7,59.1 139.0,59.0 141.3,58.9 143.7,58.9 146.0,58.8 148.3,58.8 150.7,58.7 153.0,58.7 155.3,58.6 157.7,58.6 160.0,58.6 162.3,58.5 164.7,58.5 167.0,58.5 169.3,58.5 171.7,58.5 174.0,58.4 176.3,58.4 178.7,58.4 181.0,58.4 183.3,58.4 185.7,58.4 188.0,58.4 190.3,58.4 192.7,58.4 195.0,58.4 197.3,58.4 199.7,58.4 202.0,58.4 204.3,58.4 206.7,58.4 209.0,58.3 211.3,58.3 213.7,58.3 216.0,58.3 218.3,58.3 220.7,58.3 223.0,58.3 225.3,58.3 227.7,58.3 230.0,58.3 232.3,58.3 234.7,58.3 237.0,58.3 239.3,58.3 241.7,58.3 244.0,58.3 246.3,58.3 248.7,58.3 251.0,58.3 253.3,58.3 255.7,58.3 258.0,58.3 260.3,58.3 262.7,58.3 265.0,58.3 267.3,58.3 269.7,58.3 272.0,58.3 274.3,58.3 276.7,58.3 279.0,58.3 281.3,58.3 283.7,58.3 286.0,58.3 288.3,58.3 290.7,58.3 293.0,58.3 295.3,58.3 297.7,58.3 300.0,58.3" class="series s-teal"/><text x="54" y="138" class="t-xs">material arrives</text><text x="160" y="162" text-anchor="middle" class="t-s">Hold the speed</text>
</svg>
<svg class="ix-svg" viewBox="0 0 320 170" role="img" aria-labelledby="f5s2">
<title id="f5s2">Sequencing. The belt is asked to run. Only when its speed is confirmed may the feeder deliver.</title>
<text x="160" y="20" text-anchor="middle" class="t-b">Sequencing</text><rect x="50" y="34" width="220" height="28" rx="6" class="box"/><text x="160" y="53" text-anchor="middle" class="t-s">Belt asked to run</text><path d="M160 62V72" class="ln"/><path d="M160 80l-5 -9h10z" class="f-line"/><rect x="50" y="80" width="220" height="28" rx="6" class="box-amber"/><text x="160" y="99" text-anchor="middle" class="t-s">Speed confirmed?</text><path d="M160 108V116" class="ln"/><path d="M160 124l-5 -9h10z" class="f-line"/><rect x="50" y="124" width="220" height="28" rx="6" class="box-teal"/><text x="160" y="143" text-anchor="middle" class="t-s">Feeder may deliver</text>
</svg>
</div>
<figcaption><b>Figure 5.1 — Two jobs on one machine.</b> Regulation never finishes. Sequencing moves from step to step. Protecting people is a third job, with its own design.</figcaption>
</figure>

[Chapter 4](chapter-04-sensors-actuators-and-embedded-systems.html) gave us trustworthy measurements and verified actions. This chapter connects them into a working control system: how a controller reacts, how a PLC runs its program, what a drive decides for itself, how three drives share one belt, and how the conveyor and its feeder start and stop in the right order.

One thing matters above all for anyone who connects software to a machine: **most of these decisions were already made before you arrived.** Find them before you add another system that decides about the same equipment.

## The Opening Problem: The Operator Presses Start

The belt stands still. The operator presses **Start** on the screen. Nothing moves.

The software engineer checks the network logs. The request arrived. The operator presses Start again. Still nothing.

Then the automation engineer opens the controller's live view. The sequence is waiting, because Drive 1 reports "not ready". The screen never said so.

<figure class="ix-fig ix-anim" data-ix-anim>
<ol class="ix-row ix-seq" style="--ix-dur: 7s">
<li class="ix-node ix-teal"><b>Screen</b><span>Request sent</span></li>
<li class="ix-node ix-red"><b>PLC</b><span>Not now: drive not ready</span></li>
<li class="ix-node"><b>Drive</b><span>Never asked</span></li>
<li class="ix-node"><b>Belt</b><span>Standing still</span></li>
<li class="ix-node"><b>Material</b><span>None</span></li>
</ol>
<figcaption><b>Figure 5.2 — From the button to the material.</b> The request stopped at the second box. The screen only confirmed the first.</figcaption>
</figure>

Sending the request a third time would not help. It already arrived. What was missing is a *reason*, and nobody had shown it to the person who needed it.

Each part of the machine answers a different question.

| Part | The question it can answer |
|---|---|
| Operator screen | Was the request sent, and what became of it? |
| Controller (PLC) | Is this operation allowed right now? |
| Drive | Is the drive ready, and is it following its orders? |
| Belt speed sensor | Is the belt really moving? |
| Material scale | Is material really arriving? |

**A "yes" from one row never proves the next one.**

## Foundations of Control

### The loop

Four words are enough to describe any control loop. The **setpoint** is what you want: 2 m/s. The **measurement** is what you have. The **controller** compares the two and decides on a correction. The actuator, here the drives, carries it out. Engineers call the thing being controlled the **plant**, even when it is a single belt.

<figure class="ix-fig ix-anim" data-ix-anim>
<svg class="ix-svg" viewBox="0 0 640 240" role="img" aria-labelledby="f5s3">
<title id="f5s3">The control loop of the belt. The target and the measured speed go into the controller. The controller orders effort from the drives. The drives move the belt. A sensor returns the measured speed to the controller. New material disturbs the belt from outside.</title>
<text x="50" y="66" text-anchor="middle" class="t-b">Target</text><text x="50" y="86" text-anchor="middle" class="t-s">2 m/s</text><path d="M88 74H130" class="ln"/><path d="M140 74l-9 -5v10z" class="f-line"/><rect x="140" y="46" width="120" height="56" rx="6" class="box-violet"/><text x="200" y="70" text-anchor="middle" class="t-b">Controller</text><text x="200" y="89" text-anchor="middle" class="t-xs">compare, correct</text><path d="M260 74H308" class="ln s-violet ix-beltmove" style="stroke-dasharray: 12 10; animation-duration: 1.2s; animation-direction: reverse"/><path d="M318 74l-9 -5v10z" class="f-violet"/><rect x="318" y="46" width="100" height="56" rx="6" class="box-teal"/><text x="368" y="70" text-anchor="middle" class="t-b">Drives</text><text x="368" y="89" text-anchor="middle" class="t-xs">push harder</text><path d="M418 74H454" class="ln s-teal ix-beltmove" style="stroke-dasharray: 12 10; animation-duration: 1.2s; animation-direction: reverse"/><path d="M464 74l-9 -5v10z" class="f-teal"/><path d="M484 74H606A10 10 0 0 1 606 94H484A10 10 0 0 1 484 74" fill="none" stroke="var(--ix-ink)" stroke-width="3" stroke-dasharray="12 10" class="ix-beltmove" style="animation-duration: .6s"/><circle cx="484" cy="84" r="6" class="metal"/><circle cx="606" cy="84" r="6" class="metal"/><path d="M500 72q20 -22 40 0z" class="material"/><path d="M552 72q20 -22 40 0z" class="material"/><text x="546" y="14" text-anchor="middle" class="t-s t-amber">Disturbance: more material</text><path d="M546 20V36" class="ln s-amber"/><path d="M546 46l-5 -9h10z" class="f-amber"/><circle cx="546" cy="118" r="11" class="box-teal"/><text x="564" y="123" class="t-xs">sensor</text><path d="M546 129V190H200V112" class="ln ix-beltmove" style="stroke-dasharray: 12 10; animation-duration: 1.2s; animation-direction: reverse"/><path d="M200 102l-5 9h10z" class="f-line"/><text x="373" y="182" text-anchor="middle" class="t-s">Measured speed</text><text x="373" y="212" text-anchor="middle" class="t-xs">Round and round, many times per second</text>
</svg>
<figcaption><b>Figure 5.3 — The feedback loop.</b> The controller never hears "material has arrived". It only sees the speed change, and that is enough.</figcaption>
</figure>

Anything that disturbs the plant without being asked to is a **disturbance**: more material, a stiff bearing, a cold gearbox. The strength of feedback is that it does not need to know the cause. It sees the effect and corrects it [1].

### Three ways to act

Not every controller looks at the result.

<figure class="ix-fig">
<div class="ix-cols">
<svg class="ix-svg" viewBox="0 0 200 190" role="img" aria-labelledby="f5s4">
<title id="f5s4">Open loop. The feeder runs at a fixed setting and nobody measures the material flow.</title>
<text x="100" y="18" text-anchor="middle" class="t-b">Open loop</text><path d="M24 44h50l-14 30h-22z" class="metal"/><path d="M30 96H170A10 10 0 0 1 170 116H30A10 10 0 0 1 30 96" fill="none" stroke="var(--ix-ink)" stroke-width="3" stroke-dasharray="12 10"/><circle cx="30" cy="106" r="6" class="metal"/><circle cx="170" cy="106" r="6" class="metal"/><path d="M44 94q18 -22 36 0z" class="material"/><path d="M100 94q11 -22 22 0z" class="material"/><text x="128" y="56" text-anchor="middle" class="t-xs">Fixed</text><text x="128" y="71" text-anchor="middle" class="t-xs">setting</text><path d="M104 60H84" class="ln"/><path d="M76 60l9 -5v10z" class="f-line"/><text x="100" y="152" text-anchor="middle" class="t-s">Nobody checks</text><text x="100" y="170" text-anchor="middle" class="t-s">the flow</text>
</svg>
<svg class="ix-svg" viewBox="0 0 200 190" role="img" aria-labelledby="f5s5">
<title id="f5s5">Feedback. A scale under the belt measures the flow and corrects the feeder.</title>
<text x="100" y="18" text-anchor="middle" class="t-b">Feedback</text><path d="M24 44h50l-14 30h-22z" class="metal"/><path d="M30 96H170A10 10 0 0 1 170 116H30A10 10 0 0 1 30 96" fill="none" stroke="var(--ix-ink)" stroke-width="3" stroke-dasharray="12 10"/><circle cx="30" cy="106" r="6" class="metal"/><circle cx="170" cy="106" r="6" class="metal"/><path d="M44 94q18 -22 36 0z" class="material"/><path d="M112 94q18 -22 36 0z" class="material"/><rect x="114" y="120" width="34" height="16" rx="6" class="box-teal"/><text x="156" y="133" class="t-xs">scale</text><path d="M184 112V58H86" class="ln s-teal"/><path d="M76 58l9 -5v10z" class="f-teal"/><text x="134" y="50" text-anchor="middle" class="t-xs t-teal">correct</text><text x="100" y="158" text-anchor="middle" class="t-s">Acts after the flow</text><text x="100" y="176" text-anchor="middle" class="t-s">has changed</text>
</svg>
<svg class="ix-svg" viewBox="0 0 200 190" role="img" aria-labelledby="f5s6">
<title id="f5s6">Feedforward. The feeder tells the belt drive that more material is coming, so the drive prepares early.</title>
<text x="100" y="18" text-anchor="middle" class="t-b">Feedforward</text><path d="M24 44h50l-14 30h-22z" class="metal"/><path d="M30 96H170A10 10 0 0 1 170 116H30A10 10 0 0 1 30 96" fill="none" stroke="var(--ix-ink)" stroke-width="3" stroke-dasharray="12 10"/><circle cx="30" cy="106" r="6" class="metal"/><circle cx="170" cy="106" r="6" class="metal"/><path d="M40 94q21 -22 42 0z" class="material"/><rect x="140" y="44" width="50" height="26" rx="6" class="box-amber"/><text x="165" y="62" text-anchor="middle" class="t-xs">Drive</text><path d="M76 57H130" class="ln s-amber"/><path d="M140 57l-9 -5v10z" class="f-amber"/><text x="106" y="49" text-anchor="middle" class="t-xs t-amber">more!</text><path d="M165 70V92" class="ln s-amber"/><text x="100" y="152" text-anchor="middle" class="t-s">Acts before the</text><text x="100" y="170" text-anchor="middle" class="t-s">speed drops</text>
</svg>
</div>
<figcaption><b>Figure 5.4 — Order, correct, prepare.</b> Real machines mix all three, often inside the same conveyor.</figcaption>
</figure>

**Open loop** means sending an order and hoping. It is fine when little changes. **Feedback** corrects what it measures, but only after something has gone wrong. **Feedforward** acts on advance notice, before the speed drops. It depends on a good guess, so it is normally combined with feedback, which cleans up what the guess missed [2].

Always ask *open or closed around what?* A feeder can control its motor speed perfectly and still have no idea how much material it delivers.

### From simple to clever

The simplest controller only switches. A cabinet fan goes on at 50 °C and off at 40 °C. The gap between the two keeps it from clicking on and off all day [3].

<figure class="ix-fig">
<svg class="ix-svg ix-compact" viewBox="0 0 340 190" role="img" aria-labelledby="f5s7">
<title id="f5s7">Cabinet temperature rising and falling between 40 and 50 degrees. The fan switches on at the upper line and off at the lower line.</title>
<path d="M20 50H320" class="ln ln-dash s-red"/><path d="M20 110H320" class="ln ln-dash s-teal"/><text x="160" y="42" text-anchor="middle" class="t-xs t-red">on at 50 °C</text><text x="160" y="126" text-anchor="middle" class="t-xs t-teal">off at 40 °C</text><polyline points="20,100 92,50 142,110 222,50 272,110 320,80" class="series s-amber"/><rect x="20" y="142" width="300" height="20" rx="6" class="box"/><rect x="92" y="142" width="50" height="20" class="f-teal"/><rect x="222" y="142" width="50" height="20" class="f-teal"/><text x="117" y="180" text-anchor="middle" class="t-xs">fan on</text><text x="247" y="180" text-anchor="middle" class="t-xs">fan on</text>
</svg>
<figcaption><b>Figure 5.5 — On/off control of a cabinet fan.</b> Bring the two limits together and the fan would switch far more often.</figcaption>
</figure>

A belt needs something smoother. The standard answer is built from up to three parts, and you will meet their initials everywhere: **P**, **I** and **D**.

- **Proportional**: the bigger the difference, the harder the push.
- **Integral**: if a difference lasts, keep adding a little more.
- **Derivative**: if things are changing fast, react early. It also reacts to measurement noise, so it is often left out [4].

Many industrial loops use only P and I. Try it on the belt.

<figure class="ix-fig" data-ix="regulate">
<p class="ix-title">Controller explorer · a heavy load lands on the belt</p>
<svg class="ix-svg ix-compact" viewBox="0 0 340 186" role="img" aria-labelledby="f5s12">
<title id="f5s12">Belt speed over 60 seconds. A load arrives after 5 seconds. With a proportional controller the speed settles at 1.93 meters per second, below the target of 2.</title>
<path d="M44 20V160H330" class="axis"/><text x="38" y="136" text-anchor="end" class="t-xs">1.8</text><text x="38" y="80" text-anchor="end" class="t-xs">2.0</text><path d="M44 76.0H330" class="ln ln-dash"/><text x="330" y="32" text-anchor="end" class="t-xs">dashed: target</text><path d="M67.8 20V160" class="grid"/><text x="71.8" y="32" class="t-xs">load arrives</text><polyline data-ix-line points="44.0,76.0 46.4,76.0 48.8,76.0 51.1,76.0 53.5,76.0 55.9,76.0 58.3,76.0 60.7,76.0 63.1,76.0 65.5,76.0 67.8,76.0 70.2,82.4 72.6,86.7 75.0,89.5 77.4,91.3 79.8,92.5 82.1,93.2 84.5,93.7 86.9,94.1 89.3,94.3 91.7,94.4 94.0,94.5 96.4,94.6 98.8,94.6 101.2,94.6 103.6,94.6 106.0,94.6 108.4,94.7 110.7,94.7 113.1,94.7 115.5,94.7 117.9,94.7 120.3,94.7 122.7,94.7 125.0,94.7 127.4,94.7 129.8,94.7 132.2,94.7 134.6,94.7 136.9,94.7 139.3,94.7 141.7,94.7 144.1,94.7 146.5,94.7 148.9,94.7 151.3,94.7 153.6,94.7 156.0,94.7 158.4,94.7 160.8,94.7 163.2,94.7 165.6,94.7 167.9,94.7 170.3,94.7 172.7,94.7 175.1,94.7 177.5,94.7 179.8,94.7 182.2,94.7 184.6,94.7 187.0,94.7 189.4,94.7 191.8,94.7 194.2,94.7 196.5,94.7 198.9,94.7 201.3,94.7 203.7,94.7 206.1,94.7 208.4,94.7 210.8,94.7 213.2,94.7 215.6,94.7 218.0,94.7 220.4,94.7 222.8,94.7 225.1,94.7 227.5,94.7 229.9,94.7 232.3,94.7 234.7,94.7 237.1,94.7 239.4,94.7 241.8,94.7 244.2,94.7 246.6,94.7 249.0,94.7 251.3,94.7 253.7,94.7 256.1,94.7 258.5,94.7 260.9,94.7 263.3,94.7 265.6,94.7 268.0,94.7 270.4,94.7 272.8,94.7 275.2,94.7 277.6,94.7 279.9,94.7 282.3,94.7 284.7,94.7 287.1,94.7 289.5,94.7 291.9,94.7 294.3,94.7 296.6,94.7 299.0,94.7 301.4,94.7 303.8,94.7 306.2,94.7 308.6,94.7 310.9,94.7 313.3,94.7 315.7,94.7 318.1,94.7 320.5,94.7 322.8,94.7 325.2,94.7 327.6,94.7 330.0,94.7" class="series s-teal"/><text x="44" y="178" text-anchor="middle" class="t-xs">0</text><text x="330" y="178" text-anchor="end" class="t-xs">60 s</text><text x="187" y="178" text-anchor="middle" class="t-xs">belt speed in m/s</text>
</svg>
<div class="ix-grid ix-2 ix-pair" style="margin-top: .75rem">
<div class="ix-readout"><span class="ix-k">Lowest speed</span><span class="ix-v" data-ix-low>1.93 m/s</span></div>
<div class="ix-readout"><span class="ix-k">Settles at</span><span class="ix-v" data-ix-end>1.93 m/s</span></div>
</div>
<p class="ix-status" data-ix-status style="--ix-c: var(--ix-amber)"><b>It settles, but too low.</b> The belt stays at 1.93 m/s. This controller only pushes while there is a difference, so a difference remains.</p>
<div class="ix-controls ix-live" hidden>
<label>How hard it reacts <input type="range" min="0" max="6" step="1" value="2" data-ix-slider aria-label="Strength of the controller reaction, from off to 6"> <output>2</output></label>
<button type="button" class="ix-btn" data-ix-integral aria-pressed="false">Integral part</button>
<button type="button" class="ix-btn" data-ix-late aria-pressed="false">Late measurement</button>
</div>
<figcaption><b>Figure 5.6 — Try to bring the belt back to 2 m/s.</b> Switch on the integral part: the gap closes. Then make the measurement late and turn the reaction up to 5. Simplified model with illustrative values.</figcaption>
</figure>

Two lessons hide in this figure. Without the integral part, the belt settles **below** its target, because the push only exists while there is a difference [4]. And with a late measurement, a setting that worked well begins to swing [5]. **The same controller can be good or bad depending on how fresh its measurement is.** That is why Chapter 4 cared so much about timing.

### Reading the trend

You rarely see the controller's inside. You see its trace on a screen, and four shapes cover most cases.

<figure class="ix-fig">
<div class="ix-cols ix-2">
<svg class="ix-svg" viewBox="0 0 320 136" role="img" aria-labelledby="f5s8">
<title id="f5s8">The speed drops and stays below its target.</title>
<text x="160" y="18" text-anchor="middle" class="t-b">Settles too low</text><path d="M14 56.7H306" class="ln ln-dash"/><polyline points="14.0,56.7 16.4,56.7 18.9,56.7 21.3,56.7 23.7,56.7 26.2,56.7 28.6,56.7 31.0,56.7 33.5,56.7 35.9,56.7 38.3,56.7 40.8,61.1 43.2,64.5 45.6,67.1 48.1,69.1 50.5,70.6 52.9,71.8 55.4,72.7 57.8,73.4 60.2,73.9 62.7,74.3 65.1,74.6 67.5,74.9 70.0,75.0 72.4,75.2 74.8,75.3 77.3,75.4 79.7,75.4 82.1,75.5 84.6,75.5 87.0,75.5 89.4,75.6 91.9,75.6 94.3,75.6 96.7,75.6 99.2,75.6 101.6,75.6 104.0,75.6 106.5,75.6 108.9,75.6 111.3,75.6 113.8,75.6 116.2,75.6 118.6,75.6 121.1,75.6 123.5,75.6 125.9,75.6 128.4,75.6 130.8,75.6 133.2,75.6 135.7,75.6 138.1,75.6 140.5,75.6 143.0,75.6 145.4,75.6 147.8,75.6 150.3,75.6 152.7,75.6 155.1,75.6 157.6,75.6 160.0,75.6 162.4,75.6 164.9,75.6 167.3,75.6 169.7,75.6 172.2,75.6 174.6,75.6 177.0,75.6 179.5,75.6 181.9,75.6 184.3,75.6 186.8,75.6 189.2,75.6 191.6,75.6 194.1,75.6 196.5,75.6 198.9,75.6 201.4,75.6 203.8,75.6 206.2,75.6 208.7,75.6 211.1,75.6 213.5,75.6 216.0,75.6 218.4,75.6 220.8,75.6 223.3,75.6 225.7,75.6 228.1,75.6 230.6,75.6 233.0,75.6 235.4,75.6 237.9,75.6 240.3,75.6 242.7,75.6 245.2,75.6 247.6,75.6 250.0,75.6 252.5,75.6 254.9,75.6 257.3,75.6 259.8,75.6 262.2,75.6 264.6,75.6 267.1,75.6 269.5,75.6 271.9,75.6 274.4,75.6 276.8,75.6 279.2,75.6 281.7,75.6 284.1,75.6 286.5,75.6 289.0,75.6 291.4,75.6 293.8,75.6 296.3,75.6 298.7,75.6 301.1,75.6 303.6,75.6 306.0,75.6" class="series s-amber"/><text x="160" y="128" text-anchor="middle" class="t-s">A difference remains</text>
</svg>
<svg class="ix-svg" viewBox="0 0 320 136" role="img" aria-labelledby="f5s9">
<title id="f5s9">The speed drops and returns to its target.</title>
<text x="160" y="18" text-anchor="middle" class="t-b">Recovers</text><path d="M14 56.7H306" class="ln ln-dash"/><polyline points="14.0,56.7 16.4,56.7 18.9,56.7 21.3,56.7 23.7,56.7 26.2,56.7 28.6,56.7 31.0,56.7 33.5,56.7 35.9,56.7 38.3,56.7 40.8,61.0 43.2,63.8 45.6,65.5 48.1,66.4 50.5,66.7 52.9,66.6 55.4,66.2 57.8,65.7 60.2,65.1 62.7,64.4 65.1,63.8 67.5,63.1 70.0,62.5 72.4,62.0 74.8,61.4 77.3,60.9 79.7,60.5 82.1,60.1 84.6,59.7 87.0,59.4 89.4,59.1 91.9,58.8 94.3,58.6 96.7,58.3 99.2,58.2 101.6,58.0 104.0,57.8 106.5,57.7 108.9,57.6 111.3,57.5 113.8,57.4 116.2,57.3 118.6,57.2 121.1,57.2 123.5,57.1 125.9,57.1 128.4,57.0 130.8,57.0 133.2,57.0 135.7,56.9 138.1,56.9 140.5,56.9 143.0,56.9 145.4,56.8 147.8,56.8 150.3,56.8 152.7,56.8 155.1,56.8 157.6,56.8 160.0,56.8 162.4,56.8 164.9,56.8 167.3,56.7 169.7,56.7 172.2,56.7 174.6,56.7 177.0,56.7 179.5,56.7 181.9,56.7 184.3,56.7 186.8,56.7 189.2,56.7 191.6,56.7 194.1,56.7 196.5,56.7 198.9,56.7 201.4,56.7 203.8,56.7 206.2,56.7 208.7,56.7 211.1,56.7 213.5,56.7 216.0,56.7 218.4,56.7 220.8,56.7 223.3,56.7 225.7,56.7 228.1,56.7 230.6,56.7 233.0,56.7 235.4,56.7 237.9,56.7 240.3,56.7 242.7,56.7 245.2,56.7 247.6,56.7 250.0,56.7 252.5,56.7 254.9,56.7 257.3,56.7 259.8,56.7 262.2,56.7 264.6,56.7 267.1,56.7 269.5,56.7 271.9,56.7 274.4,56.7 276.8,56.7 279.2,56.7 281.7,56.7 284.1,56.7 286.5,56.7 289.0,56.7 291.4,56.7 293.8,56.7 296.3,56.7 298.7,56.7 301.1,56.7 303.6,56.7 306.0,56.7" class="series s-teal"/><text x="160" y="128" text-anchor="middle" class="t-s">Dips, then returns</text>
</svg>
<svg class="ix-svg" viewBox="0 0 320 136" role="img" aria-labelledby="f5s10">
<title id="f5s10">The speed keeps swinging above and below its target.</title>
<text x="160" y="18" text-anchor="middle" class="t-b">Swings</text><path d="M14 56.7H306" class="ln ln-dash"/><polyline points="14.0,56.7 15.2,56.7 16.4,56.7 17.6,56.7 18.9,56.7 20.1,56.7 21.3,56.7 22.5,56.7 23.7,56.7 24.9,56.7 26.2,56.7 27.4,56.7 28.6,56.7 29.8,56.7 31.0,56.7 32.3,56.7 33.5,56.7 34.7,56.7 35.9,56.7 37.1,56.7 38.3,56.7 39.5,59.0 40.8,61.2 42.0,63.2 43.2,65.1 44.4,66.9 45.6,68.6 46.9,69.9 48.1,70.4 49.3,70.1 50.5,69.2 51.7,67.5 52.9,65.3 54.2,62.5 55.4,59.3 56.6,56.0 57.8,52.8 59.0,49.9 60.2,47.6 61.5,46.0 62.7,45.3 63.9,45.6 65.1,46.8 66.3,49.0 67.5,51.9 68.8,55.5 70.0,59.5 71.2,63.5 72.4,67.2 73.6,70.5 74.8,72.9 76.0,74.3 77.3,74.5 78.5,73.5 79.7,71.2 80.9,67.7 82.1,63.6 83.3,59.7 84.6,56.1 85.8,52.7 87.0,49.5 88.2,46.7 89.4,45.1 90.7,44.6 91.9,45.3 93.1,47.0 94.3,49.6 95.5,53.2 96.7,57.4 97.9,62.0 99.2,66.5 100.4,70.6 101.6,74.0 102.8,76.4 104.0,77.6 105.3,77.4 106.5,75.7 107.7,72.7 108.9,68.5 110.1,64.3 111.3,60.4 112.6,56.7 113.8,53.2 115.0,50.0 116.2,47.3 117.4,45.7 118.6,45.4 119.8,46.2 121.1,48.0 122.3,50.8 123.5,54.4 124.7,58.7 125.9,63.3 127.2,67.7 128.4,71.7 129.6,75.0 130.8,77.3 132.0,78.2 133.2,77.7 134.4,75.8 135.7,72.5 136.9,68.2 138.1,64.0 139.3,60.1 140.5,56.4 141.8,53.0 143.0,49.8 144.2,47.2 145.4,45.9 146.6,45.8 147.8,46.7 149.1,48.7 150.3,51.6 151.5,55.4 152.7,59.8 153.9,64.3 155.1,68.7 156.3,72.6 157.6,75.7 158.8,77.7 160.0,78.4 161.2,77.6 162.4,75.4 163.6,71.8 164.9,67.5 166.1,63.4 167.3,59.5 168.5,55.9 169.7,52.5 170.9,49.3 172.2,47.0 173.4,45.9 174.6,46.0 175.8,47.2 177.0,49.3 178.3,52.4 179.5,56.4 180.7,60.8 181.9,65.3 183.1,69.6 184.3,73.4 185.6,76.3 186.8,78.0 188.0,78.4 189.2,77.3 190.4,74.8 191.6,71.0 192.9,66.7 194.1,62.6 195.3,58.8 196.5,55.2 197.7,51.8 198.9,48.8 200.1,46.7 201.4,45.9 202.6,46.2 203.8,47.6 205.0,49.9 206.2,53.2 207.4,57.3 208.7,61.7 209.9,66.3 211.1,70.5 212.3,74.1 213.5,76.7 214.8,78.2 216.0,78.3 217.2,77.0 218.4,74.2 219.6,70.1 220.8,65.8 222.1,61.8 223.3,58.1 224.5,54.5 225.7,51.2 226.9,48.2 228.1,46.5 229.4,45.9 230.6,46.4 231.8,48.0 233.0,50.5 234.2,54.0 235.4,58.2 236.6,62.7 237.9,67.2 239.1,71.3 240.3,74.7 241.5,77.2 242.7,78.4 243.9,78.2 245.2,76.5 246.4,73.4 247.6,69.2 248.8,65.0 250.0,61.0 251.3,57.3 252.5,53.8 253.7,50.5 254.9,47.8 256.1,46.3 257.3,45.9 258.6,46.7 259.8,48.4 261.0,51.2 262.2,54.9 263.4,59.1 264.6,63.7 265.9,68.1 267.1,72.1 268.3,75.3 269.5,77.5 270.7,78.5 271.9,77.9 273.1,76.0 274.4,72.6 275.6,68.3 276.8,64.1 278.0,60.2 279.2,56.6 280.4,53.1 281.7,49.9 282.9,47.4 284.1,46.1 285.3,46.0 286.5,46.9 287.8,48.9 289.0,51.9 290.2,55.7 291.4,60.1 292.6,64.6 293.8,69.0 295.1,72.8 296.3,75.9 297.5,77.8 298.7,78.5 299.9,77.7 301.1,75.4 302.4,71.8 303.6,67.4 304.8,63.3 306.0,59.4" class="series s-red"/><text x="160" y="128" text-anchor="middle" class="t-s">Over and under, again and again</text>
</svg>
<svg class="ix-svg" viewBox="0 0 320 136" role="img" aria-labelledby="f5s11">
<title id="f5s11">The speed falls far below its target and stays there because the drives can give no more.</title>
<text x="160" y="18" text-anchor="middle" class="t-b">At the limit</text><path d="M14 56.7H306" class="ln ln-dash"/><polyline points="14.0,56.7 16.4,56.7 18.9,56.7 21.3,56.7 23.7,56.7 26.2,56.7 28.6,56.7 31.0,56.7 33.5,56.7 35.9,56.7 38.3,56.7 40.8,63.3 43.2,67.7 45.6,71.3 48.1,74.5 50.5,77.3 52.9,79.8 55.4,82.0 57.8,83.9 60.2,85.6 62.7,87.1 65.1,88.5 67.5,89.6 70.0,90.6 72.4,91.6 74.8,92.4 77.3,93.1 79.7,93.7 82.1,94.2 84.6,94.7 87.0,95.1 89.4,95.5 91.9,95.8 94.3,96.1 96.7,96.4 99.2,96.6 101.6,96.8 104.0,97.0 106.5,97.2 108.9,97.3 111.3,97.4 113.8,97.5 116.2,97.6 118.6,97.7 121.1,97.8 123.5,97.8 125.9,97.9 128.4,97.9 130.8,98.0 133.2,98.0 135.7,98.1 138.1,98.1 140.5,98.1 143.0,98.1 145.4,98.2 147.8,98.2 150.3,98.2 152.7,98.2 155.1,98.2 157.6,98.2 160.0,98.3 162.4,98.3 164.9,98.3 167.3,98.3 169.7,98.3 172.2,98.3 174.6,98.3 177.0,98.3 179.5,98.3 181.9,98.3 184.3,98.3 186.8,98.3 189.2,98.3 191.6,98.3 194.1,98.3 196.5,98.3 198.9,98.3 201.4,98.3 203.8,98.3 206.2,98.3 208.7,98.3 211.1,98.3 213.5,98.3 216.0,98.3 218.4,98.3 220.8,98.3 223.3,98.3 225.7,98.3 228.1,98.3 230.6,98.3 233.0,98.3 235.4,98.3 237.9,98.3 240.3,98.3 242.7,98.3 245.2,98.3 247.6,98.3 250.0,98.3 252.5,98.3 254.9,98.3 257.3,98.3 259.8,98.3 262.2,98.3 264.6,98.3 267.1,98.3 269.5,98.3 271.9,98.3 274.4,98.3 276.8,98.3 279.2,98.3 281.7,98.3 284.1,98.3 286.5,98.3 289.0,98.3 291.4,98.3 293.8,98.3 296.3,98.3 298.7,98.3 301.1,98.3 303.6,98.3 306.0,98.3" class="series s-violet"/><text x="160" y="128" text-anchor="middle" class="t-s">The drives can give no more</text>
</svg>
</div>
<ul class="ix-legend"><li class="ix-dash" style="--ix-c: var(--ix-line)">Target</li><li style="--ix-c: var(--ix-ink)">Measured speed (solid line)</li></ul>
<figcaption><b>Figure 5.7 — Four shapes worth recognizing.</b> The shape tells you what to check next. It does not tell you the cause. Illustrative.</figcaption>
</figure>

Before anyone touches a tuning value, look at four signals on one time axis: the setpoint, the measurement, the controller's output and any active limit. Maybe the setpoint itself is moving. Maybe the sensor is noisy. Maybe the drive is at its limit. Bad tuning is only one possible cause.

### When the drives can give no more

A controller can ask for more than the machine can give. This is **saturation**. The integral part does not notice. It keeps adding up a correction that nobody can deliver, and when the overload ends, that stored correction has to go somewhere. This is called **windup** [6].

<figure class="ix-fig" data-ix="windup">
<p class="ix-title">Windup explorer · an overload the drives cannot meet</p>
<svg class="ix-svg ix-compact" viewBox="0 0 340 186" role="img" aria-labelledby="f5s13">
<title id="f5s13">Belt speed during and after a ten second overload. Without protection the speed shoots above its target and stays there for about thirty seconds. With anti-windup it returns within a few seconds.</title>
<rect data-ix-zone x="59.9" y="20" width="31.8" height="140" class="area-amber"/><path d="M44 20V160H330" class="axis"/><text x="38" y="76.5" text-anchor="end" class="t-xs">2.0</text><text x="38" y="146.5" text-anchor="end" class="t-xs">1.6</text><path d="M44 72.5H330" class="ln ln-dash"/><polyline data-ix-free points="44.0,72.5 45.6,72.5 47.2,72.5 48.8,72.5 50.4,72.5 51.9,72.5 53.5,72.5 55.1,72.5 56.7,72.5 58.3,72.5 59.9,72.5 61.5,83.6 63.1,91.0 64.7,97.1 66.2,102.4 67.8,107.2 69.4,111.4 71.0,115.0 72.6,118.3 74.2,121.1 75.8,123.7 77.4,125.9 79.0,127.9 80.5,129.6 82.1,131.1 83.7,132.5 85.3,133.6 86.9,134.7 88.5,135.6 90.1,136.4 91.7,137.1 93.3,125.4 94.8,115.0 96.4,105.8 98.0,97.7 99.6,90.6 101.2,84.3 102.8,78.8 104.4,73.9 106.0,69.6 107.6,65.8 109.1,62.5 110.7,59.5 112.3,56.9 113.9,54.6 115.5,52.6 117.1,50.8 118.7,49.2 120.3,47.9 121.9,46.6 123.4,45.6 125.0,44.6 126.6,43.8 128.2,43.0 129.8,42.4 131.4,41.8 133.0,41.3 134.6,40.8 136.2,40.4 137.7,40.1 139.3,39.8 140.9,39.5 142.5,39.3 144.1,39.1 145.7,38.9 147.3,38.7 148.9,38.6 150.5,38.5 152.0,39.0 153.6,40.2 155.2,41.9 156.8,43.9 158.4,46.0 160.0,48.1 161.6,50.3 163.2,52.3 164.8,54.2 166.3,56.0 167.9,57.7 169.5,59.2 171.1,60.6 172.7,61.9 174.3,63.0 175.9,64.1 177.5,65.0 179.1,65.9 180.6,66.6 182.2,67.3 183.8,67.9 185.4,68.4 187.0,68.9 188.6,69.3 190.2,69.7 191.8,70.0 193.4,70.3 194.9,70.5 196.5,70.8 198.1,71.0 199.7,71.2 201.3,71.3 202.9,71.4 204.5,71.6 206.1,71.7 207.7,71.8 209.2,71.9 210.8,71.9 212.4,72.0 214.0,72.1 215.6,72.1 217.2,72.2 218.8,72.2 220.4,72.2 222.0,72.3 223.5,72.3 225.1,72.3 226.7,72.3 228.3,72.4 229.9,72.4 231.5,72.4 233.1,72.4 234.7,72.4 236.3,72.4 237.8,72.4 239.4,72.4 241.0,72.4 242.6,72.5 244.2,72.5 245.8,72.5 247.4,72.5 249.0,72.5 250.6,72.5 252.1,72.5 253.7,72.5 255.3,72.5 256.9,72.5 258.5,72.5 260.1,72.5 261.7,72.5 263.3,72.5 264.9,72.5 266.4,72.5 268.0,72.5 269.6,72.5 271.2,72.5 272.8,72.5 274.4,72.5 276.0,72.5 277.6,72.5 279.2,72.5 280.7,72.5 282.3,72.5 283.9,72.5 285.5,72.5 287.1,72.5 288.7,72.5 290.3,72.5 291.9,72.5 293.5,72.5 295.0,72.5 296.6,72.5 298.2,72.5 299.8,72.5 301.4,72.5 303.0,72.5 304.6,72.5 306.2,72.5 307.8,72.5 309.3,72.5 310.9,72.5 312.5,72.5 314.1,72.5 315.7,72.5 317.3,72.5 318.9,72.5 320.5,72.5 322.1,72.5 323.6,72.5 325.2,72.5 326.8,72.5 328.4,72.5 330.0,72.5" class="series s-red"/><polyline data-ix-held points="44.0,72.5 45.6,72.5 47.2,72.5 48.8,72.5 50.4,72.5 51.9,72.5 53.5,72.5 55.1,72.5 56.7,72.5 58.3,72.5 59.9,72.5 61.5,83.6 63.1,91.0 64.7,97.1 66.2,102.4 67.8,107.2 69.4,111.4 71.0,115.0 72.6,118.3 74.2,121.1 75.8,123.7 77.4,125.9 79.0,127.9 80.5,129.6 82.1,131.1 83.7,132.5 85.3,133.6 86.9,134.7 88.5,135.6 90.1,136.4 91.7,137.1 93.3,125.4 94.8,115.0 96.4,105.8 98.0,97.7 99.6,90.6 101.2,84.5 102.8,80.0 104.4,76.6 106.0,74.2 107.6,72.6 109.1,71.4 110.7,70.7 112.3,70.2 113.9,69.9 115.5,69.8 117.1,69.8 118.7,69.9 120.3,70.0 121.9,70.1 123.4,70.3 125.0,70.5 126.6,70.6 128.2,70.8 129.8,71.0 131.4,71.1 133.0,71.2 134.6,71.4 136.2,71.5 137.7,71.6 139.3,71.7 140.9,71.8 142.5,71.9 144.1,71.9 145.7,72.0 147.3,72.1 148.9,72.1 150.5,72.2 152.0,72.2 153.6,72.2 155.2,72.3 156.8,72.3 158.4,72.3 160.0,72.3 161.6,72.4 163.2,72.4 164.8,72.4 166.3,72.4 167.9,72.4 169.5,72.4 171.1,72.4 172.7,72.4 174.3,72.4 175.9,72.5 177.5,72.5 179.1,72.5 180.6,72.5 182.2,72.5 183.8,72.5 185.4,72.5 187.0,72.5 188.6,72.5 190.2,72.5 191.8,72.5 193.4,72.5 194.9,72.5 196.5,72.5 198.1,72.5 199.7,72.5 201.3,72.5 202.9,72.5 204.5,72.5 206.1,72.5 207.7,72.5 209.2,72.5 210.8,72.5 212.4,72.5 214.0,72.5 215.6,72.5 217.2,72.5 218.8,72.5 220.4,72.5 222.0,72.5 223.5,72.5 225.1,72.5 226.7,72.5 228.3,72.5 229.9,72.5 231.5,72.5 233.1,72.5 234.7,72.5 236.3,72.5 237.8,72.5 239.4,72.5 241.0,72.5 242.6,72.5 244.2,72.5 245.8,72.5 247.4,72.5 249.0,72.5 250.6,72.5 252.1,72.5 253.7,72.5 255.3,72.5 256.9,72.5 258.5,72.5 260.1,72.5 261.7,72.5 263.3,72.5 264.9,72.5 266.4,72.5 268.0,72.5 269.6,72.5 271.2,72.5 272.8,72.5 274.4,72.5 276.0,72.5 277.6,72.5 279.2,72.5 280.7,72.5 282.3,72.5 283.9,72.5 285.5,72.5 287.1,72.5 288.7,72.5 290.3,72.5 291.9,72.5 293.5,72.5 295.0,72.5 296.6,72.5 298.2,72.5 299.8,72.5 301.4,72.5 303.0,72.5 304.6,72.5 306.2,72.5 307.8,72.5 309.3,72.5 310.9,72.5 312.5,72.5 314.1,72.5 315.7,72.5 317.3,72.5 318.9,72.5 320.5,72.5 322.1,72.5 323.6,72.5 325.2,72.5 326.8,72.5 328.4,72.5 330.0,72.5" class="series s-teal"/><text x="44" y="178" text-anchor="middle" class="t-xs">0</text><text x="330" y="178" text-anchor="end" class="t-xs">90 s</text><text x="187" y="178" text-anchor="middle" class="t-xs">belt speed in m/s</text>
</svg>
<ul class="ix-legend"><li style="--ix-c: var(--ix-red)">Keeps adding</li><li style="--ix-c: var(--ix-teal)">Stops adding at the limit</li><li style="--ix-c: var(--ix-amber)">Overload</li></ul>
<div class="ix-grid ix-3 ix-pair" style="margin-top: .75rem">
<div class="ix-readout" style="--ix-c: var(--ix-red)"><span class="ix-k">Top speed</span><span class="ix-v" data-ix-peak>2.19 m/s</span><span class="ix-m">keeps adding</span></div>
<div class="ix-readout" style="--ix-c: var(--ix-red)"><span class="ix-k">Back on target</span><span class="ix-v" data-ix-wait>30 s</span><span class="ix-m">keeps adding</span></div>
<div class="ix-readout" style="--ix-c: var(--ix-teal)"><span class="ix-k">Back on target</span><span class="ix-v" data-ix-quick>4 s</span><span class="ix-m">stops adding</span></div>
</div>
<p class="ix-status" data-ix-status style="--ix-c: var(--ix-amber)"><b>The overload is over, but the first controller has not noticed.</b> It saved up 10 seconds of correction and now has to spend it, so the belt runs too fast for a while.</p>
<div class="ix-controls ix-live" hidden>
<label>Overload lasts <input type="range" min="3" max="20" step="1" value="10" data-ix-slider aria-label="Length of the overload in seconds"> <output>10 s</output></label>
</div>
<figcaption><b>Figure 5.8 — The correction nobody could deliver.</b> Both controllers see the same overload. Only one of them knows it is at the limit. Simplified model with illustrative values.</figcaption>
</figure>

The cure is simple to state: stop adding while the output is at its limit. Most controllers offer it as **anti-windup**. It only works if the controller *knows* about the limit, so a limit inside the drive must be reported back to whoever is doing the adding.

### Loops inside loops

One controller can give orders to another. This is **cascade control**. The outer loop looks after the belt speed. It tells the inner loop, inside the drive, how much effort to produce. The inner loop must be clearly faster, so it can deal with its own troubles before the outer one notices [7].

Seen from a distance, a whole factory looks like this. Each layer works at its own pace.

<figure class="ix-fig">
<svg class="ix-svg ix-compact" viewBox="0 0 344 222" role="img" aria-labelledby="f5s14">
<title id="f5s14">Four control layers and their pace. The drive reacts within milliseconds, the PLC within tens of milliseconds, the operator within seconds and the IIoT application within seconds to hours.</title>
<text x="12" y="22" class="t-b">Drive</text><text x="332" y="22" text-anchor="end" class="t-xs">motor effort and speed</text><rect x="12" y="29" width="320" height="12" rx="6" class="f-line" style="fill-opacity: .12"/><rect x="24" y="29" width="61.2" height="12" rx="6" class="f-teal"/><text x="12" y="68" class="t-b">PLC</text><text x="332" y="68" text-anchor="end" class="t-xs">sequence and slower loops</text><rect x="12" y="75" width="320" height="12" rx="6" class="f-line" style="fill-opacity: .12"/><rect x="70.8" y="75" width="72.0" height="12" rx="6" class="f-violet"/><text x="12" y="114" class="t-b">Operator</text><text x="332" y="114" text-anchor="end" class="t-xs">requests and decisions</text><rect x="12" y="121" width="320" height="12" rx="6" class="f-line" style="fill-opacity: .12"/><rect x="168" y="121" width="89.2" height="12" rx="6" class="f-amber"/><text x="12" y="160" class="t-b">IIoT app</text><text x="332" y="160" text-anchor="end" class="t-xs">trends and advice</text><rect x="12" y="167" width="320" height="12" rx="6" class="f-line" style="fill-opacity: .12"/><rect x="193.2" y="167" width="117.2" height="12" rx="6" class="f-blue"/><path d="M12 196H332" class="axis"/><path d="M60 192V200" class="axis"/><text x="60" y="215" text-anchor="middle" class="t-xs">1 ms</text><path d="M168 192V200" class="axis"/><text x="168" y="215" text-anchor="middle" class="t-xs">1 s</text><path d="M232 192V200" class="axis"/><text x="232" y="215" text-anchor="middle" class="t-xs">1 min</text><path d="M296 192V200" class="axis"/><text x="296" y="215" text-anchor="middle" class="t-xs">1 h</text>
</svg>
<figcaption><b>Figure 5.9 — Every layer has its own pace.</b> Each mark on the time axis is many times longer than the one before. Typical orders of magnitude, not limits.</figcaption>
</figure>

This answers a common question. Can a cloud application control the belt speed? It sits in the wrong lane. It can suggest a better setpoint. It cannot replace a loop that must react within milliseconds.

There are more advanced methods too. **Model predictive control** uses a model of the process to look a little ahead, picks the best moves within the limits, makes only the first one, and then plans again [8]. It helps when several quantities affect each other. But planning tomorrow's production is not predictive control just because it looks ahead, and a controller that adjusts itself is not diagnosing a worn bearing.

## Inside the Control Cabinet

### Read the drawings first

Most conveyors have a steel cabinet nearby. An IIoT engineer should know what is in it, from the drawings. Opening it, and measuring inside it, is work for qualified people.

<figure class="ix-fig">
<svg class="ix-svg" viewBox="0 0 640 392" role="img" aria-labelledby="f5s15">
<title id="f5s15">A control cabinet with a main switch and fuses, a 24 volt supply, a PLC with input and output modules, a network switch, a safety controller, three drives and a row of terminals. Outside are the operator screen, the emergency stop button, the downstream machine, the motors and the speed sensor.</title>
<rect x="146" y="24" width="348" height="340" rx="10" class="box" style="stroke-width: 3"/><text x="320" y="48" text-anchor="middle" class="t-b">Control cabinet</text><rect x="164" y="60" width="150" height="46" rx="6" class="box"/><text x="239" y="88" text-anchor="middle" class="t-s">Main switch, fuses</text><rect x="326" y="60" width="150" height="46" rx="6" class="box"/><text x="401" y="88" text-anchor="middle" class="t-s">24 V supply</text><rect x="164" y="122" width="190" height="62" rx="6" class="box-violet"/><rect x="250" y="128" width="20" height="50" rx="2" class="metal"/><circle cx="260" cy="138" r="2.4" class="f-teal"/><circle cx="260" cy="147" r="2.4" class="f-teal"/><circle cx="260" cy="156" r="2.4" class="f-teal"/><rect x="275" y="128" width="20" height="50" rx="2" class="metal"/><circle cx="285" cy="138" r="2.4" class="f-teal"/><circle cx="285" cy="147" r="2.4" class="f-teal"/><circle cx="285" cy="156" r="2.4" class="f-teal"/><rect x="300" y="128" width="20" height="50" rx="2" class="metal"/><circle cx="310" cy="138" r="2.4" class="f-teal"/><circle cx="310" cy="147" r="2.4" class="f-teal"/><circle cx="310" cy="156" r="2.4" class="f-teal"/><rect x="325" y="128" width="20" height="50" rx="2" class="metal"/><circle cx="335" cy="138" r="2.4" class="f-teal"/><circle cx="335" cy="147" r="2.4" class="f-teal"/><circle cx="335" cy="156" r="2.4" class="f-teal"/><text x="206" y="150" text-anchor="middle" class="t-b">PLC</text><text x="206" y="168" text-anchor="middle" class="t-xs">and I/O</text><rect x="368" y="122" width="108" height="62" rx="6" class="box"/><text x="422" y="150" text-anchor="middle" class="t-s">Network</text><text x="422" y="167" text-anchor="middle" class="t-s">switch</text><rect x="164" y="200" width="104" height="74" rx="6" class="box-amber"/><text x="216" y="234" text-anchor="middle" class="t-s">Safety</text><text x="216" y="251" text-anchor="middle" class="t-s">controller</text><rect x="282" y="200" width="60" height="74" rx="6" class="box-teal"/><path d="M292 248h40M292 255h40M292 262h40" class="ln" stroke-width="1"/><text x="312" y="226" text-anchor="middle" class="t-xs">Drive 1</text><rect x="349" y="200" width="60" height="74" rx="6" class="box-teal"/><path d="M359 248h40M359 255h40M359 262h40" class="ln" stroke-width="1"/><text x="379" y="226" text-anchor="middle" class="t-xs">Drive 2</text><rect x="416" y="200" width="60" height="74" rx="6" class="box-teal"/><path d="M426 248h40M426 255h40M426 262h40" class="ln" stroke-width="1"/><text x="446" y="226" text-anchor="middle" class="t-xs">Drive 3</text><rect x="164" y="290" width="312" height="56" rx="6" class="box"/><rect x="174" y="298" width="15" height="20" rx="2" class="metal"/><rect x="195" y="298" width="15" height="20" rx="2" class="metal"/><rect x="216" y="298" width="15" height="20" rx="2" class="metal"/><rect x="237" y="298" width="15" height="20" rx="2" class="metal"/><rect x="258" y="298" width="15" height="20" rx="2" class="metal"/><rect x="279" y="298" width="15" height="20" rx="2" class="metal"/><rect x="300" y="298" width="15" height="20" rx="2" class="metal"/><rect x="321" y="298" width="15" height="20" rx="2" class="metal"/><rect x="342" y="298" width="15" height="20" rx="2" class="metal"/><rect x="363" y="298" width="15" height="20" rx="2" class="metal"/><rect x="384" y="298" width="15" height="20" rx="2" class="metal"/><rect x="405" y="298" width="15" height="20" rx="2" class="metal"/><rect x="426" y="298" width="15" height="20" rx="2" class="metal"/><rect x="447" y="298" width="15" height="20" rx="2" class="metal"/><text x="320" y="338" text-anchor="middle" class="t-xs">Terminals for the field cables</text><rect x="14" y="122" width="100" height="62" rx="6" class="box-violet"/><text x="64" y="150" text-anchor="middle" class="t-s">Operator</text><text x="64" y="167" text-anchor="middle" class="t-s">screen</text><path d="M114 153H164" class="ln s-violet"/><rect x="36" y="212" width="56" height="40" rx="4" class="box-amber"/><ellipse cx="64" cy="214" rx="20" ry="11" class="f-red"/><text x="64" y="272" text-anchor="middle" class="t-xs">Emergency</text><text x="64" y="287" text-anchor="middle" class="t-xs">stop button</text><path d="M92 236H164" class="ln s-amber"/><rect x="526" y="122" width="100" height="62" rx="6" class="box"/><text x="576" y="150" text-anchor="middle" class="t-s">Downstream</text><text x="576" y="167" text-anchor="middle" class="t-s">machine</text><path d="M476 153H526" class="ln"/><path d="M476 237H526" class="ln s-teal" style="stroke-width: 3"/><circle cx="552" cy="237" r="26" class="box-teal"/><text x="552" y="243" text-anchor="middle" class="t-b">M</text><text x="584" y="242" class="t-xs">Motors</text><path d="M476 318H534" class="ln"/><circle cx="546" cy="318" r="12" class="box-teal"/><text x="566" y="314" class="t-xs">Speed</text><text x="566" y="329" class="t-xs">sensor</text>
</svg>
<figcaption><b>Figure 5.10 — What sits in and around the cabinet.</b> The safety controller has its own colors for a reason: it is a separate responsibility. Simplified grouping, not a wiring diagram.</figcaption>
</figure>

Each document tells part of the story. The electrical drawing shows how a signal is wired, not why a sequence is waiting. The program shows the logic, not whether a cable is connected. The drive's settings show its limits, not whether the coupling is intact. And any of them can be older than the machine.

### From a wire to a name

Suppose the downstream machine closes a contact to say "I can take material". An input module turns that contact into a 1 or a 0. The program gives it a name, a **tag**: `DownstreamReady`.

The name sounds certain. The signal is not.

<figure class="ix-fig">
<div class="ix-cols">
<svg class="ix-svg" viewBox="0 0 200 170" role="img" aria-labelledby="f5s16">
<title id="f5s16">The contact is closed and the input shows 1.</title>
<text x="100" y="18" text-anchor="middle" class="t-b">“Ready”</text><text x="44" y="44" text-anchor="middle" class="t-xs">Contact</text><circle cx="24" cy="76" r="4" class="metal"/><circle cx="64" cy="76" r="4" class="metal"/><path d="M26 74L62 74" class="ln" style="stroke-width: 3"/><path d="M68 76H140" class="ln" style="stroke-width: 2.5"/><rect x="140" y="54" width="44" height="44" rx="6" class="box-teal"/><text x="162" y="83" text-anchor="middle" class="t-b">1</text><text x="162" y="44" text-anchor="middle" class="t-xs">Input</text><text x="100" y="132" text-anchor="middle" class="t-s">Really:</text><text x="100" y="152" text-anchor="middle" class="t-s t-teal">ready</text>
</svg>
<svg class="ix-svg" viewBox="0 0 200 170" role="img" aria-labelledby="f5s17">
<title id="f5s17">The contact is open and the input shows 0.</title>
<text x="100" y="18" text-anchor="middle" class="t-b">“Not ready”</text><text x="44" y="44" text-anchor="middle" class="t-xs">Contact</text><circle cx="24" cy="76" r="4" class="metal"/><circle cx="64" cy="76" r="4" class="metal"/><path d="M26 74L58 54" class="ln" style="stroke-width: 3"/><path d="M68 76H140" class="ln" style="stroke-width: 2.5"/><rect x="140" y="54" width="44" height="44" rx="6" class="box"/><text x="162" y="83" text-anchor="middle" class="t-b">0</text><text x="162" y="44" text-anchor="middle" class="t-xs">Input</text><text x="100" y="132" text-anchor="middle" class="t-s">Really:</text><text x="100" y="152" text-anchor="middle" class="t-s t-amber">not ready</text>
</svg>
<svg class="ix-svg" viewBox="0 0 200 170" role="img" aria-labelledby="f5s18">
<title id="f5s18">The contact is closed but the wire is broken, so the input shows 0.</title>
<text x="100" y="18" text-anchor="middle" class="t-b">“Not ready”</text><text x="44" y="44" text-anchor="middle" class="t-xs">Contact</text><circle cx="24" cy="76" r="4" class="metal"/><circle cx="64" cy="76" r="4" class="metal"/><path d="M26 74L62 74" class="ln" style="stroke-width: 3"/><path d="M68 76H92M112 76H140" class="ln" style="stroke-width: 2.5"/><path d="M94 68l14 16M108 68l-14 16" class="ln s-red" style="stroke-width: 3"/><rect x="140" y="54" width="44" height="44" rx="6" class="box"/><text x="162" y="83" text-anchor="middle" class="t-b">0</text><text x="162" y="44" text-anchor="middle" class="t-xs">Input</text><text x="100" y="132" text-anchor="middle" class="t-s">Really:</text><text x="100" y="152" text-anchor="middle" class="t-s t-red">ready, wire broken</text>
</svg>
</div>
<figcaption><b>Figure 5.11 — One bit, two reasons for zero.</b> The program sees the same 0 twice. Only another signal, or input diagnostics, can tell them apart.</figcaption>
</figure>

Signals are usually wired so that a broken cable looks like "not ready". That stops the machine, which is annoying but harmless. It does not tell you *why*. So for every tag, find out where it comes from, what exactly it means, how often it is refreshed, and what it shows when its source is gone.

### The scan: look, think, act

A **PLC** (programmable logic controller) is an industrial computer built to run the same program over and over. It reads its inputs, runs the logic, writes its outputs, and starts again, typically many times per second [9].

<figure class="ix-fig ix-anim" data-ix-anim>
<svg class="ix-svg ix-compact" viewBox="0 0 340 224" role="img" aria-labelledby="f5s19">
<title id="f5s19">The PLC cycle drawn as a ring with three parts. Look: read the inputs. Think: run the program. Act: write the outputs. A marker travels round the ring.</title>
<path d="M172.5 40.0A72 72 0 0 1 236.8 85.0" class="series s-teal" style="stroke-width: 12; stroke-linecap: butt"/><path d="M239.2 92.2A72 72 0 1 1 98.0 114.5" class="series s-violet" style="stroke-width: 12; stroke-linecap: butt"/><path d="M98.2 107.0A72 72 0 0 1 165.0 40.2" class="series s-amber" style="stroke-width: 12; stroke-linecap: butt"/><text x="170" y="110" text-anchor="middle" class="t-b">one cycle</text><text x="170" y="129" text-anchor="middle" class="t-xs">e.g. 10 ms</text><g class="ix-spin" style="animation-duration: 4s"><circle cx="170" cy="112" r="84" fill="none"/><circle cx="170" cy="40" r="10" fill="var(--ix-ink)"/></g><text x="252" y="44" class="t-b t-teal">1 · Look</text><text x="252" y="61" class="t-xs">read inputs</text><text x="252" y="172" class="t-b t-violet">2 · Think</text><text x="252" y="189" class="t-xs">run logic</text><text x="88" y="44" text-anchor="end" class="t-b t-amber">3 · Act</text><text x="88" y="61" text-anchor="end" class="t-xs">write outputs</text>
</svg>
<figcaption><b>Figure 5.12 — The scan cycle.</b> The program works with the picture it took at the start of the round. Exact order and timing depend on the controller.</figcaption>
</figure>

Between two looks, the PLC is blind. Usually this does not matter. It matters a lot for something short.

<figure class="ix-fig" data-ix="scan">
<p class="ix-title">Scan explorer · an object passes a light sensor at 2 m/s</p>
<svg class="ix-svg ix-compact" viewBox="0 0 340 124" role="img" aria-labelledby="f5s20">
<title id="f5s20">A sensor signal lasting 5 milliseconds falls between two looks of a PLC that reads its inputs every 10 milliseconds, so it is missed.</title>
<path data-ix-pulse d="M20 70H35V34H60V70H320" class="series s-amber"/><g data-ix-reads><path d="M20 26V96" class="ln ln-dash"/><circle cx="20" cy="70" r="5" class="f-line"/><path d="M70 26V96" class="ln ln-dash"/><circle cx="70" cy="70" r="5" class="f-line"/><path d="M120 26V96" class="ln ln-dash"/><circle cx="120" cy="70" r="5" class="f-line"/><path d="M170 26V96" class="ln ln-dash"/><circle cx="170" cy="70" r="5" class="f-line"/><path d="M220 26V96" class="ln ln-dash"/><circle cx="220" cy="70" r="5" class="f-line"/><path d="M270 26V96" class="ln ln-dash"/><circle cx="270" cy="70" r="5" class="f-line"/><path d="M320 26V96" class="ln ln-dash"/><circle cx="320" cy="70" r="5" class="f-line"/></g><text x="20" y="114" text-anchor="middle" class="t-xs">0</text><text x="320" y="114" text-anchor="end" class="t-xs">60 ms</text><text x="170" y="114" text-anchor="middle" class="t-xs">dashed: the PLC looks</text>
</svg>
<div class="ix-grid ix-3 ix-pair" style="margin-top: .75rem">
<div class="ix-readout"><span class="ix-k">Object length</span><span class="ix-v" data-ix-size>10 mm</span></div>
<div class="ix-readout" style="--ix-c: var(--ix-red)"><span class="ix-k">Seen?</span><span class="ix-v" data-ix-seen>No</span></div>
<div class="ix-readout"><span class="ix-k">Always seen?</span><span class="ix-v" data-ix-sure>No</span></div>
</div>
<p class="ix-status" data-ix-status style="--ix-c: var(--ix-red)"><b>Missed.</b> The signal came and went between two looks. For the program it never happened.</p>
<div class="ix-controls ix-live" hidden>
<label>Signal lasts <input type="range" min="1" max="30" step="1" value="5" data-ix-length aria-label="Length of the signal in milliseconds"> <output>5 ms</output></label>
<label>Arrives at <input type="range" min="0" max="20" step="1" value="3" data-ix-start aria-label="Arrival time of the signal in milliseconds"> <output>3 ms</output></label>
<button type="button" class="ix-btn" data-ix-cycle="10" aria-pressed="true">Look every 10 ms</button>
<button type="button" class="ix-btn" data-ix-cycle="20" aria-pressed="false">Look every 20 ms</button>
</div>
<figcaption><b>Figure 5.13 — Blink and you miss it.</b> Move the arrival time: the same short signal is sometimes seen and sometimes not. That is how "random" faults are born. Real inputs also add their own small delay.</figcaption>
</figure>

If a signal can be shorter than the cycle, do not hope. Use a fast input that remembers the pulse in hardware [10].

The same trap catches people who watch live values on a laptop. The screen refreshes slower than the program, so a short event may never appear. Record a trace inside the controller instead.

Real PLCs run several **tasks**, some faster or more important than others. Each can have a **watchdog** that steps in when a cycle takes too long [11]. Find out what happens to the outputs when it does.

### What survives a restart

A PLC program remembers things between cycles: which step it is in, how long a timer has run. Some values can be marked to survive a restart and, if the hardware supports it, a power cut. The rest start fresh [12]. A production counter should survive. **An old "run" command should not.**

### Reading the program

PLC programs look unusual to software engineers, but the ideas are familiar. The current international standard describes three languages, plus a way to draw sequences [13]. Older machines may also use Instruction List, from the previous edition [14].

**Ladder Diagram** grew out of relay wiring. Read each line, or *rung*, from left to right. Every contact is a condition. If all of them are true, the coil at the end becomes true.

<figure class="ix-fig" data-ix="ladder">
<p class="ix-title">Ladder explorer · may the conveyor start?</p>
<svg class="ix-svg ix-compact" viewBox="0 0 340 112" role="img" aria-labelledby="f5s21">
<title id="f5s21">One rung of a ladder diagram. Three contacts in a row: drive ready, downstream ready, status fresh. They lead to a coil called start permitted. The first contact is open, so the coil is off.</title>
<path d="M12 18V104M328 18V104" class="ln" style="stroke-width: 3"/><path data-ix-wire d="M12 76H44" class="ln s-teal" style="stroke-width: 3"/><path data-ix-wire d="M76 76H124" class="ln" style="stroke-width: 3"/><path data-ix-wire d="M156 76H204" class="ln" style="stroke-width: 3"/><path data-ix-wire d="M236 76H278" class="ln" style="stroke-width: 3"/><path data-ix-wire d="M314 76H328" class="ln" style="stroke-width: 3"/><rect data-ix-c="0" x="44" y="60" width="32" height="32" rx="4" class="box-amber"/><path d="M54 66V86M66 66V86" class="ln" style="stroke-width: 3"/><text x="60" y="34" text-anchor="middle" class="t-xs">Drive</text><text x="60" y="49" text-anchor="middle" class="t-xs">ready</text><rect data-ix-c="1" x="124" y="60" width="32" height="32" rx="4" class="box-teal"/><path d="M134 66V86M146 66V86" class="ln" style="stroke-width: 3"/><text x="140" y="34" text-anchor="middle" class="t-xs">Downstream</text><text x="140" y="49" text-anchor="middle" class="t-xs">ready</text><rect data-ix-c="2" x="204" y="60" width="32" height="32" rx="4" class="box-teal"/><path d="M214 66V86M226 66V86" class="ln" style="stroke-width: 3"/><text x="220" y="34" text-anchor="middle" class="t-xs">Status</text><text x="220" y="49" text-anchor="middle" class="t-xs">fresh</text><circle data-ix-coil cx="296" cy="76" r="18" class="box"/><text x="294" y="34" text-anchor="middle" class="t-xs">Start</text><text x="294" y="49" text-anchor="middle" class="t-xs">permitted</text>
</svg>
<p class="ix-status" data-ix-status style="--ix-c: var(--ix-amber)"><b>Start not permitted.</b> Show the operator the reason: drive not ready.</p>
<div class="ix-controls ix-live" hidden>
<button type="button" class="ix-btn" data-ix-contact aria-pressed="false">Drive ready</button>
<button type="button" class="ix-btn" data-ix-contact aria-pressed="true">Downstream ready</button>
<button type="button" class="ix-btn" data-ix-contact aria-pressed="true">Status fresh</button>
</div>
<figcaption><b>Figure 5.14 — One rung of ladder logic.</b> Switch the three conditions. The green line shows how far the rung is true. This is the rung that stopped our operator.</figcaption>
</figure>

The result is called a **permissive**. It says a start *would be* accepted. It is not a start.

**Structured Text** says the same thing in one line, and will look familiar to programmers:

```
StartPermitted := DriveReady AND DownstreamReady AND StatusFresh;
```

**Function Block Diagram** draws the same logic as connected boxes. **Sequential Function Chart** is different: it shows steps, and what must be true to move from one to the next.

<figure class="ix-fig">
<div class="ix-cols ix-2">
<svg class="ix-svg" viewBox="0 0 320 190" role="img" aria-labelledby="f5s22">
<title id="f5s22">A function block diagram. Three inputs enter an AND block and one output leaves it.</title>
<text x="160" y="20" text-anchor="middle" class="t-b">Function Block Diagram</text><text x="108" y="74" text-anchor="end" class="t-xs">DriveReady</text><path d="M116 70H140" class="ln"/><text x="108" y="106" text-anchor="end" class="t-xs">DownstreamReady</text><path d="M116 102H140" class="ln"/><text x="108" y="138" text-anchor="end" class="t-xs">StatusFresh</text><path d="M116 134H140" class="ln"/><rect x="140" y="50" width="54" height="104" rx="6" class="box-violet"/><text x="167" y="107" text-anchor="middle" class="t-b">AND</text><path d="M194 102H212" class="ln"/><path d="M220 102l-9 -5v10z" class="f-line"/><text x="224" y="106" class="t-xs">StartPermitted</text>
</svg>
<svg class="ix-svg" viewBox="0 0 320 190" role="img" aria-labelledby="f5s23">
<title id="f5s23">A sequential function chart. Starting leads to running once the belt is at speed. Running leads to clearing once a stop is requested.</title>
<text x="160" y="20" text-anchor="middle" class="t-b">Sequential Function Chart</text><rect x="90" y="34" width="110" height="30" rx="6" class="box"/><text x="145" y="54" text-anchor="middle" class="t-s">STARTING</text><rect x="90" y="92" width="110" height="30" rx="6" class="box-teal"/><text x="145" y="112" text-anchor="middle" class="t-s">RUNNING</text><rect x="90" y="150" width="110" height="30" rx="6" class="box"/><text x="145" y="170" text-anchor="middle" class="t-s">CLEARING</text><path d="M145 64V92" class="ln"/><path d="M131 78H159" class="ln s-amber" style="stroke-width: 4"/><text x="170" y="82" class="t-xs">belt at speed</text><path d="M145 122V150" class="ln"/><path d="M131 136H159" class="ln s-amber" style="stroke-width: 4"/><text x="170" y="140" class="t-xs">stop requested</text>
</svg>
</div>
<figcaption><b>Figure 5.15 — Conditions and steps.</b> On the left, one answer calculated from three inputs. On the right, an order of events with a gate between each step.</figcaption>
</figure>

One machine often mixes several of them. Choose the one the night-shift technician can read.

### Timers watch for what did not happen

After a start, the belt should reach its speed. What if it never does? A timer catches that.

<figure class="ix-fig">
<div class="ix-cols ix-2">
<svg class="ix-svg" viewBox="0 0 320 180" role="img" aria-labelledby="f5s24">
<title id="f5s24">The waiting signal ends after 8 seconds, so the timer never reaches 12 seconds and no alarm appears.</title>
<text x="160" y="18" text-anchor="middle" class="t-b">Confirmed after 8 s</text><text x="88" y="62" text-anchor="end" class="t-xs">Still waiting</text><path d="M96 66V46H208V66H306" class="series s-amber"/><text x="88" y="110" text-anchor="end" class="t-xs">Alarm</text><path d="M96 114H306" class="series s-teal"/><path d="M264 34V122" class="ln ln-dash"/><text x="264" y="140" text-anchor="middle" class="t-xs">12 s</text><text x="96" y="140" text-anchor="middle" class="t-xs">0</text><text x="160" y="168" text-anchor="middle" class="t-s t-teal">No alarm</text>
</svg>
<svg class="ix-svg" viewBox="0 0 320 180" role="img" aria-labelledby="f5s25">
<title id="f5s25">The waiting signal stays on. After 12 seconds the alarm turns on.</title>
<text x="160" y="18" text-anchor="middle" class="t-b">Never confirmed</text><text x="88" y="62" text-anchor="end" class="t-xs">Still waiting</text><path d="M96 66V46H306" class="series s-amber"/><text x="88" y="110" text-anchor="end" class="t-xs">Alarm</text><path d="M96 114H264V94H306" class="series s-red"/><path d="M264 34V122" class="ln ln-dash"/><text x="264" y="140" text-anchor="middle" class="t-xs">12 s</text><text x="96" y="140" text-anchor="middle" class="t-xs">0</text><text x="160" y="168" text-anchor="middle" class="t-s t-red">Alarm: no belt speed</text>
</svg>
</div>
<figcaption><b>Figure 5.16 — A timer that notices silence.</b> The limit of 12 seconds is made up. A real one comes from how long a healthy, loaded start takes on that machine.</figcaption>
</figure>

```
StartWatch(IN := Starting AND NOT BeltAtSpeed, PT := T#12s);
StartTimedOut := StartWatch.Q;
```

This block, an **on-delay timer**, turns on only if its input stays true for the whole time [15]. Here that means: "still starting after 12 seconds, and no confirmed speed."

Do not use it the other way round. Waiting 12 seconds and then *assuming* the belt is at speed replaces evidence with hope.

### PLC, DCS and the rest

You will meet several kinds of controller. The names overlap, so look at the job rather than the label.

| Name | Where you usually find it |
|---|---|
| PLC, PAC | Machines and production lines |
| DCS (distributed control system) | Large continuous plants such as refineries |
| RTU (remote terminal unit) | Remote sites such as pumping stations |
| Industrial PC, soft PLC | Control combined with heavier computing |
| Motion controller | Robots, packaging and other coordinated axes |
| Safety controller | Functions that protect people |

## What the Drive Decides by Itself

### Asked is not given

[Chapter 4](chapter-04-sensors-actuators-and-embedded-systems.html) looked inside a variable-speed drive. Now look at it as a partner of the PLC. The PLC says "run" and "this fast". The drive handles the rest by itself, many times per second, and protects itself while doing so.

So a drive has two kinds of numbers: what it was **asked** for and what it **gives**. When they differ, a **limit** is often the reason: current, torque or temperature [16].

| What the drive reports | What to ask |
|---|---|
| Speed setpoint and actual speed | Is the actual speed measured, or calculated? |
| Torque setpoint and actual torque | Is the drive following, or falling short? |
| Limit active | Which limit, and since when? |
| Local or remote | Who is allowed to give orders right now? |
| Warning or fault code | What does this exact model mean by it? |

Two identical motors can behave differently only because their drives are set up differently. When you record a drive's behavior, record its settings version too.

### Three drives, one belt

Our three drives push the same belt. If each one simply tries to hold its own speed, they can end up working against each other [17].

Why? The belt forces all three to turn together. But no two speed sensors agree perfectly. Suppose Drive 2 reads slightly high. It believes the belt is too fast, so it eases off. The others feel the belt slow down, so they push harder. With integral action, this goes on and on.

Engineers have better arrangements [16].

<figure class="ix-fig ix-anim" data-ix-anim>
<div class="ix-cols">
<svg class="ix-svg" viewBox="0 0 200 178" role="img" aria-labelledby="f5s26">
<title id="f5s26">All three drives try to hold their own speed.</title>
<text x="100" y="18" text-anchor="middle" class="t-b">Each for itself</text><path d="M22 40H178A10 10 0 0 1 178 60H22A10 10 0 0 1 22 40" fill="none" stroke="var(--ix-ink)" stroke-width="3" stroke-dasharray="12 10" class="ix-beltmove" style="animation-duration: .6s"/><circle cx="22" cy="50" r="6" class="metal"/><circle cx="178" cy="50" r="6" class="metal"/><path d="M38 84V66" class="ln"/><path d="M38 64l-5 9h10z" class="f-line"/><rect x="11" y="84" width="54" height="44" rx="6" class="box-amber"/><text x="38" y="102" text-anchor="middle" class="t-xs">Drive 1</text><text x="38" y="119" text-anchor="middle" class="t-xs">speed</text><path d="M100 84V66" class="ln"/><path d="M100 64l-5 9h10z" class="f-line"/><rect x="73" y="84" width="54" height="44" rx="6" class="box-amber"/><text x="100" y="102" text-anchor="middle" class="t-xs">Drive 2</text><text x="100" y="119" text-anchor="middle" class="t-xs">speed</text><path d="M162 84V66" class="ln"/><path d="M162 64l-5 9h10z" class="f-line"/><rect x="135" y="84" width="54" height="44" rx="6" class="box-amber"/><text x="162" y="102" text-anchor="middle" class="t-xs">Drive 3</text><text x="162" y="119" text-anchor="middle" class="t-xs">speed</text><text x="100" y="152" text-anchor="middle" class="t-s">Small errors grow</text><text x="100" y="170" text-anchor="middle" class="t-s">into a fight</text>
</svg>
<svg class="ix-svg" viewBox="0 0 200 178" role="img" aria-labelledby="f5s27">
<title id="f5s27">All three drives hold their speed but give way slightly under load.</title>
<text x="100" y="18" text-anchor="middle" class="t-b">Droop</text><path d="M22 40H178A10 10 0 0 1 178 60H22A10 10 0 0 1 22 40" fill="none" stroke="var(--ix-ink)" stroke-width="3" stroke-dasharray="12 10" class="ix-beltmove" style="animation-duration: .6s"/><circle cx="22" cy="50" r="6" class="metal"/><circle cx="178" cy="50" r="6" class="metal"/><path d="M38 84V66" class="ln"/><path d="M38 64l-5 9h10z" class="f-line"/><rect x="11" y="84" width="54" height="44" rx="6" class="box-teal"/><text x="38" y="102" text-anchor="middle" class="t-xs">Drive 1</text><text x="38" y="119" text-anchor="middle" class="t-xs">yields</text><path d="M100 84V66" class="ln"/><path d="M100 64l-5 9h10z" class="f-line"/><rect x="73" y="84" width="54" height="44" rx="6" class="box-teal"/><text x="100" y="102" text-anchor="middle" class="t-xs">Drive 2</text><text x="100" y="119" text-anchor="middle" class="t-xs">yields</text><path d="M162 84V66" class="ln"/><path d="M162 64l-5 9h10z" class="f-line"/><rect x="135" y="84" width="54" height="44" rx="6" class="box-teal"/><text x="162" y="102" text-anchor="middle" class="t-xs">Drive 3</text><text x="162" y="119" text-anchor="middle" class="t-xs">yields</text><text x="100" y="152" text-anchor="middle" class="t-s">A loaded drive slows</text><text x="100" y="170" text-anchor="middle" class="t-s">a little; others help</text>
</svg>
<svg class="ix-svg" viewBox="0 0 200 178" role="img" aria-labelledby="f5s28">
<title id="f5s28">Drive 1 holds the speed. Drives 2 and 3 follow its effort.</title>
<text x="100" y="18" text-anchor="middle" class="t-b">Leader, followers</text><path d="M22 40H178A10 10 0 0 1 178 60H22A10 10 0 0 1 22 40" fill="none" stroke="var(--ix-ink)" stroke-width="3" stroke-dasharray="12 10" class="ix-beltmove" style="animation-duration: .6s"/><circle cx="22" cy="50" r="6" class="metal"/><circle cx="178" cy="50" r="6" class="metal"/><path d="M38 84V66" class="ln"/><path d="M38 64l-5 9h10z" class="f-line"/><rect x="11" y="84" width="54" height="44" rx="6" class="box-violet"/><text x="38" y="102" text-anchor="middle" class="t-xs">Drive 1</text><text x="38" y="119" text-anchor="middle" class="t-xs">speed</text><path d="M100 84V66" class="ln"/><path d="M100 64l-5 9h10z" class="f-line"/><rect x="73" y="84" width="54" height="44" rx="6" class="box-teal"/><text x="100" y="102" text-anchor="middle" class="t-xs">Drive 2</text><text x="100" y="119" text-anchor="middle" class="t-xs">effort</text><path d="M162 84V66" class="ln"/><path d="M162 64l-5 9h10z" class="f-line"/><rect x="135" y="84" width="54" height="44" rx="6" class="box-teal"/><text x="162" y="102" text-anchor="middle" class="t-xs">Drive 3</text><text x="162" y="119" text-anchor="middle" class="t-xs">effort</text><text x="100" y="152" text-anchor="middle" class="t-s">One sets the speed,</text><text x="100" y="170" text-anchor="middle" class="t-s">the others copy effort</text>
</svg>
</div>
<figcaption><b>Figure 5.17 — Three ways to share one belt.</b> The word in each box is what that drive tries to hold.</figcaption>
</figure>

<figure class="ix-fig" data-ix="sharing">
<p class="ix-title">Sharing explorer · Drive 2 reads the belt speed slightly high</p>
<div class="ix-bars" style="--ix-cols: 3; padding-left: 4.5rem">
<span class="ix-limit" style="--at: 75%"><span style="left: 0; translate: none; bottom: auto; top: 0.3rem">Rated<br>30 kW</span></span>
<div><span class="ix-val" data-ix-val="0">27.5 kW</span><span class="ix-bar" data-ix-bar="0" style="--h: 68.75%; --ix-c: var(--ix-amber)"></span></div>
<div><span class="ix-val" data-ix-val="1">5 kW</span><span class="ix-bar" data-ix-bar="1" style="--h: 12.5%; --ix-c: var(--ix-violet)"></span></div>
<div><span class="ix-val" data-ix-val="2">27.5 kW</span><span class="ix-bar" data-ix-bar="2" style="--h: 68.75%; --ix-c: var(--ix-amber)"></span></div>
</div>
<div class="ix-bars-labels" style="--ix-cols: 3; padding-left: 4.5rem"><span>Drive 1</span><span>Drive 2</span><span>Drive 3</span></div>
<p class="ix-status" data-ix-status style="--ix-c: var(--ix-amber)"><b>Nothing is broken, yet the work has moved.</b> Drive 2 believes the belt is slightly fast, so it keeps easing off. It is down to 5 kW, and the belt still runs at its normal speed.</p>
<div class="ix-controls ix-live" hidden>
<button type="button" class="ix-btn" data-ix-method="alone" aria-pressed="true">Each for itself</button>
<button type="button" class="ix-btn" data-ix-method="droop" aria-pressed="false">Droop</button>
<button type="button" class="ix-btn" data-ix-method="follow" aria-pressed="false">Leader, followers</button>
<label>Reads high by <input type="range" min="0" max="1" step="0.1" value="0.5" data-ix-error aria-label="How much Drive 2 reads the speed too high, in percent"> <output>0.5%</output></label>
<label>Running for <input type="range" min="0" max="10" step="1" value="5" data-ix-minutes aria-label="Minutes since the start"> <output>5 min</output></label>
</div>
<figcaption><b>Figure 5.18 — A tiny disagreement, a large shift.</b> Compare the three arrangements with the same half-percent error. Simplified model of a rigidly coupled belt; the speed of the drift is illustrative.</figcaption>
</figure>

Look at the starting picture again: 27.5, 5 and 27.5 kW. That is almost exactly our conveyor at 10:00. **The drives could show this pattern without a single broken part.**

It does not prove that this is what happened. Drive 2 also got hotter and shook more, which a sharing problem does not obviously explain. But it adds one more explanation to check, and a cheap one: ask how the three drives are coordinated and whether that changed.

Which arrangement is right depends on how the drives are joined. Rigidly coupled drives need a different answer from drives that can slip a little. That is a decision for the drive engineer, with the manual for the exact model.

### When position matters

A conveyor moves material. A robot arm or a packaging machine must put something in an exact place. There, a **motion controller** plans the path and the drives follow it. The PLCopen standard gives different brands a shared set of states and building blocks [18], with states such as standstill, stopping and error stop [19]. The rule from before still holds: "move complete" means the axis arrived. It does not mean the gripper is holding the part.

## Starting and Stopping in the Right Order

### Three words that sound alike

<figure class="ix-fig">
<div class="ix-cols">
<svg class="ix-svg" viewBox="0 0 200 180" role="img" aria-labelledby="f5s29">
<title id="f5s29">Permissive. A closed gate in front of a feeder: may it start?</title>
<text x="100" y="18" text-anchor="middle" class="t-b">Permissive</text><rect x="40" y="40" width="40" height="76" rx="8" class="metal-dark"/><circle cx="60" cy="60" r="12" class="f-red" style="fill-opacity: .25"/><circle cx="60" cy="95" r="12" class="f-teal"/><text x="96" y="99" class="t-s t-teal">ready</text><text x="96" y="65" class="t-s">not yet</text><text x="100" y="146" text-anchor="middle" class="t-s">Checked before:</text><text x="100" y="165" text-anchor="middle" class="t-b">“May it start?”</text>
</svg>
<svg class="ix-svg" viewBox="0 0 200 180" role="img" aria-labelledby="f5s30">
<title id="f5s30">Interlock. The second belt has stopped, so the first belt must stop too, before material piles up.</title>
<text x="100" y="18" text-anchor="middle" class="t-b">Interlock</text><path d="M22 50H88A10 10 0 0 1 88 70H22A10 10 0 0 1 22 50" fill="none" stroke="var(--ix-ink)" stroke-width="3" stroke-dasharray="12 10"/><circle cx="22" cy="60" r="6" class="metal"/><circle cx="88" cy="60" r="6" class="metal"/><path d="M112 84H178A10 10 0 0 1 178 104H112A10 10 0 0 1 112 84" fill="none" stroke="var(--ix-ink)" stroke-width="3" stroke-dasharray="12 10"/><circle cx="112" cy="94" r="6" class="metal"/><circle cx="178" cy="94" r="6" class="metal"/><path d="M28 48q13 -22 26 0z" class="material"/><path d="M62 48q13 -22 26 0z" class="material"/><text x="146" y="76" text-anchor="middle" class="t-xs t-red">stopped</text><path d="M146 62V42H112" class="ln s-red"/><path d="M102 42l9 -5v10z" class="f-red"/><text x="146" y="36" text-anchor="middle" class="t-xs t-red">stop too</text><text x="100" y="146" text-anchor="middle" class="t-s">Checked all the time:</text><text x="100" y="165" text-anchor="middle" class="t-b">“May it go on?”</text>
</svg>
<svg class="ix-svg" viewBox="0 0 200 180" role="img" aria-labelledby="f5s31">
<title id="f5s31">Protection. A red emergency stop button interrupts the energy to the motor.</title>
<text x="100" y="18" text-anchor="middle" class="t-b">Protection</text><rect x="18" y="66" width="56" height="42" rx="4" class="box-amber"/><ellipse cx="46" cy="66" rx="22" ry="13" class="f-red"/><path d="M74 88H104" class="ln"/><path d="M104 88L122 74" class="ln" style="stroke-width: 3"/><path d="M126 88H140" class="ln"/><circle cx="160" cy="88" r="20" class="box"/><text x="160" y="94" text-anchor="middle" class="t-b">M</text><text x="100" y="146" text-anchor="middle" class="t-s">A separate design:</text><text x="100" y="165" text-anchor="middle" class="t-b">“Is a person at risk?”</text>
</svg>
</div>
<figcaption><b>Figure 5.19 — Three questions that must not be mixed up.</b> The first two are ordinary program logic. The third is not.</figcaption>
</figure>

Plants use these words differently [20], so read the description of the sequence rather than guessing from a tag name. The third one is special. Protecting people is never a job for ordinary program logic.

### The sequence as a map

A conveyor is always in one **state**: idle, starting, running, clearing, stopping or faulted. Only certain events move it from one to the next. Drawn this way, operators, maintenance and programmers can all discuss the same picture before anyone writes code.

Try to make the feeder run without a confirmed belt speed. Then cause a fault and try to get back to work.

<figure class="ix-fig" data-ix="sequence">
<p class="ix-title">Sequence explorer · run the conveyor yourself</p>
<ol class="ix-row">
<li class="ix-node ix-state ix-on" data-ix-state="IDLE" aria-current="step"><b>IDLE</b><span>waits</span></li>
<li class="ix-node ix-state" data-ix-state="STARTING"><b>STARTING</b><span>wants speed</span></li>
<li class="ix-node ix-state" data-ix-state="RUNNING"><b>RUNNING</b><span>feeder on</span></li>
<li class="ix-node ix-state" data-ix-state="CLEARING"><b>CLEARING</b><span>empties belt</span></li>
<li class="ix-node ix-state" data-ix-state="STOPPING"><b>STOPPING</b><span>wants standstill</span></li>
</ol>
<div class="ix-node ix-state ix-faulted" data-ix-state="FAULT"><b>FAULT</b><span>needs a person</span></div>
<div class="ix-grid ix-3 ix-pair" style="margin-top: .75rem">
<div class="ix-readout" style="--ix-c: var(--ix-line)"><span class="ix-k">Belt order</span><span class="ix-v" data-ix-belt>Off</span></div>
<div class="ix-readout" style="--ix-c: var(--ix-line)"><span class="ix-k">Feeder order</span><span class="ix-v" data-ix-feeder>Off</span></div>
<div class="ix-readout" style="--ix-c: var(--ix-line)"><span class="ix-k">Belt</span><span class="ix-v" data-ix-load>Empty</span></div>
</div>
<p class="ix-status" data-ix-status style="--ix-c: var(--ix-teal)"><b>IDLE.</b> The machine waits. Press “Start” and then try to make the feeder run.</p>
<div class="ix-controls ix-live" hidden><b>Requests</b><button type="button" class="ix-btn" data-ix-event="start">Start</button><button type="button" class="ix-btn" data-ix-event="stop">Stop</button><button type="button" class="ix-btn" data-ix-event="reset">Reset</button></div>
<div class="ix-controls ix-live" hidden><b>Evidence</b><button type="button" class="ix-btn" data-ix-event="atspeed">Belt at speed</button><button type="button" class="ix-btn" data-ix-event="empty">Belt empty</button><button type="button" class="ix-btn" data-ix-event="still">Belt standing still</button></div>
<div class="ix-controls ix-live" hidden><b>Trouble</b><button type="button" class="ix-btn" data-ix-event="fault">Drive fault</button><button type="button" class="ix-btn" data-ix-event="cleared">Fault disappears</button><button type="button" class="ix-btn" data-ix-event="power">Power cut and return</button></div>
<figcaption><b>Figure 5.20 — A conveyor that waits for evidence.</b> Try “Fault disappears” and then “Start” without a reset. A simplified ordinary sequence, not a safety function; what a real machine does on a fault is decided by its own design.</figcaption>
</figure>

Notice what the machine *refuses*. When a fault goes away, nothing restarts. A reset makes it ready; it does not make it move. And power coming back is not a request to run.

For each arrow on such a map, ask: what evidence allows it? What if that evidence never comes? Who may trigger it?

## Worked Example: One Shift on the Conveyor

### Starting up

This time every condition is met. The operator presses Start once.

<figure class="ix-fig">
<svg class="ix-svg" viewBox="0 0 640 250" role="img" aria-labelledby="f5s32">
<title id="f5s32">Start-up over 45 seconds. Start is pressed at 0 seconds. The belt order follows at once. The belt reaches its speed at 8 seconds. The feeder starts at 9 seconds. Material reaches the end of the belt at 39 seconds.</title>
<text x="156" y="56" text-anchor="end" class="t-s">Start pressed</text><circle cx="168" cy="51" r="8" class="f-violet"/><text x="156" y="94" text-anchor="end" class="t-s">Belt ordered to run</text><rect x="173" y="78" width="445" height="22" rx="4" class="f-violet" style="fill-opacity: .55"/><text x="156" y="132" text-anchor="end" class="t-s">Measured belt speed</text><path d="M173 138L248 116H618V138Z" class="f-teal" style="fill-opacity: .55"/><text x="156" y="170" text-anchor="end" class="t-s">Feeder</text><rect x="258" y="154" width="360" height="22" rx="4" class="f-amber" style="fill-opacity: .55"/><text x="156" y="208" text-anchor="end" class="t-s">Material at the end</text><rect x="558" y="192" width="60" height="22" rx="4" class="f-amber" style="fill-opacity: .55"/><path d="M248 26V220" class="ln ln-dash"/><text x="254" y="26" class="t-xs">speed confirmed, 8 s</text><path d="M258 203H548" class="ln"/><path d="M556 203l-9 -5v10z" class="f-line"/><text x="408" y="196" text-anchor="middle" class="t-xs">30 s on the belt</text><path d="M168 222H618" class="axis"/><path d="M168 222V227" class="axis"/><text x="168" y="242" text-anchor="middle" class="t-xs">0 s</text><path d="M268 222V227" class="axis"/><text x="268" y="242" text-anchor="middle" class="t-xs">10 s</text><path d="M368 222V227" class="axis"/><text x="368" y="242" text-anchor="middle" class="t-xs">20 s</text><path d="M468 222V227" class="axis"/><text x="468" y="242" text-anchor="middle" class="t-xs">30 s</text><path d="M568 222V227" class="axis"/><text x="568" y="242" text-anchor="middle" class="t-xs">40 s</text>
</svg>
<figcaption><b>Figure 5.21 — One press, five moments.</b> Material reaches the end about 39 seconds after the button. Illustrative times.</figcaption>
</figure>

The feeder waits for a *measured* speed, not for the drive to say "running". Anyone who looks at the discharge after 20 seconds and sees nothing should not press Start again. The material is still on its way.

### The load arrives

As the belt fills, it gets heavier to move.

<figure class="ix-fig">
<div class="ix-cols ix-2">
<svg class="ix-svg" viewBox="0 0 320 182" role="img" aria-labelledby="f5s33">
<title id="f5s33">Belt speed while the belt fills. It stays almost exactly at 2 meters per second.</title>
<text x="160" y="20" text-anchor="middle" class="t-b">Belt speed</text><path d="M44 34V140H304" class="axis"/><text x="38" y="53" text-anchor="end" class="t-xs">2</text><text x="38" y="144" text-anchor="end" class="t-xs">0</text><polyline points="44.0,49.1 48.3,49.1 52.7,49.1 57.0,49.1 61.3,49.1 65.7,49.1 70.0,49.2 74.3,49.4 78.7,49.5 83.0,49.7 87.3,49.8 91.7,49.9 96.0,50.0 100.3,50.2 104.7,50.3 109.0,50.4 113.3,50.4 117.7,50.5 122.0,50.6 126.3,50.6 130.7,50.7 135.0,50.7 139.3,50.7 143.7,50.7 148.0,50.7 152.3,50.6 156.7,50.6 161.0,50.5 165.3,50.4 169.7,50.4 174.0,50.3 178.3,50.2 182.7,50.0 187.0,49.9 191.3,49.8 195.7,49.7 200.0,49.5 204.3,49.4 208.7,49.2 213.0,49.1 217.3,49.1 221.7,49.1 226.0,49.1 230.3,49.1 234.7,49.1 239.0,49.1 243.3,49.1 247.7,49.1 252.0,49.1 256.3,49.1 260.7,49.1 265.0,49.1 269.3,49.1 273.7,49.1 278.0,49.1 282.3,49.1 286.7,49.1 291.0,49.1 295.3,49.1 299.7,49.1 304.0,49.1" class="series s-teal"/><text x="174" y="72" text-anchor="middle" class="t-s t-teal">almost flat</text><text x="44" y="158" text-anchor="middle" class="t-xs">0</text><text x="304" y="158" text-anchor="end" class="t-xs">60 s</text><text x="174" y="176" text-anchor="middle" class="t-xs">m/s</text>
</svg>
<svg class="ix-svg" viewBox="0 0 320 182" role="img" aria-labelledby="f5s34">
<title id="f5s34">Power of the three drives together while the belt fills. It rises from 24 to 60 kilowatts.</title>
<text x="160" y="20" text-anchor="middle" class="t-b">Drive power, all three</text><path d="M44 34V140H304" class="axis"/><text x="38" y="49" text-anchor="end" class="t-xs">60</text><text x="38" y="144" text-anchor="end" class="t-xs">0</text><polyline points="44.0,101.3 48.3,101.3 52.7,101.3 57.0,101.3 61.3,101.3 65.7,101.3 70.0,99.4 74.3,97.4 78.7,95.5 83.0,93.5 87.3,91.6 91.7,89.7 96.0,87.7 100.3,85.8 104.7,83.9 109.0,81.9 113.3,80.0 117.7,78.1 122.0,76.1 126.3,74.2 130.7,72.3 135.0,70.3 139.3,68.4 143.7,66.5 148.0,64.5 152.3,62.6 156.7,60.6 161.0,58.7 165.3,56.8 169.7,54.8 174.0,52.9 178.3,51.0 182.7,49.0 187.0,47.1 191.3,45.2 195.7,43.2 200.0,43.2 204.3,43.2 208.7,43.2 213.0,43.2 217.3,43.2 221.7,43.2 226.0,43.2 230.3,43.2 234.7,43.2 239.0,43.2 243.3,43.2 247.7,43.2 252.0,43.2 256.3,43.2 260.7,43.2 265.0,43.2 269.3,43.2 273.7,43.2 278.0,43.2 282.3,43.2 286.7,43.2 291.0,43.2 295.3,43.2 299.7,43.2 304.0,43.2" class="series s-amber"/><text x="228" y="98" text-anchor="middle" class="t-s t-amber">more than doubles</text><text x="44" y="158" text-anchor="middle" class="t-xs">0</text><text x="304" y="158" text-anchor="end" class="t-xs">60 s</text><text x="174" y="176" text-anchor="middle" class="t-xs">kW</text>
</svg>
</div>
<figcaption><b>Figure 5.22 — The same minute, two traces.</b> The belt takes 30 seconds to fill. The controller hides the load from the speed, but not from the effort. Illustrative.</figcaption>
</figure>

Watch only the speed and you would say nothing happened. That is good control doing its job. It is also the problem for anyone looking for trouble: **a well-controlled quantity hides what it costs to control it.** To see a machine struggle, watch the effort.

### Drive 2 fades

Now replay the morning from [Chapter 1](chapter-01-from-industrial-automation-to-intelligent-industrial-systems.html).

<figure class="ix-fig">
<div class="ix-cols ix-2">
<svg class="ix-svg" viewBox="0 0 322 172" role="img" aria-labelledby="f5s35">
<title id="f5s35">Belt speed from 08:00 to 10:00: a flat line at 2 meters per second.</title>
<text x="160" y="20" text-anchor="middle" class="t-b">What the line sees</text><path d="M44 36V144H304" class="axis"/><text x="50" y="162" text-anchor="middle" class="t-xs">08:00</text><text x="174" y="162" text-anchor="middle" class="t-xs">09:00</text><text x="298" y="162" text-anchor="middle" class="t-xs">10:00</text><path d="M50 60H298" class="series s-teal"/><text x="38" y="64" text-anchor="end" class="t-xs">2</text><text x="174" y="84" text-anchor="middle" class="t-s t-teal">belt speed, m/s</text>
</svg>
<svg class="ix-svg" viewBox="0 0 322 172" role="img" aria-labelledby="f5s36">
<title id="f5s36">Power per drive from 08:00 to 10:00. Drive 2 falls from 20 to 5 kilowatts. Drives 1 and 3 rise from 20 to 28 and 27 kilowatts.</title>
<text x="160" y="20" text-anchor="middle" class="t-b">What the drives do</text><path d="M44 36V144H304" class="axis"/><text x="50" y="162" text-anchor="middle" class="t-xs">08:00</text><text x="174" y="162" text-anchor="middle" class="t-xs">09:00</text><text x="298" y="162" text-anchor="middle" class="t-xs">10:00</text><text x="38" y="80" text-anchor="end" class="t-xs">20</text><text x="38" y="148" text-anchor="end" class="t-xs">0</text><polyline points="50,76.0 112,72.6 174,69.2 236,59.0 298,48.8" class="series s-teal"/><polyline points="50,76.0 112,76.0 174,69.2 236,59.0 298,52.2" class="series s-violet"/><polyline points="50,76.0 112,79.4 174,89.6 236,110.0 298,127.0" class="series s-amber"/><text x="124" y="54" text-anchor="middle" class="t-s">Drives 1 and 3, kW</text><text x="176" y="122" text-anchor="middle" class="t-s t-amber">Drive 2, kW</text>
</svg>
</div>
<figcaption><b>Figure 5.23 — A perfect speed and a failing share.</b> From 08:00 to 10:00 the belt keeps its speed while Drive 2 drops from 20 to 5 kW.</figcaption>
</figure>

Chapter 4 ended with a recommendation: read the drive's own limit history first. Here is how to read what comes back. Drive 2 is giving about 5 kW. An equal share would be 20 kW, or 67% of its rating.

<figure class="ix-fig" data-ix="diagnose">
<p class="ix-title">Diagnosis explorer · what might Drive 2 report?</p>
<div class="ix-grid ix-4 ix-pair" style="margin-top: .75rem">
<div class="ix-readout" style="--ix-c: var(--ix-amber)"><span class="ix-k">Effort asked</span><span class="ix-v" data-ix-asked>17%</span><span class="ix-m">of its rating</span></div>
<div class="ix-readout"><span class="ix-k">Effort given</span><span class="ix-v" data-ix-given>17%</span><span class="ix-m">of its rating</span></div>
<div class="ix-readout"><span class="ix-k">Active limit</span><span class="ix-v" data-ix-limit>None</span></div>
<div class="ix-readout"><span class="ix-k">Last update</span><span class="ix-v" data-ix-age>1 s</span><span class="ix-m">ago</span></div>
</div>
<p class="ix-status" data-ix-status style="--ix-c: var(--ix-amber)"><b>Drive 2 was asked for less.</b> It is doing what it was told. Look at whatever sets its share: the coordination function, its settings, or a recent change.</p>
<div class="ix-controls ix-live" hidden>
<button type="button" class="ix-btn" data-ix-case="less" aria-pressed="true">Asked for less</button>
<button type="button" class="ix-btn" data-ix-case="limit" aria-pressed="false">At a limit</button>
<button type="button" class="ix-btn" data-ix-case="cannot" aria-pressed="false">Cannot follow</button>
<button type="button" class="ix-btn" data-ix-case="old" aria-pressed="false">Old values</button>
</div>
<figcaption><b>Figure 5.24 — Same 5 kW, different stories.</b> Four made-up snapshots. The first three all match the dashboard at 10:00; the last one shows why the age of a value matters.</figcaption>
</figure>

There is a fifth pattern that no drive can show. The motor speed looks normal and the effort is low, because the motor is no longer properly connected to the belt. Only a measurement after the coupling can settle that.

So the control system narrows the search. It tells you what was ordered, what was given and what got in the way. **It does not tell you that a bearing is damaged.**

### A normal stop

An authorized operator decides to stop production in the ordinary way. The order matters: first the feeder, then the belt.

<figure class="ix-fig ix-anim" data-ix-anim>
<svg class="ix-svg" viewBox="0 0 640 190" role="img" aria-labelledby="f5s37">
<title id="f5s37">The feeder has stopped. The belt keeps moving and carries its remaining material to the end. After 30 seconds the belt is empty.</title>
<defs><clipPath id="f5clr"><rect x="70" y="60" width="500" height="50"/></clipPath></defs><path d="M60 18h70l-18 34h-34z" class="metal"/><text x="146" y="34" class="t-s t-red">Feeder stopped</text><path d="M70 112H570A10 10 0 0 1 570 132H70A10 10 0 0 1 70 112" fill="none" stroke="var(--ix-ink)" stroke-width="3" stroke-dasharray="12 10" class="ix-beltmove" style="animation-duration: .6s"/><circle cx="70" cy="122" r="6" class="metal"/><circle cx="570" cy="122" r="6" class="metal"/><g clip-path="url(#f5clr)"><rect x="70" y="84" width="500" height="26" class="material ix-clear"/></g><path d="M70 160H570" class="ln"/><path d="M570 160l-9 -5v10z" class="f-line"/><text x="320" y="180" text-anchor="middle" class="t-s">60 m at 2 m/s: 30 seconds</text><text x="546" y="66" text-anchor="middle" class="t-s">End of belt</text>
</svg>
<figcaption><b>Figure 5.25 — Feeder stopped is not belt empty.</b> The last shovel of material needs the full 30 seconds to reach the end.</figcaption>
</figure>

At full load the belt holds about 2.5 tonnes. Stop it now and the next start has to move all of it from standstill. So the sequence waits in its clearing state until the belt is confirmed empty. A timer alone is weak evidence here: 30 seconds is right only if the belt really ran at 2 m/s the whole time.

### What the new application should do

The IIoT application has everything it needs to be useful without touching anything.

<figure class="ix-fig">
<div class="ix-assess">
<header><div><b>Conveyor 01 · Drives are covering for Drive 2</b><span>Read-only · 10:00 · all values under 2 s old</span></div><span class="ix-badge" style="--ix-c: var(--ix-amber)">Check today</span></header>
<dl>
<dt>Still fine</dt><dd>The belt holds 2 m/s. The sequence is in RUNNING.</dd>
<dt>Changed</dt><dd>Drive 2 gives 5 kW instead of 20. Drives 1 and 3 give 28 and 27 kW, close to their 30 kW rating.</dd>
<dt>Not known</dt><dd>Was Drive 2 asked for less, or is it at a limit? The limit history has not been read yet.</dd>
<dt>Next step</dt><dd>Read the limit history, then the settings that share the load.</dd>
<dt>Your options</dt><dd>Keep watching, reduce the feed, or request a normal stop.</dd>
</dl>
<footer>The operator decides. No command has been sent.</footer>
</div>
<figcaption><b>Figure 5.26 — What a useful message looks like.</b> It says what still works, what changed, what nobody knows yet, and who decides.</figcaption>
</figure>

It should not change drive settings, skip a condition or treat a safety status as permission. If it is later allowed to *ask* for something, such as a normal stop, the PLC still decides whether the request makes sense at that moment.

## Alternatives and Trade-offs

Where should a function live? Start with how fast it must react and what must keep working when the network does not.

| What you need | Good home | Why |
|---|---|---|
| Hold motor speed and torque | Drive | Fast, and next to the motor |
| Start and stop in order | PLC | Sees all machines in the line; works without the network |
| Share load between drives | Drives or PLC | Depends on how they are joined |
| Protect people | Safety system | Designed and validated for that purpose |
| Explain a slow change | IIoT application | Needs history and several sources |
| Choose a better setpoint | IIoT application, via the PLC | Slow decision; the PLC checks it first |

For our conveyor we want to know whether the drives are covering for a growing problem. Replacing the PLC would be a large, risky project and would not give better evidence by itself. A **read-only connection** to the drive values, limits and sequence state answers the question with far less disruption. If the old system cannot provide those values, or is due for replacement anyway, the answer may change. Keep the two projects apart even then.

## Failure and Recovery

### The belt does not move

Follow the request from the beginning, and stop at the first place where the expected evidence is missing.

<figure class="ix-fig ix-anim" data-ix-anim>
<ol class="ix-row ix-seq" style="--ix-dur: 7s">
<li class="ix-node ix-violet"><b>Request</b><span>Did it arrive? Was it accepted?</span></li>
<li class="ix-node ix-violet"><b>Sequence</b><span>Which state? What is missing?</span></li>
<li class="ix-node ix-teal"><b>Drive</b><span>Ready? Right mode? Any limit?</span></li>
<li class="ix-node ix-teal"><b>Belt</b><span>Is it measured to move?</span></li>
<li class="ix-node ix-amber"><b>Material</b><span>Does it arrive at the end?</span></li>
</ol>
<figcaption><b>Figure 5.27 — Walk the chain from left to right.</b> In our opening problem, the walk ends at the second box after one look.</figcaption>
</figure>

That is where the problem is. Everything after it is a consequence. Do not skip a condition to "see if it works", and do not keep pressing Start.

### When the picture is old

| What you see | What it may really mean |
|---|---|
| Drive shows "running", but the link is down | It *was* running when last heard |
| Drive runs, no belt speed | The sensor failed, or the belt is not being driven |
| Belt runs, no material at the end | The feeder is off, or the material is still travelling |
| Request sent, no answer | It may or may not have been carried out |
| Machine stopped, no fault shown | Look in the event history and the protection records |

The fourth row deserves care. If the connection drops after a request, do not send it again blindly. Reconnect, read the present state, and then decide.

When a machine stops, one fault often triggers ten more. The *first* one is the useful one, so make sure the controller records the order. It is the first one *detected*, though, and not always the root cause.

### Seven steps back to production

"Fixed" is not one event.

<figure class="ix-fig">
<ol class="ix-timeline">
<li style="--ix-c: var(--ix-line)"><b>Seen</b><span>Someone has acknowledged the alarm.</span></li>
<li style="--ix-c: var(--ix-line)"><b>Gone</b><span>The fault is no longer reported, by a source that is alive.</span></li>
<li style="--ix-c: var(--ix-line)"><b>Understood</b><span>The cause is known, or someone responsible accepts the risk.</span></li>
<li style="--ix-c: var(--ix-violet)"><b>Reset</b><span>The controller accepts it. Nothing moves.</span></li>
<li style="--ix-c: var(--ix-violet)"><b>Ready</b><span>All conditions are true again.</span></li>
<li style="--ix-c: var(--ix-teal)"><b>Started</b><span>A new request was made, and the belt is at speed.</span></li>
<li style="--ix-c: var(--ix-teal)"><b>Producing</b><span>Material arrives at the end.</span></li>
</ol>
<figcaption><b>Figure 5.28 — Seven steps, each with its own evidence.</b> Each one can be true while the next is still false.</figcaption>
</figure>

Squeeze these into one green light called *healthy*, and you throw away exactly what the operator needs. Power returning after a cut is only the first step of the same road. Material may still lie on the belt, and the cause may still be there. Machines should not start again by themselves just because the power is back, if that could be dangerous [21].

## Safety, Security and Operational Constraints

<figure class="ix-fig">
<div class="ix-cols">
<svg class="ix-svg" viewBox="0 0 200 176" role="img" aria-labelledby="f5s38">
<title id="f5s38">The speed stays constant until the belt is empty, then falls gently.</title>
<text x="100" y="18" text-anchor="middle" class="t-b">Normal stop</text><path d="M20 34V116H186" class="axis"/><path d="M20 78L120 116H20Z" class="area-amber"/><path d="M20 50H120L158 116H186" class="series s-teal"/><text x="100" y="144" text-anchor="middle" class="t-s">Empty the belt first,</text><text x="100" y="162" text-anchor="middle" class="t-s">then slow down</text>
</svg>
<svg class="ix-svg" viewBox="0 0 200 176" role="img" aria-labelledby="f5s39">
<title id="f5s39">The speed falls at once. Material stays on the belt.</title>
<text x="100" y="18" text-anchor="middle" class="t-b">Stop on a fault</text><path d="M20 34V116H186" class="axis"/><path d="M20 78H186V116H20Z" class="area-amber"/><path d="M20 50H50L96 116H186" class="series s-amber"/><text x="100" y="144" text-anchor="middle" class="t-s">Slow down now,</text><text x="100" y="162" text-anchor="middle" class="t-s">material stays</text>
</svg>
<svg class="ix-svg" viewBox="0 0 200 176" role="img" aria-labelledby="f5s40">
<title id="f5s40">The speed falls as fast as the safety design allows and the energy is removed.</title>
<text x="100" y="18" text-anchor="middle" class="t-b">Emergency stop</text><path d="M20 34V116H186" class="axis"/><path d="M20 78H186V116H20Z" class="area-amber"/><path d="M20 50H50L66 116H186" class="series s-red"/><text x="100" y="144" text-anchor="middle" class="t-s">As fast as is safe,</text><text x="100" y="162" text-anchor="middle" class="t-s">energy removed</text>
</svg>
</div>
<ul class="ix-legend"><li style="--ix-c: var(--ix-ink)">Belt speed (line)</li><li style="--ix-c: var(--ix-amber)">Material on the belt (shaded)</li></ul>
<figcaption><b>Figure 5.29 — Three stops that are not the same.</b> Which one applies, and how fast it must be, is decided in the design of the real machine. Simplified.</figcaption>
</figure>

An **emergency stop** is a backup for emergencies. It does not replace guards, and it is not a convenient way to end a shift. Releasing the button must not restart the machine [21]. Functions that protect people need a risk assessment and a design that has been validated for the purpose [22]. A condition in an ordinary PLC program is not that, however carefully it is written. And as in earlier chapters: a stopped belt or a "0 rpm" on a screen does not mean it is safe to reach in.

Security has the same practical side. The connection that lets you *read* a PLC may also let someone *change* it: its values, its mode, even its program. So ask for read access only, keep PLCs off the public internet [23], and follow guidance written for industrial systems, where availability and safety weigh as much as secrecy [24]. Agree with the controls team how often you read, and test what the machine does when your application stops. The right answer is: nothing at all.

## Design Guidance

**Walk the machine before you write code.** Ask the operator to describe a normal start, a normal stop and the last strange day. Ask the controls engineer which part does what. The most useful first result is often a map of responsibilities, not software.

**Start with few signals and know them well.** For our conveyor: sequence state, belt speed wanted and measured, effort of each drive, active limits and faults, feeder state. More signals are not automatically more evidence. Two values calculated from the same estimate count as one.

**Show the reason, not just the refusal.** "Start not permitted: Drive 1 not ready" saves a phone call. Separate *known to be false* from *unknown*. Use the machine's own words everywhere: if the sequence says CLEARING, the dashboard should not say "stopped".

**If you may send a request, make it one that can be traced.** Ask for an outcome, not for a motor speed.

```json
{ "request": "normal_stop", "id": "req-2041", "from": "operator-14",
  "expires": "10:05:30", "status": "accepted", "sequence_state": "CLEARING",
  "completed_when": "belt_standstill_confirmed" }
```

The `id` lets you ask what became of it after a lost connection. The `expires` field stops a forgotten request from acting an hour later.

**Treat every change as engineering work.** A new timer value or drive setting changes how the machine behaves. Keep a backup, record who changed what, and test it, first in the workshop and then on site [25].

### A checklist for connecting to a running machine

Use this before your application reads its first value.

**Understand the machine**

- What are its states, and what moves it from one to the next?
- Which part regulates, which part sequences, and which part protects?
- Do the drawings, the program and the drive settings match what is installed?

**Choose the signals**

- For each value: is it ordered, measured, calculated or configured?
- How often is it refreshed, and what does it show when its source is gone?
- Can you see limits and effort, not only the controlled quantity?

**Stay out of the way**

- Is the connection read-only, approved and limited in how often it reads?
- What happens to the machine if your application stops, or asks too often? Test it.
- Who may write, and what does the PLC check before it obeys?

**Use it well**

- Does every alarm show its reason and the first cause?
- Can the operator tell *waiting*, *starting*, *running* and *faulted* apart?
- After a restart, does anything move without a new request?

## Summary

We started with a belt that did not move and a request that had already arrived. The answer was not in the network. It was in a condition nobody had made visible.

Regulation keeps a quantity on target by measuring and correcting. It works only with a fresh measurement and drives that have something left to give. Sequencing decides what may happen next, and it should wait for evidence, not for time to pass. The PLC looks, thinks and acts in cycles, and is blind in between. The drive obeys within its own limits. Several drives on one belt need an agreement on who does what. And protecting people is a separate job.

<figure class="ix-fig">
<div class="ix-loop ix-narrow"><ol class="ix-stack ix-tight">
<li class="ix-node ix-violet"><b>A request</b><span>Someone with authority asks</span></li>
<li class="ix-node ix-violet"><b>Permission</b><span>The sequence checks its conditions</span></li>
<li class="ix-node ix-teal"><b>Regulation</b><span>The drives hold the speed, within limits</span></li>
<li class="ix-node ix-teal"><b>Evidence</b><span>Speed and material are measured</span></li>
<li class="ix-node ix-amber"><b>The next step</b><span>Allowed only by that evidence</span></li>
</ol><div class="ix-return"><span>again</span></div></div>
<figcaption><b>Figure 5.30 — Request, permission, action, evidence.</b> Skip one, and the machine is running on hope.</figcaption>
</figure>

| Do not confuse | With |
|---|---|
| Request arrived | Request accepted |
| Start permitted | Start requested |
| Setpoint | Actual speed |
| Normal belt speed | Three healthy drives |
| Feeder stopped | Belt empty |
| Fault gone | Ready to run |
| Reset | Restart |
| Last known value | Present state |
| Program condition | Safety function |

**A control system is a set of promises about who decides what, and when. Learn those promises before you add a new voice to the conversation.**

## What Comes Next

So far, every signal in this chapter simply "arrived". In reality, one came through a wire, another through a network, and a third from a controller built twenty years earlier. Each has its own timing, its own idea of "connected" and its own meaning for the same word.

**Chapter 6 — Industrial Communication and Networking** follows those paths: how machines exchange information, what can get lost or delayed on the way, and how to connect a new application to equipment that was never designed for it.

## Frequently Asked Questions

**Q: Do I need control mathematics to work with industrial automation?**
Not to read a sequence, understand an interface or find out why a machine is waiting. Designing and tuning demanding control loops does need it, and there are specialists for that.

**Q: Is a PLC just a rugged computer?**
It is a computer, but what makes it useful is the rest: industrial inputs and outputs, a predictable cycle, built-in diagnostics and tools that technicians know.

**Q: Can AI replace the PLC?**
Ask which job you mean. Spotting a slow change or suggesting a setpoint: yes, it can help. Holding the belt speed, running the sequence or protecting people: keep those local, predictable and tested.

**Q: Can I read the drive directly instead of going through the PLC?**
Sometimes, if it is approved and does not disturb the existing control. Check first whether the PLC already offers the value.

**Q: The fault has cleared. Can the machine restart?**
Not on its own. Someone resets it, the conditions are checked again, and then someone asks for a new start.

## Glossary Terms Introduced
- **Setpoint**: The value a controller tries to reach, also called the reference.
- **Plant**: The thing being controlled, from a single motor to a whole process.
- **Feedback**: Measuring the result and correcting it.
- **Feedforward**: Acting on advance notice, before the result changes.
- **PID**: A controller built from proportional, integral and derivative parts.
- **Saturation**: The controller asks for more than the machine can give.
- **Windup**: Stored correction that builds up during saturation and causes trouble afterwards.
- **PLC**: An industrial computer that reads inputs, runs its program and writes outputs in a cycle.
- **Scan cycle**: One round of reading, running and writing.
- **Permissive**: A condition that must be true before an operation may start.
- **Interlock**: A condition that blocks or ends an operation that does not fit the present situation.
- **Droop**: Letting a drive slow down slightly under load, so that several drives share the work.
- **HMI**: The screen an operator uses to see and run the machine.

## References and Further Reading

<ol class="ix-refs">
<li>[1] APMonitor. <a href="https://www.apmonitor.com/pdc/index.php/Main/FeedbackControl">Process Control Introduction</a>.<span>Comparing a measurement with a setpoint and correcting disturbances.</span></li>
<li>[2] APMonitor. <a href="https://www.apmonitor.com/pdc/index.php/Main/FeedforwardControl">Feedforward Control</a>.<span>Using a measured disturbance and a model, usually together with feedback.</span></li>
<li>[3] Southern Illinois University. <a href="https://www.engr.siu.edu/staff/spezia/NewWeb438B/Lecture%20Notes/Lesson%204_et438b.pdf">ET 438b, Lesson 4</a>.<span>Why an on/off controller has a gap between its two switching points.</span></li>
<li>[4] K. J. Åström and R. M. Murray. <a href="https://fbswiki.org/wiki/index.php/Feedback_Systems:_An_Introduction_for_Scientists_and_Engineers">Feedback Systems</a>, 2nd ed., chapter 11.<span>Free textbook. Proportional offset, integral action, derivative noise and windup.</span></li>
<li>[5] MIT OpenCourseWare. <a href="https://ocw.mit.edu/courses/16-30-feedback-control-systems-fall-2010/cb4fd48f2435b6d67fb6d3c3ecf9bc86_MIT16_30F10_rec11.pdf">Recitation 11: Time delays</a>.<span>Why a delayed measurement limits how hard a loop may react.</span></li>
<li>[6] APMonitor. <a href="https://www.apmonitor.com/pdc/index.php/Main/ProportionalIntegralDerivative">Proportional Integral Derivative (PID)</a>.<span>Integral windup and how anti-reset windup prevents it.</span></li>
<li>[7] APMonitor. <a href="https://www.apmonitor.com/pdc/index.php/Main/CascadeControl">Cascade Control</a>.<span>An outer loop that gives the setpoint to a faster inner loop.</span></li>
<li>[8] MathWorks. <a href="https://www.mathworks.com/help/mpc/gs/what-is-mpc.html">What Is Model Predictive Control?</a>.<span>Planning ahead with a model, within limits, again at every step.</span></li>
<li>[9] CODESYS. <a href="https://content.helpme-codesys.com/en/CODESYS%20EtherCAT/_ecat_buscycle_task.html">Bus Cycle Task – EtherCAT</a>.<span>One vendor's description of reading inputs, running the program and writing outputs.</span></li>
<li>[10] Mitsubishi Electric. <a href="https://fa-faq.mitsubishielectric.com/faq/show/24704">Receiving short pulses</a>.<span>How long a pulse must last, and the special inputs for shorter ones.</span></li>
<li>[11] CODESYS. <a href="https://content.helpme-codesys.com/en/CODESYS%20Development%20System/_cds_f_reference_task.html">Object: Task</a>.<span>Task settings, including the watchdog and what it stops.</span></li>
<li>[12] CODESYS. <a href="https://content.helpme-codesys.com/en/CODESYS%20Development%20System/_cds_preserve_data_with_retain_variables.html">Preserving Data with Retain Variables</a>.<span>Which values survive a restart, and when the hardware must help.</span></li>
<li>[13] IEC 61131-3:2025. <a href="https://webstore.iec.ch/en/publication/68533">Programmable controllers — Programming languages</a>.<span>The languages of the current edition.</span></li>
<li>[14] IEC 61131-3:2013. <a href="https://webstore.iec.ch/en/publication/4552">Programmable controllers — Programming languages</a>.<span>The previous edition, which still listed Instruction List.</span></li>
<li>[15] ABB. <a href="https://help.plc.abb.com/Libraries/AB290/CODESYS%20-%20Application/Common/Standard.library_Library/Timer/TON.html">TON function block</a>.<span>How an on-delay timer behaves.</span></li>
<li>[16] ABB. <a href="https://library.e.abb.com/public/47d57cd47221478fb9659aa85db14085/AMMF240x_en.pdf">ACS880-M04 machinery control program, firmware manual</a>.<span>An example of a drive's limit signals, and of master/follower control with droop.</span></li>
<li>[17] Siemens. <a href="https://cache.industry.siemens.com/dl/files/232/109774232/att_1123757/v1/109774232_LoadSharing_DOC_V12_en.pdf">SINAMICS G: Load sharing for two coupled drives</a>.<span>What happens to coupled drives without load sharing.</span></li>
<li>[18] PLCopen. <a href="https://www.plcopen.org/standards/motion-control/">Motion Control Standard</a>.<span>A shared state machine and function blocks for motion.</span></li>
<li>[19] Beckhoff. <a href="https://infosys.beckhoff.com/content/1033/tf55xx_tc3_mc3/18765707915.html">State diagram</a>.<span>An example of the states of one axis.</span></li>
<li>[20] DigiKey. <a href="https://forum.digikey.com/t/plc-control-terminology-define-signals-by-time-and-logic/71550">PLC Control Terminology: Define Signals by Time and Logic</a>.<span>"May I start?" compared with "May I continue?"</span></li>
<li>[21] European Union. <a href="https://www.legislation.gov.uk/eudr/2006/42/annex/I">Directive 2006/42/EC, Annex I</a> and <a href="https://eur-lex.europa.eu/eli/reg/2023/1230/oj/eng">Regulation (EU) 2023/1230</a>.<span>Emergency stops, and no unexpected start after a power failure. The Regulation replaces the Directive in January 2027.</span></li>
<li>[22] DGUV. <a href="https://publikationen.dguv.de/widgets/pdf/download/article/4894">Fourth edition of EN ISO 13849-1</a>; IEC. <a href="https://webstore.iec.ch/en/publication/112847">IEC 62061</a>.<span>How safety functions are specified, designed and validated.</span></li>
<li>[23] FBI, CISA and partners. <a href="https://www.ic3.gov/CSA/2026/260407.pdf">Joint advisory on attacks against programmable logic controllers</a>.<span>Advice from April 2026 to disconnect PLCs from the public internet.</span></li>
<li>[24] NIST. <a href="https://csrc.nist.gov/pubs/sp/800/82/r3/final">SP 800-82 Rev. 3, Guide to Operational Technology (OT) Security</a>.<span>Security that respects performance, reliability and safety.</span></li>
<li>[25] INCIBE-CERT. <a href="https://www.incibe.es/index.php/en/incibe-cert/blog/fat-and-sat-tests-industrial-devices">FAT and SAT tests on industrial devices</a>.<span>Testing at the manufacturer, then at the site.</span></li>
</ol>

The conveyor, its sequence, timings and drive values in this chapter are synthetic teaching examples. Drawings are simplified and are not wiring diagrams or safety designs. The interactive explorers are educational models, not engineering tools. Standards are described by their published scope; their full texts were not reviewed clause by clause.

## Revision History
| Version | Date | Changes |
|---------|------|---------|
| v1.0 | 2026-12-20 | Initial website edition, condensed from the manuscript (version 2.0, December 2026). |
