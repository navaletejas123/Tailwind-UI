import React from "react";

import PreviewCodeSection from "../../subcomponent/PreviewCode/PreviceCodeSection";

import base1 from "../../components/marketing/sections/team-sections/with_small_images";
import base2 from "../../components/marketing/sections/team-sections/with_large_images";
import base3 from "../../components/marketing/sections/team-sections/grid_with_round_images";
import base4 from "../../components/marketing/sections/team-sections/dark_version_with_large_images";
import base5 from "../../components/marketing/sections/team-sections/with_image_and_short_paragraph";
import base6 from "../../components/marketing/sections/team-sections/with_vertical_images";
import base7 from "../../components/marketing/sections/team-sections/full_width_with_vertical_images";
import base8 from "../../components/marketing/sections/team-sections/grid_with_large_round_images";
import base9 from "../../components/marketing/sections/team-sections/with_medium_images_on_dark";

// =============================== React as raw String ============================
import react1 from "!!raw-loader!../../components/marketing/sections/team-sections/with_small_images";
import react2 from "!!raw-loader!../../components/marketing/sections/team-sections/with_large_images";
import react3 from "!!raw-loader!../../components/marketing/sections/team-sections/grid_with_round_images";
import react4 from "!!raw-loader!../../components/marketing/sections/team-sections/dark_version_with_large_images";
import react5 from "!!raw-loader!../../components/marketing/sections/team-sections/with_image_and_short_paragraph";
import react6 from "!!raw-loader!../../components/marketing/sections/team-sections/with_vertical_images";
import react7 from "!!raw-loader!../../components/marketing/sections/team-sections/full_width_with_vertical_images";
import react8 from "!!raw-loader!../../components/marketing/sections/team-sections/grid_with_large_round_images";
import react9 from "!!raw-loader!../../components/marketing/sections/team-sections/with_medium_images_on_dark";
// =============================== React as raw String ============================

// =============================== VUE as raw String ============================
import vue1 from "!!raw-loader!../../vue/components/marketing/sections/team-sections/with_small_images.vue";
import vue2 from "!!raw-loader!../../vue/components/marketing/sections/team-sections/with_large_images.vue";
import vue3 from "!!raw-loader!../../vue/components/marketing/sections/team-sections/grid_with_round_images.vue";
import vue4 from "!!raw-loader!../../vue/components/marketing/sections/team-sections/dark_version_with_large_images.vue";
import vue5 from "!!raw-loader!../../vue/components/marketing/sections/team-sections/with_image_and_short_paragraph.vue";
import vue6 from "!!raw-loader!../../vue/components/marketing/sections/team-sections/with_vertical_images.vue";
import vue7 from "!!raw-loader!../../vue/components/marketing/sections/team-sections/full_width_with_vertical_images.vue";
import vue8 from "!!raw-loader!../../vue/components/marketing/sections/team-sections/grid_with_large_round_images.vue";
import vue9 from "!!raw-loader!../../vue/components/marketing/sections/team-sections/with_medium_images_on_dark.vue";
// =============================== Vue as raw String ============================

// =============================== HTML as raw String ============================
import html1 from "!!raw-loader!../../html/components/marketing/sections/team-sections/with_small_images.html";
import html2 from "!!raw-loader!../../html/components/marketing/sections/team-sections/with_large_images.html";
import html3 from "!!raw-loader!../../html/components/marketing/sections/team-sections/grid_with_round_images.html";
import html4 from "!!raw-loader!../../html/components/marketing/sections/team-sections/dark_version_with_large_images.html";
import html5 from "!!raw-loader!../../html/components/marketing/sections/team-sections/with_image_and_short_paragraph.html";
import html6 from "!!raw-loader!../../html/components/marketing/sections/team-sections/with_vertical_images.html";
import html7 from "!!raw-loader!../../html/components/marketing/sections/team-sections/full_width_with_vertical_images.html";
import html8 from "!!raw-loader!../../html/components/marketing/sections/team-sections/grid_with_large_round_images.html";
import html9 from "!!raw-loader!../../html/components/marketing/sections/team-sections/with_medium_images_on_dark.html";
// =============================== HTML as raw String ============================

const ComponentData = [
  {
    id: 1,
    component: base1,
    rawString_VUE: vue1,
    rawString_React: react1,
    rawString_HTML: html1,
    title: "with small images",
  },
  {
    id: 2,
    component: base2,
    rawString_VUE: vue2,
    rawString_React: react2,
    rawString_HTML: html2,
    title: "with large images",
  },
  {
    id: 3,
    component: base3,
    rawString_VUE: vue3,
    rawString_React: react3,
    rawString_HTML: html3,
    title: "grid with round images",
  },
  {
    id: 4,
    component: base4,
    rawString_VUE: vue4,
    rawString_React: react4,
    rawString_HTML: html4,
    title: "dark version with large images",
  },
  {
    id: 5,
    component: base5,
    rawString_VUE: vue5,
    rawString_React: react5,
    rawString_HTML: html5,
    title: "with image and short paragraph",
  },
  {
    id: 6,
    component: base6,
    rawString_VUE: vue6,
    rawString_React: react6,
    rawString_HTML: html6,
    title: "with vertical images",
  },
  {
    id: 7,
    component: base7,
    rawString_VUE: vue7,
    rawString_React: react7,
    rawString_HTML: html7,
    title: "full width with vertical images",
  },
  {
    id: 8,
    component: base8,
    rawString_VUE: vue8,
    rawString_React: react8,
    rawString_HTML: html8,
    title: "grid with large round images",
  },
  {
    id: 9,
    component: base9,
    rawString_VUE: vue9,
    rawString_React: react9,
    rawString_HTML: html9,
    title: "with medium images on dark",
  },
];

const TeamSection = () => {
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
export default TeamSection;
