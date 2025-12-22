import { registerPlugin } from '@capacitor/core';

import type { ScreenshotDetectorPlugin } from './definitions';

const ScreenshotDetector = registerPlugin<ScreenshotDetectorPlugin>('ScreenshotDetector', {
  web: () => import('./web').then((m) => new m.ScreenshotDetectorWeb()),
});

export * from './definitions';
export { ScreenshotDetector };
