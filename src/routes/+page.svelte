<script lang="ts">
	import Nav from '$lib/components/Nav.svelte';
	import Hero from '$lib/components/Hero.svelte';
	import Products from '$lib/components/Products.svelte';
	import Book from '$lib/components/Book.svelte';
	import About from '$lib/components/About.svelte';
	import Footer from '$lib/components/Footer.svelte';
</script>

<svelte:head>
	<title>Byte Education</title>
	<meta
		name="description"
		content="Byte Education builds software and textbooks for students and educators learning to code: Course Studio, Coded Notes, Reckon, Textbook Editor and Learning through Projects: Python."
	/>
</svelte:head>

<div class="wrap">
	<Nav />
	<Hero />
</div>
<Products />
<Book />
<About />
<Footer />
