import React from "react";
import { capitalizeString } from "../../../common/StringOpration/capitalizeString";
import BlockBreadCrumb from "../../../subcomponent/block-breadcrumb/block-breadcrumb";
import PreviewCodeSection from "../../../subcomponent/PreviewCode/PreviceCodeSection";

import RadioGroups1 from "../../../components/application-ui/forms/radio-groups/cards";
import RadioGroups2 from "../../../components/application-ui/forms/radio-groups/color_picker";
import RadioGroups3 from "../../../components/application-ui/forms/radio-groups/list_with_description";
import RadioGroups4 from "../../../components/application-ui/forms/radio-groups/list_with_descriptions_in_panel";
import RadioGroups5 from "../../../components/application-ui/forms/radio-groups/list_with_inline_description";
import RadioGroups6 from "../../../components/application-ui/forms/radio-groups/list_with_radio_on_right";
import RadioGroups7 from "../../../components/application-ui/forms/radio-groups/simple_inline_list";
import RadioGroups8 from "../../../components/application-ui/forms/radio-groups/simple_list";
import RadioGroups9 from "../../../components/application-ui/forms/radio-groups/simple_list_with_radio_on_right";
import RadioGroups10 from "../../../components/application-ui/forms/radio-groups/simple_table";
import RadioGroups11 from "../../../components/application-ui/forms/radio-groups/small_cards";
import RadioGroups12 from "../../../components/application-ui/forms/radio-groups/stacked_cards";

// First changes
import RadioGroupsReact1 from "!!raw-loader!!../../../components/application-ui/forms/radio-groups/cards";
import RadioGroupsReact2 from "!!raw-loader!!../../../components/application-ui/forms/radio-groups/color_picker";
import RadioGroupsReact3 from "!!raw-loader!!../../../components/application-ui/forms/radio-groups/list_with_description";
import RadioGroupsReact4 from "!!raw-loader!!../../../components/application-ui/forms/radio-groups/list_with_descriptions_in_panel";
import RadioGroupsReact5 from "!!raw-loader!!../../../components/application-ui/forms/radio-groups/list_with_inline_description";
import RadioGroupsReact6 from "!!raw-loader!!../../../components/application-ui/forms/radio-groups/list_with_radio_on_right";
import RadioGroupsReact7 from "!!raw-loader!!../../../components/application-ui/forms/radio-groups/simple_inline_list";
import RadioGroupsReact8 from "!!raw-loader!!../../../components/application-ui/forms/radio-groups/simple_list";
import RadioGroupsReact9 from "!!raw-loader!!../../../components/application-ui/forms/radio-groups/simple_list_with_radio_on_right";
import RadioGroupsReact10 from "!!raw-loader!!../../../components/application-ui/forms/radio-groups/simple_table";
import RadioGroupsReact11 from "!!raw-loader!!../../../components/application-ui/forms/radio-groups/small_cards";
import RadioGroupsReact12 from "!!raw-loader!!../../../components/application-ui/forms/radio-groups/stacked_cards";

// Second changes
import RadioGroupsVUE1 from "!!raw-loader!!../../../vue/components/application-ui/forms/radio-groups/cards.vue";
import RadioGroupsVUE2 from "!!raw-loader!!../../../vue/components/application-ui/forms/radio-groups/color_picker.vue";
import RadioGroupsVUE3 from "!!raw-loader!!../../../vue/components/application-ui/forms/radio-groups/list_with_description.vue";
import RadioGroupsVUE4 from "!!raw-loader!!../../../vue/components/application-ui/forms/radio-groups/list_with_descriptions_in_panel.vue";
import RadioGroupsVUE5 from "!!raw-loader!!../../../vue/components/application-ui/forms/radio-groups/list_with_inline_description.vue";
import RadioGroupsVUE6 from "!!raw-loader!!../../../vue/components/application-ui/forms/radio-groups/list_with_radio_on_right.vue";
import RadioGroupsVUE7 from "!!raw-loader!!../../../vue/components/application-ui/forms/radio-groups/simple_inline_list.vue";
import RadioGroupsVUE8 from "!!raw-loader!!../../../vue/components/application-ui/forms/radio-groups/simple_list.vue";
import RadioGroupsVUE9 from "!!raw-loader!!../../../vue/components/application-ui/forms/radio-groups/simple_list_with_radio_on_right.vue";
import RadioGroupsVUE10 from "!!raw-loader!!../../../vue/components/application-ui/forms/radio-groups/simple_table.vue";
import RadioGroupsVUE11 from "!!raw-loader!!../../../vue/components/application-ui/forms/radio-groups/small_cards.vue";
import RadioGroupsVUE12 from "!!raw-loader!!../../../vue/components/application-ui/forms/radio-groups/stacked_cards.vue";

