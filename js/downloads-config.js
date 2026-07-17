/* Central mock download URLs for the marketing site.
   Replace MOCK_DOWNLOADS values with real signed artifact URLs before launch. */
window.INVOXA_DOWNLOADS = {
  version: "1.0.0",
  mock: true,
  windows: {
    label: "Download for Windows",
    file: "InvoxaCRM-1.0.0-windows-x64.msi",
    href: "/downloads/mock.html?file=InvoxaCRM-1.0.0-windows-x64.msi",
    sha256: "0000000000000000000000000000000000000000000000000000000000000000",
  },
  macos: {
    label: "Download for macOS",
    file: "InvoxaCRM-1.0.0-macos-universal.dmg",
    href: "/downloads/mock.html?file=InvoxaCRM-1.0.0-macos-universal.dmg",
    sha256: "0000000000000000000000000000000000000000000000000000000000000000",
  },
  linux: {
    label: "Download for Linux",
    file: "InvoxaCRM-1.0.0-linux-x86_64.AppImage",
    href: "/downloads/mock.html?file=InvoxaCRM-1.0.0-linux-x86_64.AppImage",
    sha256: "0000000000000000000000000000000000000000000000000000000000000000",
  },
};
