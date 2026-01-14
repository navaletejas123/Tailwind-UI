import React from "react";
import BlockBreadCrumb from "../../../../subcomponent/block-breadcrumb/block-breadcrumb";
import PreviewCodeSection from "../../../../subcomponent/PreviewCode/PreviceCodeSection";
import { capitalizeString } from "../../../../common/StringOpration/capitalizeString";

import ProductLists1 from "../../../../components/ecommerce/components/product-lists/card_with_full_details";
import ProductLists2 from "../../../../components/ecommerce/components/product-lists/simple";
import ProductLists3 from "../../../../components/ecommerce/components/product-lists/with_border_grid";
import ProductLists4 from "../../../../components/ecommerce/components/product-lists/with_color_swatches_and_horizontal_scrolling";
import ProductLists5 from "../../../../components/ecommerce/components/product-lists/with_cta_link";
import ProductLists6 from "../../../../components/ecommerce/components/product-lists/with_image_overlay_and_add_button";
import ProductLists7 from "../../../../components/ecommerce/components/product-lists/with_inline_price";
import ProductLists8 from "../../../../components/ecommerce/components/product-lists/with_inline_price_and_cta_link";
import ProductLists9 from "../../../../components/ecommerce/components/product-lists/with_supporting_text";
import ProductLists10 from "../../../../components/ecommerce/components/product-lists/with_tall_images";
import ProductLists11 from "../../../../components/ecommerce/components/product-lists/with_tall_images_and_cta_link";

// Dynamic changes based on the number of import statements
import ProductListsReact1 from "!!raw-loader!!../../../../components/ecommerce/components/product-lists/card_with_full_details";
import ProductListsReact2 from "!!raw-loader!!../../../../components/ecommerce/components/product-lists/simple";
import ProductListsReact3 from "!!raw-loader!!../../../../components/ecommerce/components/product-lists/with_border_grid";
import ProductListsReact4 from "!!raw-loader!!../../../../components/ecommerce/components/product-lists/with_color_swatches_and_horizontal_scrolling";
import ProductListsReact5 from "!!raw-loader!!../../../../components/ecommerce/components/product-lists/with_cta_link";
import ProductListsReact6 from "!!raw-loader!!../../../../components/ecommerce/components/product-lists/with_image_overlay_and_add_button";
import ProductListsReact7 from "!!raw-loader!!../../../../components/ecommerce/components/product-lists/with_inline_price";
import ProductListsReact8 from "!!raw-loader!!../../../../components/ecommerce/components/product-lists/with_inline_price_and_cta_link";
import ProductListsReact9 from "!!raw-loader!!../../../../components/ecommerce/components/product-lists/with_supporting_text";
import ProductListsReact10 from "!!raw-loader!!../../../../components/ecommerce/components/product-lists/with_tall_images";
import ProductListsReact11 from "!!raw-loader!!../../../../components/ecommerce/components/product-lists/with_tall_images_and_cta_link";

// Second changes
import ProductListsVUE1 from "!!raw-loader!!../../../../vue/components/ecommerce/components/product-lists/card_with_full_details.vue";
import ProductListsVUE2 from "!!raw-loader!!../../../../vue/components/ecommerce/components/product-lists/simple.vue";
import ProductListsVUE3 from "!!raw-loader!!../../../../vue/components/ecommerce/components/product-lists/with_border_grid.vue";
import ProductListsVUE4 from "!!raw-loader!!../../../../vue/components/ecommerce/components/product-lists/with_color_swatches_and_horizontal_scrolling.vue";
import ProductListsVUE5 from "!!raw-loader!!../../../../vue/components/ecommerce/components/product-lists/with_cta_link.vue";
import ProductListsVUE6 from "!!raw-loader!!../../../../vue/components/ecommerce/components/product-lists/with_image_overlay_and_add_button.vue";
import ProductListsVUE7 from "!!raw-loader!!../../../../vue/components/ecommerce/components/product-lists/with_inline_price.vue";
import ProductListsVUE8 from "!!raw-loader!!../../../../vue/components/ecommerce/components/product-lists/with_inline_price_and_cta_link.vue";
import ProductListsVUE9 from "!!raw-loader!!../../../../vue/components/ecommerce/components/product-lists/with_supporting_text.vue";
import ProductListsVUE10 from "!!raw-loader!!../../../../vue/components/ecommerce/components/product-lists/with_tall_images.vue";
import ProductListsVUE11 from "!!raw-loader!!../../../../vue/components/ecommerce/components/product-lists/with_tall_images_and_cta_link.vue";

