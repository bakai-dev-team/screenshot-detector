export interface ScreenshotDetectorPlugin {
    /**
     * Начать отслеживание скриншотов
     */
    start(): Promise<void>;
    /**
     * Остановить отслеживание
     */
    stop(): Promise<void>;
    /**
     * Проверка поддержки платформой
     */
    isSupported(): Promise<{
        supported: boolean;
    }>;
    /**
     * Событие скриншота
     */
    addListener(eventName: 'screenshotTaken', listenerFunc: () => void): Promise<void>;
}
