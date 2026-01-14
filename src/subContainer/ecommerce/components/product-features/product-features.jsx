import React from 'react'
import BlockBreadCrumb from "../../../../subcomponent/block-breadcrumb/block-breadcrumb";
import PreviewCodeSection from "../../../../subcomponent/PreviewCode/PreviceCodeSection";
import { capitalizeString } from "../../../../common/StringOpration/capitalizeString";

import ProductFeatures1 from "../../../../components/ecommerce/components/product-features/with_alternating_sections";
import ProductFeatures2 from "../../../../components/ecommerce/components/product-features/with_fading_image";
import ProductFeatures3 from "../../../../components/ecommerce/components/product-features/with_header__images__and_descriptions";
import ProductFeatures4 from "../../../../components/ecommerce/components/product-features/with_image_grid";
import ProductFeatures5 from "../../../../components/ecommerce/components/product-features/with_split_image";
import ProductFeatures6 from "../../../../components/ecommerce/components/product-features/with_square_images";
import ProductFeatures7 from "../../../../components/ecommerce/components/product-features/with_tabs";
import ProductFeatures8 from "../../../../components/ecommerce/components/product-features/with_tiered_images";
import ProductFeatures9 from "../../../../components/ecommerce/components/product-features/with_wide_images";


// Dynamic changes based on the number of import statements
import ProductFeaturesReact1 from "!!raw-loader!!../../../../components/ecommerce/components/product-features/with_alternating_sections";
import ProductFeaturesReact2 from "!!raw-loader!!../../../../components/ecommerce/components/product-features/with_fading_image";
import ProductFeaturesReact3 from "!!raw-loader!!../../../../components/ecommerce/components/product-features/with_header__images__and_descriptions";
import ProductFeaturesReact4 from "!!raw-loader!!../../../../components/ecommerce/components/product-features/with_image_grid";
import ProductFeaturesReact5 from "!!raw-loader!!../../../../components/ecommerce/components/product-features/with_split_image";
import ProductFeaturesReact6 from "!!raw-loader!!../../../../components/ecommerce/components/product-features/with_square_images";
import ProductFeaturesReact7 from "!!raw-loader!!../../../../components/ecommerce/components/product-features/with_tabs";
import ProductFeaturesReact8 from "!!raw-loader!!../../../../components/ecommerce/components/product-features/with_tiered_images";
import ProductFeaturesReact9 from "!!raw-loader!!../../../../components/ecommerce/components/product-features/with_wide_images";

// Second changes
import ProductFeaturesVUE1 from "!!raw-loader!!../../../../vue/components/ecommerce/components/product-features/with_alternating_sections.vue";
import ProductFeaturesVUE2 from "!!raw-loader!!../../../../vue/components/ecommerce/components/product-features/with_fading_image.vue";
import ProductFeaturesVUE3 from "!!raw-loader!!../../../../vue/components/ecommerce/components/product-features/with_header__images__and_descriptions.vue";
import ProductFeaturesVUE4 from "!!raw-loader!!../../../../vue/components/ecommerce/components/product-features/with_image_grid.vue";
import ProductFeaturesVUE5 from "!!raw-loader!!../../../../vue/components/ecommerce/components/product-features/with_split_image.vue";
import ProductFeaturesVUE6 from "!!raw-loader!!../../../../vue/components/ecommerce/components/product-features/with_square_images.vue";
import ProductFeaturesVUE7 from "!!raw-loader!!../../../../vue/components/ecommerce/components/product-features/with_tabs.vue";
import ProductFeaturesVUE8 from "!!raw-loader!!../../../../vue/components/ecommerce/components/product-features/with_tiered_images.vue";
import ProductFeaturesVUE9 from "!!raw-loader!!../../../../vue/components/ecommerce/components/product-features/with_wide_images.vue";

