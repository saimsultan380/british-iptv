import {
  Flame,
  Smartphone,
  Monitor,
  Tv,
  Apple,
  Laptop,
  Box,
  Cast,
  type LucideIcon,
} from "lucide-react";

export interface UkDeviceGuide {
  id: string;
  label: string;
  icon: LucideIcon;
  title: string;
  intro?: string;
  steps: string[];
  note?: string;
  benefitsTitle?: string;
  benefits?: string[];
  supportedAppsTitle?: string;
  supportedApps?: string[];
  supportTitle?: string;
  supportText?: string;
  supportCta?: string;
}

export const requirements = [
  "Active IPTV subscription: Make sure your subscription has started and has not expired.",
  "Compatible device: Check whether your television, streaming box or mobile device supports your chosen player.",
  "IPTV player: Install an app that supports your subscription's login method.",
  "Login credentials: Keep your server URL, username and password or M3U playlist link ready.",
  "Stable internet connection: Use reliable Wi-Fi or Ethernet for uninterrupted streaming.",
  "Available storage: Make sure your device has enough space to install the player.",
];

export const ukDeviceGuides: UkDeviceGuide[] = [
  {
    id: "firestick",
    label: "Amazon Firestick / Fire TV",
    icon: Flame,
    title: "1. How to Install British IPTV on Amazon Firestick",
    intro:
      "Amazon Firestick offers a convenient way to watch British IPTV on almost any television with an HDMI port. You can install a compatible IPTV player and access your subscription directly from the Fire TV home screen.",
    supportedAppsTitle: "Recommended Players",
    supportedApps: ["IPTV Smarters", "TiviMate", "Sparkle TV"],
    steps: [
      "Connect your Amazon Firestick to your television and Wi-Fi network.",
      "Open the Find or Search option on the Fire TV home screen.",
      "Search for your preferred IPTV player.",
      "Download and install the app if it is available in your Amazon Appstore.",
      "Open the installed IPTV player.",
      "Select Xtream Codes Login or Add Playlist.",
      "Enter your server URL, username and password, or paste your M3U playlist URL.",
      "Select Login or Add User and wait for the channels to load.",
      "Open the live TV section and select a channel to start watching.",
    ],
    note: "If your preferred player does not appear in the Amazon Appstore, use the developer's official installation instructions for compatible Fire TV devices. Avoid unofficial or modified APK files.",
    supportTitle: "Need Firestick Setup Help?",
    supportText:
      "Our Brit IPTV support team can guide you through Firestick player installation and login.",
    supportCta: "Get Firestick Setup Help",
  },
  {
    id: "samsung",
    label: "Samsung Smart TV",
    icon: Tv,
    title: "2. How to Set Up IPTV on Samsung Smart TV",
    intro:
      "You can install IPTV on a compatible Samsung Smart TV without purchasing an additional streaming device. Use the Samsung App Store to find a supported IPTV player.",
    supportedAppsTitle: "Recommended Players",
    supportedApps: ["Smart IPTV", "IBO Player", "SET IPTV"],
    steps: [
      "Connect your Samsung Smart TV to the internet.",
      "Press the Home button on your remote.",
      "Open the Apps section.",
      "Search for your preferred IPTV player.",
      "Download and install the app.",
      "Launch the player and check its activation or playlist instructions.",
      "Enter your IPTV login details if the app supports direct login.",
      "If the player requires MAC address activation, follow its official playlist upload instructions.",
      "Restart the app or refresh the playlist to load your channels.",
    ],
    note: "Some Samsung IPTV players require a separate activation fee. Check the player's terms before paying.",
  },
  {
    id: "lg",
    label: "LG Smart TV",
    icon: Tv,
    title: "3. How to Watch British IPTV on LG Smart TV",
    intro:
      "LG Smart TVs with a compatible webOS version can run IPTV players directly through the LG Content Store or Apps section.",
    supportedAppsTitle: "Recommended Players",
    supportedApps: ["Smart IPTV", "IBO Player", "SS IPTV"],
    steps: [
      "Connect your LG Smart TV to your Wi-Fi network.",
      "Press the Home button on your remote.",
      "Open LG Content Store or Apps.",
      "Search for a compatible IPTV player.",
      "Select Install and launch the app.",
      "Choose the playlist or account setup option.",
      "Enter your Xtream Codes details or M3U URL if the player supports direct entry.",
      "For MAC-based players, follow the app's instructions to upload your playlist.",
      "Refresh the channel list and select your preferred channel.",
    ],
    note: "If your LG TV does not support the selected app, consider using a compatible Firestick or Android TV device.",
  },
  {
    id: "android-tv",
    label: "Android TV / Google TV",
    icon: Tv,
    title: "4. How to Set Up IPTV UK on Android TV and Google TV",
    intro:
      "Android TV and Google TV support several IPTV players through the Google Play Store. These devices offer a straightforward installation process and allow you to manage your playlists from the TV interface.",
    supportedAppsTitle: "Recommended Players",
    supportedApps: ["TiviMate", "IPTV Smarters", "Sparkle TV"],
    steps: [
      "Open the Google Play Store on your television.",
      "Search for a compatible IPTV player.",
      "Select Install and wait for the download to finish.",
      "Open the IPTV app.",
      "Select Add Playlist or Add User.",
      "Choose your preferred login method.",
      "Enter your Brit IPTV subscription details.",
      "Confirm the information and wait for the playlist to load.",
      "Select live TV, movies or series to start watching.",
    ],
    note: "You can also organise your favourite channels and update your electronic programme guide through the player's settings, depending on the app.",
  },
  {
    id: "android-box",
    label: "Android TV Box",
    icon: Box,
    title: "5. How to Install British IPTV on an Android TV Box",
    intro:
      "An Android TV box allows you to access IPTV on a compatible television without built-in smart features.",
    supportedAppsTitle: "Recommended Players",
    supportedApps: ["TiviMate", "IPTV Smarters", "OTT Navigator"],
    steps: [
      "Connect your Android TV box to your television using an HDMI cable.",
      "Connect the box to Wi-Fi or Ethernet.",
      "Open the Google Play Store, if available.",
      "Download a compatible IPTV player.",
      "Launch the app and select the playlist setup option.",
      "Enter your Xtream Codes login details or M3U playlist URL.",
      "Save the account and wait for the channels to appear.",
      "Test a live channel and adjust the playback settings if needed.",
    ],
    note: "Check your Android box's operating system and app compatibility before downloading a player.",
  },
  {
    id: "android-ph",
    label: "Android Phone / Tablet",
    icon: Smartphone,
    title: "6. How to Install IPTV UK on Android Phones and Tablets",
    intro:
      "You can watch British IPTV on your Android smartphone or tablet by installing a compatible mobile IPTV player.",
    supportedAppsTitle: "Recommended Players",
    supportedApps: ["IPTV Smarters", "Televizo", "OTT Navigator"],
    steps: [
      "Open the Google Play Store.",
      "Search for your preferred IPTV player.",
      "Download and install the app.",
      "Open the player and select the account or playlist option.",
      "Choose Xtream Codes login or M3U playlist.",
      "Enter your subscription details.",
      "Save the account and allow the app to load your channels.",
      "Select live TV, movies or series.",
    ],
    note: "For a better viewing experience, use a stable Wi-Fi connection and select a suitable streaming quality in the player settings.",
  },
  {
    id: "iphone",
    label: "iPhone / iPad",
    icon: Apple,
    title: "7. How to Watch British IPTV on iPhone and iPad",
    intro:
      "You can access your IPTV subscription on an iPhone or iPad using a compatible IPTV player from the Apple App Store.",
    supportedAppsTitle: "Recommended Players",
    supportedApps: ["Smarters Player Lite", "UHF", "iPlayTV"],
    steps: [
      "Open the App Store on your iPhone or iPad.",
      "Search for a compatible IPTV player.",
      "Download and install the app.",
      "Open the player and select the playlist or login option.",
      "Enter your M3U playlist URL or Xtream Codes details if the app supports them.",
      "Save your playlist.",
      "Wait for the available channels to load.",
      "Select your preferred content and start watching.",
    ],
    note: "If your player supports AirPlay, you may also stream content to a compatible television or Apple TV.",
  },
  {
    id: "windows",
    label: "Windows PC / Laptop",
    icon: Monitor,
    title: "8. How to Set Up IPTV UK on Windows PC and Laptop",
    intro:
      "You do not need a Smart TV to watch IPTV. You can use a compatible desktop player to access your subscription on a Windows computer or laptop.",
    supportedAppsTitle: "Recommended Players",
    supportedApps: ["IPTV Smarters", "VLC Media Player"],
    steps: [
      "Download a compatible IPTV player from its official website.",
      "Install and open the application.",
      "Select the playlist or account setup option.",
      "Enter your Xtream Codes details if the player supports this login method.",
      "Alternatively, use your M3U playlist URL.",
      "Save the playlist and wait for the content to load.",
      "Select a channel to start streaming.",
      "Using VLC Media Player: Open VLC Media Player → Select Media → Open Network Stream → Paste your M3U playlist URL → Click Play.",
    ],
    note: "VLC supports network playlist playback but may not provide the same channel guide and on-demand interface as a dedicated IPTV player.",
  },
  {
    id: "mac",
    label: "MacBook / iMac",
    icon: Laptop,
    title: "9. How to Install British IPTV on MacBook and iMac",
    intro:
      "Mac users can access IPTV through compatible desktop applications that support network playlists.",
    supportedAppsTitle: "Recommended Players",
    supportedApps: ["VLC Media Player", "UHF", "Compatible macOS IPTV apps"],
    steps: [
      "Download a compatible player from its official website or the Mac App Store.",
      "Install and open the application.",
      "Select the network stream or playlist option.",
      "Paste the M3U URL provided with your subscription.",
      "Open the stream and wait for the playlist to load.",
      "Select a channel and start watching.",
    ],
    note: "For VLC, open File → Open Network and enter your playlist URL.",
  },
  {
    id: "mag",
    label: "MAG IPTV Box",
    icon: Box,
    title: "10. How to Set Up IPTV on a MAG Box",
    intro:
      "A MAG box uses a portal-based system to access compatible IPTV services. Unlike standard IPTV apps, a MAG device may require a portal URL and device MAC address registration.",
    supportedAppsTitle: "Recommended Player",
    supportedApps: ["Built-in MAG IPTV portal"],
    steps: [
      "Connect your MAG box to your television and internet network.",
      "Open the device settings.",
      "Locate the Servers or Portals settings.",
      "Enter the portal URL supplied by your IPTV provider.",
      "Provide your device's MAC address to the provider if registration is required.",
      "Save the portal settings.",
      "Restart the device or reload the portal.",
      "Open the live TV section once your account becomes active.",
    ],
    note: "Confirm MAG compatibility with Brit IPTV before using this method.",
  },
  {
    id: "apple-tv",
    label: "Apple TV",
    icon: Apple,
    title: "11. How to Watch IPTV on Apple TV",
    intro:
      "Apple TV users can install compatible IPTV players through the tvOS App Store.",
    supportedAppsTitle: "Recommended Players",
    supportedApps: ["UHF", "iPlayTV", "Smarters Player Lite"],
    steps: [
      "Open the App Store on your Apple TV.",
      "Search for a compatible IPTV player.",
      "Download and launch the app.",
      "Select the option to add a playlist or account.",
      "Enter your M3U URL or supported login details.",
      "Save the playlist and allow the app to load.",
      "Select live TV or on-demand content.",
    ],
    note: "Use the player's available remote setup or playlist import feature if you prefer not to type a long URL with your Apple TV remote.",
  },
  {
    id: "roku",
    label: "Roku TV / Streaming Device",
    icon: Cast,
    title: "12. How to Install IPTV on Roku TV",
    intro:
      "Roku uses its own operating system, so Android IPTV apps and APK files will not work on Roku devices.",
    supportedAppsTitle: "Recommended Players",
    supportedApps: ["Compatible IPTV playlist players available in the Roku Channel Store"],
    steps: [
      "Connect your Roku device to the internet.",
      "Open the Streaming Store or Channel Store.",
      "Search for a compatible IPTV playlist player.",
      "Add the player to your Roku device.",
      "Open the app and review its playlist setup instructions.",
      "Enter or upload your M3U playlist using the method supported by the player.",
      "Save your settings and load the channel list.",
    ],
    note: "Check whether your Roku player supports external IPTV playlists before subscribing. App availability and login methods vary.",
  },
];
