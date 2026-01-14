import React, { useEffect, useState } from "react";
import Hero1 from "../../components/marketing/sections/heroes/simple_centered_with_background_image";
import Hero2 from "../../components/marketing/sections/heroes/simple_centered";
import Hero3 from "../../components/marketing/sections/heroes/split_with_code_example";
import Hero4 from "../../components/marketing/sections/heroes/split_with_image";
import Hero5 from "../../components/marketing/sections/heroes/split_with_screenshot";
import Hero6 from "../../components/marketing/sections/heroes/split_with_screenshot_on_dark";
import Hero7 from "../../components/marketing/sections/heroes/with_angled_image_on_right";
import Hero8 from "../../components/marketing/sections/heroes/with_app_screenshot";
import Hero9 from "../../components/marketing/sections/heroes/with_app_screenshot_on_dark";
import Hero10 from "../../components/marketing/sections/heroes/with_image_tiles";
import Hero11 from "../../components/marketing/sections/heroes/with_offset_image";
import Hero12 from "../../components/marketing/sections/heroes/with_phone_mockup";

// ======================================= React As Raw String ======================================

import HeroReact1 from "!!raw-loader!../../components/marketing/sections/heroes/simple_centered_with_background_image";
import HeroReact2 from "!!raw-loader!../../components/marketing/sections/heroes/simple_centered";
import HeroReact3 from "!!raw-loader!../../components/marketing/sections/heroes/split_with_code_example";
import HeroReact4 from "!!raw-loader!../../components/marketing/sections/heroes/split_with_image";
import HeroReact5 from "!!raw-loader!../../components/marketing/sections/heroes/split_with_screenshot";
import HeroReact6 from "!!raw-loader!../../components/marketing/sections/heroes/split_with_screenshot_on_dark";
import HeroReact7 from "!!raw-loader!../../components/marketing/sections/heroes/with_angled_image_on_right";
import HeroReact8 from "!!raw-loader!../../components/marketing/sections/heroes/with_app_screenshot";
import HeroReact9 from "!!raw-loader!../../components/marketing/sections/heroes/with_app_screenshot_on_dark";
import HeroReact10 from "!!raw-loader!../../components/marketing/sections/heroes/with_image_tiles";
import HeroReact11 from "!!raw-loader!../../components/marketing/sections/heroes/with_offset_image";
import HeroReact12 from "!!raw-loader!../../components/marketing/sections/heroes/with_phone_mockup";
// ======================================= React As Raw String ======================================

// ====================================== VUE as Raq String =============================================
import HeroVUE1 from "!!raw-loader!../../vue/components/marketing/sections/heroes/simple_centered_with_background_image.vue";
import HeroVUE2 from "!!raw-loader!../../vue/components/marketing/sections/heroes/simple_centered.vue";
import HeroVUE3 from "!!raw-loader!../../vue/components/marketing/sections/heroes/split_with_code_example.vue";
import HeroVUE4 from "!!raw-loader!../../vue/components/marketing/sections/heroes/split_with_image.vue";
import HeroVUE5 from "!!raw-loader!../../vue/components/marketing/sections/heroes/split_with_screenshot.vue";
import HeroVUE6 from "!!raw-loader!../../vue/components/marketing/sections/heroes/split_with_screenshot_on_dark.vue";
import HeroVUE7 from "!!raw-loader!../../vue/components/marketing/sections/heroes/with_angled_image_on_right.vue";
import HeroVUE8 from "!!raw-loader!../../vue/components/marketing/sections/heroes/with_app_screenshot.vue";
import HeroVUE9 from "!!raw-loader!../../vue/components/marketing/sections/heroes/with_app_screenshot_on_dark.vue";
import HeroVUE10 from "!!raw-loader!../../vue/components/marketing/sections/heroes/with_image_tiles.vue";
import HeroVUE11 from "!!raw-loader!../../vue/components/marketing/sections/heroes/with_offset_image.vue";
import HeroVUE12 from "!!raw-loader!../../vue/components/marketing/sections/heroes/with_phone_mockup.vue";
// ====================================== VUE as Raq String =============================================

