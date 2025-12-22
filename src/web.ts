import { WebPlugin } from '@capacitor/core';

import type { ScreenshotDetectorPlugin } from './definitions';

export class ScreenshotDetectorWeb extends WebPlugin implements ScreenshotDetectorPlugin {
  async echo(options: { value: string }): Promise<{ value: string }> {
    console.log('ECHO', options);
    return options;
  }
}
