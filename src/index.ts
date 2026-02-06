import { registerPlugin } from '@capacitor/core';

import type { ScreenshotDetectorPlugin } from './definitions';

export const ScreenshotDetector = registerPlugin<ScreenshotDetectorPlugin>(
  'ScreenshotDetector'
);
