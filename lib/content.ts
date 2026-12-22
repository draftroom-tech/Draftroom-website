/** Every word, link and video on the site. Edit copy here, not in the components. */

export type Clip = {
  /** Unique. Also the poster's file name in public/posters. */
  id: string;
  title: string;
  /** The ID in the Google Drive share link: drive.google.com/file/d/<this>/view */
  drive: string;
};

export const SITE = {
  name: 'Draftroom',
  url: 'https://www.draftroom.biz',
  /** Browser tab, Google result and link preview. Google cuts titles near 60 characters and descriptions near 155. */
  title: 'Draftroom | Video Editing Studio in Hyderabad',
  description:
    'Draftroom is a video editing and content production studio in Hyderabad. Vlogs, reels, brand films, shoots, social media and digital marketing.',
  /** The picture shown when the link is shared: 1200×630, under 300 KB. Use a new file name when it changes, because apps cache it. */
  share: { url: '/draftroom-share.jpg', width: 1200, height: 630, alt: 'Draftroom. Where Edits Hit Different. Video editing and content production studio in Hyderabad.' },
};

/** The facts about the studio, also read by search engines and AI assistants (lib/schema.ts, app/llms.txt). */
export const ABOUT = {
  statement: 'Draftroom specializes in vlog & reels editing, shoot production, social media management, and digital marketing.',
  reach: '800K+ subscribers',
  partners:
    'We’ve partnered with YouTubers commanding 800K+ subscribers and brands across travel, lifestyle, events, and wellness. Recently expanded in Hyderabad with projects spanning aviation and government sectors.',
};

export const CONTACT = {
  instagram: { label: '@draftroom.biz', href: 'https://www.instagram.com/draftroom.biz/' },
  email: { label: 'imran@draftroom.biz', href: 'mailto:imran@draftroom.biz' },
  phone: { label: '+91 8341460557', href: 'tel:+918341460557' },
};

export const NAV = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

/** Strongest first: the first few are what people see. Keep one clip per line (scripts/posters.mjs reads them). */
export const SHORT_FORM: Clip[] = [
  { id: 'brand-reels', title: 'Brand Reels', drive: '1B5Fd6FUmG-3TzYg13Kyz7hmB8BjCFvrK' },
  { id: 'instagram-reel-example', title: 'Instagram Reel Example', drive: '1oOED20WVkMFzXFOuOAPCI5nK5NMCPXXL' },
  { id: 'talking-heads-after-effect', title: 'Talking Heads After Effect', drive: '1qT5Yya3n8CHRoRi_0HKAo55zIw3abxx5' },
  { id: 'social-media-ad-example', title: 'Social Media Ad Example', drive: '1PvKHBZ6nSCSFUWKeaGDZK5f6aK6OVpPV' },
  { id: 'north-korea-travel-vlog-hook', title: 'North Korea Travel Vlog Hook', drive: '1sxPAqa6fNubt1rwkzHtlVssJWLJ4iq-u' },
  { id: 'meanbuy', title: 'Meanbuy', drive: '1mRiKX_rCmz3tVrFiLm7TJTSCDERUKWy9' },
  { id: 'montage-reel-example', title: 'Montage Reel Example', drive: '1kPyjX4tkh5H2ENozfJM6-y-M5Lr7ZJ7E' },
  { id: 'animations', title: 'Animations', drive: '1d9IdPE5SJrRR_kQUoaPin_xYkz2k1UgP' },
  { id: 'after-effects-2nd', title: 'After Effects (2nd)', drive: '1K1jpSm1yfqDOV-tLBFNiJfi7jxTQ3PlR' },
  { id: 'advertise-example', title: 'Advertise Example', drive: '1G8-4_TAq5hNwm0Qc2DmSSJ8TAxjNFSKb' },
  { id: 'after-effects-3rd', title: 'After Effects (3rd)', drive: '1I8qUrVsRBHGlv9hUjurQpF6RFlp6fxP8' },
  { id: 'after-effects-premium', title: 'After Effects Premium', drive: '1wfbx33UgiNErAf_5M-EK7yaap3WA3Ld9' },
  { id: 'brand-deal-example', title: 'Brand Deal Example', drive: '1ChDGSf0dKJoCj225bEDwWq6oBnxKaZvZ' },
];

