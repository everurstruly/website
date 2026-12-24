// Replace any image paths, video paths, or Q&A copy below to update the story highlight circles and sheet slides automatically.

export type StoryCoverIcon =
  | "chat"
  | "coffee"
  | "compass"
  | "award"
  | "camera"
  | "lightbulb";

export type StoryGalleryImage = {
  src?: string;
  alt: string;
  label?: string;
};

export type StoryAnswer = string | string[];

export type StoryPhotoSlide = {
  type: "photo";
  image: string;
  imagePosition?: string; // CSS object-position, e.g. "85% 50%"
  fit?: "cover" | "contain"; // "contain" shows the whole photo over a blurred copy
  alt: string;
  question?: string;
  answer?: StoryAnswer;
  durationMs?: number;
};

export type StoryVideoSlide = {
  type: "video";
  src: string;
  poster?: string;
  alt: string;
  question?: string;
  answer?: StoryAnswer;
  durationMs?: number;
};

// Each text slide has its own animated wallpaper
export type StoryLava = "lamp" | "orbit" | "sunrise";

export type StoryCardSlide = {
  type: "card";
  lava: StoryLava;
  question: string;
  answer: StoryAnswer;
  durationMs?: number;
};

export type StoryGallerySlide = {
  type: "gallery";
  images: StoryGalleryImage[];
  question: string;
  answer: StoryAnswer;
  durationMs?: number;
};

export type StorySlide =
  | StoryPhotoSlide
  | StoryVideoSlide
  | StoryCardSlide
  | StoryGallerySlide;

// Plays under every slide of a highlight, through SoundCloud's own player
export type StoryMusic = {
  soundcloud: string;
  title: string;
};

export type StoryHighlight = {
  id: string;
  label: string;
  coverImage?: string;
  coverAlt?: string;
  coverIcon: StoryCoverIcon;
  music?: StoryMusic;
  slides: StorySlide[];
};

export const DEFAULT_PHOTO_DURATION_MS = 10000;
export const DEFAULT_CARD_DURATION_MS = 12000;

