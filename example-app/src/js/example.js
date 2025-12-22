import { ScreenshotDetector } from 'capacitor-screenshot-detector';

window.testEcho = () => {
    const inputValue = document.getElementById("echoInput").value;
    ScreenshotDetector.echo({ value: inputValue })
}