export const LONG_FORM: Clip[] = [
  { id: 'fun-vlog', title: 'Fun Vlog', drive: '1lU9DklinQwyadkdFK2N6VD0FYZfzASj0' },
  { id: 'event-vlog', title: 'Event Vlog', drive: '1E4xYimBHE9AmWDk-f4V4kGTXm1kWMPsM' },
  { id: 'self-help', title: 'Self Help', drive: '1qNQCteMGF_5_wPknysnwYdfUswV0J-hx' },
  { id: 'beautiful-storytelling-mp4', title: 'Beautiful Storytelling MP4', drive: '1dInpgZSwfETxDt3VrcFEhZntuVq5nHXW' },
  { id: 'iman-gadhzi-style', title: 'Iman Gadhzi Style', drive: '16LI0y62lwke-V7QEgxFFj8kcSAy2aNqG' },
  { id: 'funny-informative-video', title: 'Funny Informative Video', drive: '1NGzc48PgcfqEQLTrKWyiW7ikxmD8uiA_' },
  { id: 'explanation', title: 'Explanation', drive: '1tUKvqqRtCHyV9mLTxoyYPAie79jtc4Qn' },
  { id: 'after-effects-mp4', title: 'After Effects Mp4', drive: '1SitV4na70CC0GmPea2ns-ogqmlPEjxma' },
  { id: 'product-reviews', title: 'Product Reviews', drive: '1g_JHq-Nd4Td3yGX3QFU7hrYufxxbITyB' },
  { id: 'serious-vlog', title: 'Serious Vlog', drive: '1ujl6jAS3C9o5JEWQmKIlZLKK380e_RuJ' },
  { id: 'vlog-funny', title: 'Vlog Funny', drive: '1bSC06W1BGT1h2iIrBM7NVsrRV09BlIXT' },
  { id: 'clean-edit-product-review', title: 'Clean Edit Product Review', drive: '1SCVHggfTZXN_zelJ1ykh6jeTTkZRhCZd' },
  { id: 'slow-paced-animation', title: 'Slow Paced Animation', drive: '1V427KHpKW7vLxDBCi-yNpZ520w2WNvG0' },
  { id: 'animation-mp4', title: 'Animation MP4', drive: '172KFLtn4Z6njHpyU836MPx46oK9yL_W_' },
  { id: 'dropshipping', title: 'Dropshipping', drive: '1PoodAHFwJNquJ_g2EY_vroEau8rEOBpo' },
  { id: 'north-korea-vlog', title: 'North Korea Vlog', drive: '1F7Bm96svf2wku-S9I_lQhfeUg-e4ynZW' },
  { id: 'fun-vlog-type', title: 'Fun Vlog Type', drive: '1pcpdZkLsDYGhhs6tHRTQvjbKPy2Z7Vjt' },
];

export const GOVERNMENT: Clip[] = [
  { id: 'tgic-panchayat', title: 'TGIC Panchayat', drive: '1vUq-FVafrkFT7qA0ACn5fncA39m_uo1j' },
  { id: 'mahabubabad-with-subs', title: 'Mahabubabad with Subs', drive: '1AKzyIz3lpa4bxI4j2tlFJ9dKDF6qUZ_p' },
  { id: 'nagarkurnool', title: 'Nagarkurnool', drive: '1ZUbsZL3ZqmUcQQylChMGTJ9_WFIYGriv' },
];

export const TESTIMONIALS: Clip[] = [
  { id: 'client-1', title: 'Client testimonial 1', drive: '1KYMSx0gZvnGKywkMhYE8DDuCVIDlznLu' },
  { id: 'client-2', title: 'Client testimonial 2', drive: '1DD4CyB0YXFb0FYOJIHdpJGmpgpz6gS1D' },
  { id: 'client-3', title: 'Client testimonial 3', drive: '1Ry45YNbmx2P15Kdl7DchpVeQmNAF-qWz' },
];

/** `start` and `length` place the clip on the timeline, in percent. `frames` are the posters shown on it. */
export const SERVICES = [
  {
    title: 'Video Editing',
    body: 'From viral reels to cinematic masterpieces, we turn footage into stories people can’t stop watching.',
    start: 0,
    length: 52,
    frames: ['fun-vlog', 'self-help', 'iman-gadhzi-style', 'event-vlog', 'funny-informative-video', 'explanation'],
  },
  {
    title: 'Shoot Production',
    body: 'Full scale production from concept to final cut. We handle the chaos so your vision stays crystal clear.',
    start: 16,
    length: 50,
    frames: ['social-media-ad-example', 'beautiful-storytelling-mp4', 'instagram-reel-example', 'clean-edit-product-review', 'montage-reel-example', 'slow-paced-animation'],
  },
  {
    title: 'Social Media Management',
    body: 'We don’t just post. We build brands that dominate feeds and turn scrollers into followers.',
    start: 33,
    length: 50,
    frames: ['brand-reels', 'talking-heads-after-effect', 'brand-deal-example', 'instagram-reel-example', 'animations', 'montage-reel-example'],
  },
  {
    title: 'Digital Marketing',
    body: 'Data meets creativity. Our campaigns don’t just reach audiences. They convert them into communities.',
    start: 48,
    length: 52,
    frames: ['product-reviews', 'after-effects-mp4', 'serious-vlog', 'animation-mp4', 'vlog-funny', 'event-vlog'],
  },
];

export const TEAM = [
  {
    name: 'Shaik Kareem Imran',
    role: 'Founder & Creative Director',
    quote: 'We trade attention more than we trade money, that’s the real economy of our time.',
    photo: '/team/imran',
  },
  {
    name: 'Mohammed Akram Ali',
    role: 'Senior Editor',
    quote: 'The pursuit of a perfect cut is clarity in art, and in ourselves.',
    photo: '/team/akram',
  },
];
