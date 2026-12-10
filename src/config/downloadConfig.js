/**
 * Centralized Installer Download Configuration for Z Assist
 *
 * Direct Google Drive download URL derived from share link:
 * https://drive.google.com/file/d/1t_LaRmn3tcXjf93EU6agUtcj9-4kw_yp/view?usp=sharing
 * Every "Download for Windows" button across the website reads from this single value.
 */
export const INSTALLER_DOWNLOAD_URL =
  'https://drive.google.com/uc?export=download&id=1t_LaRmn3tcXjf93EU6agUtcj9-4kw_yp';

export const DOWNLOAD_CONFIG = {
  installerUrl: INSTALLER_DOWNLOAD_URL,
  platform: 'Windows',
  buttonLabel: 'Download for Windows',
  requirements: [
    'Windows desktop application',
    'Downloadable installer',
    'Simple installation process',
    'Gemini API key required for AI-powered features',
  ],
};

export function isInstallerUrlConfigured() {
  return (
    Boolean(INSTALLER_DOWNLOAD_URL) &&
    INSTALLER_DOWNLOAD_URL !== 'YOUR_GOOGLE_DRIVE_INSTALLER_LINK'
  );
}
