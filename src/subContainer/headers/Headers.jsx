import React from "react";
import PreviewCodeSection from "../../subcomponent/PreviewCode/PreviceCodeSection";

import Header1 from "../../components/marketing/sections/header/centered";
import Header2 from "../../components/marketing/sections/header/centered_on_dark";
import Header3 from "../../components/marketing/sections/header/centered_with_background_image";
import Header4 from "../../components/marketing/sections/header/centered_with_eyebrow";
import Header5 from "../../components/marketing/sections/header/simple";
import Header6 from "../../components/marketing/sections/header/simple_on_dark";
import Header7 from "../../components/marketing/sections/header/simple_with_background_image";
import Header8 from "../../components/marketing/sections/header/simple_with_eyebrow";
import Header9 from "../../components/marketing/sections/header/with_cards";
import Header10 from "../../components/marketing/sections/header/with_stats";

// =============================== React as raw String ============================
import HeaderReact1 from "!!raw-loader!../../components/marketing/sections/header/centered";
import HeaderReact2 from "!!raw-loader!../../components/marketing/sections/header/centered_on_dark";
import HeaderReact3 from "!!raw-loader!../../components/marketing/sections/header/centered_with_background_image";
import HeaderReact4 from "!!raw-loader!../../components/marketing/sections/header/centered_with_eyebrow";
import HeaderReact5 from "!!raw-loader!../../components/marketing/sections/header/simple";
import HeaderReact6 from "!!raw-loader!../../components/marketing/sections/header/simple_on_dark";
import HeaderReact7 from "!!raw-loader!../../components/marketing/sections/header/simple_with_background_image";
import HeaderReact8 from "!!raw-loader!../../components/marketing/sections/header/simple_with_eyebrow";
import HeaderReact9 from "!!raw-loader!../../components/marketing/sections/header/with_cards";
import HeaderReact10 from "!!raw-loader!../../components/marketing/sections/header/with_stats";
// =============================== React as raw String ============================

// =============================== VUE as raw String ============================
import HeaderVUE1 from "!!raw-loader!../../vue/components/marketing/sections/header/centered.vue";
import HeaderVUE2 from "!!raw-loader!../../vue/components/marketing/sections/header/centered_on_dark.vue";
import HeaderVUE3 from "!!raw-loader!../../vue/components/marketing/sections/header/centered_with_background_image.vue";
import HeaderVUE4 from "!!raw-loader!../../vue/components/marketing/sections/header/centered_with_eyebrow.vue";
import HeaderVUE5 from "!!raw-loader!../../vue/components/marketing/sections/header/simple.vue";
import HeaderVUE6 from "!!raw-loader!../../vue/components/marketing/sections/header/simple_on_dark.vue";
import HeaderVUE7 from "!!raw-loader!../../vue/components/marketing/sections/header/simple_with_background_image.vue";
import HeaderVUE8 from "!!raw-loader!../../vue/components/marketing/sections/header/simple_with_eyebrow.vue";
import HeaderVUE9 from "!!raw-loader!../../vue/components/marketing/sections/header/with_cards.vue";
import HeaderVUE10 from "!!raw-loader!../../vue/components/marketing/sections/header/with_stats.vue";
// =============================== Vue as raw String ============================

// =============================== HTML as raw String ============================
import HeaderHTML1 from "!!raw-loader!../../html/components/marketing/sections/header/centered.html";
import HeaderHTML2 from "!!raw-loader!../../html/components/marketing/sections/header/centered_on_dark.html";
import HeaderHTML3 from "!!raw-loader!../../html/components/marketing/sections/header/centered_with_background_image.html";
import HeaderHTML4 from "!!raw-loader!../../html/components/marketing/sections/header/centered_with_eyebrow.html";
import HeaderHTML5 from "!!raw-loader!../../html/components/marketing/sections/header/simple.html";
import HeaderHTML6 from "!!raw-loader!../../html/components/marketing/sections/header/simple_on_dark.html";
import HeaderHTML7 from "!!raw-loader!../../html/components/marketing/sections/header/simple_with_background_image.html";
import HeaderHTML8 from "!!raw-loader!../../html/components/marketing/sections/header/simple_with_eyebrow.html";
import HeaderHTML9 from "!!raw-loader!../../html/components/marketing/sections/header/with_cards.html";
import HeaderHTML10 from "!!raw-loader!../../html/components/marketing/sections/header/with_stats.html";
// =============================== HTML as raw String ============================

const ComponentData = [
  {
    id: 1,
    component: Header1,
    rawString_VUE: HeaderVUE1,
    rawString_React: HeaderReact1,
    rawString_HTML: HeaderHTML1,
    title: "centered",
  },
  {
    id: 2,
    component: Header2,
    rawString_VUE: HeaderVUE2,
    rawString_React: HeaderReact2,
    rawString_HTML: HeaderHTML2,
    title: "centered on dark",
  },
  {
    id: 3,
    component: Header3,
    rawString_VUE: HeaderVUE3,
    rawString_React: HeaderReact3,
    rawString_HTML: HeaderHTML3,
    title: "centered with background image",
  },
  {
    id: 4,
    component: Header4,
    rawString_VUE: HeaderVUE4,
    rawString_React: HeaderReact4,
    rawString_HTML: HeaderHTML4,
    title: "centered with eyebrow",
  },
  {
    id: 5,
    component: Header5,
    rawString_VUE: HeaderVUE5,
    rawString_React: HeaderReact5,
    rawString_HTML: HeaderHTML5,
    title: "simple",
  },
  {
    id: 6,
    component: Header6,
    rawString_VUE: HeaderVUE6,
    rawString_React: HeaderReact6,
    rawString_HTML: HeaderHTML6,
    title: "simple on dark",
  },
  {
    id: 7,
    component: Header7,
    rawString_VUE: HeaderVUE7,
    rawString_React: HeaderReact7,
    rawString_HTML: HeaderHTML7,
    title: "simple with background image",
  },
  {
    id: 8,
    component: Header8,
    rawString_VUE: HeaderVUE8,
    rawString_React: HeaderReact8,
    rawString_HTML: HeaderHTML8,
    title: "simple with eyebrow",
  },
  {
    id: 9,
    component: Header9,
    rawString_VUE: HeaderVUE9,
    rawString_React: HeaderReact9,
    rawString_HTML: HeaderHTML9,
    title: "with cards",
  },
  {
    id: 10,
    component: Header10,
    rawString_VUE: HeaderVUE10,
    rawString_React: HeaderReact10,
    rawString_HTML: HeaderHTML10,
    title: "with stats",
  },
];

const Headers = () => {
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

export default Headers;
