package com.kg.bta.mobilebank2;

import android.database.ContentObserver;
import android.os.Handler;
import android.os.Looper;
import android.provider.MediaStore;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "ScreenshotDetector")
public class ScreenshotDetectorPlugin extends Plugin {

    private ContentObserver observer = null;
    private long lastEmit = 0L;
    private static final long DEBOUNCE_MS = 1000L;

    @PluginMethod
    public void start(PluginCall call) {
        if (observer != null) {
            call.resolve();
            return;
        }

        observer = new ContentObserver(
                new Handler(Looper.getMainLooper())
        ) {
            @Override
            public void onChange(boolean selfChange) {
                long now = System.currentTimeMillis();
                if (now - lastEmit < DEBOUNCE_MS) {
                    return;
                }
                lastEmit = now;

                notifyListeners("screenshotTaken", new JSObject());
            }
        };

        getContext().getContentResolver().registerContentObserver(
                MediaStore.Images.Media.EXTERNAL_CONTENT_URI,
                true,
                observer
        );

        call.resolve();
    }

    @PluginMethod
    public void stop(PluginCall call) {
        if (observer != null) {
            getContext().getContentResolver()
                    .unregisterContentObserver(observer);
            observer = null;
        }
        call.resolve();
    }

    @PluginMethod
    public void isSupported(PluginCall call) {
        JSObject ret = new JSObject();
        ret.put("supported", true);
        call.resolve(ret);
    }

    @Override
    protected void handleOnDestroy() {
        if (observer != null) {
            getContext().getContentResolver()
                    .unregisterContentObserver(observer);
        }
    }
}
