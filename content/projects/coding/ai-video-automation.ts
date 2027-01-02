import type { ProjectInput } from "../../schema";

/**
 * A real project: the system behind the Hindi cartoon channel "Aisa Kyun Bhai?". Not deployed or public:
 * only the published videos and the channel are linked. Never add the address of the private approval app.
 * App screens: the test mode with made-up dates. `posts` lists videos that are already public, nothing scheduled.
 */
const img = (name: string, alt: string, caption?: string) => ({ src: `/images/coding/ai-video-automation-${name}.webp`, alt, w: 2560, h: 1600, focal: "50% 50%", caption });
const cover = img("cover", "The Aisa Kyun Bhai? logo and the words AI Video Automation beside three cartoon video covers, the front one showing a boy ducking from a flying slipper.");

const post = (n: string, title: string, youtube: string, instagram: string) => ({
  title,
  lang: "hi-Latn",
  cover: { src: `/images/coding/ai-video-automation-ep${n}.webp`, alt: "", w: 720, h: 1280 },
  links: [
    { kind: "youtube" as const, href: `https://www.youtube.com/shorts/${youtube}` },
    { kind: "instagram" as const, href: `https://www.instagram.com/reel/${instagram}/` },
  ],
});

const project: ProjectInput = {
  slug: "ai-video-automation",
  title: "AI Video Automation – Aisa Kyun Bhai?",
  summary: "A system that makes one Hindi cartoon video a day, from the story to the finished film, and posts it only after I approve it.",
  discipline: "coding",
  category: "software",
  date: "2026-12-23",
  personal: true,
  role: "Concept, brand and direction, with AI-assisted development",
  order: -3,
  status: "live",
  stack: ["Python", "JavaScript", "Canvas", "FFmpeg", "Claude"],
  cover,
  preview: { kind: "screenshot", image: cover },
  links: [
    { label: "YouTube channel", href: "https://www.youtube.com/@aisakyunbhai.official", kind: "demo" },
    { label: "Instagram", href: "https://www.instagram.com/aisa_kyunbhai/", kind: "external" },
  ],
  posts: [
    post("001", "India ka sabse bada jhooth kaun sa hai?", "vawy8hx-D4I", "DhS5vBkBpRa"),
    post("002", "Agar India mein haathon se baat karna ban ho jaye?", "UMXbp4-rzRI", "DhVUX_Cx-T-"),
    post("003", "Sardi mein nahana zaroori kyun hai?", "Uvy3GMqMXRI", "DhX5DbhJ9lH"),
    post("004", "Mummy ki chappal kabhi miss kyun nahi hoti?", "IXFzGrT6vdI", "Dhad21NhWzj"),
  ],
  images: [
    img("layers", "The same street scene three times: only the painted street, then with the cartoon boy, slipper and traffic light, then with the title and subtitle.", "One frame from a published video, built up in three layers."),
    img("app", "The approval app on a tablet: a video cover, its story, a large red “YES, post it” button and a “Change something” button.", "My approval app, shown with test dates. Nothing is posted without this yes."),
    img("desk", "The app's desk on a tablet: buttons to order the next video, send an idea or change a video, and a calendar for days away.", "The desk: I can send an idea, ask for a change or plan videos for days when I am away."),
  ],
  credits: [
    { name: "Maya 2 Native, Maya Research", role: "Voice model" },
    { name: "Mimi, Kyutai (CC BY 4.0)", role: "Voice codec" },
    { name: "FLUX.2 [klein], Black Forest Labs", role: "Background paintings" },
    { name: "Whisper, OpenAI", role: "Speech check" },
  ],
  caseStudy: {
    overview:
      "“Aisa Kyun Bhai?” is my Hindi cartoon channel about everyday silly questions, with the same five people and one pigeon in every video. Behind it is a system on my Mac that writes, voices, draws, mixes and checks each video. I read the story, approve it or ask for a change.",
    problem: "A daily cartoon normally needs a writer, voice artists, animators and an editor. I wanted to see how much of that one person can automate and still keep control of what goes out.",
    flow: {
      lanes: [
        {
          label: "Plan",
          note: "Every morning at 9",
          steps: [
            { icon: "story", title: "Choose the story", text: "The next idea comes from a running story plan, with the same characters every time." },
            { icon: "script", title: "Write the script", text: "Claude writes short Hindi lines, a mood for each line and the subtitles." },
          ],
        },
        {
          label: "Make",
          note: "On one Mac, with no manual editing",
          steps: [
            { icon: "voice", title: "Voices", text: "A voice model speaks each line many times. The takes are scored and the best one stays." },
            { icon: "picture", title: "Places", text: "An image model paints the rooms and streets." },
            { icon: "animate", title: "Animation", text: "Code draws the characters, so lips, hands and faces follow the voice." },
            { icon: "sound", title: "Music and film", text: "Code makes the music and effects. FFmpeg joins everything into one film." },
          ],
        },
        {
          label: "Check",
          note: "My yes comes last",
          steps: [
            { icon: "check", title: "Automatic check", text: "Software listens to the finished film and compares every word with the script." },
            { icon: "approve", title: "My approval", text: "The next morning the video waits in my own app and in one email. I say yes or ask for a change." },
          ],
        },
        {
          label: "Publish",
          note: "Every evening at 7",
          steps: [
            { icon: "publish", title: "Post", text: "The approved video goes out on YouTube Shorts and Instagram Reels." },
            { icon: "learn", title: "Learn", text: "The numbers come back in a weekly report and help to plan the next stories." },
          ],
        },
      ],
      loop: "If I ask for a change, the video goes back to “Make” and needs a new yes. If I do not answer, it is not posted.",
    },
    technologies: ["Maya 2 Native (Hindi voices)", "FLUX.2 [klein] (backgrounds)", "Whisper (speech check)", "Google Apps Script (approval app)", "YouTube Data API", "Buffer API (Instagram)"],
    challenges: [
      { challenge: "Each character must always sound like the same person.", solution: "Every line starts from that character's fixed voice sample, and a speaker check compares the new take with it." },
      { challenge: "An automatic system could post the wrong thing.", solution: "My yes belongs to one exact file. If anything in that file changes, the yes no longer counts." },
    ],
    output: [
      { label: "Format", value: "Vertical, 1080 × 1920" },
      { label: "Rhythm", value: "One short video a day" },
      { label: "Language", value: "Hindi, with subtitles" },
    ],
  },
};
export default project;
