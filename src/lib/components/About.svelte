<script lang="ts">
	import { services } from '$lib/data/products';
</script>

<section id="about">
	<div class="wrap about">
		<div>
			<h2>Who we are</h2>
			<p class="big">
				A small group building products for the people on both sides of the classroom.
			</p>
		</div>
		<ul class="svc">
			{#each services as s, i}
				<li>
					<i>{String(i + 1).padStart(2, '0')}</i>
					<div>
						<h3>{s.name}</h3>
						<p>{s.description}</p>
					</div>
				</li>
			{/each}
		</ul>
	</div>
</section>
