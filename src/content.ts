/**
 * Everything you need to personalise lives in this file and in the /photos folder.
 */
export const wedding = {
  groom: "Swaroop",
  bride: "Rakshita",
  date: "7 February 2027",

  /** Full address of the live site. Needed for link previews on WhatsApp and social media. */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  /**
   * Leave empty to use the built-in harp piece, which is played live by the browser.
   * To use your own track, put it in /public and write its path here: "/our-song.mp3".
   */
  musicFile: "",
};

export type PhotoSlot = {
  /** File name in /photos, without the extension. */
  photo: string;
  alt: string;
  /** Which part stays visible when the photo is cropped, e.g. "50% 20%". */
  focus?: string;
};

export const heroPhoto: PhotoSlot = {
  photo: "hero",
  alt: "The couple seated together on a carved sofa, wearing rose garlands",
  focus: "50% 60%",
};

export const messagePhoto: PhotoSlot = {
  photo: "message",
  alt: "The couple standing close beneath an arch of red and white roses",
  focus: "50% 70%",
};

export const closingPhoto: PhotoSlot = {
  photo: "closing",
  alt: "The couple smiling together in rose garlands, surrounded by soft lights",
  focus: "50% 50%",
};

/** Add, remove or reorder freely. The gallery adapts to any number and shape of photo. */
export const gallery: (PhotoSlot & { caption: string })[] = [
  { ...closingPhoto, caption: "Couple Portraits" },
  { photo: "gallery-01", caption: "Candid Photographs", alt: "Smiling in a purple silk saree at the carved wooden doors" },
  { photo: "gallery-02", caption: "Friends & Celebrations", alt: "The hall filled with family and friends" },
  { photo: "gallery-03", caption: "Candid Photographs", alt: "Smiling in a white shirt beneath a canopy of leaves" },
  { photo: "gallery-04", caption: "Friends & Celebrations", alt: "Guests in bright silk sarees watching the ceremony" },
  { photo: "gallery-05", caption: "Engagement Ceremony", alt: "The floral welcome board for the engagement ceremony" },
  { ...messagePhoto, caption: "Couple Portraits" },
  { ...heroPhoto, caption: "Couple Portraits" },
];
