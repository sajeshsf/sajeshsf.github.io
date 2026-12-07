// Learn With Me: Cooling a Chip in Space — Part 1: Framing the Problem
export default {
  id: 'learn-with-me-cooling-a-chip-in-space-01',
  title: 'Cooling a Chip in Space, Part 1: Why There Is No Fan in Orbit',
  category: 'learn-with-me',
  series: 'cooling-a-chip-in-space',
  seriesTitle: 'Learn With Me: Cooling a Chip in Space',
  date: '2026-12-07',
  url: '/writing/learn-with-me-cooling-a-chip-in-space-01',
  summary:
    'Kicking off a learn-in-public series. The problem: keep a hot chip within its limits when the only way to lose heat is to radiate it into space. This part sets up the problem, a first estimate, and the learning roadmap.',
  stats: 'Part 1 · ~10 min read',
  content: `<h2>What this series is</h2>

<p><strong>Learn With Me</strong> is a new series where I pick a problem I don't yet know how to solve, learn the concepts needed to solve it, and write down the path as I go: what I read, the mental models that clicked, the mistakes I made, and the questions I still have. The aim is that someone else can follow the same trail and get there faster than I did.</p>

<p>Every post follows the same shape:</p>
<ul>
  <li><strong>Where I'm starting:</strong> what I know and don't know going in.</li>
  <li><strong>What I learned:</strong> the concepts, explained the way I wish they'd been explained to me.</li>
  <li><strong>Try it yourself:</strong> a small calculation or exercise to check your understanding.</li>
  <li><strong>Open questions:</strong> what I'm still confused about, which becomes the next step.</li>
</ul>

<p>The first problem: <strong>how do you cool down a chip in space?</strong></p>

<h2>Where I'm starting</h2>

<p>I'm a software and embedded engineer. I know chips get hot, that hot chips throttle or fail, and that on Earth we solve it with a heatsink and a fan. I have <em>not</em> studied heat transfer formally, and I know almost nothing about spacecraft thermal design. That's the gap this series will close.</p>

<h2>Why this is a problem at all</h2>

<p>Nearly every watt of electrical power a chip uses ends up as heat. A microcontroller might produce a fraction of a watt; a flight computer a few watts; a modern AI accelerator several hundred watts. That heat has to leave the chip, or its temperature climbs until it slows down, makes errors, or is damaged. Most silicon is rated to a maximum <em>junction temperature</em> somewhere between about 85&nbsp;&deg;C and 125&nbsp;&deg;C.</p>

<p>Heat moves in three ways:</p>
<ul>
  <li><strong>Conduction:</strong> through solid material in contact (chip &rarr; package &rarr; board &rarr; metal chassis).</li>
  <li><strong>Convection:</strong> carried away by a moving fluid such as air or water.</li>
  <li><strong>Radiation:</strong> emitted as infrared light by any warm surface, with no medium needed.</li>
</ul>

<p>On a desk, convection does most of the work: a fan pushes cool air across fins and carries the heat away. <strong>In space there is no air.</strong> Convection disappears, both outside the spacecraft and inside a sealed electronics box in vacuum. That leaves two tools:</p>
<ol>
  <li><strong>Conduction</strong> to move heat <em>from the chip to the outside of the spacecraft</em>.</li>
  <li><strong>Radiation</strong> to get heat <em>off the spacecraft and into space</em>.</li>
</ol>

<p>Radiation is the only way heat ultimately leaves. So the whole problem reduces to: <em>build a good heat path from the chip to a surface, and make that surface radiate well.</em></p>

<h2>The one equation to start with</h2>

<p>The power a surface radiates is given by the <strong>Stefan&ndash;Boltzmann law</strong>:</p>

<div class="equation">P = &epsilon; &middot; &sigma; &middot; A &middot; (T<sup>4</sup> &minus; T<sub>space</sub><sup>4</sup>)</div>

<ul>
  <li><strong>P</strong>: power radiated away, in watts.</li>
  <li><strong>&epsilon;</strong> (emissivity): how good the surface is at radiating, from 0 to 1. Polished metal is around 0.05; white or black paint is around 0.85&ndash;0.9.</li>
  <li><strong>&sigma;</strong>: the Stefan&ndash;Boltzmann constant, 5.67&nbsp;&times;&nbsp;10<sup>&minus;8</sup>&nbsp;W/m<sup>2</sup>K<sup>4</sup>.</li>
  <li><strong>A</strong>: radiating area, in m<sup>2</sup>.</li>
  <li><strong>T</strong>: surface temperature in kelvin. Deep space is about 3&nbsp;K, so its term is negligible.</li>
</ul>

<p>Two things jumped out at me. First, temperature is raised to the <strong>fourth power</strong>, so a slightly hotter radiator sheds a lot more heat. Second, the coefficient &sigma; is tiny, so at everyday temperatures radiation is weak. That combination is the heart of the challenge.</p>

<h2>A first back-of-the-envelope estimate</h2>

<p>Suppose a radiator panel runs at 300&nbsp;K (27&nbsp;&deg;C), is painted (&epsilon;&nbsp;=&nbsp;0.85), radiates from one side, and, for now, ignores sunlight and the Earth:</p>

<div class="equation">P / A = 0.85 &times; 5.67&times;10<sup>&minus;8</sup> &times; 300<sup>4</sup> &asymp; 390 W/m<sup>2</sup></div>

<p>So each square meter of radiator can reject roughly <strong>390&nbsp;W</strong>. Scaling that to a few chips:</p>

<table>
  <thead>
    <tr><th>Chip</th><th>Heat</th><th>Radiator area needed</th><th>Roughly</th></tr>
  </thead>
  <tbody>
    <tr><td>Small flight computer</td><td>10&nbsp;W</td><td>0.026&nbsp;m<sup>2</sup></td><td>a 16&nbsp;cm square</td></tr>
    <tr><td>Embedded GPU module</td><td>100&nbsp;W</td><td>0.26&nbsp;m<sup>2</sup></td><td>a 51&nbsp;cm square</td></tr>
    <tr><td>Data-center AI accelerator</td><td>700&nbsp;W</td><td>1.8&nbsp;m<sup>2</sup></td><td>a door, lying flat</td></tr>
  </tbody>
</table>

<p>On Earth, a 700&nbsp;W accelerator is cooled by a heatsink you could hold in two hands. In orbit, by this rough estimate, it needs a radiator the size of a door. And this is an optimistic number, because the real environment fights back:</p>
<ul>
  <li><strong>The Sun</strong> delivers about 1,361&nbsp;W/m<sup>2</sup> near Earth. A radiator that faces the Sun absorbs heat instead of rejecting it.</li>
  <li><strong>The Earth</strong> reflects sunlight (albedo) and glows in the infrared, adding a few hundred W/m<sup>2</sup> more in low orbit.</li>
  <li><strong>The heat path</strong> from chip to radiator has resistance, so the chip runs hotter than the radiator. Every degree lost along the path is a degree the radiator can't use.</li>
</ul>

<p>There is a flip side too: during an <em>eclipse</em>, when the spacecraft passes into Earth's shadow, everything cools quickly. A chip that is idle in the cold may need a <strong>heater</strong> to stay above its minimum temperature. Spacecraft thermal design is about staying inside a band, not just staying cool.</p>

<div class="callout">
  <strong>Key insight so far:</strong> cooling in space isn't "remove heat as fast as possible". It is <em>balancing</em> heat in from the Sun, Earth and electronics against heat out by radiation, so that every component stays within its temperature range in every phase of the orbit.
</div>

<h2>Try it yourself</h2>
<ol>
  <li>Redo the estimate with the radiator at 350&nbsp;K instead of 300&nbsp;K. How much smaller can the radiator be? (Hint: compare 350<sup>4</sup> to 300<sup>4</sup>.)</li>
  <li>Redo it with a bare, polished aluminium radiator (&epsilon;&nbsp;&asymp;&nbsp;0.05). What happens to the area?</li>
  <li>If the chip can run at most at 85&nbsp;&deg;C and the heat path loses 30&nbsp;&deg;C between chip and radiator, what is the hottest the radiator may be?</li>
</ol>

<h2>The learning roadmap</h2>

<p>This is the path I'm planning. It will probably change as I learn, and I'll update it when it does.</p>
<ol>
  <li><strong>Framing the problem</strong> (this post): why space is different, and the first estimate.</li>
  <li><strong>Conduction and thermal resistance:</strong> modeling the chip-to-radiator path like an electrical circuit, where temperature is voltage and heat is current.</li>
  <li><strong>Radiation in depth:</strong> emissivity vs absorptivity, view factors, and why white paint and mirrors both make good radiators.</li>
  <li><strong>The orbital thermal environment:</strong> solar flux, albedo, Earth infrared, eclipses, and the "hot case" and "cold case".</li>
  <li><strong>Getting heat out of the chip:</strong> thermal interface materials that survive vacuum, heat spreaders, thermal straps, and heat pipes.</li>
  <li><strong>Radiators and coatings:</strong> sizing, pointing, deployable radiators, and surface finishes.</li>
  <li><strong>Staying warm:</strong> multilayer insulation (MLI) and heaters.</li>
  <li><strong>Building a model:</strong> a small Python lumped-node thermal model of a chip in orbit, step by step.</li>
  <li><strong>Case studies:</strong> how CubeSats, large spacecraft, and recent orbital-compute concepts handle high-power electronics.</li>
</ol>

<h2>Resources I'm starting with</h2>
<ul>
  <li><strong><em>Fundamentals of Heat and Mass Transfer</em></strong> (Incropera, DeWitt et al.): the standard textbook for the basics of conduction and radiation.</li>
  <li><strong><em>Spacecraft Thermal Control Handbook</em>, Vol. 1</strong> (ed. David Gilmore, Aerospace Press): the reference for spacecraft thermal design.</li>
  <li><strong>NASA's <em>State-of-the-Art of Small Spacecraft Technology</em> report, "Thermal Control" chapter</strong>: a free, readable survey of the hardware used on small satellites today.</li>
</ul>

<h2>Open questions for next time</h2>
<ul>
  <li>How big is the temperature drop between a chip die and the spacecraft wall, and where is most of it lost?</li>
  <li>Thermal paste works on Earth; does it work in vacuum, or does it outgas?</li>
  <li>Why does the "door-sized radiator" estimate grow once the Sun and Earth are included, and by how much?</li>
</ul>

<p>Next up, <strong>Part 2: Conduction and thermal resistance</strong>, following the heat from the silicon to the edge of the spacecraft.</p>

<details>
  <summary>Answers to "Try it yourself"</summary>
  <ol>
    <li>(350/300)<sup>4</sup> &asymp; 1.85, so the radiator rejects about 85% more heat per m<sup>2</sup> (about 720&nbsp;W/m<sup>2</sup>) and can be about 46% smaller.</li>
    <li>Emissivity drops from 0.85 to 0.05, a factor of 17, so the radiator would need to be about 17&times; larger. Surface finish matters enormously.</li>
    <li>85&nbsp;&minus;&nbsp;30&nbsp;=&nbsp;55&nbsp;&deg;C, or about 328&nbsp;K.</li>
  </ol>
</details>`,
}
