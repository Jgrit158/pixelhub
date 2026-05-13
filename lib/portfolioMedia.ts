/**
 * Galerie „Neděláme jen weby“ — vybrané soubory z /public/portfolio/.
 * Mřížka: 3 položky na řádek (od `md`), gap 8px. Karty: poměr 4∶5.
 */

export type GalleryCell =
  | { kind: "image"; file: string; caption: string }
  | { kind: "video"; file: string; caption: string };

export const VISUAL_GALLERY_ITEMS: GalleryCell[] = [
  { kind: "image", file: "Elemi-1.jpg", caption: "ELEMI · Produktová fotografie" },
  { kind: "image", file: "kolowrat-1.jpg", caption: "Kolowrat Cider · Produktová fotografie" },
  { kind: "image", file: "oasis-4.jpg", caption: "Oasis · Design svítidel" },
  { kind: "image", file: "ibz-5.jpg", caption: "IBZ · Průmyslová fotografie" },
  { kind: "image", file: "Elemi-2.jpg", caption: "ELEMI · Produktová fotografie" },
  { kind: "video", file: "Kolowrat-15.mp4", caption: "Kolowrat · Produktové video" },
  { kind: "image", file: "kolowrat-4.jpg", caption: "Kolowrat Cider · Produktová fotografie" },
  { kind: "image", file: "oasis-5.jpg", caption: "Oasis · Design svítidel" },
  { kind: "video", file: "eli-saab.mp4", caption: "Eli Saab · Promo video" },
  { kind: "image", file: "ibz-6.jpg", caption: "IBZ · Průmyslová fotografie" },
  { kind: "video", file: "oasis.mp4", caption: "Oasis · Design video" },
  { kind: "video", file: "creditimmo.mp4", caption: "CreditImmo · Promo video" },
];