// Third changes
import ProductListsHTML1 from "!!raw-loader!!../../../../html/components/ecommerce/components/product-lists/card_with_full_details.html";
import ProductListsHTML2 from "!!raw-loader!!../../../../html/components/ecommerce/components/product-lists/simple.html";
import ProductListsHTML3 from "!!raw-loader!!../../../../html/components/ecommerce/components/product-lists/with_border_grid.html";
import ProductListsHTML4 from "!!raw-loader!!../../../../html/components/ecommerce/components/product-lists/with_color_swatches_and_horizontal_scrolling.html";
import ProductListsHTML5 from "!!raw-loader!!../../../../html/components/ecommerce/components/product-lists/with_cta_link.html";
import ProductListsHTML6 from "!!raw-loader!!../../../../html/components/ecommerce/components/product-lists/with_image_overlay_and_add_button.html";
import ProductListsHTML7 from "!!raw-loader!!../../../../html/components/ecommerce/components/product-lists/with_inline_price.html";
import ProductListsHTML8 from "!!raw-loader!!../../../../html/components/ecommerce/components/product-lists/with_inline_price_and_cta_link.html";
import ProductListsHTML9 from "!!raw-loader!!../../../../html/components/ecommerce/components/product-lists/with_supporting_text.html";
import ProductListsHTML10 from "!!raw-loader!!../../../../html/components/ecommerce/components/product-lists/with_tall_images.html";
import ProductListsHTML11 from "!!raw-loader!!../../../../html/components/ecommerce/components/product-lists/with_tall_images_and_cta_link.html";

const ComponentData = [
  {
    id: 1,
    component: ProductLists1,
    rawString_VUE: ProductListsVUE1,
    rawString_React: ProductListsReact1,
    rawString_HTML: ProductListsHTML1,
    title: capitalizeString("card_with_full_details"),
  },
  {
    id: 2,
    component: ProductLists2,
    rawString_VUE: ProductListsVUE2,
    rawString_React: ProductListsReact2,
    rawString_HTML: ProductListsHTML2,
    title: capitalizeString("simple"),
  },
  {
    id: 3,
    component: ProductLists3,
    rawString_VUE: ProductListsVUE3,
    rawString_React: ProductListsReact3,
    rawString_HTML: ProductListsHTML3,
    title: capitalizeString("with_border_grid"),
  },
  {
    id: 4,
    component: ProductLists4,
    rawString_VUE: ProductListsVUE4,
    rawString_React: ProductListsReact4,
    rawString_HTML: ProductListsHTML4,
    title: capitalizeString("with_color_swatches_and_horizontal_scrolling"),
  },
  {
    id: 5,
    component: ProductLists5,
    rawString_VUE: ProductListsVUE5,
    rawString_React: ProductListsReact5,
    rawString_HTML: ProductListsHTML5,
    title: capitalizeString("with_cta_link"),
  },
  {
    id: 6,
    component: ProductLists6,
    rawString_VUE: ProductListsVUE6,
    rawString_React: ProductListsReact6,
    rawString_HTML: ProductListsHTML6,
    title: capitalizeString("with_image_overlay_and_add_button"),
  },
  {
    id: 7,
    component: ProductLists7,
    rawString_VUE: ProductListsVUE7,
    rawString_React: ProductListsReact7,
    rawString_HTML: ProductListsHTML7,
    title: capitalizeString("with_inline_price"),
  },
  {
    id: 8,
    component: ProductLists8,
    rawString_VUE: ProductListsVUE8,
    rawString_React: ProductListsReact8,
    rawString_HTML: ProductListsHTML8,
    title: capitalizeString("with_inline_price_and_cta_link"),
  },
  {
    id: 9,
    component: ProductLists9,
    rawString_VUE: ProductListsVUE9,
    rawString_React: ProductListsReact9,
    rawString_HTML: ProductListsHTML9,
    title: capitalizeString("with_supporting_text"),
  },
  {
    id: 10,
    component: ProductLists10,
    rawString_VUE: ProductListsVUE10,
    rawString_React: ProductListsReact10,
    rawString_HTML: ProductListsHTML10,
    title: capitalizeString("with_tall_images"),
  },
  {
    id: 11,
    component: ProductLists11,
    rawString_VUE: ProductListsVUE11,
    rawString_React: ProductListsReact11,
    rawString_HTML: ProductListsHTML11,
    title: capitalizeString("with_tall_images_and_cta_link"),
  },
];

// Additional changes or modifications can be made as per your requirements.

const ProductLists = () => {
  return (
    <>
      <BlockBreadCrumb title={"Product List"} />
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

export default ProductLists;
