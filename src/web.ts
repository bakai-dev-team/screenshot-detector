import { WebPlugin } from '@capacitor/core';

import type { ScreenshotDetectorPlugin } from './definitions';

export class ScreenshotDetectorWeb
  extends WebPlugin
  implements ScreenshotDetectorPlugin {

  async start(): Promise<void> {
    console.warn('[ScreenshotDetector] Web is not supported');
  }

  async stop(): Promise<void> {}

  async isSupported(): Promise<{ supported: boolean }> {
    return { supported: false };
  }

  async addListener(
    _eventName: 'screenshotTaken',
    _listenerFunc: () => void
  ): Promise<void> {}
}
