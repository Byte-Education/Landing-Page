export type Product = {
	id: string;
	name: string;
	glyph: string;
	logo: string;
	description: string;
	tags: string[];
	live?: boolean;
	href?: string;
	cta?: string;
  comingsoon?: boolean;
};

export const products: Product[] = [
  {
   id: "college-companion",
   name: "College Companion",
   glyph: "CC",
   logo: '/logos/college-companion.svg',
   description: "College Companion guides you from your first application through graduation — compare universities, track deadlines, plan your degree, build your career, and everything in between.",
   tags: ["Web"],
   live: true,
   href: "https://collegecompanion.app/",
   cta: "Open College Companion"
  },
	{
		id: 'course-studio',
		name: 'Course Studio',
		glyph: 'CS',
		logo: '/logos/course-studio.svg',
		description:
			'A curriculum planning tool for CS instructors. Plan weeks, map concepts and prerequisites, schedule on a calendar, edit code inline, build slides and export, all in one place.',
		tags: ['Web', 'Mac app', 'Open source'],
		live: true,
		href: 'https://course-studio.byteeducation.net/',
		cta: 'Open Course Studio'
	},
	{
		id: 'textbook-editor',
		name: 'Textbook Editor',
		glyph: 'TE',
		logo: '/logos/textbook-editor.png',
		description:
			'An offline editor for writing mdBook textbooks, with separate student and instructor editions built from one project folder.',
		tags: ['Desktop', 'mdBook'],
    live: true,
		href: 'https://textbook-editor.byteeducation.net/',
		cta: 'Open Textbook Editor'
	},
	{
		id: 'coded-notes',
		name: 'Coded Notes',
		glyph: 'CN',
		logo: '/logos/coded-notes.svg',
		description:
			'A study tool for multilingual students. Write code, then explain it in your own words, line by line, in as many human languages as you like.',
		tags: ['Web', 'macOS + Windows'],
    href: "https://codednotes.app/",
		cta: 'Open Coded Notes',
    live: true
	},
	{
		id: 'reckon',
		name: 'Reckon',
		glyph: 'Rk',
		logo: '/logos/reckon.svg',
		description: 'Math games that make practice feel like play.',
		tags: ['Games', 'Math', 'macOS + iOS'],
    comingsoon: true
		// cta: 'View on GitHub'
	}
];

export const services = [
	{ name: 'Curriculum design', description: 'Help design courses and curriculums.' },
	{
		name: 'App development for educational platforms',
		description: 'Apps and tools for educational spaces, for students and educators alike.'
	},
	{
		name: 'Web development',
		description: 'Web-based tools for educational use, for students and educators alike.'
	},
	{
		name: 'Textbook creation',
		description: 'Textbooks that teach the core concepts of programming languages through projects.'
	}
];