// Third changes
import RadioGroupsHTML1 from "!!raw-loader!!../../../html/components/application-ui/forms/radio-groups/cards.html";
import RadioGroupsHTML2 from "!!raw-loader!!../../../html/components/application-ui/forms/radio-groups/color_picker.html";
import RadioGroupsHTML3 from "!!raw-loader!!../../../html/components/application-ui/forms/radio-groups/list_with_description.html";
import RadioGroupsHTML4 from "!!raw-loader!!../../../html/components/application-ui/forms/radio-groups/list_with_descriptions_in_panel.html";
import RadioGroupsHTML5 from "!!raw-loader!!../../../html/components/application-ui/forms/radio-groups/list_with_inline_description.html";
import RadioGroupsHTML6 from "!!raw-loader!!../../../html/components/application-ui/forms/radio-groups/list_with_radio_on_right.html";
import RadioGroupsHTML7 from "!!raw-loader!!../../../html/components/application-ui/forms/radio-groups/simple_inline_list.html";
import RadioGroupsHTML8 from "!!raw-loader!!../../../html/components/application-ui/forms/radio-groups/simple_list.html";
import RadioGroupsHTML9 from "!!raw-loader!!../../../html/components/application-ui/forms/radio-groups/simple_list_with_radio_on_right.html";
import RadioGroupsHTML10 from "!!raw-loader!!../../../html/components/application-ui/forms/radio-groups/simple_table.html";
import RadioGroupsHTML11 from "!!raw-loader!!../../../html/components/application-ui/forms/radio-groups/small_cards.html";
import RadioGroupsHTML12 from "!!raw-loader!!../../../html/components/application-ui/forms/radio-groups/stacked_cards.html";

const ComponentData = [
  {
    id: 1,
    component: RadioGroups1,
    rawString_VUE: RadioGroupsVUE1,
    rawString_React: RadioGroupsReact1,
    rawString_HTML: RadioGroupsHTML1,
    title: "Cards", // You can customize the title as needed
    classList: "flex justify-center p-24",
  },
  {
    id: 2,
    component: RadioGroups2,
    rawString_VUE: RadioGroupsVUE2,
    rawString_React: RadioGroupsReact2,
    rawString_HTML: RadioGroupsHTML2,
    title: "Color Picker",
    classList: "flex justify-center p-24",
  },
  {
    id: 3,
    component: RadioGroups3,
    rawString_VUE: RadioGroupsVUE3,
    rawString_React: RadioGroupsReact3,
    rawString_HTML: RadioGroupsHTML3,
    title: "List with Description",
    classList: "flex justify-center p-24",
  },
  {
    id: 4,
    component: RadioGroups4,
    rawString_VUE: RadioGroupsVUE4,
    rawString_React: RadioGroupsReact4,
    rawString_HTML: RadioGroupsHTML4,
    title: "List with Descriptions in Panel",
    classList: "flex justify-center p-24 bg-[#f3f4f6]",
  },
  {
    id: 5,
    component: RadioGroups5,
    rawString_VUE: RadioGroupsVUE5,
    rawString_React: RadioGroupsReact5,
    rawString_HTML: RadioGroupsHTML5,
    title: "List with Inline Description",
    classList: "flex justify-center p-24",
  },
  {
    id: 6,
    component: RadioGroups6,
    rawString_VUE: RadioGroupsVUE6,
    rawString_React: RadioGroupsReact6,
    rawString_HTML: RadioGroupsHTML6,
    title: "List with Radio on Right",
    classList: "flex justify-center p-24",
  },
  {
    id: 7,
    component: RadioGroups7,
    rawString_VUE: RadioGroupsVUE7,
    rawString_React: RadioGroupsReact7,
    rawString_HTML: RadioGroupsHTML7,
    title: "Simple Inline List",
    classList: "flex justify-center p-24",
  },
  {
    id: 8,
    component: RadioGroups8,
    rawString_VUE: RadioGroupsVUE8,
    rawString_React: RadioGroupsReact8,
    rawString_HTML: RadioGroupsHTML8,
    title: "Simple List",
    classList: "flex justify-center p-24",
  },
  {
    id: 9,
    component: RadioGroups9,
    rawString_VUE: RadioGroupsVUE9,
    rawString_React: RadioGroupsReact9,
    rawString_HTML: RadioGroupsHTML9,
    title: "Simple List with Radio on Right",
    classList: "flex justify-center p-24",
  },
  {
    id: 10,
    component: RadioGroups10,
    rawString_VUE: RadioGroupsVUE10,
    rawString_React: RadioGroupsReact10,
    rawString_HTML: RadioGroupsHTML10,
    title: "Simple Table",
    classList: "flex justify-center p-24 bg-[#f3f4f6]",
  },
  {
    id: 11,
    component: RadioGroups11,
    rawString_VUE: RadioGroupsVUE11,
    rawString_React: RadioGroupsReact11,
    rawString_HTML: RadioGroupsHTML11,
    title: "Small Cards",
    classList: "flex justify-center p-24",
  },
  {
    id: 12,
    component: RadioGroups12,
    rawString_VUE: RadioGroupsVUE12,
    rawString_React: RadioGroupsReact12,
    rawString_HTML: RadioGroupsHTML12,
    title: "Stacked Cards",
    classList: "flex justify-center p-24",
  },
];

// Use ComponentDataRadioGroups as needed in your application

const RadioGroups = () => {
  return (
    <>
      <BlockBreadCrumb title={"Radio Groups"} />
      {ComponentData.map((obj) => {
        return (
          <PreviewCodeSection
            key={obj?.id}
            Component={obj?.component}
            rawString_VUE={obj?.rawString_VUE}
            rawString_React={obj?.rawString_React}
            rawString_HTML={obj?.rawString_HTML}
            title={obj?.title}
            classList={obj?.classList}
          />
        );
      })}
    </>
  );
};

export default RadioGroups;
