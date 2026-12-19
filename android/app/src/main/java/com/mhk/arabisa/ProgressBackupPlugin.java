package com.mhk.arabisa;

import android.app.Activity;
import android.content.ContentResolver;
import android.content.Intent;
import android.database.Cursor;
import android.net.Uri;
import android.provider.OpenableColumns;
import androidx.activity.result.ActivityResult;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;

@CapacitorPlugin(name = "ProgressBackup")
public class ProgressBackupPlugin extends Plugin {

    private static final int MAX_BACKUP_BYTES = 5 * 1024 * 1024;

    @PluginMethod
    public void exportFile(PluginCall call) {
        String content = call.getString("content");
        String filename = call.getString("filename", "arabisa-backup.json");

        if (content == null) {
            call.reject("INVALID_CONTENT");
            return;
        }

        try {
            Intent intent = new Intent(Intent.ACTION_CREATE_DOCUMENT);
            intent.addCategory(Intent.CATEGORY_OPENABLE);
            intent.setType("application/json");
            intent.putExtra(Intent.EXTRA_TITLE, filename);
            startActivityForResult(call, intent, "handleExportResult");
        } catch (Exception e) {
            call.reject("EXPORT_LAUNCH_ERROR: " + e.getMessage());
        }
    }

    @ActivityCallback
    private void handleExportResult(PluginCall call, ActivityResult result) {
        if (call == null) return;

        if (result.getResultCode() != Activity.RESULT_OK || result.getData() == null) {
            JSObject ret = new JSObject();
            ret.put("saved", false);
            ret.put("cancelled", true);
            call.resolve(ret);
            return;
        }

        Uri uri = result.getData().getData();
        if (uri == null) {
            JSObject ret = new JSObject();
            ret.put("saved", false);
            ret.put("cancelled", true);
            call.resolve(ret);
            return;
        }

        String content = call.getString("content", "");
        String fallbackName = call.getString("filename", "arabisa-backup.json");

        try {
            ContentResolver resolver = getContext().getContentResolver();
            try (OutputStream out = resolver.openOutputStream(uri, "wt")) {
                if (out == null) {
                    call.reject("EXPORT_OPEN_STREAM_ERROR");
                    return;
                }
                out.write(content.getBytes(StandardCharsets.UTF_8));
                out.flush();
            }

            JSObject ret = new JSObject();
            ret.put("saved", true);
            ret.put("cancelled", false);
            ret.put("filename", queryDisplayName(uri, fallbackName));
            call.resolve(ret);
        } catch (Exception e) {
            call.reject("EXPORT_WRITE_ERROR: " + e.getMessage());
        }
    }

    @PluginMethod
    public void importFile(PluginCall call) {
        try {
            Intent intent = new Intent(Intent.ACTION_OPEN_DOCUMENT);
            intent.addCategory(Intent.CATEGORY_OPENABLE);
            intent.setType("*/*");
            intent.putExtra(
                Intent.EXTRA_MIME_TYPES,
                new String[] { "application/json", "text/plain", "application/octet-stream" }
            );
            startActivityForResult(call, intent, "handleImportResult");
        } catch (Exception e) {
            call.reject("IMPORT_LAUNCH_ERROR: " + e.getMessage());
        }
    }

    @ActivityCallback
    private void handleImportResult(PluginCall call, ActivityResult result) {
        if (call == null) return;

        if (result.getResultCode() != Activity.RESULT_OK || result.getData() == null) {
            JSObject ret = new JSObject();
            ret.put("cancelled", true);
            call.resolve(ret);
            return;
        }

        Uri uri = result.getData().getData();
        if (uri == null) {
            JSObject ret = new JSObject();
            ret.put("cancelled", true);
            call.resolve(ret);
            return;
        }

        try {
            ContentResolver resolver = getContext().getContentResolver();
            ByteArrayOutputStream buffer = new ByteArrayOutputStream();
            byte[] chunk = new byte[8192];
            int totalBytes = 0;

            try (InputStream in = resolver.openInputStream(uri)) {
                if (in == null) {
                    call.reject("IMPORT_OPEN_STREAM_ERROR");
                    return;
                }
                int read;
                while ((read = in.read(chunk)) != -1) {
                    totalBytes += read;
                    if (totalBytes > MAX_BACKUP_BYTES) {
                        call.reject("FILE_TOO_LARGE");
                        return;
                    }
                    buffer.write(chunk, 0, read);
                }
            }

            String content = buffer.toString(StandardCharsets.UTF_8.name());
            JSObject ret = new JSObject();
            ret.put("cancelled", false);
            ret.put("content", content);
            ret.put("filename", queryDisplayName(uri, "cadangan.json"));
            call.resolve(ret);
        } catch (Exception e) {
            call.reject("IMPORT_READ_ERROR: " + e.getMessage());
        }
    }

    private String queryDisplayName(Uri uri, String fallback) {
        try (
            Cursor cursor = getContext()
                .getContentResolver()
                .query(uri, new String[] { OpenableColumns.DISPLAY_NAME }, null, null, null)
        ) {
            if (cursor != null && cursor.moveToFirst()) {
                int index = cursor.getColumnIndex(OpenableColumns.DISPLAY_NAME);
                if (index >= 0) {
                    String name = cursor.getString(index);
                    if (name != null && !name.trim().isEmpty()) {
                        return name;
                    }
                }
            }
        } catch (Exception ignored) {
            // Fall back to default filename if metadata query fails.
        }
        return fallback;
    }
}
