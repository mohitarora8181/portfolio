import type { TourStep } from "./tourEngine";

const visibleTourTarget = (selector: string) => () => {
  const matches = Array.from(document.querySelectorAll<HTMLElement>(selector));
  return (
    matches.find((element) => element.offsetParent !== null) ??
    matches[0] ??
    document.body
  );
};

export const HOME_TOUR_KEY = "portfolio:home-tour-seen-v2";
export const YOUTUBE_TOUR_KEY = "portfolio:youtube-tour-seen-v2";
export const WHATSAPP_TOUR_KEY = "portfolio:whatsapp-tour-seen-v2";
export const SPOTIFY_TOUR_KEY = "portfolio:spotify-tour-seen-v2";
export const LINKEDIN_TOUR_KEY = "portfolio:linkedin-tour-seen-v2";
export const GMEET_TOUR_KEY = "portfolio:gmeet-tour-seen-v2";
export const MAPS_TOUR_KEY = "portfolio:maps-tour-seen-v2";

export const homeTourSteps: TourStep[] = [
  {
    element: "[data-tour='home-name']",
    popover: {
      title: "This is an interactive portfolio",
      description:
        "It is not a static resume. The home screen is a launcher. Each familiar app icon opens a real UI, and Mohit's work is mapped into that product.",
      side: "bottom",
      align: "center",
    },
  },
  {
    element: "[data-tour='home-theme']",
    popover: {
      title: "Match your viewing mood",
      description: "Switch Light, Sepia, or Dark. The rest of the page follows immediately.",
      side: "bottom",
      align: "start",
    },
  },
  {
    element: visibleTourTarget("[data-tour='home-socials']"),
    popover: {
      title: "Primary socials",
      description:
        "GitHub and LinkedIn live here. Open the real profiles anytime — these are the primary socials, not the clone apps below.",
      side: "bottom",
      align: "end",
    },
  },
  {
    element: "[data-tour='home-search']",
    popover: {
      title: "Search the clones",
      description:
        "Type a skill, project, or app name. The shortcuts below filter so you can jump straight into the UI that holds that work.",
      side: "bottom",
      align: "center",
    },
  },
  {
    element: "[data-tour='home-stats']",
    popover: {
      title: "What is inside",
      description:
        "These counts are live from the portfolio data: projects, roles, papers, and clone apps you can actually use.",
      side: "bottom",
      align: "center",
    },
  },
  {
    element: "[data-tour='home-apps']",
    popover: {
      title: "Open an app you already know",
      description:
        "Click any icon. YouTube holds projects as videos, WhatsApp as chats, Spotify as playlists, LinkedIn as a feed, Meet as an interview room, and Maps as places. Use them like the real product.",
      side: "top",
      align: "center",
    },
  },
  {
    element: "[data-tour='home-youtube']",
    popover: {
      title: "YouTube: watch the work",
      description:
        "Filter by Projects, Experience, Skills, or Research. Search in the top bar. Click a video card for details and links.",
      side: "top",
      align: "start",
    },
  },
  {
    element: "[data-tour='home-whatsapp']",
    popover: {
      title: "WhatsApp: talk through sections",
      description:
        "Each chat is a portfolio chapter. Open a conversation, scroll the thread, and tap links inside messages.",
      side: "top",
      align: "center",
    },
  },
  {
    element: "[data-tour='home-lab']",
    popover: {
      title: "Launch lab: walk the gallery",
      description:
        "A 3D hall of projects and experience. Scroll to walk, move the pointer to look, and click frames to open details.",
      side: "top",
      align: "end",
    },
  },
  {
    element: "[data-tour='home-resume']",
    popover: {
      title: "Need the PDF?",
      description:
        "Resume is always one click away. Replay this walkthrough anytime with How it works in the corner.",
      side: "top",
      align: "end",
    },
  },
];

