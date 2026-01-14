import React from 'react'
import PreviewCodeSection from "../../../../subcomponent/PreviewCode/PreviceCodeSection";
import { capitalizeString } from "../../../../common/StringOpration/capitalizeString";
import BlockBreadCrumb from "../../../../subcomponent/block-breadcrumb/block-breadcrumb";

import CategoryPreviews1 from "../../../../components/ecommerce/components/category-previews/three_column";
import CategoryPreviews2 from "../../../../components/ecommerce/components/category-previews/three_column_with_description";
import CategoryPreviews3 from "../../../../components/ecommerce/components/category-previews/with_background_image_and_detail_overlay";
import CategoryPreviews4 from "../../../../components/ecommerce/components/category-previews/with_image_backgrounds";
import CategoryPreviews5 from "../../../../components/ecommerce/components/category-previews/with_scrolling_cards";
import CategoryPreviews6 from "../../../../components/ecommerce/components/category-previews/with_split_images";


// Dynamic changes based on the number of import statements
import CategoryPreviewsReact1 from "!!raw-loader!!../../../../components/ecommerce/components/category-previews/three_column";
import CategoryPreviewsReact2 from "!!raw-loader!!../../../../components/ecommerce/components/category-previews/three_column_with_description";
import CategoryPreviewsReact3 from "!!raw-loader!!../../../../components/ecommerce/components/category-previews/with_background_image_and_detail_overlay";
import CategoryPreviewsReact4 from "!!raw-loader!!../../../../components/ecommerce/components/category-previews/with_image_backgrounds";
import CategoryPreviewsReact5 from "!!raw-loader!!../../../../components/ecommerce/components/category-previews/with_scrolling_cards";
import CategoryPreviewsReact6 from "!!raw-loader!!../../../../components/ecommerce/components/category-previews/with_split_images";

// Second changes
import CategoryPreviewsVUE1 from "!!raw-loader!!../../../../vue/components/ecommerce/components/category-previews/three_column.vue";
import CategoryPreviewsVUE2 from "!!raw-loader!!../../../../vue/components/ecommerce/components/category-previews/three_column_with_description.vue";
import CategoryPreviewsVUE3 from "!!raw-loader!!../../../../vue/components/ecommerce/components/category-previews/with_background_image_and_detail_overlay.vue";
import CategoryPreviewsVUE4 from "!!raw-loader!!../../../../vue/components/ecommerce/components/category-previews/with_image_backgrounds.vue";
import CategoryPreviewsVUE5 from "!!raw-loader!!../../../../vue/components/ecommerce/components/category-previews/with_scrolling_cards.vue";
import CategoryPreviewsVUE6 from "!!raw-loader!!../../../../vue/components/ecommerce/components/category-previews/with_split_images.vue";

// Third changes
import CategoryPreviewsHTML1 from "!!raw-loader!!../../../../html/components/ecommerce/components/category-previews/three_column.html";
import CategoryPreviewsHTML2 from "!!raw-loader!!../../../../html/components/ecommerce/components/category-previews/three_column_with_description.html";
import CategoryPreviewsHTML3 from "!!raw-loader!!../../../../html/components/ecommerce/components/category-previews/with_background_image_and_detail_overlay.html";
import CategoryPreviewsHTML4 from "!!raw-loader!!../../../../html/components/ecommerce/components/category-previews/with_image_backgrounds.html";
import CategoryPreviewsHTML5 from "!!raw-loader!!../../../../html/components/ecommerce/components/category-previews/with_scrolling_cards.html";
import CategoryPreviewsHTML6 from "!!raw-loader!!../../../../html/components/ecommerce/components/category-previews/with_split_images.html";



const ComponentData = [
  {
    id: 1,
    component: CategoryPreviews1,
    rawString_VUE: CategoryPreviewsVUE1,
    rawString_React: CategoryPreviewsReact1,
    rawString_HTML: CategoryPreviewsHTML1,
    title: capitalizeString("three_column"),
  },
  {
    id: 2,
    component: CategoryPreviews2,
    rawString_VUE: CategoryPreviewsVUE2,
    rawString_React: CategoryPreviewsReact2,
    rawString_HTML: CategoryPreviewsHTML2,
    title: capitalizeString("three_column_with_description"),
  },
  {
    id: 3,
    component: CategoryPreviews3,
    rawString_VUE: CategoryPreviewsVUE3,
    rawString_React: CategoryPreviewsReact3,
    rawString_HTML: CategoryPreviewsHTML3,
    title: capitalizeString("with_background_image_and_detail_overlay"),
  },
  {
    id: 4,
    component: CategoryPreviews4,
    rawString_VUE: CategoryPreviewsVUE4,
    rawString_React: CategoryPreviewsReact4,
    rawString_HTML: CategoryPreviewsHTML4,
    title: capitalizeString("with_image_backgrounds"),
  },
  {
    id: 5,
    component: CategoryPreviews5,
    rawString_VUE: CategoryPreviewsVUE5,
    rawString_React: CategoryPreviewsReact5,
    rawString_HTML: CategoryPreviewsHTML5,
    title: capitalizeString("with_scrolling_cards"),
  },
  {
    id: 6,
    component: CategoryPreviews6,
    rawString_VUE: CategoryPreviewsVUE6,
    rawString_React: CategoryPreviewsReact6,
    rawString_HTML: CategoryPreviewsHTML6,
    title: capitalizeString("with_split_images"),
  },
];

const CategoryPreviews = () => {
  return (
    <>
      <BlockBreadCrumb title={"Category Preview"} />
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

export default CategoryPreviews