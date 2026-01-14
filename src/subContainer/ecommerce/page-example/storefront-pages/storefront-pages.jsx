import React from "react";
import BlockBreadCrumb from "../../../../subcomponent/block-breadcrumb/block-breadcrumb";
import PreviewCodeSection from "../../../../subcomponent/PreviewCode/PreviceCodeSection";
import { capitalizeString } from "../../../../common/StringOpration/capitalizeString";

import StorefrontPages1 from "../../../../components/ecommerce/page-examples/storefront-pages/with_dark_nav_and_footer";
import StorefrontPages2 from "../../../../components/ecommerce/page-examples/storefront-pages/with_image_tiles_and_feature_sections";
import StorefrontPages3 from "../../../../components/ecommerce/page-examples/storefront-pages/with_offers_and_testimonials";
import StorefrontPages4 from "../../../../components/ecommerce/page-examples/storefront-pages/with_overlapping_image_tiles_and_perks";

// Dynamic changes based on the number of import statements
import StorefrontPagesReact1 from "!!raw-loader!!../../../../components/ecommerce/page-examples/storefront-pages/with_dark_nav_and_footer";
import StorefrontPagesReact2 from "!!raw-loader!!../../../../components/ecommerce/page-examples/storefront-pages/with_image_tiles_and_feature_sections";
import StorefrontPagesReact3 from "!!raw-loader!!../../../../components/ecommerce/page-examples/storefront-pages/with_offers_and_testimonials";
import StorefrontPagesReact4 from "!!raw-loader!!../../../../components/ecommerce/page-examples/storefront-pages/with_overlapping_image_tiles_and_perks";

// Second changes
import StorefrontPagesVUE1 from "!!raw-loader!!../../../../vue/components/ecommerce/page-examples/storefront-pages/with_dark_nav_and_footer.vue";
import StorefrontPagesVUE2 from "!!raw-loader!!../../../../vue/components/ecommerce/page-examples/storefront-pages/with_image_tiles_and_feature_sections.vue";
import StorefrontPagesVUE3 from "!!raw-loader!!../../../../vue/components/ecommerce/page-examples/storefront-pages/with_offers_and_testimonials.vue";
import StorefrontPagesVUE4 from "!!raw-loader!!../../../../vue/components/ecommerce/page-examples/storefront-pages/with_overlapping_image_tiles_and_perks.vue";

// Third changes
import StorefrontPagesHTML1 from "!!raw-loader!!../../../../html/components/ecommerce/page-examples/storefront-pages/with_dark_nav_and_footer.html";
import StorefrontPagesHTML2 from "!!raw-loader!!../../../../html/components/ecommerce/page-examples/storefront-pages/with_image_tiles_and_feature_sections.html";
import StorefrontPagesHTML3 from "!!raw-loader!!../../../../html/components/ecommerce/page-examples/storefront-pages/with_offers_and_testimonials.html";
import StorefrontPagesHTML4 from "!!raw-loader!!../../../../html/components/ecommerce/page-examples/storefront-pages/with_overlapping_image_tiles_and_perks.html";

const ComponentData = [
  {
    id: 1,
    component: StorefrontPages1,
    rawString_VUE: StorefrontPagesVUE1,
    rawString_React: StorefrontPagesReact1,
    rawString_HTML: StorefrontPagesHTML1,
    title: capitalizeString("with_dark_nav_and_footer"),
  },
  {
    id: 2,
    component: StorefrontPages2,
    rawString_VUE: StorefrontPagesVUE2,
    rawString_React: StorefrontPagesReact2,
    rawString_HTML: StorefrontPagesHTML2,
    title: capitalizeString("with_image_tiles_and_feature_sections"),
  },
  {
    id: 3,
    component: StorefrontPages3,
    rawString_VUE: StorefrontPagesVUE3,
    rawString_React: StorefrontPagesReact3,
    rawString_HTML: StorefrontPagesHTML3,
    title: capitalizeString("with_offers_and_testimonials"),
  },
  {
    id: 4,
    component: StorefrontPages4,
    rawString_VUE: StorefrontPagesVUE4,
    rawString_React: StorefrontPagesReact4,
    rawString_HTML: StorefrontPagesHTML4,
    title: capitalizeString("with_overlapping_image_tiles_and_perks"),
  },
];

// Additional changes or modifications can be made as per your requirements.

const StorefrontPages = () => {
  return (
    <>
      <BlockBreadCrumb title={"Storefront Pages"} />
      {ComponentData.map((obj) => {
        return (
          <PreviewCodeSection
            key={obj?.id}
            Component={obj?.component}
            rawString_VUE={obj?.rawString_VUE}
            rawString_React={obj?.rawString_React}
            rawString_HTML={obj?.rawString_HTML}
            title={obj?.title}
          />
        );
      })}
    </>
  );
};

export default StorefrontPages;