export const youtubeTourSteps: TourStep[] = [
  {
    element: "[data-tour='youtube-nav']",
    popover: {
      title: "Search this channel",
      description: "This is Mohit's work as a YouTube channel. Search titles, skills, or companies from the top bar.",
      side: "bottom",
      align: "center",
    },
  },
  {
    element: "[data-tour='youtube-sidebar']",
    popover: {
      title: "Jump by section",
      description: "Use the sidebar like YouTube: Projects, Experience, Skills, Research, and more.",
      side: "right",
      align: "start",
    },
  },
  {
    element: "[data-tour='youtube-filters']",
    popover: {
      title: "Chip filters",
      description: "Tap a chip to show only that slice of the portfolio. Same idea as YouTube categories.",
      side: "bottom",
      align: "start",
    },
  },
  {
    element: "[data-tour='youtube-grid']",
    popover: {
      title: "Click a video",
      description: "Every card is a project, role, or paper. Open it for highlights, stack, and live links.",
      side: "top",
      align: "center",
    },
  },
];

export const whatsappTourSteps: TourStep[] = [
  {
    element: "[data-tour='whatsapp-chats']",
    popover: {
      title: "Chats are portfolio sections",
      description: "Search or filter the list. Each conversation is Experience, Projects, Skills, or another chapter.",
      side: "right",
      align: "start",
    },
  },
  {
    element: "[data-tour='whatsapp-thread']",
    popover: {
      title: "Read the thread",
      description: "Scroll the messages for story, highlights, and links. On mobile, the back arrow returns to the list.",
      side: "left",
      align: "center",
    },
  },
];

export const spotifyTourSteps: TourStep[] = [
  {
    element: "[data-tour='spotify-search']",
    popover: {
      title: "Search the library",
      description: "Type a skill, company, or project. The playlists and albums below update live.",
      side: "bottom",
      align: "center",
    },
  },
  {
    element: "[data-tour='spotify-library']",
    popover: {
      title: "Playlists are skill groups",
      description: "Open a playlist or album to see tracks, details, and links. Click play to set Now Playing.",
      side: "right",
      align: "start",
    },
  },
  {
    element: "[data-tour='spotify-player']",
    popover: {
      title: "Now playing",
      description: "The bar shows the item you selected. Treat it like Spotify: this is the current portfolio track.",
      side: "top",
      align: "center",
    },
  },
];

export const linkedinTourSteps: TourStep[] = [
  {
    element: "[data-tour='linkedin-search']",
    popover: {
      title: "Search the profile",
      description: "Filter posts by project, role, or keyword the same way you would on LinkedIn.",
      side: "bottom",
      align: "start",
    },
  },
  {
    element: "[data-tour='linkedin-profile']",
    popover: {
      title: "Profile card",
      description: "Headline, stats, and resume live here. This is the professional snapshot.",
      side: "right",
      align: "start",
    },
  },
  {
    element: "[data-tour='linkedin-feed']",
    popover: {
      title: "The feed is the work",
      description: "Posts are projects, roles, and achievements. Click through, switch sections, and open links.",
      side: "left",
      align: "center",
    },
  },
];

export const gmeetTourSteps: TourStep[] = [
  {
    element: "[data-tour='gmeet-stage']",
    popover: {
      title: "This is the interview room",
      description: "The main tile is the selected topic. Click another participant or topic card to switch the agenda.",
      side: "bottom",
      align: "center",
    },
  },
  {
    element: "[data-tour='gmeet-controls']",
    popover: {
      title: "Call controls still work",
      description: "Mute, camera, and raise-hand change the room. People and Chat open the side panel with more context.",
      side: "top",
      align: "center",
    },
  },
  {
    element: "[data-tour='gmeet-panels']",
    popover: {
      title: "Details, people, chat",
      description: "Open these for the agenda, participants, and a chat-style briefing of the selected work.",
      side: "top",
      align: "end",
    },
  },
];

export const mapsTourSteps: TourStep[] = [
  {
    element: "[data-tour='maps-search']",
    popover: {
      title: "Search places in the work",
      description: "Type a project, company, or skill. Pick a suggestion to fly the map there.",
      side: "bottom",
      align: "start",
    },
  },
  {
    element: "[data-tour='maps-chips']",
    popover: {
      title: "Jump by category",
      description: "Chips are portfolio chapters. Tap one to open that place and its route.",
      side: "bottom",
      align: "center",
    },
  },
  {
    element: ".map",
    popover: {
      title: "Click the pins",
      description: "Every marker is a section of the portfolio. Click it for the place panel, then follow the route stops.",
      side: "left",
      align: "center",
    },
  },
];