export const aboutStories: StoryHighlight[] = [
  {
    id: "icebreakers",
    label: "Icebreakers",
    coverIcon: "chat",
    slides: [
      {
        type: "photo",
        image: "/about/icebreakers/gaming.jpg",
        alt: "Two people holding controllers, playing a football game on the TV",
        question: "What can we do together for a start?",
        answer: "Go to a park with pets, play football or video games, or just chill in front of the TV with good food and little to no conversation.",
      },
      {
        type: "card",
        lava: "lamp",
        question: "Any disclaimers before we become friends? lol",
        answer: [
          "Messi > Ronaldo",
          "Pepsi > Coke",
          "Android > iPhone, but Apple > any other brand",
          "Secular > Religious",
          "Dogs and cats, both",
          "Milk first > Cereal first",
          "Coffee or tea? Water or alcohol",
          "Call or text? Text first",
          "Pineapple on pizza is disgusting",
        ],
      },
      {
        type: "card",
        lava: "orbit",
        question: "What's something I'd like to talk about?",
        answer: "Trick question. I don't really do small talk unless we're catching up or talking about taking action on something.",
      },
    ],
  },
  {
    id: "hobbies",
    label: "Hobbies",
    coverIcon: "coffee",
    slides: [
      {
        type: "photo",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Berlin_Filmtheater_am_Friedrichshain_asv2024-06_img6.jpg?width=900",
        alt: "Cinema theater auditorium",
        question: "What do I watch?",
        answer: "Movies, shows, and sitcoms, mostly British, crime, thriller, drama, romcoms, or horror. I rarely watch series in order or finish them. No fantasy or cheesy romance.",
      },
      {
        type: "photo",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Vinyls_records.JPG?width=900",
        alt: "Colorful crate of vinyl records",
        question: "What kind of music do I listen to?",
        answer: "RnB, lofi, classical, EDM, Afro, rap, pop, and more I can't even remember. If it's in English, I'm probably listening to it.",
      },
      {
        type: "gallery",
        images: [
          {
            src: "https://commons.wikimedia.org/wiki/Special:FilePath/Soccer_ball_on_ground.jpg?width=600",
            alt: "Football on grass pitch",
            label: "Football",
          },
          {
            src: "https://commons.wikimedia.org/wiki/Special:FilePath/Table_tennis.jpg?width=600",
            alt: "Table tennis paddle and ball",
            label: "Table tennis",
          },
          {
            src: "https://commons.wikimedia.org/wiki/Special:FilePath/Road_cycling_-_riding_a_bike_on_the_road.jpg?width=600",
            alt: "Road cycling",
            label: "Cycling",
          },
        ],
        question: "What sports am I into?",
        answer: "Playing football (soccer), pickleball, table tennis, and cycling. I like actually playing, not obsessing over stats or fan wars.",
      },
      {
        type: "gallery",
        images: [
          {
            src: "https://commons.wikimedia.org/wiki/Special:FilePath/Logitech_Gamepad.jpg?width=600",
            alt: "Video game controller",
            label: "Video games",
          },
          {
            src: "https://commons.wikimedia.org/wiki/Special:FilePath/Pencil_drawing.jpg?width=600",
            alt: "Pencil drawing",
            label: "Drawing",
          },
          {
            src: "https://commons.wikimedia.org/wiki/Special:FilePath/Samson_Graphite_25_MIDI_keyboard.jpg?width=600",
            alt: "MIDI keyboard for making music",
            label: "Making music",
          },
        ],
        question: "Are there hobbies I miss?",
        answer: "Video games, drawing, and making music. I don't do any of them like I used to, so I'm not even sure I still get to call them hobbies.",
      },
    ],
  },
  {
    id: "milestones",
    label: "Milestones",
    coverIcon: "award",
    slides: [
      {
        type: "card",
        lava: "sunrise",
        question: "What's my biggest milestone so far?",
        answer: "Waiting for my big break.",
      },
    ],
  },
  {
    id: "bigfoot",
    label: "Bigfoot",
    coverIcon: "camera",
    music: { soundcloud: "https://soundcloud.com/trucky-beats/win-again", title: "win again by trucky" },
    slides: [
      // Drop any clips into public/about/bigfoot/ and add: { type: "video", src: "/about/bigfoot/clip.mp4", alt: "..." }
      {
        type: "photo",
        image: "/about/bigfoot/blazer.jpg",
        fit: "contain",
        alt: "Oghenetefa Okotete in a navy blazer and a pink shirt",
      },
      {
        type: "photo",
        image: "/about/bigfoot/office.jpg",
        fit: "contain",
        alt: "Oghenetefa Okotete in glasses, a striped shirt and a tie",
      },
      {
        type: "photo",
        image: "/about/bigfoot/campus.jpg",
        fit: "contain",
        alt: "Oghenetefa Okotete in a blazer, standing with a friend under a tree",
      },
      {
        type: "photo",
        image: "/about/bigfoot/mirror.jpg",
        fit: "contain",
        alt: "Mirror photo of Oghenetefa Okotete wearing a backpack",
      },
      {
        type: "photo",
        image: "/about/bigfoot/jacket.jpg",
        fit: "contain",
        alt: "Oghenetefa Okotete in a brown jacket, sitting by a window",
      },
    ],
  },
  {
    id: "influences",
    label: "Influences",
    coverIcon: "lightbulb",
    slides: [
      {
        type: "gallery",
        images: [
          {
            src: "https://github.com/mosh-hamedani.png?size=400",
            alt: "Portrait of Mosh Hamedani",
            label: "Mosh Hamedani",
          },
          {
            src: "https://github.com/kevin-powell.png?size=400",
            alt: "Portrait of Kevin Powell",
            label: "Kevin Powell",
          },
          {
            src: "https://github.com/t3dotgg.png?size=400",
            alt: "Portrait of Theo Browne",
            label: "Theo Browne",
          },
        ],
        question: "Which software dev personalities shaped my philosophy?",
        answer: "Mosh Hamedani, Kevin Powell, and Theo Browne. I follow plenty of people for content, but these are the personalities that shaped how I think about software.",
      },
      {
        type: "gallery",
        images: [
          {
            src: "https://commons.wikimedia.org/wiki/Special:FilePath/Aliko_Dangote.jpg?width=600",
            alt: "Portrait of Aliko Dangote",
            label: "Aliko Dangote",
          },
          {
            src: "https://commons.wikimedia.org/wiki/Special:FilePath/Jack_Dorsey_2014.jpg?width=600",
            alt: "Portrait of Jack Dorsey",
            label: "Jack Dorsey",
          },
          {
            src: "https://commons.wikimedia.org/wiki/Special:FilePath/Elon_Musk_Royal_Society_(crop2).jpg?width=600",
            alt: "Portrait of Elon Musk",
            label: "Elon Musk",
          },
        ],
        question: "Which business personalities shaped my philosophy?",
        answer: "Aliko Dangote, Jack Dorsey, and Elon Musk.",
      },
      {
        type: "gallery",
        images: [
          {
            src: "https://commons.wikimedia.org/wiki/Special:FilePath/Portrait_of_Niccol%C3%B2_Machiavelli_by_Santi_di_Tito.jpg?width=600",
            alt: "Portrait of Niccolò Machiavelli",
            label: "Machiavelli",
          },
          {
            src: "https://commons.wikimedia.org/wiki/Special:FilePath/Franz_Kafka,_1923.jpg?width=600",
            alt: "Portrait of Franz Kafka",
            label: "Franz Kafka",
          },
          {
            src: "https://commons.wikimedia.org/wiki/Special:FilePath/Dostoevsky_1872.jpg?width=600",
            alt: "Portrait of Fyodor Dostoevsky",
            label: "Fyodor Dostoevsky",
          },
          {
            src: "/about/influences/gehgeh.jpg",
            alt: "Portrait of GehGeh",
            label: "GehGeh",
          },
          {
            src: "https://commons.wikimedia.org/wiki/Special:FilePath/Matthias_Stomer_-_The_Judgment_of_Solomon.jpg?width=600",
            alt: "The Judgment of Solomon painting by Matthias Stomer",
            label: "Solomon",
          },
        ],
        question: "Which personalities shaped my philosophy over the years?",
        answer: "Machiavelli, Franz Kafka, Fyodor Dostoevsky, GehGeh, and Solomon.",
      },
    ],
  },
];
