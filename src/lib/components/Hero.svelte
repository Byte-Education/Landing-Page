<script lang="ts">
	import { products } from '$lib/data/products';

	// Six lit bits: the five products plus the book. Two stay off.
	const lit = [
		...products.map((p) => ({ href: `#${p.id}`, glyph: p.glyph })),
		{ href: '#book', glyph: 'Py' }
	];
	const off = 8 - lit.length;
</script>

<header class="hero" id="top">
	<div>
		<div class="eyebrow mono">EdTech for students and educators</div>
		<h1>Software and books for people <em>learning to code.</em></h1>
		<p class="lede">
			Byte Education is a rising EdTech group. We build the tools instructors plan with, the tools
			students study with, and the textbooks that teach through projects.
		</p>
		<div class="cta">
			<a class="btn primary" href="https://course-studio.byteeducation.net/" target="_blank"
				>Open Course Studio &rarr;</a
			>
			<a class="btn ghost" href="#products">See all products</a>
		</div>
	</div>

	<div class="byte" aria-label="Eight bits: four products and one book are on">
		<div class="byte-head mono"><span>byte.education</span><span>0b11111100</span></div>
		<div class="cells">
			{#each lit as cell, i}
				<a class="cell on" style="--i:{i}" href={cell.href}>
					<span class="n">bit {7 - i}</span><span class="g">{cell.glyph}</span>
				</a>
			{/each}
			{#each Array(off) as _, j}
				<div class="cell off" aria-hidden="true"><span class="n">bit {off - 1 - j}</span></div>
			{/each}
		</div>
		<div class="byte-foot">Six bits on: five tools and one book. <b>Two still to set.</b></div>
	</div>
</header>
