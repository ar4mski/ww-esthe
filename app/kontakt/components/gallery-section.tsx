import { GalleryPreview } from "@/components/gallery-grid/gallery-preview";
import { PageSection } from "@/components/page-section";
import { officeGallery, officeGalleryContent } from "@/data/contact";

export const GallerySection = () => (
  <PageSection
    title={officeGalleryContent.title}
    description={officeGalleryContent.description}
    id="gabinet"
  >
    <GalleryPreview photos={officeGallery} variant="bleed-until-desktop" />
  </PageSection>
);
