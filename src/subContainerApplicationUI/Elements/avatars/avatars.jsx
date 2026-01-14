import React from "react";
import { capitalizeString } from "../../../common/StringOpration/capitalizeString";
import BlockBreadCrumb from "../../../subcomponent/block-breadcrumb/block-breadcrumb";
import PreviewCodeSection from "../../../subcomponent/PreviewCode/PreviceCodeSection";

import Avatars1 from "../../../components/application-ui/elements/avatars/avatar_group_stacked_bottom_to_top";
import Avatars2 from "../../../components/application-ui/elements/avatars/avatar_group_stacked_top_to_bottom";
import Avatars3 from "../../../components/application-ui/elements/avatars/circular_avatars";
import Avatars4 from "../../../components/application-ui/elements/avatars/circular_avatars_with_bottom_notification";
import Avatars5 from "../../../components/application-ui/elements/avatars/circular_avatars_with_placeholder_icon";
import Avatars6 from "../../../components/application-ui/elements/avatars/circular_avatars_with_placeholder_initials";
import Avatars7 from "../../../components/application-ui/elements/avatars/circular_avatars_with_top_notification";
import Avatars8 from "../../../components/application-ui/elements/avatars/rounded_avatars";
import Avatars9 from "../../../components/application-ui/elements/avatars/rounded_avatars_with_bottom_notification";
import Avatars10 from "../../../components/application-ui/elements/avatars/rounded_avatars_with_top_notification";
import Avatars11 from "../../../components/application-ui/elements/avatars/with_text";

// First changes
import AvatarsReact1 from "!!raw-loader!!../../../components/application-ui/elements/avatars/avatar_group_stacked_bottom_to_top";
import AvatarsReact2 from "!!raw-loader!!../../../components/application-ui/elements/avatars/avatar_group_stacked_top_to_bottom";
import AvatarsReact3 from "!!raw-loader!!../../../components/application-ui/elements/avatars/circular_avatars";
import AvatarsReact4 from "!!raw-loader!!../../../components/application-ui/elements/avatars/circular_avatars_with_bottom_notification";
import AvatarsReact5 from "!!raw-loader!!../../../components/application-ui/elements/avatars/circular_avatars_with_placeholder_icon";
import AvatarsReact6 from "!!raw-loader!!../../../components/application-ui/elements/avatars/circular_avatars_with_placeholder_initials";
import AvatarsReact7 from "!!raw-loader!!../../../components/application-ui/elements/avatars/circular_avatars_with_top_notification";
import AvatarsReact8 from "!!raw-loader!!../../../components/application-ui/elements/avatars/rounded_avatars";
import AvatarsReact9 from "!!raw-loader!!../../../components/application-ui/elements/avatars/rounded_avatars_with_bottom_notification";
import AvatarsReact10 from "!!raw-loader!!../../../components/application-ui/elements/avatars/rounded_avatars_with_top_notification";
import AvatarsReact11 from "!!raw-loader!!../../../components/application-ui/elements/avatars/with_text";

// Second changes
import AvatarsVUE1 from "!!raw-loader!!../../../vue/components/application-ui/elements/avatars/avatar_group_stacked_bottom_to_top.vue";
import AvatarsVUE2 from "!!raw-loader!!../../../vue/components/application-ui/elements/avatars/avatar_group_stacked_top_to_bottom.vue";
import AvatarsVUE3 from "!!raw-loader!!../../../vue/components/application-ui/elements/avatars/circular_avatars.vue";
import AvatarsVUE4 from "!!raw-loader!!../../../vue/components/application-ui/elements/avatars/circular_avatars_with_bottom_notification.vue";
import AvatarsVUE5 from "!!raw-loader!!../../../vue/components/application-ui/elements/avatars/circular_avatars_with_placeholder_icon.vue";
import AvatarsVUE6 from "!!raw-loader!!../../../vue/components/application-ui/elements/avatars/circular_avatars_with_placeholder_initials.vue";
import AvatarsVUE7 from "!!raw-loader!!../../../vue/components/application-ui/elements/avatars/circular_avatars_with_top_notification.vue";
import AvatarsVUE8 from "!!raw-loader!!../../../vue/components/application-ui/elements/avatars/rounded_avatars.vue";
import AvatarsVUE9 from "!!raw-loader!!../../../vue/components/application-ui/elements/avatars/rounded_avatars_with_bottom_notification.vue";
import AvatarsVUE10 from "!!raw-loader!!../../../vue/components/application-ui/elements/avatars/rounded_avatars_with_top_notification.vue";
import AvatarsVUE11 from "!!raw-loader!!../../../vue/components/application-ui/elements/avatars/with_text.vue";

