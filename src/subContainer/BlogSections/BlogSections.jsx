import React from "react";

import PreviewCodeSection from "../../subcomponent/PreviewCode/PreviceCodeSection";

import base1 from "../../components/marketing/sections/blog-sections/three_column";
import base2 from "../../components/marketing/sections/blog-sections/three_column_with_images";
import base3 from "../../components/marketing/sections/blog-sections/three_column_with_background_images";
import base4 from "../../components/marketing/sections/blog-sections/single_column";
import base5 from "../../components/marketing/sections/blog-sections/single_column_with_images";
import base6 from "../../components/marketing/sections/blog-sections/with_featured_post";
import base7 from "../../components/marketing/sections/blog-sections/with_photo_and_list";

// =============================== React as raw String ============================
import react1 from "!!raw-loader!../../components/marketing/sections/blog-sections/three_column";
import react2 from "!!raw-loader!../../components/marketing/sections/blog-sections/three_column_with_images";
import react3 from "!!raw-loader!../../components/marketing/sections/blog-sections/three_column_with_background_images";
import react4 from "!!raw-loader!../../components/marketing/sections/blog-sections/single_column";
import react5 from "!!raw-loader!../../components/marketing/sections/blog-sections/single_column_with_images";
import react6 from "!!raw-loader!../../components/marketing/sections/blog-sections/with_featured_post";
import react7 from "!!raw-loader!../../components/marketing/sections/blog-sections/with_photo_and_list";
// =============================== React as raw String ============================

// =============================== VUE as raw String ============================
import vue1 from "!!raw-loader!../../vue/components/marketing/sections/blog-sections/three_column.vue";
import vue2 from "!!raw-loader!../../vue/components/marketing/sections/blog-sections/three_column_with_images.vue";
import vue3 from "!!raw-loader!../../vue/components/marketing/sections/blog-sections/three_column_with_background_images.vue";
import vue4 from "!!raw-loader!../../vue/components/marketing/sections/blog-sections/single_column.vue";
import vue5 from "!!raw-loader!../../vue/components/marketing/sections/blog-sections/single_column_with_images.vue";
import vue6 from "!!raw-loader!../../vue/components/marketing/sections/blog-sections/with_featured_post.vue";
import vue7 from "!!raw-loader!../../vue/components/marketing/sections/blog-sections/with_photo_and_list.vue";
// =============================== Vue as raw String ============================

// =============================== HTML as raw String ============================
import html1 from "!!raw-loader!../../html/components/marketing/sections/blog-sections/three_column.html";
import html2 from "!!raw-loader!../../html/components/marketing/sections/blog-sections/three_column_with_images.html";
import html3 from "!!raw-loader!../../html/components/marketing/sections/blog-sections/three_column_with_background_images.html";
import html4 from "!!raw-loader!../../html/components/marketing/sections/blog-sections/single_column.html";
import html5 from "!!raw-loader!../../html/components/marketing/sections/blog-sections/single_column_with_images.html";
import html6 from "!!raw-loader!../../html/components/marketing/sections/blog-sections/with_featured_post.html";
import html7 from "!!raw-loader!../../html/components/marketing/sections/blog-sections/with_photo_and_list.html";
// =============================== HTML as raw String ============================

const ComponentData = [
  {
    id: 1,
    component: base1,
    rawString_VUE: vue1,
    rawString_React: react1,
    rawString_HTML: html1,
    title: "three column",
  },
  {
    id: 2,
    component: base2,
    rawString_VUE: vue2,
    rawString_React: react2,
    rawString_HTML: html2,
    title: "three column with images",
  },
  {
    id: 3,
    component: base3,
    rawString_VUE: vue3,
    rawString_React: react3,
    rawString_HTML: html3,
    title: "three column with background images",
  },
  {
    id: 4,
    component: base4,
    rawString_VUE: vue4,
    rawString_React: react4,
    rawString_HTML: html4,
    title: "single column",
  },
  {
    id: 5,
    component: base5,
    rawString_VUE: vue5,
    rawString_React: react5,
    rawString_HTML: html5,
    title: "single column with images",
  },
  {
    id: 6,
    component: base6,
    rawString_VUE: vue6,
    rawString_React: react6,
    rawString_HTML: html6,
    title: "with featured post",
  },
  {
    id: 7,
    component: base7,
    rawString_VUE: vue7,
    rawString_React: react7,
    rawString_HTML: html7,
    title: "with photo and list",
  },
];

const BlogSections = () => {
  return (
    <>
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
export default BlogSections;
