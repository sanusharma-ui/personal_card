export const content = {
  name: "Sanu Sharma",
  title: "Sanu Sharma · A little corner of the universe",
  description: "Step into Sanu Sharma’s little observatory. Explore projects, ideas, skills, and the person behind the code, one star at a time.",
  siteName: "Sanu’s universe",
  status: "A work in wonder",
  chartNote: "A constellation of things I care about",
  returnLabel: "Back to the stars",
  role: "Developer, builder & curious human",
  introduction: "A little corner of the universe,\nwhere curiosity becomes code.",
  invitation: "Every star has a story. Pick one to explore.",
  footer: "Made of late nights & small discoveries.",
  location: "Somewhere between an idea and what’s next",
  pages: [
    { id: "home", label: "Home", hint: "The starting point", x: 16, y: 57, eyebrow: "A place to begin", title: "Hello, fellow wanderer.", description: "I’m Sanu. I build things for the joy of figuring them out — tools, systems, and small experiments that sometimes grow into something bigger.", paragraphs: ["This is my little observatory: a collection of what I’m making, what I’m learning, and the questions that keep me up at night.", "Stay a while. There’s no right order to explore."] },
    { id: "about", label: "About", hint: "The person behind the code", x: 36, y: 28, eyebrow: "Behind the telescope", title: "Curiosity is the constant.", description: "I’m Sanu Sharma, a developer drawn to the space between an interesting question and a working answer.", paragraphs: ["I like getting close to how things work. From desktop experiences to developer tools, I’m happiest when I can turn a complicated idea into something clear and useful.", "My practice is simple: explore, build, pay attention, and make it a little better. This space is a record of that ongoing process."] },
    { id: "projects", label: "Projects", hint: "Things I’ve sent into orbit", x: 60, y: 49, eyebrow: "An ever-growing collection", title: "Ideas, taking shape.", description: "A few things on my workbench. Experiments in making technology feel more useful, more thoughtful, and more human.", paragraphs: [] },
    { id: "skills", label: "Skills", hint: "Tools for the journey", x: 83, y: 24, eyebrow: "The working toolkit", title: "Always a student.", description: "Different ideas call for different tools. These are the areas I keep exploring and the materials I like to build with.", paragraphs: [] },
    { id: "contact", label: "Contact", hint: "Send a signal", x: 79, y: 79, eyebrow: "An open frequency", title: "Good things start\nwith a hello.", description: "An interesting idea, a possible collaboration, or just something you think I’d love? There’s always room for a conversation.", paragraphs: [] },
  ],
  projects: [
    { name: "FLUX", category: "Desktop experiences", description: "Exploring a more natural way to interact with the desktop. More details coming soon." },
    { name: "RiftShell", category: "Developer tools", description: "An experiment in making the command line a more capable creative companion. More details coming soon." },
    { name: "Saturn OS", category: "Systems exploration", description: "A playground for rethinking how a personal computing environment could feel. More details coming soon." },
    { name: "SelfHeal Runtime", category: "Runtime experiments", description: "Investigating software that can notice problems and find its way back. More details coming soon." },
  ],
  skills: [
    { name: "Interfaces", items: ["React", "Next.js", "TypeScript", "HTML & CSS"] },
    { name: "Behind the scenes", items: ["Python", "Node.js", "REST APIs", "Databases"] },
    { name: "Ways of working", items: ["Git", "Prototyping", "System design", "Learning by building"] },
  ],
  // Replace these placeholder URLs and labels before publishing.
  contacts: [
    { name: "Email", label: "you@example.com", href: "mailto:you@example.com" },
    { name: "GitHub", label: "your-username", href: "https://github.com/your-username" },
    { name: "LinkedIn", label: "your-username", href: "https://www.linkedin.com/in/your-username/" },
  ],
  contactNote: "Contact addresses are placeholders for now.",
};
export type PortfolioPage = (typeof content.pages)[number];
