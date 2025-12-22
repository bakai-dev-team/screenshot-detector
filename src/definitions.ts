export interface ScreenshotDetectorPlugin {
  echo(options: { value: string }): Promise<{ value: string }>;
}
