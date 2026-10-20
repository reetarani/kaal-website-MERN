
export const blogCategories = [
    { label: "All stories", value: "all" },
    { label: "Pro Audio", value: "audio" },
    { label: "Pro Light", value: "light" },
    { label: "Pro Visual", value: "visual" },
    { label: "Careers", value: "careers" },
    { label: "Campus & Community", value: "community" },
];

export const blogArticles = [
    {
        id: 1,
        slug: "understanding-signal-flow",
        category: "Pro Audio",
        categoryKey: "audio",
        tag: "Practical guide",
        title: "Before the first fader: understanding signal flow",
        description:
            "A simple way to follow sound from the stage to the audience—and start making sense of the console.",
        image: "/images/blog/signal-flow.png",
        readTime: "6 min read",
        featured: true,
        content: [
            {
                heading: "Start with the signal",
                paragraphs: [
                    "Signal flow is the path an audio signal takes from its source to the audience. Understanding this path makes a sound system easier to troubleshoot and operate.",
                    "Begin with the source, follow the connections, and identify where the signal is processed, mixed, and routed.",
                ],
            },
            {
                heading: "Understand each stage",
                paragraphs: [
                    "Microphones and instruments feed the input stage. The console lets the engineer adjust levels, equalisation, dynamics, and routing before the signal reaches its destination.",
                    "Learning the purpose of each stage helps you identify problems faster and make informed decisions during a show.",
                ],
            },
            {
                heading: "Practise with a simple setup",
                paragraphs: [
                    "Trace one microphone through the complete system. Check its input, channel processing, bus assignment, and output destination.",
                    "Repeat the process with different sources until the routing becomes familiar. Hands-on practice is the best way to build confidence.",
                ],
            },
        ],
    },
    {
        id: 2,
        slug: "designing-a-lighting-cue",
        category: "Pro Light",
        categoryKey: "light",
        tag: "Ideas & techniques",
        title: "Designing a lighting cue with purpose",
        description:
            "Think beyond colour. Start with what the audience should feel.",
        image: "/images/blog/lighting-cue.png",
        readTime: "5 min read",
        content: [
            {
                heading: "Begin with the intention",
                paragraphs: [
                    "Every lighting cue should support a moment in the performance. Consider the mood, focus, and movement you want the audience to experience.",
                ],
            },
            {
                heading: "Build the look",
                paragraphs: [
                    "Choose appropriate fixtures, positions, intensity, colour, and movement. Small changes can make a dramatic difference to the visual result.",
                ],
            },
            {
                heading: "Rehearse and refine",
                paragraphs: [
                    "Test the cue with the performance and adjust timing and transitions. A good cue feels connected to the action rather than distracting from it.",
                ],
            },
        ],
    },
    {
        id: 3,
        slug: "finding-your-place-behind-the-show",
        category: "Careers",
        categoryKey: "careers",
        tag: "Career perspectives",
        title: "Finding your place behind the show",
        description:
            "Explore the different roles that bring a live production together.",
        image: "/images/blog/production-crew.png",
        readTime: "4 min read",
        content: [
            {
                heading: "Discover the different roles",
                paragraphs: [
                    "Live productions bring together audio engineers, lighting operators, visual technicians, stage crew, and production managers.",
                ],
            },
            {
                heading: "Build practical experience",
                paragraphs: [
                    "Practical exercises and supervised production work help you understand the equipment, communication, and preparation required for live events.",
                ],
            },
            {
                heading: "Keep learning",
                paragraphs: [
                    "Develop technical skills, learn from experienced crew members, and build reliable working habits. Every production offers an opportunity to improve.",
                ],
            },
        ],
    },
    {
        id: 4,
        slug: "learning-as-a-crew",
        category: "Campus & Community",
        categoryKey: "community",
        tag: "Community stories",
        title: "Better together: learning as a crew",
        description:
            "Why communication matters as much as individual technique.",
        image: "/images/blog/crew-learning.png",
        readTime: "4 min read",
        content: [
            {
                heading: "Work as one team",
                paragraphs: [
                    "Production work depends on people sharing information clearly and understanding their responsibilities.",
                ],
            },
            {
                heading: "Learn from each other",
                paragraphs: [
                    "Collaborative projects help students exchange ideas, practise problem-solving, and understand how different technical departments work together.",
                ],
            },
        ],
    },
    {
        id: 5,
        slug: "from-content-to-screen",
        category: "Pro Visual",
        categoryKey: "visual",
        tag: "Visual workflow",
        title: "From content to screen: the visual workflow",
        description:
            "Get familiar with the steps behind a coordinated visual show.",
        image: "/images/blog/visual-workflow.png",
        readTime: "5 min read",
        content: [
            {
                heading: "Prepare the content",
                paragraphs: [
                    "A smooth visual workflow starts with suitable content, correct resolutions, aspect ratios, and an understanding of the display system.",
                ],
            },
            {
                heading: "Check the signal path",
                paragraphs: [
                    "Confirm that media playback, processing, routing, and display outputs are configured correctly before the event.",
                ],
            },
            {
                heading: "Test before showtime",
                paragraphs: [
                    "Check content playback, screen mapping, transitions, and backup plans. Preparation helps minimise surprises during the performance.",
                ],
            },
        ],
    },
    {
        id: 6,
        slug: "soundcheck-conversation",
        category: "Pro Audio",
        categoryKey: "audio",
        tag: "Pro Audio",
        title: "Soundcheck starts with a good conversation",
        description:
            "Clear questions can make a technical session more productive.",
        image: "/images/blog/soundcheck.png",
        readTime: "3 min read",
        content: [
            {
                heading: "Ask the right questions",
                paragraphs: [
                    "Before adjusting equipment, understand what the performers need, what the schedule looks like, and what the production team expects.",
                ],
            },
            {
                heading: "Communicate clearly",
                paragraphs: [
                    "Use clear instructions, confirm changes, and communicate issues early. Good coordination helps everyone work efficiently.",
                ],
            },
        ],
    },
];
