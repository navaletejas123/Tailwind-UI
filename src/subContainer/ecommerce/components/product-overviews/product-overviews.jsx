import React from "react";
import BlockBreadCrumb from "../../../../subcomponent/block-breadcrumb/block-breadcrumb";
import PreviewCodeSection from "../../../../subcomponent/PreviewCode/PreviceCodeSection";
import { capitalizeString } from "../../../../common/StringOpration/capitalizeString";

import ProductOverviews1 from "../../../../components/ecommerce/components/product-overviews/split_with_image";
import ProductOverviews2 from "../../../../components/ecommerce/components/product-overviews/with_image_gallery_and_expandable_details";
import ProductOverviews3 from "../../../../components/ecommerce/components/product-overviews/with_image_grid";
import ProductOverviews4 from "../../../../components/ecommerce/components/product-overviews/with_tabs";
import ProductOverviews5 from "../../../../components/ecommerce/components/product-overviews/with_tiered_images";

// Dynamic changes based on the number of import statements
import ProductOverviewsReact1 from "!!raw-loader!!../../../../components/ecommerce/components/product-overviews/split_with_image";
import ProductOverviewsReact2 from "!!raw-loader!!../../../../components/ecommerce/components/product-overviews/with_image_gallery_and_expandable_details";
import ProductOverviewsReact3 from "!!raw-loader!!../../../../components/ecommerce/components/product-overviews/with_image_grid";
import ProductOverviewsReact4 from "!!raw-loader!!../../../../components/ecommerce/components/product-overviews/with_tabs";
import ProductOverviewsReact5 from "!!raw-loader!!../../../../components/ecommerce/components/product-overviews/with_tiered_images";

// Second changes
import ProductOverviewsVUE1 from "!!raw-loader!!../../../../vue/components/ecommerce/components/product-overviews/split_with_image.vue";
import ProductOverviewsVUE2 from "!!raw-loader!!../../../../vue/components/ecommerce/components/product-overviews/with_image_gallery_and_expandable_details.vue";
import ProductOverviewsVUE3 from "!!raw-loader!!../../../../vue/components/ecommerce/components/product-overviews/with_image_grid.vue";
import ProductOverviewsVUE4 from "!!raw-loader!!../../../../vue/components/ecommerce/components/product-overviews/with_tabs.vue";
import ProductOverviewsVUE5 from "!!raw-loader!!../../../../vue/components/ecommerce/components/product-overviews/with_tiered_images.vue";

// Third changes
import ProductOverviewsHTML1 from "!!raw-loader!!../../../../html/components/ecommerce/components/product-overviews/split_with_image.html";
import ProductOverviewsHTML2 from "!!raw-loader!!../../../../html/components/ecommerce/components/product-overviews/with_image_gallery_and_expandable_details.html";
import ProductOverviewsHTML3 from "!!raw-loader!!../../../../html/components/ecommerce/components/product-overviews/with_image_grid.html";
import ProductOverviewsHTML4 from "!!raw-loader!!../../../../html/components/ecommerce/components/product-overviews/with_tabs.html";
import ProductOverviewsHTML5 from "!!raw-loader!!../../../../html/components/ecommerce/components/product-overviews/with_tiered_images.html";

const ComponentData = [
  {
    id: 1,
    component: ProductOverviews1,
    rawString_VUE: ProductOverviewsVUE1,
    rawString_React: ProductOverviewsReact1,
    rawString_HTML: ProductOverviewsHTML1,
    title: capitalizeString("split_with_image"),
  },
  {
    id: 2,
    component: ProductOverviews2,
    rawString_VUE: ProductOverviewsVUE2,
    rawString_React: ProductOverviewsReact2,
    rawString_HTML: ProductOverviewsHTML2,
    title: capitalizeString("with_image_gallery_and_expandable_details"),
  },
  {
    id: 3,
    component: ProductOverviews3,
    rawString_VUE: ProductOverviewsVUE3,
    rawString_React: ProductOverviewsReact3,
    rawString_HTML: ProductOverviewsHTML3,
    title: capitalizeString("with_image_grid"),
  },
  {
    id: 4,
    component: ProductOverviews4,
    rawString_VUE: ProductOverviewsVUE4,
    rawString_React: ProductOverviewsReact4,
    rawString_HTML: ProductOverviewsHTML4,
    title: capitalizeString("with_tabs"),
  },
  {
    id: 5,
    component: ProductOverviews5,
    rawString_VUE: ProductOverviewsVUE5,
    rawString_React: ProductOverviewsReact5,
    rawString_HTML: ProductOverviewsHTML5,
    title: capitalizeString("with_tiered_images"),
  },
];

// Additional changes or modifications can be made as per your requirements.

const ProductOverviews = () => {
  return (
    <>
      <BlockBreadCrumb title={"Product Overviews"} />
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

export default ProductOverviews;
