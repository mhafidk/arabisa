package com.mhk.arabisa;

import android.app.Activity;
import android.os.Build;
import android.view.HapticFeedbackConstants;
import android.webkit.WebView;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "HapticsFeedback")
public class HapticsFeedbackPlugin extends Plugin {

    @PluginMethod
    public void trigger(PluginCall call) {
        String kind = call.getString("kind", "light");
        int feedbackConstant = resolveConstant(kind != null ? kind : "light");

        Activity activity = getActivity();
        WebView webView = getBridge() != null ? getBridge().getWebView() : null;
        if (activity == null || webView == null) {
            call.resolve();
            return;
        }

        activity.runOnUiThread(() -> {
            try {
                webView.performHapticFeedback(feedbackConstant);
            } catch (Exception ignored) {
                // Ignore if device hardware or view does not support haptics.
            }
            call.resolve();
        });
    }

    private int resolveConstant(String kind) {
        switch (kind) {
            case "success":
            case "complete":
                return Build.VERSION.SDK_INT >= Build.VERSION_CODES.R
                    ? HapticFeedbackConstants.CONFIRM
                    : HapticFeedbackConstants.VIRTUAL_KEY;
            case "error":
                return Build.VERSION.SDK_INT >= Build.VERSION_CODES.R
                    ? HapticFeedbackConstants.REJECT
                    : HapticFeedbackConstants.LONG_PRESS;
            case "light":
            default:
                return HapticFeedbackConstants.CLOCK_TICK;
        }
    }
}
