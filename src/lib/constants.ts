export type PageId =
  | 'home'
  | 'about'
  | 'services'
  | 'subscriptions'
  | 'how-it-works'
  | 'download-app'
  | 'download'
  | 'privacy-policy'
  | 'terms-and-conditions';

export const APP_DOWNLOAD_URL = 'https://deskpro.co.in/downloads/DeskPro.apk';
export const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=deskpro.app';

// Video demo configuration
// Replace DEMO_VIDEO_URL with your actual DeskPro demo video URL
// The video should demonstrate: login, home screen, service requests, bookings, warranty checking, and product features
export const DEMO_VIDEO_URL = '/deskpro-demo.mp4';

// Replace DEMO_VIDEO_POSTER with your actual poster image path or URL
// Recommended size: 1920x1080 or 1280x720 (16:9 aspect ratio)
// Place the image in the public folder or use an external URL
export const DEMO_VIDEO_POSTER = '/deskpro-video-poster.jpg';

export const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'services', label: 'Services' },
  { id: 'subscriptions', label: 'Subscriptions' },
  { id: 'how-it-works', label: 'How It Works' },
];

export const COMPANY = {
  name: 'DeskPro',
  tagline: 'Smart Service & Product Management',
  parent: 'THE NORGATES',
  email: 'info@deskpro.co.in',
  phone: '+91 9494348719',
};
