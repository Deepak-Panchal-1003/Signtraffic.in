// data/gallery-data.ts
// Product gallery images organized by category

import { findSection } from "./site-data";

export type GalleryCategory = {
  name: string;
  slug: string;
  images: string[];
};

export type PageImageSet = {
  carousel: string[];
  portfolioGrid: string[];
  featuredMain: string;
  featuredCards: [string, string];
  projectGrid: string[];
  splitFeature: string;
  testimonial: string;
  ctaBackground: string;
  itemThumbnails: Record<string, string>;
};

const dedupe = (urls: string[]) => [...new Set(urls)];

function at(pool: string[], index: number): string {
  if (pool.length === 0) return "";
  return pool[index % pool.length];
}

export const galleryCategories: GalleryCategory[] = [
  {
    name: "Building Signs",
    slug: "building-signs",
    images: dedupe([
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781686160/WhatsApp_Image_2025-05-15_at_7.43.07_PM_rhgkua.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781686159/WhatsApp_Image_2025-05-15_at_7.43.02_PM_jwijjc.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781686159/WhatsApp_Image_2025-05-15_at_7.43.00_PM_2_qeplri.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781686159/WhatsApp_Image_2025-05-15_at_7.43.01_PM_jgrgox.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781686158/WhatsApp_Image_2025-05-15_at_7.43.00_PM_1_rx20xg.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781686159/WhatsApp_Image_2025-05-15_at_7.43.00_PM_okdipg.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781686158/WhatsApp_Image_2025-05-15_at_7.42.57_PM_ojtukx.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781686158/WhatsApp_Image_2025-05-15_at_7.42.54_PM_jneeck.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781686157/WhatsApp_Image_2025-05-15_at_7.42.57_PM_1_x40suc.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781686156/WhatsApp_Image_2025-05-15_at_7.42.55_PM_2_ynhwdr.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781686156/WhatsApp_Image_2025-05-15_at_7.42.52_PM_1_ykurlv.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781686156/WhatsApp_Image_2025-05-15_at_7.42.44_PM_ojkiir.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781686155/WhatsApp_Image_2025-05-15_at_7.42.36_PM_civ7di.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781686154/WhatsApp_Image_2025-05-15_at_7.42.34_PM_d92rhn.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781686154/WhatsApp_Image_2025-05-15_at_7.42.30_PM_1_ihs44e.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781686154/WhatsApp_Image_2025-05-15_at_7.42.29_PM_z6uqmw.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781686153/WhatsApp_Image_2025-05-15_at_7.42.25_PM_mhibof.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781686152/WhatsApp_Image_2025-05-15_at_7.42.25_PM_1_fgj6jo.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781686152/WhatsApp_Image_2025-05-15_at_7.42.19_PM_mlpqmf.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781686152/WhatsApp_Image_2026-06-08_at_3.38.55_PM_olbzwc.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781686151/WhatsApp_Image_2026-06-08_at_3.37.58_PM_tee7yr.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781686151/WhatsApp_Image_2025-05-15_at_7.42.24_PM_jiztsd.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781686151/WhatsApp_Image_2025-05-15_at_7.42.24_PM_1_gbaqp2.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781686151/WhatsApp_Image_2025-05-15_at_7.42.22_PM_2_erxaii.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781686151/WhatsApp_Image_2025-05-15_at_7.42.22_PM_1_bgi6qu.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781686150/WhatsApp_Image_2026-06-10_at_9.20.57_PM_kbnyuu.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781686150/WhatsApp_Image_2025-05-15_at_7.43.24_PM_yykckq.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781686149/WhatsApp_Image_2025-05-15_at_7.43.23_PM_guf9g6.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781686149/WhatsApp_Image_2026-06-08_at_3.36.54_PM_1_yngroj.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781686148/WhatsApp_Image_2026-06-08_at_3.37.13_PM_1_ohsldt.jpg",
    ]),
  },
  {
    name: "Pylon Signs",
    slug: "pylon-signs",
    images: dedupe([
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781687009/WhatsApp_Image_2025-05-15_at_7.43.18_PM_sf0hjl.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781687009/WhatsApp_Image_2025-05-15_at_7.42.51_PM_sewek5.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781687008/WhatsApp_Image_2025-05-15_at_7.43.14_PM_2_on8s4y.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781687008/WhatsApp_Image_2025-05-15_at_7.43.13_PM_wboag9.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781687007/WhatsApp_Image_2025-05-15_at_7.43.11_PM_3_k7uubk.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781687007/WhatsApp_Image_2025-05-15_at_7.43.07_PM_2_vveaya.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781687006/WhatsApp_Image_2025-05-15_at_7.43.03_PM_1_go5ngf.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781687005/WhatsApp_Image_2026-06-08_at_3.37.10_PM_gjrvec.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781687002/WhatsApp_Image_2026-06-08_at_3.37.10_PM_2_rhghy5.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781686160/WhatsApp_Image_2025-05-15_at_7.43.07_PM_rhgkua.jpg",
    ]),
  },
  {
    name: "Aluminium Clip-on Board",
    slug: "aluminium-clipon-board",
    images: dedupe([
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781687184/WhatsApp_Image_2026-05-22_at_2.46.57_PM_2_slqwxk.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781687180/WhatsApp_Image_2026-06-08_at_3.36.54_PM_2_grxqpf.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781687180/WhatsApp_Image_2026-06-08_at_3.36.53_PM_1_sam77p.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781687180/WhatsApp_Image_2026-05-22_at_2.46.59_PM_itw4ip.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781687180/WhatsApp_Image_2026-05-22_at_2.46.58_PM_1_kylhvu.jpg",
    ]),
  },
  {
    name: "Room Name Plate Signs",
    slug: "room-name-plate-signs",
    images: dedupe([
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781687371/WhatsApp_Image_2025-05-15_at_7.42.48_PM_qmffrg.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781687371/WhatsApp_Image_2025-05-15_at_7.42.47_PM_1_ktjbmm.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781687371/WhatsApp_Image_2025-05-15_at_7.42.36_PM_2_ftjgz3.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781687371/WhatsApp_Image_2025-05-15_at_7.42.37_PM_nlrjmj.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781687371/WhatsApp_Image_2026-05-22_at_2.46.46_PM_1_nku5wx.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781687370/WhatsApp_Image_2026-05-22_at_2.46.53_PM_plskah.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781687370/WhatsApp_Image_2026-05-22_at_2.46.18_PM_1_bs89wp.jpg",
    ]),
  },
  {
    name: "Exhibition Work",
    slug: "exhibition-work",
    images: dedupe([
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781687495/WhatsApp_Image_2026-05-22_at_2.46.42_PM_lxaorl.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781687495/WhatsApp_Image_2025-05-15_at_7.42.34_PM_2_no87qo.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781687494/WhatsApp_Image_2026-05-22_at_2.46.40_PM_1_n1krcg.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781687494/WhatsApp_Image_2026-05-22_at_2.46.39_PM_zpnjno.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781687494/WhatsApp_Image_2026-05-22_at_2.46.40_PM_njouyk.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781687493/WhatsApp_Image_2026-05-22_at_2.46.37_PM_kahzhr.jpg",
    ]),
  },
  {
    name: "Channel Letters",
    slug: "channel-letters",
    images: dedupe([
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781687588/WhatsApp_Image_2026-05-22_at_2.46.13_PM_1_wnyj1c.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781687588/WhatsApp_Image_2025-05-15_at_7.42.51_PM_2_jjoztg.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781687587/WhatsApp_Image_2026-05-22_at_2.46.12_PM_i0rvhj.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781687587/WhatsApp_Image_2025-05-15_at_7.42.34_PM_1_yndlbq.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781687587/WhatsApp_Image_2025-05-15_at_7.42.33_PM_1_b8bltw.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781687586/WhatsApp_Image_2026-05-22_at_2.46.14_PM_rvingr.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781687586/WhatsApp_Image_2026-05-22_at_2.46.14_PM_1_tpel38.jpg",
    ]),
  },
  {
    name: "Digital Standees",
    slug: "digital-standees",
    images: dedupe([
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781687684/WhatsApp_Image_2026-06-08_at_3.36.53_PM_2_qvq9ek.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781687686/WhatsApp_Image_2026-05-22_at_2.46.08_PM_1_m4ubt2.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781687685/WhatsApp_Image_2026-05-22_at_2.46.09_PM_1_n8s1zf.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781687683/WhatsApp_Image_2026-05-22_at_2.46.08_PM_ajdlfm.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781687683/WhatsApp_Image_2026-05-22_at_2.46.09_PM_sxhwj0.jpg",
    ]),
  },
  {
    name: "SS Etching Name Plates",
    slug: "ss-etching-name-plates",
    images: dedupe([
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781687796/WhatsApp_Image_2026-05-22_at_2.46.30_PM_w9dfj2.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781687796/WhatsApp_Image_2026-05-22_at_2.46.29_PM_rk1uv3.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781687797/WhatsApp_Image_2026-05-22_at_2.46.28_PM_gylmq8.jpg",
    ]),
  },
  {
    name: "MDF Signage & Branding Products",
    slug: "mdf-signage-branding",
    images: dedupe([
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781687856/WhatsApp_Image_2025-05-15_at_7.43.04_PM_ganp5r.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781687856/WhatsApp_Image_2025-05-15_at_7.43.10_PM_2_yrnvsm.jpg",
    ]),
  },
  {
    name: "Airport Signs",
    slug: "airport-signs",
    images: [
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781687907/WhatsApp_Image_2025-05-15_at_7.43.10_PM_1_q0x8t2.jpg",
    ],
  },
  {
    name: "Welcome or Lobby Board",
    slug: "welcome-lobby-board",
    images: dedupe([
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781687968/WhatsApp_Image_2026-05-22_at_2.46.10_PM_rh3lyt.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781687968/WhatsApp_Image_2026-05-22_at_2.46.11_PM_kti39o.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781687968/WhatsApp_Image_2026-05-22_at_2.46.10_PM_1_sy7ehl.jpg",
    ]),
  },
  {
    name: "Store Interior and Signs",
    slug: "store-interior-and-signs",
    images: dedupe([
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781709728/WhatsApp_Image_2026-06-08_at_3.37.06_PM_1_uwx2uq.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781709728/WhatsApp_Image_2026-06-08_at_3.37.06_PM_2_iwfqov.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781709727/WhatsApp_Image_2026-06-08_at_3.37.03_PM_2_jsuzpc.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781709726/WhatsApp_Image_2026-06-08_at_3.37.12_PM_1_tbexij.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781709726/WhatsApp_Image_2026-06-08_at_3.37.03_PM_3_nuqgle.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781709726/WhatsApp_Image_2026-06-08_at_3.37.12_PM_2_mxbjcb.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781709725/WhatsApp_Image_2026-05-22_at_2.46.37_PM_1_qmy1gj.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781709726/WhatsApp_Image_2026-06-08_at_3.37.12_PM_gragpx.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781709725/WhatsApp_Image_2026-06-08_at_3.37.13_PM_2_xxpkjx.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781709725/WhatsApp_Image_2026-05-22_at_2.46.36_PM_jia7qg.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781709724/WhatsApp_Image_2026-05-22_at_2.46.34_PM_djs0gt.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781709724/WhatsApp_Image_2026-05-22_at_2.46.34_PM_1_as1a1n.jpg",
    ]),
  },
  {
    name: "Brand Display Products",
    slug: "brand-display-products",
    images: dedupe([
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781710013/WhatsApp_Image_2026-06-08_at_3.36.53_PM_sz2scv.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781710013/WhatsApp_Image_2025-05-15_at_7.42.35_PM_rivo7u.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781710013/WhatsApp_Image_2025-05-15_at_7.42.34_PM_3_cg74cf.jpg",
    ]),
  },
  {
    name: "Suspended or Hanging Signs",
    slug: "suspended-hanging-signs",
    images: [
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781710067/WhatsApp_Image_2025-05-15_at_7.43.10_PM_bcjddt.jpg",
    ],
  },
  {
    name: "Branding & Vinyl Work",
    slug: "branding-vinyl-work",
    images: dedupe([
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781710114/WhatsApp_Image_2025-05-15_at_7.42.43_PM_1_p25wx0.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781710114/WhatsApp_Image_2025-05-15_at_7.43.02_PM_1_uzam7s.jpg",
    ]),
  },
  {
    name: "Neon Signs",
    slug: "neon-signs",
    images: dedupe([
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781710171/WhatsApp_Image_2025-05-15_at_7.42.47_PM_ego0uv.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781710171/WhatsApp_Image_2025-05-15_at_7.42.45_PM_gigexb.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781710170/WhatsApp_Image_2025-05-15_at_7.42.45_PM_1_wvhyib.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781710170/WhatsApp_Image_2025-05-15_at_7.42.38_PM_2_zjrvel.jpg",
    ]),
  },
  {
    name: "LED Display Screen",
    slug: "led-display-screen",
    images: dedupe([
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781710262/WhatsApp_Image_2026-06-08_at_3.36.54_PM_ylkqfd.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781710262/WhatsApp_Image_2026-06-08_at_3.36.52_PM_lweolp.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781710262/WhatsApp_Image_2026-06-08_at_3.36.52_PM_1_frbu3w.jpg",
    ]),
  },
  {
    name: "Reception Signs",
    slug: "reception-signs",
    images: [
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781710296/WhatsApp_Image_2026-06-08_at_3.37.07_PM_2_nigvkn.jpg",
    ],
  },
  {
    name: "Aluminium Modular Signs",
    slug: "aluminium-modular-signs",
    images: dedupe([
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781710339/WhatsApp_Image_2026-06-08_at_3.36.56_PM_2_glfnkh.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781710339/WhatsApp_Image_2026-06-08_at_3.36.57_PM_1_dujtvx.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781710339/WhatsApp_Image_2026-06-08_at_3.36.56_PM_1_wa0fzo.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781710339/WhatsApp_Image_2026-06-08_at_3.36.56_PM_aei7vi.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781710339/WhatsApp_Image_2026-06-08_at_3.36.57_PM_2_efhveo.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781710340/WhatsApp_Image_2026-06-08_at_3.36.58_PM_2_nqmsuk.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781710340/WhatsApp_Image_2026-06-08_at_3.37.00_PM_2_lvixln.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781710340/WhatsApp_Image_2026-06-08_at_3.36.58_PM_serjva.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781710340/WhatsApp_Image_2026-06-08_at_3.37.00_PM_1_iwxjnv.jpg",
      "https://res.cloudinary.com/dqlwcwrjy/image/upload/q_auto/f_auto/v1781710340/WhatsApp_Image_2026-06-08_at_3.36.58_PM_1_yn6nkd.jpg",
    ]),
  },
];

