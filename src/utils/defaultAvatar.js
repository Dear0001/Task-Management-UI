/** Local default avatars (SVG — files exist under public/assets/images). */
export const DEFAULT_AVATAR_MALE = "/assets/images/default_profile_male.svg";
export const DEFAULT_AVATAR_FEMALE = "/assets/images/default_profile_female.svg";
export const DEFAULT_AVATAR = DEFAULT_AVATAR_MALE;

/**
 * @param {string|null|undefined} gender
 * @returns {string}
 */
export function getDefaultAvatar(gender) {
  const g = String(gender ?? "").trim().toLowerCase();
  if (g === "female") return DEFAULT_AVATAR_FEMALE;
  if (g === "male") return DEFAULT_AVATAR_MALE;
  return DEFAULT_AVATAR;
}

/**
 * Resolve avatar URL: backend media key/URL or gender-based default.
 * @param {string|null|undefined} avatar
 * @param {string|null|undefined} gender
 * @param {(key: string) => string} [toMediaUrl]
 */
export function resolveAvatarSrc(avatar, gender, toMediaUrl) {
  if (avatar != null && avatar !== "" && avatar !== "null") {
    return toMediaUrl ? toMediaUrl(avatar) : avatar;
  }
  return getDefaultAvatar(gender);
}
