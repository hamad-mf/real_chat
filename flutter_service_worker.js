'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "83a0444e7db914b7a076ffa1e2b2f134",
"assets/AssetManifest.bin.json": "ebb1fd5368ba0e230a6b2d436e565b60",
"assets/AssetManifest.json": "ca5deff1de1ed4b716e25ebef3582ba7",
"assets/assets/images/about.png": "6216c1557fb038363c8844b77f3bb9f6",
"assets/assets/images/Bell.png": "a74d77e1438eb957db18d7b21ebca303",
"assets/assets/images/CONGRATULATIONS.png": "c90d52e812332cca4eb70c42e5b7679c",
"assets/assets/images/CROSS_PLATFORM.png": "1fd35f827861ac6eb4c69f579ca5cc4c",
"assets/assets/images/default_avatar.png": "2691574b11b8374a4553d114b2a29a2d",
"assets/assets/images/Discord.png": "cb6e481a94c3dbd23086aadd5a4340cf",
"assets/assets/images/face.png": "957cc2580b57ee3293f5bc52835fc8a4",
"assets/assets/images/Facebook.png": "a0ed5c35bb207448318f6ca8b29cd034",
"assets/assets/images/Fingerprint.png": "1411e00ebe46a4ff4993ce0692cdbf7a",
"assets/assets/images/GOOGLE_LOGO.png": "f626b2d45ab8f7df0707c3c078421f0f",
"assets/assets/images/group.png": "c1b09273738aad371fe4d1ab4e0cd3fc",
"assets/assets/images/GROUP_CHAT.png": "267038bf5642fefddec5b570f533c07c",
"assets/assets/images/help.png": "134cce2e0867f64043aed9cfea9b6511",
"assets/assets/images/hide.png": "4088ad57331bfc4f1427573329ebaff2",
"assets/assets/images/icons/chats_selected.png": "793bedcac6129893097ff36192007ae8",
"assets/assets/images/icons/chats_unselected.png": "027c6026bddc5c7014b23bda32526ce9",
"assets/assets/images/icons/groups_selected.png": "b3761c2f8dbbd33f7f19248760edb10f",
"assets/assets/images/icons/groups_unselected.png": "ac478e4fb83a807daf92a4175687c880",
"assets/assets/images/icons/more_selected.png": "d2a70b7bd56e7853d782ac5f0e0bab53",
"assets/assets/images/icons/more_unselected.png": "de83419055bda15e0e6e391e3542e2af",
"assets/assets/images/icons/profile_selected.png": "8f77b79506959c9f6ea08ad3de4aa692",
"assets/assets/images/icons/profile_unselected.png": "796916beda0d28cbc579b9e9e019ad0d",
"assets/assets/images/icons/send_btn.png": "610388d6cd66d19fbe58aed42ccf1d56",
"assets/assets/images/icons/video_call.png": "133405c4b575c72cd8cc04b1239e0e1a",
"assets/assets/images/icons/voice_call.png": "93b836c193c0a8b2b8dd82b39ca041f6",
"assets/assets/images/invite.png": "962121ffe58cc0fbc6d68ede09215002",
"assets/assets/images/lang.png": "614f4aa5ce5aa2f9f6c69c038e8693b4",
"assets/assets/images/logout.png": "d09c14a903ba37cfab4ff694d382cac2",
"assets/assets/images/LOGO_DARK.png": "c8f1a5898a2977a94c968ffc2754ebb3",
"assets/assets/images/LOGO_LITE.png": "e9afad706d0af0d56b45e6d14648a9ab",
"assets/assets/images/MESSAGE_ENCRYPTION.png": "dd3ac6c4675fcb0c6b1f82e4d1576e88",
"assets/assets/images/Messenger.png": "49fa0409352dbff8897b36ab20c9f07a",
"assets/assets/images/moon.png": "227139926500a54cb9410e5bc8c89327",
"assets/assets/images/mute.png": "443656ce8ce8f95f2fe05402692aee3c",
"assets/assets/images/ONBOARDING_LOGO.png": "5e7c956ba22ee5a513517eef9b793177",
"assets/assets/images/pin.png": "38bfdd7813a0905bfec870e4c6c3ca10",
"assets/assets/images/secure.png": "97d38062fd93a104a167ecccc67f53a8",
"assets/assets/images/Skype.png": "1b68014cd58fc63f389dd57fcfe4365f",
"assets/assets/images/Telegram.png": "62222bb99c92ec7cba89771631f695ca",
"assets/assets/images/terms.png": "46b5ab485f89cbe6dc0635149d0c5fbe",
"assets/assets/images/twitter.png": "505aafcca752b26e6fac8263a0d279c0",
"assets/assets/images/VIDEO_AND_VOICE.png": "d6b8e16c038f065a1b851db8204607a0",
"assets/assets/images/Weechat.png": "b57830d62e412b2fc4c2be96870d5f0c",
"assets/assets/images/Whatsapp.png": "5118aa7e14f94b72f5b619a88995a290",
"assets/FontManifest.json": "dc3d03800ccca4601324923c0b1d6d57",
"assets/fonts/MaterialIcons-Regular.otf": "160019ea070b4c049b72db2a54db9731",
"assets/NOTICES": "012949683e49f9adbb725f776adfa8ec",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "86e461cf471c1640fd2b461ece4589df",
"canvaskit/canvaskit.js.symbols": "68eb703b9a609baef8ee0e413b442f33",
"canvaskit/canvaskit.wasm": "efeeba7dcc952dae57870d4df3111fad",
"canvaskit/chromium/canvaskit.js": "34beda9f39eb7d992d46125ca868dc61",
"canvaskit/chromium/canvaskit.js.symbols": "5a23598a2a8efd18ec3b60de5d28af8f",
"canvaskit/chromium/canvaskit.wasm": "64a386c87532ae52ae041d18a32a3635",
"canvaskit/skwasm.js": "f2ad9363618c5f62e813740099a80e63",
"canvaskit/skwasm.js.symbols": "80806576fa1056b43dd6d0b445b4b6f7",
"canvaskit/skwasm.wasm": "f0dfd99007f989368db17c9abeed5a49",
"canvaskit/skwasm_st.js": "d1326ceef381ad382ab492ba5d96f04d",
"canvaskit/skwasm_st.js.symbols": "c7e7aac7cd8b612defd62b43e3050bdd",
"canvaskit/skwasm_st.wasm": "56c3973560dfcbf28ce47cebe40f3206",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "76f08d47ff9f5715220992f993002504",
"flutter_bootstrap.js": "ade03b0f86d6feedb2b1b406ba12c336",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "ed8c4cd59624347ab2c0220b12a6d1bd",
"/": "ed8c4cd59624347ab2c0220b12a6d1bd",
"main.dart.js": "ed85bad458a1f9d8e0685f423793a766",
"manifest.json": "1d3d2f6615f99353f7ae6b4ad8d2c708",
"version.json": "18b1e4d9b595549f8d99255f2a0d3017"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