// Map every site item slug → gallery category from the product list
const SLUG_ALIASES: Record<string, string> = {
  // Exterior Signage
  "awning-signage": "building-signs",
  "building-signs": "building-signs",
  "curbside-pickup-service-signs": "aluminium-modular-signs",
  "monument-free-standing-signs": "pylon-signs",
  "channel-letters": "channel-letters",
  "wall-graphics": "branding-vinyl-work",
  // Interior Decor
  "ada-compliant-signs": "room-name-plate-signs",
  "dimensional-letters": "channel-letters",
  "directories": "room-name-plate-signs",
  "floor-graphics": "branding-vinyl-work",
  "window-graphics": "branding-vinyl-work",
  // Banners & Graphics
  "banners": "brand-display-products",
  "flags": "brand-display-products",
  "retractable-banners": "exhibition-work",
  "step-and-repeat-banners": "exhibition-work",
  // Exhibits
  "pop-up-displays": "exhibition-work",
  "tabletop-displays": "exhibition-work",
  "trade-show-displays": "exhibition-work",
  "tension-fabric-displays": "exhibition-work",
  // Point of Purchase
  "counter-cards": "brand-display-products",
  "foam-board-signs": "mdf-signage-branding",
  "pop-displays": "brand-display-products",
  "posters": "brand-display-products",
  // Hardware
  "acrylic-sign-holders": "aluminium-clipon-board",
  "a-frame-signs": "aluminium-modular-signs",
  "easels": "exhibition-work",
  "sign-frames": "aluminium-clipon-board",
  // Digital Signs
  "digital-signage": "led-display-screen",
  "led-message-boards": "led-display-screen",
  "menu-boards": "digital-standees",
  "air-quality-management-system": "led-display-screen",
  "integrated-passenger-information-system": "airport-signs",
  "outdoor-led-signs": "led-display-screen",
  "message-boards-digital-signs-and-displays": "led-display-screen",
  // Promotional
  "apparel": "branding-vinyl-work",
  "bags": "brand-display-products",
  "drinkware": "brand-display-products",
  "promotional-giveaways": "brand-display-products",
  // Printing
  "brochures": "brand-display-products",
  "business-cards": "ss-etching-name-plates",
  "direct-mail": "brand-display-products",
  "postcards": "brand-display-products",
  // Germ Prevention
  "directional-signs": "room-name-plate-signs",
  "floor-markers": "branding-vinyl-work",
  "hand-sanitizer-stations": "store-interior-and-signs",
  "safety-signs": "aluminium-modular-signs",
  // Medical
  "clinic-wayfinding": "room-name-plate-signs",
  "hospital-directories": "room-name-plate-signs",
  "patient-room-signs": "room-name-plate-signs",
  "waiting-room-signs": "welcome-lobby-board",
  // Explore by Industry (products)
  "education": "store-interior-and-signs",
  "healthcare": "room-name-plate-signs",
  "hospitality": "welcome-lobby-board",
  "retail": "store-interior-and-signs",
  // Design Services
  "graphic-design": "branding-vinyl-work",
  "brand-identity": "brand-display-products",
  "signage-consultation": "building-signs",
  "digital-content-creation": "led-display-screen",
  // Installation Services
  "professional-installation": "building-signs",
  "site-surveys": "pylon-signs",
  "permit-assistance": "building-signs",
  "maintenance-repair": "channel-letters",
  // Production Services
  "wide-format-printing": "branding-vinyl-work",
  "vehicle-wraps": "branding-vinyl-work",
  "digital-printing": "brand-display-products",
  "screen-printing": "brand-display-products",
  // About
  "our-story": "building-signs",
  "leadership-team": "reception-signs",
  "community-involvement": "store-interior-and-signs",
  "signtraffic-cares": "welcome-lobby-board",
  "franchise-opportunities": "brand-display-products",
  "why-signtraffic": "building-signs",
  "training-support": "exhibition-work",
  "franchisee-stories": "store-interior-and-signs",
  // Support
  "faqs": "aluminium-modular-signs",
  "order-status": "digital-standees",
  "returns-refunds": "brand-display-products",
  "file-preparation": "branding-vinyl-work",
  "templates": "brand-display-products",
  "sizing-guides": "building-signs",
  "material-specs": "aluminium-clipon-board",
  // Explore
  "corporate": "reception-signs",
  "real-estate": "pylon-signs",
  "wayfinding": "room-name-plate-signs",
  "safety-compliance": "aluminium-modular-signs",
  "branding-identity": "brand-display-products",
  "events-promotions": "exhibition-work",
  // Parent section slugs
  "exterior-signage": "building-signs",
  "interior-decor-design": "store-interior-and-signs",
  "custom-banners-signs-graphics": "brand-display-products",
  "exhibits-and-displays": "exhibition-work",
  "point-of-purchase-signs": "brand-display-products",
  "sign-hardware-and-accessories": "aluminium-clipon-board",
  "promotional-items-and-products": "brand-display-products",
  "printing-and-mailing": "brand-display-products",
  "germ-prevention-signage": "aluminium-modular-signs",
  "medical-signage": "room-name-plate-signs",
  "explore-by-industry": "store-interior-and-signs",
  "design-services": "branding-vinyl-work",
  "installation-services": "building-signs",
  "production-services": "branding-vinyl-work",
  "our-company": "building-signs",
  "franchise": "brand-display-products",
  "customer-support": "aluminium-modular-signs",
  "resources": "brand-display-products",
  "industries": "store-interior-and-signs",
  "solutions": "exhibition-work",
  // Name-based gallery slugs (direct category pages)
  "pylon-signs": "pylon-signs",
  "aluminium-clipon-board": "aluminium-clipon-board",
  "room-name-plate-signs": "room-name-plate-signs",
  "exhibition-work": "exhibition-work",
  "digital-standees": "digital-standees",
  "ss-etching-name-plates": "ss-etching-name-plates",
  "mdf-signage-branding": "mdf-signage-branding",
  "airport-signs": "airport-signs",
  "welcome-lobby-board": "welcome-lobby-board",
  "store-interior-and-signs": "store-interior-and-signs",
  "brand-display-products": "brand-display-products",
  "suspended-hanging-signs": "suspended-hanging-signs",
  "branding-vinyl-work": "branding-vinyl-work",
  "neon-signs": "neon-signs",
  "led-display-screen": "led-display-screen",
  "reception-signs": "reception-signs",
  "aluminium-modular-signs": "aluminium-modular-signs",
};

