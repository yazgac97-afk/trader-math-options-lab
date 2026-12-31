package com.eray.animus;

import android.content.ContentResolver;
import android.content.ContentValues;
import android.net.Uri;
import android.os.Build;
import android.os.Environment;
import android.provider.MediaStore;
import android.util.Base64;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.OutputStream;

/** Saves a picture the app has drawn into the phone's gallery (Pictures/Animus). No permission is needed from Android 10 on. */
@CapacitorPlugin(name = "SavePicture")
public class SavePicturePlugin extends Plugin {
    @PluginMethod
    public void save(PluginCall call) {
        String name = call.getString("name", "Animus.png");
        String data = call.getString("data");
        if (data == null) { call.reject("no picture"); return; }
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.Q) { call.reject("not on this Android version"); return; }
        ContentResolver cr = getContext().getContentResolver();
        Uri uri = null;
        try {
            byte[] png = Base64.decode(data, Base64.DEFAULT);
            ContentValues v = new ContentValues();
            v.put(MediaStore.Images.Media.DISPLAY_NAME, name);
            v.put(MediaStore.Images.Media.MIME_TYPE, "image/png");
            v.put(MediaStore.Images.Media.RELATIVE_PATH, Environment.DIRECTORY_PICTURES + "/Animus");
            v.put(MediaStore.Images.Media.IS_PENDING, 1);
            uri = cr.insert(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, v);
            if (uri == null) throw new Exception("no place to save");
            try (OutputStream out = cr.openOutputStream(uri)) {
                if (out == null) throw new Exception("cannot write");
                out.write(png);
            }
            v.clear();
            v.put(MediaStore.Images.Media.IS_PENDING, 0);
            cr.update(uri, v, null, null);
            call.resolve();
        } catch (Exception e) {
            if (uri != null) cr.delete(uri, null, null);
            call.reject("not saved: " + e.getMessage());
        }
    }
}
