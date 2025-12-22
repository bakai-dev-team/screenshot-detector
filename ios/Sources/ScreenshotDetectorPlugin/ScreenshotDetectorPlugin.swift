import Foundation
import Capacitor

@objc(ScreenshotDetectorPlugin)
public class ScreenshotDetectorPlugin: CAPPlugin {

    private var isActive = false
    private var lastEmit: TimeInterval = 0
    private let debounce: TimeInterval = 1.0

    @objc func start(_ call: CAPPluginCall) {
        guard !isActive else {
            call.resolve()
            return
        }

        NotificationCenter.default.addObserver(
            self,
            selector: #selector(onScreenshot),
            name: UIApplication.userDidTakeScreenshotNotification,
            object: nil
        )

        isActive = true
        call.resolve()
    }

    @objc func stop(_ call: CAPPluginCall) {
        NotificationCenter.default.removeObserver(
            self,
            name: UIApplication.userDidTakeScreenshotNotification,
            object: nil
        )

        isActive = false
        call.resolve()
    }

    @objc func isSupported(_ call: CAPPluginCall) {
        call.resolve(["supported": true])
    }

    @objc private func onScreenshot() {
        let now = Date().timeIntervalSince1970
        guard now - lastEmit > debounce else { return }
        lastEmit = now

        notifyListeners("screenshotTaken", data: [:])
    }

    deinit {
        NotificationCenter.default.removeObserver(self)
    }
}

