import React from "react";
import { capitalizeString } from "../../../common/StringOpration/capitalizeString";
import PreviewCodeSection from "../../../subcomponent/PreviewCode/PreviceCodeSection";
import BlockBreadCrumb from "../../../subcomponent/block-breadcrumb/block-breadcrumb";

import Banners1 from "../../../components/marketing/elements/banners/bottom_aligned";
import Banners2 from "../../../components/marketing/elements/banners/floating_at_bottom";
import Banners3 from "../../../components/marketing/elements/banners/floating_at_bottom_centered";
import Banners4 from "../../../components/marketing/elements/banners/left_aligned";
import Banners5 from "../../../components/marketing/elements/banners/on_brand";
import Banners6 from "../../../components/marketing/elements/banners/on_dark";
import Banners7 from "../../../components/marketing/elements/banners/privacy_notice_centered";
import Banners8 from "../../../components/marketing/elements/banners/privacy_notice_full_width";
import Banners9 from "../../../components/marketing/elements/banners/privacy_notice_left_aligned";
import Banners10 from "../../../components/marketing/elements/banners/privacy_notice_right_aligned";
import Banners11 from "../../../components/marketing/elements/banners/with_background_glow";
import Banners12 from "../../../components/marketing/elements/banners/with_button";
import Banners13 from "../../../components/marketing/elements/banners/with_link";

// ======================================================== react ========================
import BannersReact1 from "!!raw-loader!../../../components/marketing/elements/banners/bottom_aligned";
import BannersReact2 from "!!raw-loader!../../../components/marketing/elements/banners/floating_at_bottom";
import BannersReact3 from "!!raw-loader!../../../components/marketing/elements/banners/floating_at_bottom_centered";
import BannersReact4 from "!!raw-loader!../../../components/marketing/elements/banners/left_aligned";
import BannersReact5 from "!!raw-loader!../../../components/marketing/elements/banners/on_brand";
import BannersReact6 from "!!raw-loader!../../../components/marketing/elements/banners/on_dark";
import BannersReact7 from "!!raw-loader!../../../components/marketing/elements/banners/privacy_notice_centered";
import BannersReact8 from "!!raw-loader!../../../components/marketing/elements/banners/privacy_notice_full_width";
import BannersReact9 from "!!raw-loader!../../../components/marketing/elements/banners/privacy_notice_left_aligned";
import BannersReact10 from "!!raw-loader!../../../components/marketing/elements/banners/privacy_notice_right_aligned";
import BannersReact11 from "!!raw-loader!../../../components/marketing/elements/banners/with_background_glow";
import BannersReact12 from "!!raw-loader!../../../components/marketing/elements/banners/with_button";
import BannersReact13 from "!!raw-loader!../../../components/marketing/elements/banners/with_link";
// ======================================================== react ========================

// Vue files
import BannersVUE1 from "!!raw-loader!../../../vue/components/marketing/elements/banners/bottom_aligned.vue";
import BannersVUE2 from "!!raw-loader!../../../vue/components/marketing/elements/banners/floating_at_bottom.vue";
import BannersVUE3 from "!!raw-loader!../../../vue/components/marketing/elements/banners/floating_at_bottom_centered.vue";
import BannersVUE4 from "!!raw-loader!../../../vue/components/marketing/elements/banners/left_aligned.vue";
import BannersVUE5 from "!!raw-loader!../../../vue/components/marketing/elements/banners/on_brand.vue";
import BannersVUE6 from "!!raw-loader!../../../vue/components/marketing/elements/banners/on_dark.vue";
import BannersVUE7 from "!!raw-loader!../../../vue/components/marketing/elements/banners/privacy_notice_centered.vue";
import BannersVUE8 from "!!raw-loader!../../../vue/components/marketing/elements/banners/privacy_notice_full_width.vue";
import BannersVUE9 from "!!raw-loader!../../../vue/components/marketing/elements/banners/privacy_notice_left_aligned.vue";
import BannersVUE10 from "!!raw-loader!../../../vue/components/marketing/elements/banners/privacy_notice_right_aligned.vue";
import BannersVUE11 from "!!raw-loader!../../../vue/components/marketing/elements/banners/with_background_glow.vue";
import BannersVUE12 from "!!raw-loader!../../../vue/components/marketing/elements/banners/with_button.vue";
import BannersVUE13 from "!!raw-loader!../../../vue/components/marketing/elements/banners/with_link.vue";