function normalize(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

export function getGalleryBySlug(slug: string): GalleryCategory | undefined {
  const alias = SLUG_ALIASES[slug] ?? slug;
  return galleryCategories.find((c) => c.slug === alias);
}

export function getGalleryByTitle(title: string): GalleryCategory | undefined {
  const norm = normalize(title);
  const direct = galleryCategories.find((c) => normalize(c.name) === norm);
  if (direct) return direct;
  return galleryCategories.find(
    (c) => normalize(c.name).includes(norm) || norm.includes(normalize(c.name))
  );
}

/** First image for a specific item — used on category cards */
export function getImageForItem(itemSlug: string): string | undefined {
  return getGalleryBySlug(itemSlug)?.images[0];
}

/** All images for an item/product page */
export function getImagesForItemPage(title: string, itemSlug: string): string[] {
  const bySlug = getGalleryBySlug(itemSlug);
  if (bySlug) return bySlug.images;
  const byTitle = getGalleryByTitle(title);
  if (byTitle) return byTitle.images;
  return galleryCategories[0].images;
}

/** Mixed images for a parent section page — one batch per child item */
export function getImagesForSectionPage(sectionSlug: string): string[] {
  const section = findSection(sectionSlug);
  if (section) {
    const mixed: string[] = [];
    for (const item of section.items) {
      const gallery = getGalleryBySlug(item.slug);
      if (gallery) {
        // Take 2 different images per child so section page feels varied
        mixed.push(gallery.images[0], gallery.images[1] ?? gallery.images[0]);
      }
    }
    const unique = dedupe(mixed.filter(Boolean));
    if (unique.length > 0) return unique;
  }
  const fallback = getGalleryBySlug(sectionSlug);
  if (fallback) return fallback.images;
  return galleryCategories.flatMap((c) => c.images[0]).filter(Boolean);
}

export function getImagesForPage(title: string, slug?: string, isItemPage = false): string[] {
  if (isItemPage && slug) return getImagesForItemPage(title, slug);
  if (slug) return getImagesForSectionPage(slug);
  const byTitle = getGalleryByTitle(title);
  return byTitle?.images ?? galleryCategories[0].images;
}

/** Split one image pool into distinct slots for each on-page section */
export function buildPageImageSet(
  pool: string[],
  relatedItems?: { slug: string }[]
): PageImageSet {
  const unique = dedupe(pool.filter(Boolean));
  const p = unique.length > 0 ? unique : galleryCategories[0].images;

  const itemThumbnails: Record<string, string> = {};
  for (const item of relatedItems ?? []) {
    const gallery = getGalleryBySlug(item.slug);
    if (gallery?.images[0]) {
      itemThumbnails[item.slug] = gallery.images[0];
    }
  }

  return {
    carousel: Array.from({ length: Math.min(6, p.length) }, (_, i) => at(p, i)),
    portfolioGrid: Array.from({ length: 8 }, (_, i) => at(p, 6 + i)),
    featuredMain: at(p, 14),
    featuredCards: [at(p, 15), at(p, 16)],
    projectGrid: Array.from({ length: 12 }, (_, i) => at(p, 14 + i)),
    splitFeature: at(p, 21),
    testimonial: at(p, 22),
    ctaBackground: at(p, 23),
    itemThumbnails,
  };
}

export function getAllGalleryImages(): string[] {
  return galleryCategories.flatMap((c) => c.images);
}

export function getFeaturedCategories(limit = 6): GalleryCategory[] {
  return galleryCategories.slice(0, limit);
}

/** Curated slides for homepage carousels — one hero image per category */
export function getHomeCarouselSlides(): { src: string; title: string; category: string }[] {
  return getHomeImageSets().secondaryCarousel;
}

export type HomeSlide = { src: string; title: string; category: string };

export type HomeSolutionsSlide = {
  heading: string;
  description: string;
  buttonText: string;
  buttonHref: string;
  card: { title: string; text: string };
  image: string;
  image2: string;
};

export type HomeImageSets = {
  heroSlides: HomeSlide[];
  secondaryCarousel: HomeSlide[];
  timeline: string[];
  solutions: HomeSolutionsSlide[];
  brandImage: string;
  industriesBanner: string;
  popularProducts: Record<string, string>;
};

let homeImageCache: HomeImageSets | null = null;

function createImageAllocator() {
  const used = new Set<string>();

  function takeFromCategory(slug: string, startIndex = 0): string {
    const cat = getGalleryBySlug(slug);
    if (!cat?.images.length) return "";
    for (let i = startIndex; i < cat.images.length; i++) {
      const url = cat.images[i];
      if (!used.has(url)) {
        used.add(url);
        return url;
      }
    }
    for (const c of galleryCategories) {
      for (const url of c.images) {
        if (!used.has(url)) {
          used.add(url);
          return url;
        }
      }
    }
    return cat.images[startIndex % cat.images.length] ?? "";
  }

  return { takeFromCategory };
}

function buildHomeImageSets(): HomeImageSets {
  const { takeFromCategory } = createImageAllocator();

  const heroPicks: { slug: string; title: string }[] = [
    { slug: "building-signs", title: "Custom Exterior Signage" },
    { slug: "channel-letters", title: "Channel Letters & Building Signs" },
    { slug: "branding-vinyl-work", title: "Vehicle Wraps & Graphics" },
    { slug: "led-display-screen", title: "Digital Displays & LED Signs" },
    { slug: "exhibition-work", title: "Trade Show & Event Displays" },
    { slug: "neon-signs", title: "Neon & Illuminated Signs" },
    { slug: "store-interior-and-signs", title: "Interior Branding & Décor" },
    { slug: "pylon-signs", title: "Pylon & Monument Signs" },
  ];

  const secondaryPicks: { slug: string; title: string }[] = [
    { slug: "aluminium-clipon-board", title: "Aluminium Clip-On Boards" },
    { slug: "digital-standees", title: "Digital Standees & Displays" },
    { slug: "airport-signs", title: "Airport & Transit Signage" },
    { slug: "welcome-lobby-board", title: "Welcome & Lobby Boards" },
    { slug: "brand-display-products", title: "Brand Display Products" },
    { slug: "suspended-hanging-signs", title: "Suspended Hanging Signs" },
    { slug: "reception-signs", title: "Reception & Office Signs" },
    { slug: "aluminium-modular-signs", title: "Aluminium Modular Signs" },
  ];

  const heroSlides: HomeSlide[] = heroPicks
    .map(({ slug, title }) => {
      const src = takeFromCategory(slug, 0);
      const cat = getGalleryBySlug(slug);
      return src ? { src, title, category: cat?.name ?? title } : null;
    })
    .filter((s): s is HomeSlide => Boolean(s));

  const secondaryCarousel: HomeSlide[] = secondaryPicks
    .map(({ slug, title }) => {
      const src = takeFromCategory(slug, 0);
      const cat = getGalleryBySlug(slug);
      return src ? { src, title, category: cat?.name ?? title } : null;
    })
    .filter((s): s is HomeSlide => Boolean(s));

  const timelineSlugs = [
    "room-name-plate-signs",
    "ss-etching-name-plates",
    "mdf-signage-branding",
    "building-signs",
    "channel-letters",
  ];
  const timeline = timelineSlugs
    .map((slug) => takeFromCategory(slug, 2))
    .filter(Boolean);

  const solutions: HomeSolutionsSlide[] = [
    {
      heading: "Custom Signs That Make an Impact",
      description: "From storefronts to trade shows, SIGNTRAFFIC delivers bold, high-quality signage that gets your business noticed.",
      buttonText: "Shop Signs",
      buttonHref: "/products",
      card: { title: "Storefront Signage", text: "Attract more customers with eye-catching exterior signs tailored to your brand." },
      image: takeFromCategory("building-signs", 1),
      image2: takeFromCategory("pylon-signs", 1),
    },
    {
      heading: "Vehicle Wraps & Graphics",
      description: "Turn your fleet into moving billboards. Professional vehicle wraps that drive brand awareness wherever you go.",
      buttonText: "Explore Wraps",
      buttonHref: "/production-services/vehicle-wraps",
      card: { title: "Fleet Branding", text: "Full and partial vehicle wraps designed for maximum visibility on the road." },
      image: takeFromCategory("branding-vinyl-work", 1),
      image2: takeFromCategory("branding-vinyl-work", 2),
    },
    {
      heading: "Digital Displays & LED Signs",
      description: "Engage your audience with dynamic digital signage. Update messages in real time, day or night.",
      buttonText: "View Digital Signs",
      buttonHref: "/message-boards-digital-signs-and-displays",
      card: { title: "LED & Digital Boards", text: "Programmable digital displays for retail, restaurants, offices, and more." },
      image: takeFromCategory("led-display-screen", 1),
      image2: takeFromCategory("digital-standees", 1),
    },
    {
      heading: "Trade Show & Event Displays",
      description: "Stand out at every event with professional banners, backdrops, and display systems built for impact.",
      buttonText: "See Event Solutions",
      buttonHref: "/exhibits-and-displays",
      card: { title: "Event Displays", text: "Portable, reusable trade show displays and banners that set you apart." },
      image: takeFromCategory("exhibition-work", 1),
      image2: takeFromCategory("exhibition-work", 2),
    },
    {
      heading: "Interior Branding & Wall Graphics",
      description: "Transform your workspace with custom wall murals, wayfinding signs, and branded interior environments.",
      buttonText: "Explore Interiors",
      buttonHref: "/interior-decor-design",
      card: { title: "Interior Décor", text: "Create inspiring, on-brand spaces with custom wall graphics and interior signage." },
      image: takeFromCategory("store-interior-and-signs", 1),
      image2: takeFromCategory("welcome-lobby-board", 1),
    },
  ];

  return {
    heroSlides,
    secondaryCarousel,
    timeline,
    solutions,
    brandImage: takeFromCategory("channel-letters", 2),
    industriesBanner: takeFromCategory("neon-signs", 1),
    popularProducts: {
      "custom-banners-signs-graphics": takeFromCategory("custom-banners-signs-graphics", 0) || takeFromCategory("branding-vinyl-work", 3),
      "message-boards-digital-signs-and-displays": takeFromCategory("message-boards-digital-signs-and-displays", 0) || takeFromCategory("led-display-screen", 3),
      "printing-and-mailing": takeFromCategory("printing-and-mailing", 0) || takeFromCategory("brand-display-products", 1),
      "exterior-signage": takeFromCategory("exterior-signage", 0) || takeFromCategory("building-signs", 4),
    },
  };
}

export function getHomeImageSets(): HomeImageSets {
  if (!homeImageCache) homeImageCache = buildHomeImageSets();
  return homeImageCache;
}

export function getHomeHeroSlides(): HomeSlide[] {
  return getHomeImageSets().heroSlides;
}

/** Spread of unique gallery images for timeline sections */
export function getHomeTimelineImages(count = 5): string[] {
  const images = getHomeImageSets().timeline;
  return images.slice(0, count);
}

export function getHomeSolutionsSlides(): HomeSolutionsSlide[] {
  return getHomeImageSets().solutions;
}

export function getHomeBrandImage(): string {
  return getHomeImageSets().brandImage;
}

export function getHomeIndustriesBanner(): string {
  return getHomeImageSets().industriesBanner;
}

export function getHomePopularProductImage(slug: string): string | undefined {
  return getHomeImageSets().popularProducts[slug];
}
