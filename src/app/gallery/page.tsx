import { PageIntro } from "@/components/resort/page-intro";
import { GalleryLightbox } from "@/components/resort/gallery-lightbox";
import { galleryImages } from "@/data/resort";

export const metadata = { title: "Gallery", description: "Illustrative coastal imagery from the fictional Dumaluna Beach Resort concept." };

export default function GalleryPage() {
  return (
    <>
      <PageIntro eyebrow="A glimpse of the feeling" title="A place to look up." description="Original illustrative imagery created for this fictional coastal hospitality concept." />
      <section className="section page-section"><div className="site-container"><GalleryLightbox images={galleryImages} /></div></section>
    </>
  );
}