// Third changes
import AvatarsHTML1 from "!!raw-loader!!../../../html/components/application-ui/elements/avatars/avatar_group_stacked_bottom_to_top.html";
import AvatarsHTML2 from "!!raw-loader!!../../../html/components/application-ui/elements/avatars/avatar_group_stacked_top_to_bottom.html";
import AvatarsHTML3 from "!!raw-loader!!../../../html/components/application-ui/elements/avatars/circular_avatars.html";
import AvatarsHTML4 from "!!raw-loader!!../../../html/components/application-ui/elements/avatars/circular_avatars_with_bottom_notification.html";
import AvatarsHTML5 from "!!raw-loader!!../../../html/components/application-ui/elements/avatars/circular_avatars_with_placeholder_icon.html";
import AvatarsHTML6 from "!!raw-loader!!../../../html/components/application-ui/elements/avatars/circular_avatars_with_placeholder_initials.html";
import AvatarsHTML7 from "!!raw-loader!!../../../html/components/application-ui/elements/avatars/circular_avatars_with_top_notification.html";
import AvatarsHTML8 from "!!raw-loader!!../../../html/components/application-ui/elements/avatars/rounded_avatars.html";
import AvatarsHTML9 from "!!raw-loader!!../../../html/components/application-ui/elements/avatars/rounded_avatars_with_bottom_notification.html";
import AvatarsHTML10 from "!!raw-loader!!../../../html/components/application-ui/elements/avatars/rounded_avatars_with_top_notification.html";
import AvatarsHTML11 from "!!raw-loader!!../../../html/components/application-ui/elements/avatars/with_text.html";

const ComponentData = [
  {
    id: 1,
    component: Avatars1,
    rawString_VUE: AvatarsVUE1,
    rawString_React: AvatarsReact1,
    rawString_HTML: AvatarsHTML1,
    title: "Avatar Group Stacked Bottom to Top",
  },
  {
    id: 2,
    component: Avatars2,
    rawString_VUE: AvatarsVUE2,
    rawString_React: AvatarsReact2,
    rawString_HTML: AvatarsHTML2,
    title: "Avatar Group Stacked Top to Bottom",
  },
  {
    id: 3,
    component: Avatars3,
    rawString_VUE: AvatarsVUE3,
    rawString_React: AvatarsReact3,
    rawString_HTML: AvatarsHTML3,
    title: "Circular Avatars",
  },
  {
    id: 4,
    component: Avatars4,
    rawString_VUE: AvatarsVUE4,
    rawString_React: AvatarsReact4,
    rawString_HTML: AvatarsHTML4,
    title: "Circular Avatars with Bottom Notification",
  },
  {
    id: 5,
    component: Avatars5,
    rawString_VUE: AvatarsVUE5,
    rawString_React: AvatarsReact5,
    rawString_HTML: AvatarsHTML5,
    title: "Circular Avatars with Placeholder Icon",
  },
  {
    id: 6,
    component: Avatars6,
    rawString_VUE: AvatarsVUE6,
    rawString_React: AvatarsReact6,
    rawString_HTML: AvatarsHTML6,
    title: "Circular Avatars with Placeholder Initials",
  },
  {
    id: 7,
    component: Avatars7,
    rawString_VUE: AvatarsVUE7,
    rawString_React: AvatarsReact7,
    rawString_HTML: AvatarsHTML7,
    title: "Circular Avatars with Top Notification",
  },
  {
    id: 8,
    component: Avatars8,
    rawString_VUE: AvatarsVUE8,
    rawString_React: AvatarsReact8,
    rawString_HTML: AvatarsHTML8,
    title: "Rounded Avatars",
  },
  {
    id: 9,
    component: Avatars9,
    rawString_VUE: AvatarsVUE9,
    rawString_React: AvatarsReact9,
    rawString_HTML: AvatarsHTML9,
    title: "Rounded Avatars with Bottom Notification",
  },
  {
    id: 10,
    component: Avatars10,
    rawString_VUE: AvatarsVUE10,
    rawString_React: AvatarsReact10,
    rawString_HTML: AvatarsHTML10,
    title: "Rounded Avatars with Top Notification",
  },
  {
    id: 11,
    component: Avatars11,
    rawString_VUE: AvatarsVUE11,
    rawString_React: AvatarsReact11,
    rawString_HTML: AvatarsHTML11,
    title: "With Text",
  },
];

// Use ComponentDataAvatars as needed in your application

const Avatars = () => {
  return (
    <>
      <BlockBreadCrumb title={"Avatars "} />
      {ComponentData.map((obj) => {
        return (
          <PreviewCodeSection
            key={obj?.id}
            Component={obj?.component}
            rawString_VUE={obj?.rawString_VUE}
            rawString_React={obj?.rawString_React}
            rawString_HTML={obj?.rawString_HTML}
            title={obj?.title}
            height={"20vh"}
            classList={" flex justify-center items-center gap-16"}
          />
        );
      })}
    </>
  );
};

export default Avatars;
