export const themeColors = {
  light: '#ffffff',
  dark: '#090b0c',
};

export const mobileViewport = {
  viewportFit: 'cover' as const,
  interactiveWidget: 'resizes-content' as const,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: themeColors.light },
    { media: '(prefers-color-scheme: dark)', color: themeColors.dark },
  ],
};