// HTML files
import BannersHTML1 from "!!raw-loader!../../../html/components/marketing/elements/banners/bottom_aligned.html";
import BannersHTML2 from "!!raw-loader!../../../html/components/marketing/elements/banners/floating_at_bottom.html";
import BannersHTML3 from "!!raw-loader!../../../html/components/marketing/elements/banners/floating_at_bottom_centered.html";
import BannersHTML4 from "!!raw-loader!../../../html/components/marketing/elements/banners/left_aligned.html";
import BannersHTML5 from "!!raw-loader!../../../html/components/marketing/elements/banners/on_brand.html";
import BannersHTML6 from "!!raw-loader!../../../html/components/marketing/elements/banners/on_dark.html";
import BannersHTML7 from "!!raw-loader!../../../html/components/marketing/elements/banners/privacy_notice_centered.html";
import BannersHTML8 from "!!raw-loader!../../../html/components/marketing/elements/banners/privacy_notice_full_width.html";
import BannersHTML9 from "!!raw-loader!../../../html/components/marketing/elements/banners/privacy_notice_left_aligned.html";
import BannersHTML10 from "!!raw-loader!../../../html/components/marketing/elements/banners/privacy_notice_right_aligned.html";
import BannersHTML11 from "!!raw-loader!../../../html/components/marketing/elements/banners/with_background_glow.html";
import BannersHTML12 from "!!raw-loader!../../../html/components/marketing/elements/banners/with_button.html";
import BannersHTML13 from "!!raw-loader!../../../html/components/marketing/elements/banners/with_link.html";

const ComponentData = [
  {
    id: 1,
    component: Banners1,
    rawString_VUE: BannersVUE1,
    rawString_React: BannersReact1,
    rawString_HTML: BannersHTML1,
    title: capitalizeString("bottom_aligned"),
  },
  {
    id: 2,
    component: Banners2,
    rawString_VUE: BannersVUE2,
    rawString_React: BannersReact2,
    rawString_HTML: BannersHTML2,
    title: capitalizeString("floating_at_bottom"),
  },
  {
    id: 3,
    component: Banners3,
    rawString_VUE: BannersVUE3,
    rawString_React: BannersReact3,
    rawString_HTML: BannersHTML3,
    title: capitalizeString("floating_at_bottom_centered"),
  },
  {
    id: 4,
    component: Banners4,
    rawString_VUE: BannersVUE4,
    rawString_React: BannersReact4,
    rawString_HTML: BannersHTML4,
    title: capitalizeString("left_aligned"),
  },
  {
    id: 5,
    component: Banners5,
    rawString_VUE: BannersVUE5,
    rawString_React: BannersReact5,
    rawString_HTML: BannersHTML5,
    title: capitalizeString("on_brand"),
  },
  {
    id: 6,
    component: Banners6,
    rawString_VUE: BannersVUE6,
    rawString_React: BannersReact6,
    rawString_HTML: BannersHTML6,
    title: capitalizeString("on_dark"),
  },
  {
    id: 7,
    component: Banners7,
    rawString_VUE: BannersVUE7,
    rawString_React: BannersReact7,
    rawString_HTML: BannersHTML7,
    title: capitalizeString("privacy_notice_centered"),
  },
  {
    id: 8,
    component: Banners8,
    rawString_VUE: BannersVUE8,
    rawString_React: BannersReact8,
    rawString_HTML: BannersHTML8,
    title: capitalizeString("privacy_notice_full_width"),
  },
  {
    id: 9,
    component: Banners9,
    rawString_VUE: BannersVUE9,
    rawString_React: BannersReact9,
    rawString_HTML: BannersHTML9,
    title: capitalizeString("privacy_notice_left_aligned"),
  },
  {
    id: 10,
    component: Banners10,
    rawString_VUE: BannersVUE10,
    rawString_React: BannersReact10,
    rawString_HTML: BannersHTML10,
    title: capitalizeString("privacy_notice_right_aligned"),
  },
  {
    id: 11,
    component: Banners11,
    rawString_VUE: BannersVUE11,
    rawString_React: BannersReact11,
    rawString_HTML: BannersHTML11,
    title: capitalizeString("with_background_glow"),
  },
  {
    id: 12,
    component: Banners12,
    rawString_VUE: BannersVUE12,
    rawString_React: BannersReact12,
    rawString_HTML: BannersHTML12,
    title: capitalizeString("with_button"),
  },
  {
    id: 12,
    component: Banners13,
    rawString_VUE: BannersVUE13,
    rawString_React: BannersReact13,
    rawString_HTML: BannersHTML13,
    title: capitalizeString("with_link"),
  },
];

const Banners = () => {
  return (
    <>
      <BlockBreadCrumb title={"Banners"} />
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

export default Banners;
