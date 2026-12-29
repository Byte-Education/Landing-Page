<script lang="ts">
	import { products } from '$lib/data/products';
	const [featured, ...rest] = products;
</script>

<section id="products">
	<div class="wrap">
		<div class="sec-head">
			<h2>What you can use today</h2>
			<p>
				Each product covers one part of teaching or learning programming. Start with whichever
				matches your role.
			</p>
		</div>

		<div class="grid">
			<article class="card feature" id={featured.id}>
				<div class="stack">
					<img class="logo" src={featured.logo} alt="{featured.name} logo" />
					<div class="tags">
						{#if featured.live}<span class="tag live">Live</span>{/if}
						{#each featured.tags as tag}<span class="tag">{tag}</span>{/each}
					</div>
					<h3>{featured.name}</h3>
					<p>{featured.description}</p>
          {#if featured.href}<a class="go" href={featured.href} target="_blank">{featured.cta} &rarr;</a>{/if}
				</div>
				{#if featured.id === 'college-companion'}
					<div class="win cc" aria-hidden="true">
						<div class="win-bar"><i></i><i></i><i></i></div>
						<div class="win-body">
							<div class="win-side">
								<span class="cc-sec">Pre-College</span>
								<span>College Selector</span>
								<span class="act">Application Tracker</span>
								<span>Deadline Calendar</span>
								<span class="cc-sec">In College</span>
								<span>Four-Year Planner</span>
								<span>GPA Calculator</span>
							</div>
							<div class="win-main">
								<span class="cc-title">Application Tracker</span>
								<ul class="cc-list">
									<li>State University<em class="pill acc">Accepted</em></li>
									<li>Lakeside College<em class="pill app">Applied</em></li>
									<li>Northern Tech<em class="pill wait">Waitlisted</em></li>
									<li>Coastal University<em class="pill app">Applying</em></li>
								</ul>
								<div class="cc-bar"><i></i></div>
								<span class="cc-note">4 of 8 universities tracked</span>
							</div>
						</div>
					</div>
				{/if}
			</article>

			{#each rest as p (p.id)}
				<article class="card half" id={p.id}>
					<img class="logo" src={p.logo} alt="{p.name} logo" />
					<div class="tags">
						{#if p.live}<span class="tag live">Live</span>{/if}
            {#if p.comingsoon}<span class="tag coming-soon">Coming Soon</span>{/if}
						{#each p.tags as tag}<span class="tag">{tag}</span>{/each}
					</div>
					<h3>{p.name}</h3>
					<p>{p.description}</p>
					<span class="spacer"></span>
					{#if p.href && p.cta}<a class="go" href={p.href} target="_blank">{p.cta} &rarr;</a>{/if}
				</article>
			{/each}

			<article class="card half next" aria-label="More coming">
				<span class="chip" aria-hidden="true">?</span>
				<h3>Next bit</h3>
				<p>Two bits are still off. New tools for students and educators will land here.</p>
			</article>
		</div>
	</div>
</section>
