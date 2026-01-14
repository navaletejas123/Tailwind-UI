import React from "react";
import BlockBreadCrumb from "../../../../subcomponent/block-breadcrumb/block-breadcrumb";
import PreviewCodeSection from "../../../../subcomponent/PreviewCode/PreviceCodeSection";
import { capitalizeString } from "../../../../common/StringOpration/capitalizeString";

import PromoSections1 from "../../../../components/ecommerce/components/promo-sections/full_width_with_background_image";
import PromoSections2 from "../../../../components/ecommerce/components/promo-sections/full_width_with_background_image_and_large_content";
import PromoSections3 from "../../../../components/ecommerce/components/promo-sections/full_width_with_overlapping_image_tiles";
import PromoSections4 from "../../../../components/ecommerce/components/promo-sections/with_background_image";
import PromoSections5 from "../../../../components/ecommerce/components/promo-sections/with_fading_background_image_and_testimonials";
import PromoSections6 from "../../../../components/ecommerce/components/promo-sections/with_image_tiles";
import PromoSections7 from "../../../../components/ecommerce/components/promo-sections/with_offers_and_split_image";
import PromoSections8 from "../../../../components/ecommerce/components/promo-sections/with_overlapping_image_tiles";

// Dynamic changes based on the number of import statements
import PromoSectionsReact1 from "!!raw-loader!!../../../../components/ecommerce/components/promo-sections/full_width_with_background_image";
import PromoSectionsReact2 from "!!raw-loader!!../../../../components/ecommerce/components/promo-sections/full_width_with_background_image_and_large_content";
import PromoSectionsReact3 from "!!raw-loader!!../../../../components/ecommerce/components/promo-sections/full_width_with_overlapping_image_tiles";
import PromoSectionsReact4 from "!!raw-loader!!../../../../components/ecommerce/components/promo-sections/with_background_image";
import PromoSectionsReact5 from "!!raw-loader!!../../../../components/ecommerce/components/promo-sections/with_fading_background_image_and_testimonials";
import PromoSectionsReact6 from "!!raw-loader!!../../../../components/ecommerce/components/promo-sections/with_image_tiles";
import PromoSectionsReact7 from "!!raw-loader!!../../../../components/ecommerce/components/promo-sections/with_offers_and_split_image";
import PromoSectionsReact8 from "!!raw-loader!!../../../../components/ecommerce/components/promo-sections/with_overlapping_image_tiles";

// Second changes
import PromoSectionsVUE1 from "!!raw-loader!!../../../../vue/components/ecommerce/components/promo-sections/full_width_with_background_image.vue";
import PromoSectionsVUE2 from "!!raw-loader!!../../../../vue/components/ecommerce/components/promo-sections/full_width_with_background_image_and_large_content.vue";
import PromoSectionsVUE3 from "!!raw-loader!!../../../../vue/components/ecommerce/components/promo-sections/full_width_with_overlapping_image_tiles.vue";
import PromoSectionsVUE4 from "!!raw-loader!!../../../../vue/components/ecommerce/components/promo-sections/with_background_image.vue";
import PromoSectionsVUE5 from "!!raw-loader!!../../../../vue/components/ecommerce/components/promo-sections/with_fading_background_image_and_testimonials.vue";
import PromoSectionsVUE6 from "!!raw-loader!!../../../../vue/components/ecommerce/components/promo-sections/with_image_tiles.vue";
import PromoSectionsVUE7 from "!!raw-loader!!../../../../vue/components/ecommerce/components/promo-sections/with_offers_and_split_image.vue";
import PromoSectionsVUE8 from "!!raw-loader!!../../../../vue/components/ecommerce/components/promo-sections/with_overlapping_image_tiles.vue";

// Third changes
import PromoSectionsHTML1 from "!!raw-loader!!../../../../html/components/ecommerce/components/promo-sections/full_width_with_background_image.html";
import PromoSectionsHTML2 from "!!raw-loader!!../../../../html/components/ecommerce/components/promo-sections/full_width_with_background_image_and_large_content.html";
import PromoSectionsHTML3 from "!!raw-loader!!../../../../html/components/ecommerce/components/promo-sections/full_width_with_overlapping_image_tiles.html";
import PromoSectionsHTML4 from "!!raw-loader!!../../../../html/components/ecommerce/components/promo-sections/with_background_image.html";
import PromoSectionsHTML5 from "!!raw-loader!!../../../../html/components/ecommerce/components/promo-sections/with_fading_background_image_and_testimonials.html";
import PromoSectionsHTML6 from "!!raw-loader!!../../../../html/components/ecommerce/components/promo-sections/with_image_tiles.html";
import PromoSectionsHTML7 from "!!raw-loader!!../../../../html/components/ecommerce/components/promo-sections/with_offers_and_split_image.html";
import PromoSectionsHTML8 from "!!raw-loader!!../../../../html/components/ecommerce/components/promo-sections/with_overlapping_image_tiles.html";

const ComponentData = [
  {
    id: 1,
    component: PromoSections1,
    rawString_VUE: PromoSectionsVUE1,
    rawString_React: PromoSectionsReact1,
    rawString_HTML: PromoSectionsHTML1,
    title: capitalizeString("full_width_with_background_image"),
  },
  {
    id: 2,
    component: PromoSections2,
    rawString_VUE: PromoSectionsVUE2,
    rawString_React: PromoSectionsReact2,
    rawString_HTML: PromoSectionsHTML2,
    title: capitalizeString(
      "full_width_with_background_image_and_large_content"
    ),
  },
  {
    id: 3,
    component: PromoSections3,
    rawString_VUE: PromoSectionsVUE3,
    rawString_React: PromoSectionsReact3,
    rawString_HTML: PromoSectionsHTML3,
    title: capitalizeString("full_width_with_overlapping_image_tiles"),
  },
  {
    id: 4,
    component: PromoSections4,
    rawString_VUE: PromoSectionsVUE4,
    rawString_React: PromoSectionsReact4,
    rawString_HTML: PromoSectionsHTML4,
    title: capitalizeString("with_background_image"),
  },
  {
    id: 5,
    component: PromoSections5,
    rawString_VUE: PromoSectionsVUE5,
    rawString_React: PromoSectionsReact5,
    rawString_HTML: PromoSectionsHTML5,
    title: capitalizeString("with_fading_background_image_and_testimonials"),
  },
  {
    id: 6,
    component: PromoSections6,
    rawString_VUE: PromoSectionsVUE6,
    rawString_React: PromoSectionsReact6,
    rawString_HTML: PromoSectionsHTML6,
    title: capitalizeString("with_image_tiles"),
  },
  {
    id: 7,
    component: PromoSections7,
    rawString_VUE: PromoSectionsVUE7,
    rawString_React: PromoSectionsReact7,
    rawString_HTML: PromoSectionsHTML7,
    title: capitalizeString("with_offers_and_split_image"),
  },
  {
    id: 8,
    component: PromoSections8,
    rawString_VUE: PromoSectionsVUE8,
    rawString_React: PromoSectionsReact8,
    rawString_HTML: PromoSectionsHTML8,
    title: capitalizeString("with_overlapping_image_tiles"),
  },
];

// Additional changes or modifications can be made as per your requirements.

const PromoSections = () => {
  return (
    <>
      <BlockBreadCrumb title={"Promo Code"} />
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

export default PromoSections;
