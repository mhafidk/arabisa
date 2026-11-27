package com.mhk.arabisa;

import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.speech.tts.Voice;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.util.Locale;
import java.util.Set;
import java.util.UUID;

@CapacitorPlugin(name = "ArabicTts")
public class ArabicTtsPlugin extends Plugin implements TextToSpeech.OnInitListener {

    private TextToSpeech tts;
    private boolean isReady = false;
    private Voice preferredMaleVoice = null;

    // Known male Arabic voice identifiers across Google Speech Services, Samsung, and standard engines
    private static final String[] MALE_VOICE_HINTS = new String[] {
        "ar-xa-x-ard", // Google Arabic Male D
        "ar-xa-x-arb", // Google Arabic Male B
        "-ard-",
        "-arb-",
        "male",
        "maged",
        "tarik",
        "naayf",
        "hamza",
        "wahab"
    };

    // Known female Arabic voice identifiers to deprioritize when choosing a male voice
    private static final String[] FEMALE_VOICE_HINTS = new String[] {
        "ar-xa-x-ara", // Google Arabic Female A
        "ar-xa-x-arc", // Google Arabic Female C
        "ar-xa-x-are", // Google Arabic Female E
        "-ara-",
        "-arc-",
        "-are-",
        "female",
        "laila",
        "mariam",
        "salma",
        "hoda",
        "zeina"
    };

    @Override
    public void load() {
        super.load();
        tts = new TextToSpeech(getContext(), this);
    }

    @Override
    public void onInit(int status) {
        if (status == TextToSpeech.SUCCESS && tts != null) {
            Locale arabicLocale = Locale.forLanguageTag("ar-SA");
            int result = tts.setLanguage(arabicLocale);
            if (
                result == TextToSpeech.LANG_MISSING_DATA ||
                result == TextToSpeech.LANG_NOT_SUPPORTED
            ) {
                tts.setLanguage(Locale.forLanguageTag("ar"));
            }
            selectPreferredMaleArabicVoice();
            isReady = true;
        } else {
            isReady = false;
        }
    }

    private void selectPreferredMaleArabicVoice() {
        if (tts == null) return;
        try {
            Set<Voice> voices = tts.getVoices();
            if (voices == null || voices.isEmpty()) return;

            Voice bestVoice = null;
            int bestScore = Integer.MIN_VALUE;

            for (Voice voice : voices) {
                Locale locale = voice.getLocale();
                if (locale == null || !locale.getLanguage().equalsIgnoreCase("ar")) {
                    continue;
                }

                String name = voice.getName() != null ? voice.getName().toLowerCase(Locale.ROOT) : "";
                Set<String> features = voice.getFeatures();
                int score = 0;

                // Prefer offline-capable installed voices
                if (!voice.isNetworkConnectionRequired()) {
                    score += 30;
                }
                if (features == null || !features.contains("notInstalled")) {
                    score += 40;
                }

                // Prefer higher quality voices
                if (voice.getQuality() >= Voice.QUALITY_HIGH) {
                    score += 15;
                }

                // Check explicit gender feature if provided by the engine
                if (features != null) {
                    for (String feat : features) {
                        String f = feat.toLowerCase(Locale.ROOT);
                        if (f.contains("gender=male") || f.equals("male")) {
                            score += 120;
                        } else if (f.contains("gender=female") || f.equals("female")) {
                            score -= 120;
                        }
                    }
                }

                // Check known Google / Samsung / AOSP male & female Arabic voice IDs
                for (String hint : MALE_VOICE_HINTS) {
                    if (name.contains(hint)) {
                        score += 100;
                        break;
                    }
                }
                for (String hint : FEMALE_VOICE_HINTS) {
                    if (name.contains(hint)) {
                        score -= 100;
                        break;
                    }
                }

                if (score > bestScore) {
                    bestScore = score;
                    bestVoice = voice;
                }
            }

            if (bestVoice != null) {
                preferredMaleVoice = bestVoice;
                tts.setVoice(bestVoice);
            }
        } catch (Exception ignored) {
            // Fallback to default Arabic voice with pitch adjustment
        }
    }

    @PluginMethod
    public void speak(final PluginCall call) {
        String text = call.getString("text", "");
        Float rateObj = call.getFloat("rate", 1.0f);
        Float pitchObj = call.getFloat("pitch", 0.92f);

        float rate = rateObj != null ? rateObj : 1.0f;
        float pitch = pitchObj != null ? pitchObj : 0.92f;

        if (text == null || text.trim().isEmpty()) {
            call.resolve();
            return;
        }

        if (tts == null || !isReady) {
            call.reject("TTS_NOT_READY");
            return;
        }

        try {
            if (preferredMaleVoice == null) {
                selectPreferredMaleArabicVoice();
            }
            if (preferredMaleVoice != null) {
                tts.setVoice(preferredMaleVoice);
                // If an explicit male voice is active, keep natural pitch (or mild 0.96 resonance)
                tts.setPitch(Math.min(pitch, 0.96f));
            } else {
                // If only a default/neutral voice is installed, lower pitch slightly for a deeper male tone
                tts.setPitch(0.88f);
            }

            tts.setSpeechRate(rate);

            final String utteranceId = UUID.randomUUID().toString();
            tts.setOnUtteranceProgressListener(
                new UtteranceProgressListener() {
                    @Override
                    public void onStart(String id) {}

                    @Override
                    public void onDone(String id) {
                        if (utteranceId.equals(id)) {
                            call.resolve();
                        }
                    }

                    @Override
                    @SuppressWarnings("deprecation")
                    public void onError(String id) {
                        if (utteranceId.equals(id)) {
                            call.reject("TTS_SPEAK_ERROR");
                        }
                    }

                    @Override
                    public void onError(String id, int errorCode) {
                        if (utteranceId.equals(id)) {
                            call.reject("TTS_SPEAK_ERROR_" + errorCode);
                        }
                    }

                    @Override
                    public void onStop(String id, boolean interrupted) {
                        if (utteranceId.equals(id)) {
                            call.resolve();
                        }
                    }
                }
            );

            Bundle params = new Bundle();
            int res = tts.speak(text, TextToSpeech.QUEUE_FLUSH, params, utteranceId);
            if (res == TextToSpeech.ERROR) {
                call.reject("TTS_QUEUE_ERROR");
            }
        } catch (Exception e) {
            call.reject("TTS_EXCEPTION: " + e.getMessage());
        }
    }

    @PluginMethod
    public void stop(PluginCall call) {
        if (tts != null) {
            tts.stop();
        }
        call.resolve();
    }

    @PluginMethod
    public void isSupported(PluginCall call) {
        JSObject ret = new JSObject();
        ret.put("supported", isReady && tts != null);
        ret.put(
            "voiceName",
            preferredMaleVoice != null ? preferredMaleVoice.getName() : "default-ar"
        );
        call.resolve(ret);
    }

    @Override
    protected void handleOnDestroy() {
        if (tts != null) {
            tts.stop();
            tts.shutdown();
            tts = null;
        }
        super.handleOnDestroy();
    }
}