// ======================================= HTML as Raw String ============================================
import HeroHTML1 from "!!raw-loader!../../html/components/marketing/sections/heroes/simple_centered_with_background_image.html";
import HeroHTML2 from "!!raw-loader!../../html/components/marketing/sections/heroes/simple_centered.html";
import HeroHTML3 from "!!raw-loader!../../html/components/marketing/sections/heroes/split_with_code_example.html";
import HeroHTML4 from "!!raw-loader!../../html/components/marketing/sections/heroes/split_with_image.html";
import HeroHTML5 from "!!raw-loader!../../html/components/marketing/sections/heroes/split_with_screenshot.html";
import HeroHTML6 from "!!raw-loader!../../html/components/marketing/sections/heroes/split_with_screenshot_on_dark.html";
import HeroHTML7 from "!!raw-loader!../../html/components/marketing/sections/heroes/with_angled_image_on_right.html";
import HeroHTML8 from "!!raw-loader!../../html/components/marketing/sections/heroes/with_app_screenshot.html";
import HeroHTML9 from "!!raw-loader!../../html/components/marketing/sections/heroes/with_app_screenshot_on_dark.html";
import HeroHTML10 from "!!raw-loader!../../html/components/marketing/sections/heroes/with_image_tiles.html";
import HeroHTML11 from "!!raw-loader!../../html/components/marketing/sections/heroes/with_offset_image.html";
import HeroHTML12 from "!!raw-loader!../../html/components/marketing/sections/heroes/with_phone_mockup.html";

// ======================================= HTML as Raw String ============================================

const ComponentData = [
  {
    id: 1,
    component: Hero1,
    rawString_VUE: HeroVUE1,
    rawString_React: HeroReact1,
    rawString_HTML: HeroHTML1,
    title: "simple centered with background image",
  },
  {
    id: 2,
    component: Hero2,
    rawString_VUE: HeroVUE2,
    rawString_React: HeroReact2,
    rawString_HTML: HeroHTML2,
    title: "simple centered",
  },
  {
    id: 3,
    component: Hero3,
    rawString_VUE: HeroVUE3,
    rawString_React: HeroReact3,
    rawString_HTML: HeroHTML3,
    title: "split with code example",
  },
  {
    id: 4,
    component: Hero4,
    rawString_VUE: HeroVUE4,
    rawString_React: HeroReact4,
    rawString_HTML: HeroHTML4,
    title: "split with image",
  },
  {
    id: 5,
    component: Hero5,
    rawString_VUE: HeroVUE5,
    rawString_React: HeroReact5,
    rawString_HTML: HeroHTML5,
    title: "split with screenshot",
  },
  {
    id: 6,
    component: Hero6,
    rawString_VUE: HeroVUE6,
    rawString_React: HeroReact6,
    rawString_HTML: HeroHTML6,
    title: "split with screenshot on dark",
  },
  {
    id: 7,
    component: Hero7,
    rawString_VUE: HeroVUE7,
    rawString_React: HeroReact7,
    rawString_HTML: HeroHTML7,
    title: "with angled image on right",
  },
  {
    id: 8,
    component: Hero8,
    rawString_VUE: HeroVUE8,
    rawString_React: HeroReact8,
    rawString_HTML: HeroHTML8,
    title: "with app screenshot",
  },
  {
    id: 9,
    component: Hero9,
    rawString_VUE: HeroVUE9,
    rawString_React: HeroReact9,
    rawString_HTML: HeroHTML9,
    title: "with app screenshot on dark",
  },
  {
    id: 10,
    component: Hero10,
    rawString_VUE: HeroVUE10,
    rawString_React: HeroReact10,
    rawString_HTML: HeroHTML10,
    title: "with image tiles",
  },
  {
    id: 11,
    component: Hero11,
    rawString_VUE: HeroVUE11,
    rawString_React: HeroReact11,
    rawString_HTML: HeroHTML11,
    title: "with offset image",
  },
  {
    id: 12,
    component: Hero12,
    rawString_VUE: HeroVUE12,
    rawString_React: HeroReact12,
    rawString_HTML: HeroHTML12,
    title: "with phone mockup",
  },
];

import PreviewCodeSection from "../../subcomponent/PreviewCode/PreviceCodeSection";

import pretty from "pretty";

const Heros = () => {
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

export default Heros;
