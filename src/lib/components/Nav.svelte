<script lang="ts">
	import ThemeToggle from './ThemeToggle.svelte';
</script>

<nav aria-label="Main">
	<a class="brand" href="#top">
		<img class="brand-logo" src="/logos/byte-education.png" alt="" />
		Byte Education
	</a>
	<div class="links">
		<a href="#products">Products</a>
		<a href="#book">The book</a>
		<a href="#about">About</a>
		<a href="https://github.com/EdwardRees">GitHub</a>
		<ThemeToggle />
	</div>
</nav>
