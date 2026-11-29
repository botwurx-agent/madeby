import robotController from '../assets/story-robot-controller.webp';
import wienerschnitzelSet from '../assets/story-wienerschnitzel-set.webp';
import beachCheers from '../assets/polaroids/beach-cheers.webp';
import beachDayWide from '../assets/polaroids/beach-day-wide.webp';
import callingTheShot from '../assets/polaroids/calling-the-shot.webp';
import checkingTheFrame from '../assets/polaroids/checking-the-frame.webp';
import delTacoLoungeSet from '../assets/polaroids/del-taco-lounge-set.webp';
import parkingLotShoot from '../assets/polaroids/parking-lot-shoot.webp';
import poolsideShoot from '../assets/polaroids/poolside-shoot.webp';
import riggingTheBeach from '../assets/polaroids/rigging-the-beach.webp';
import robotArmKitchen from '../assets/polaroids/robot-arm-kitchen.webp';
import rollingOnTheBeach from '../assets/polaroids/rolling-on-the-beach.webp';
import shipwreckSet from '../assets/polaroids/shipwreck-set.webp';
import slateDelTaco from '../assets/polaroids/slate-del-taco.webp';
import sunsetBeach from '../assets/polaroids/sunset-beach.webp';
import videoVillage from '../assets/polaroids/video-village.webp';
import alPastorBts from '../assets/bts-al-pastor.webp';
import delTacoBts from '../assets/bts-del-taco.webp';
import liquidIvBts from '../assets/bts-liquid-iv.webp';
import type { MediaSource } from './media';
import { WORK } from './work';

/*
 * The About page (/about). Everything here is plain copy and pictures, so the
 * story can be rewritten without touching the layout.
 *
 * Chapters 01-02 tell the real start: Steve, Fred and Greg met on a five-day
 * Wienerschnitzel shoot in January 2025 and worked together again soon after.
 * Chapters 03-05 are still a first pass. A chapter with an empty `media`
 * shows a "photo coming soon" frame until a picture is added.
 */

export const ABOUT_TITLE = 'The people behind the frame.';

export const ABOUT_INTRO =
  'MadeBy is a small crew who would rather be on set than anywhere else. This is how we found each other, and what we have built since.';

export interface Polaroid {
  img: MediaSource['img'];
  caption: string;
  /** Starting spot on the table, in % of its width and height. */
  x: number;
  y: number;
  /** Starting tilt, in degrees. */
  r: number;
  focus?: string;
}

/**
 * Photos pinned to the memory board at the top of the page, each with a
 * hand-written caption. Visitors can pick them up and move them around.
 * x / y are the starting spot (% of the board), r the starting tilt.
 */
export const POLAROIDS: Polaroid[] = [
  // top row
  { img: slateDelTaco, caption: 'Scene 212, take\u00a01', x: 0.5, y: 4, r: -6 },
  { img: sunsetBeach, caption: 'Chasing golden hour', x: 14.5, y: 9, r: 4, focus: '47% 70%' },
  { img: shipwreckSet, caption: 'The shipwreck set', x: 28, y: 3, r: -3 },
  { img: callingTheShot, caption: 'Calling the shot', x: 42, y: 8, r: 5, focus: '50% 30%' },
  { img: delTacoLoungeSet, caption: 'Del Taco hangout', x: 56, y: 2, r: -5 },
  { img: robotArmKitchen, caption: 'Me + the robot', x: 70, y: 7, r: 3, focus: '40% 62%' },
  { img: beachCheers, caption: 'Cheers!', x: 84, y: 3, r: -4, focus: '58% 50%' },
  // bottom row
  { img: checkingTheFrame, caption: 'Checking the frame', x: 1.5, y: 52, r: 5, focus: '40% 55%' },
  { img: parkingLotShoot, caption: 'Rain or shine', x: 15.5, y: 47, r: -4 },
  { img: riggingTheBeach, caption: 'Building the set', x: 29, y: 54, r: 6, focus: '50% 55%' },
  { img: videoVillage, caption: 'Video village', x: 43, y: 49, r: -3 },
  { img: beachDayWide, caption: 'Beach day', x: 57, y: 55, r: 4 },
  { img: poolsideShoot, caption: 'Poolside', x: 71, y: 48, r: -6 },
  { img: rollingOnTheBeach, caption: 'Rolling!', x: 84.5, y: 53, r: 3 },
];

export interface Chapter {
  take: string;
  title: string;
  body: string;
  media: MediaSource;
  /** Caption under the picture (and the label on the "coming soon" frame). */
  caption: string;
  portrait?: boolean;
}

export const CHAPTERS: Chapter[] = [
  {
    take: '01',
    title: 'Where it started',
    body: 'January 2025. A Wienerschnitzel commercial, five days long. In this business that is a marathon: twelve-hour days with the same people, and plenty of chances for things to go sideways. They never did. Steve, Fred and Greg clicked from the first day. It felt like a natural fit, and the respect for each other\u2019s work was there from the start.',
    media: { img: wienerschnitzelSet },
    caption: 'Wienerschnitzel, January 2025',
    portrait: true,
  },
  {
    take: '02',
    title: 'Back on set',
    body: 'Not long after, another project put the three of them back on the same set, and it picked up right where Wienerschnitzel left off. That job settled the roles that still run every shoot. Fred calls the shots and the camera. Steve produces the day and keeps it on the rails.',
    media: { img: delTacoBts, video: '/media/bts/del-taco-bts-loop.mp4' },
    caption: 'Del Taco, on set',
    portrait: true,
  },
  {
    take: '03',
    title: 'Enter the robot',
    body: 'Food moves fast and never moves the same way twice. So Steve took on motion control, and a robot arm joined the crew: repeatable moves, perfect passes, the same pour shot a dozen ways.',
    media: { img: robotController, video: '/media/bts/robot-controller-loop.mp4' },
    caption: 'Driving the robot arm, controller in hand',
    portrait: true,
  },
  {
    take: '04',
    title: 'Greg finds the light',
    body: 'Greg has lit every set since that first shoot, and every frame carries his touch: light that looks like it was always there, built fast from whatever the room gives him.',
    media: { img: liquidIvBts, video: '/media/bts/liquid-iv-bts-loop.mp4' },
    caption: 'Liquid I.V., lighting the tabletop',
    portrait: true,
  },
  {
    take: '05',
    title: 'MadeBy today',
    body: 'Today MadeBy shoots for brands like Del Taco, Hint, Poppi and Ninja. Same small crew, same obsession with the frame.',
    media: { img: alPastorBts, video: '/media/bts/al-pastor-bts-loop.mp4' },
    caption: 'Del Taco, Al Pastor',
    portrait: true,
  },
];

/** Every brand in the reel, in reel order. */
export const CLIENTS = [...new Set(WORK.map((w) => w.client))];

/** Counters in the last chapter. Worked out from the site's own data where possible. */
export const STATS = [
  { value: WORK.length, label: 'Spots in the reel' },
  { value: CLIENTS.length, label: 'Brands' },
  { value: 3, label: 'Crew' },
  { value: 1, label: 'Robot' },
];