// Third changes
import ProductFeaturesHTML1 from "!!raw-loader!!../../../../html/components/ecommerce/components/product-features/with_alternating_sections.html";
import ProductFeaturesHTML2 from "!!raw-loader!!../../../../html/components/ecommerce/components/product-features/with_fading_image.html";
import ProductFeaturesHTML3 from "!!raw-loader!!../../../../html/components/ecommerce/components/product-features/with_header__images__and_descriptions.html";
import ProductFeaturesHTML4 from "!!raw-loader!!../../../../html/components/ecommerce/components/product-features/with_image_grid.html";
import ProductFeaturesHTML5 from "!!raw-loader!!../../../../html/components/ecommerce/components/product-features/with_split_image.html";
import ProductFeaturesHTML6 from "!!raw-loader!!../../../../html/components/ecommerce/components/product-features/with_square_images.html";
import ProductFeaturesHTML7 from "!!raw-loader!!../../../../html/components/ecommerce/components/product-features/with_tabs.html";
import ProductFeaturesHTML8 from "!!raw-loader!!../../../../html/components/ecommerce/components/product-features/with_tiered_images.html";
import ProductFeaturesHTML9 from "!!raw-loader!!../../../../html/components/ecommerce/components/product-features/with_wide_images.html";


const ComponentData = [
  {
    id: 1,
    component: ProductFeatures1,
    rawString_VUE: ProductFeaturesVUE1,
    rawString_React: ProductFeaturesReact1,
    rawString_HTML: ProductFeaturesHTML1,
    title: capitalizeString("with_alternating_sections"),
  },
  {
    id: 2,
    component: ProductFeatures2,
    rawString_VUE: ProductFeaturesVUE2,
    rawString_React: ProductFeaturesReact2,
    rawString_HTML: ProductFeaturesHTML2,
    title: capitalizeString("with_fading_image"),
  },
  {
    id: 3,
    component: ProductFeatures3,
    rawString_VUE: ProductFeaturesVUE3,
    rawString_React: ProductFeaturesReact3,
    rawString_HTML: ProductFeaturesHTML3,
    title: capitalizeString("with_header__images__and_descriptions"),
  },
  {
    id: 4,
    component: ProductFeatures4,
    rawString_VUE: ProductFeaturesVUE4,
    rawString_React: ProductFeaturesReact4,
    rawString_HTML: ProductFeaturesHTML4,
    title: capitalizeString("with_image_grid"),
  },
  {
    id: 5,
    component: ProductFeatures5,
    rawString_VUE: ProductFeaturesVUE5,
    rawString_React: ProductFeaturesReact5,
    rawString_HTML: ProductFeaturesHTML5,
    title: capitalizeString("with_split_image"),
  },
  {
    id: 6,
    component: ProductFeatures6,
    rawString_VUE: ProductFeaturesVUE6,
    rawString_React: ProductFeaturesReact6,
    rawString_HTML: ProductFeaturesHTML6,
    title: capitalizeString("with_square_images"),
  },
  {
    id: 7,
    component: ProductFeatures7,
    rawString_VUE: ProductFeaturesVUE7,
    rawString_React: ProductFeaturesReact7,
    rawString_HTML: ProductFeaturesHTML7,
    title: capitalizeString("with_tabs"),
  },
  {
    id: 8,
    component: ProductFeatures8,
    rawString_VUE: ProductFeaturesVUE8,
    rawString_React: ProductFeaturesReact8,
    rawString_HTML: ProductFeaturesHTML8,
    title: capitalizeString("with_tiered_images"),
  },
  {
    id: 9,
    component: ProductFeatures9,
    rawString_VUE: ProductFeaturesVUE9,
    rawString_React: ProductFeaturesReact9,
    rawString_HTML: ProductFeaturesHTML9,
    title: capitalizeString("with_wide_images"),
  },
];

const ProductFeatures = () => {
  return (
    <>
    <BlockBreadCrumb title={"Product Features"} />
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
  )
}

export default ProductFeatures