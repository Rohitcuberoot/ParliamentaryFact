import { appConstants } from 'helpers/constants/appConstants';

export default function resolveImageUrl(raw) {
  const value = String(raw ?? '').trim();
  if (!value) return '';

  if (/^https?:\/\//i.test(value)) {
    try {
      const url = new URL(value);
      url.pathname = url.pathname.replace(/uploadsuploads\//gi, 'uploads/');
      return url.toString();
    } catch {
      return value.replace(/uploadsuploads\//gi, 'uploads/');
    }
  }

  const backendOrigin = String(appConstants.BACKEND_IMAGE_URL || '').split(
    '/admin/DO4U/uploads/'
  )[0];

  const encodePathPreserveSlashes = (path) =>
    String(path || '')
      .replace(/\\/g, '/')
      .split('/')
      .map((segment) => encodeURIComponent(segment))
      .join('/');

  const normalized = value.replace(/\\/g, '/');

  if (normalized.startsWith('/')) {
    return `${backendOrigin}${encodePathPreserveSlashes(normalized)}`;
  }

  if (
    normalized.startsWith('admin/') ||
    normalized.startsWith('API/') ||
    normalized.includes('admin/DO4U/uploads/')
  ) {
    return `${backendOrigin}/${encodePathPreserveSlashes(normalized)}`;
  }

  // DB sometimes stores paths like `uploads/filename.jpg` (already relative to uploads root).
  const uploadsRelative = normalized.replace(/^\.?\/*uploads\//i, '');

  return `${appConstants.BACKEND_IMAGE_URL}${encodePathPreserveSlashes(uploadsRelative)}`;
}

