// Centralized wedding configuration — edit everything about the wedding here.
// All names, dates, events, venue details, and story entries live in this one file.

export const weddingConfig = {
  bride: {
    name: 'Sumiti',
    fullName: 'Sumiti Singh',
    parents: 'Daughter of Mr. Hariom Singh Chandel & Mrs. Munisha Devi',
    initials: 'S',
  },
  groom: {
    name: 'Saurabh',
    fullName: 'Saurabh Singh',
    parents: 'Son of Mr. Kishor Kumar Singh & Mrs. Vedwati Singh',
    initials: 'S',
  },
  // ISO date string for the countdown timer
  weddingDate: '2026-12-11T17:00:00+05:30',
  weddingDateDisplay: 'December 11, 2026',
  weddingLocation: 'The Pearl Banquet,Badaun, Uttar Pradesh',
  hashtag: '#SumitiWedsSaurabh',

  envelope: {
    initials: 'S&S',
    subtitle: 'A Celebration of Love',
    buttonText: 'Open Your Invitation',
  },

  hero: {
    intro: 'Together with their families',
    dateLabel: 'December 11, 2026',
    locationLabel: 'The Pearl Banquet, Budaun, Uttar Pradesh',
  },

  story: [
    {
      title: 'The First Glance',
      date: 'March 2019',
      description:
        'It began with a chance encounter at a friend\'s book launch in Mumbai. A spilled cup of chai, an apologetic smile, and the quiet certainty that something had changed.',
    },
    {
      title: 'The First Conversation',
      date: 'April 2019',
      description:
        'Weeks of messages turned into long evening calls. They discovered a shared love of old Bollywood films, monsoon walks, and the kind of laughter that makes your sides ache.',
    },
    {
      title: 'A Journey Together',
      date: '2019 — 2023',
      description:
        'Four years of travel, traditions, and growing closer — from sunrise treks in the Himalayas to quiet Sunday mornings at home. Every season wove their lives more tightly together.',
    },
    {
      title: 'The Proposal',
      date: 'February 14, 2025',
      description:
        'Beneath a canopy of marigolds at Lake Pichola, Vivaan knelt on one knee. Through happy tears, Aanya said yes — and the whole lakeside seemed to hold its breath.',
    },
    {
      title: 'The Wedding Announcement',
      date: 'December 12, 2026',
      description:
        'Surrounded by family and dear friends, we begin the most beautiful chapter of our story. We would be honoured to have you celebrate with us.',
    },
  ],

  events: [
    {
      name: 'Haldi Ceremony',
      date: 'December 10, 2026',
      time: '1:00 PM',
      venue: 'Jagriti Nagar, Kargaina, Bareilly–Badaun Road',
      description:
        'A joyful morning of turmeric, laughter, and blessings. Family gathers to adorn the couple with golden haldi — a ritual of purity, prosperity, and glowing beginnings.',
      palette: 'gold',
    },
    {
      name: 'Mehendi Ceremony',
      date: 'December 10, 2026',
      time: '6:00 PM',
      venue: 'Jagriti Nagar, Kargaina, Bareilly–Badaun Road',
      description:
        'Intricate henna patterns are drawn on the bride and her companions. As the mehendi deepens in colour, so too is said to deepen the love between the couple.',
      palette: 'sage',
    },
    // {
    //   name: 'Sangeet Night',
    //   date: 'December 11, 2026',
    //   time: '7:30 PM',
    //   venue: 'Grand Ballroom, Taj Lake Palace',
    //   description:
    //     'An evening of music, dance, and celebration. Both families perform choreographed routines beneath the chandeliers, followed by dancing late into the night.',
    //   palette: 'burgundy',
    // },
      {
      name: 'Baraat & Wedding Ceremony',
      date: 'December 11, 2026',
      time: '5:00 PM',
      venue: 'The Pearl Banquet, Shyam Nagar, Budaun, UP 243601',
      description:
        'Baraat will depart from Jagriti Nagar, Kargaina, Bareilly–Badaun Road, Near Subhash Nagar, Bareilly (UP 243001) and proceed to The Pearl Luxury Banquet, Badaun for the sacred saat phere.',
      palette: 'rose',
    },
    // {
    //   name: 'The Reception',
    //   date: 'December 13, 2026',
    //   time: '8:00 PM',
    //   venue: 'Royal Banquet Hall, Taj Lake Palace',
    //   description:
    //     'A grand evening to celebrate the newlyweds. A lavish dinner, heartfelt toasts, and dancing as the couple begins their journey together as husband and wife.',
    //   palette: 'gold',
    // },
  ],

 venue: {
  name: 'The Pearl Banquet',
  address: 'Kakrala Road, Near Indira Chowk, Shyam Nagar, Budaun, Uttar Pradesh 243601, India',
  city: 'Budaun, Uttar Pradesh',
  description:
    'An elegant and spacious banquet venue in Budaun, offering grand interiors, lush lawns, and modern hospitality—creating a warm and celebratory setting for a memorable wedding.',
  mapQuery: 'The Pearl Banquet, Shyam Nagar, Budaun, Uttar Pradesh 243601, India',
  mapEmbedQuery: 'The+Pearl+Banquet+Budaun',
},
  gallery: [
    { alt: 'Couple in traditional attire by the lake', span: 'tall' },
    { alt: 'Bride in embroidered lehenga with marigolds', span: 'normal' },
    { alt: 'Groom in regal sherwani with turban', span: 'wide' },
    { alt: 'Mandap decorated with roses and jasmine', span: 'normal' },
    { alt: 'Haldi ceremony with golden turmeric', span: 'normal' },
    { alt: 'Sangeet night dance performance', span: 'tall' },
    { alt: 'Mehendi henna art on hands', span: 'normal' },
    { alt: 'Couple exchanging garlands', span: 'wide' },
  ],

  rsvp: {
    title: 'Will you join us?',
    subtitle: 'Kindly reply by November 15, 2026',
    successMessage:
      'Thank you for your response. We look forward to celebrating with you.',
    maxGuests: 10,
  },

  music: {
    title: 'Din Shagna Da',
    artist: 'Traditional Shehnai',
  },

  nav: [
    { label: 'Home', href: '#hero' },
    // { label: 'Our Story', href: '#story' },
    { label: 'Countdown', href: '#countdown' },
    { label: 'Events', href: '#events' },
    { label: 'Venue', href: '#venue' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'RSVP', href: '#rsvp' },
  ],
} as const;

export type WeddingEvent = (typeof weddingConfig.events)[number];
export type StoryEntry = (typeof weddingConfig.story)[number];
