import React from "react";
import { capitalizeString } from "../../../common/StringOpration/capitalizeString";
import BlockBreadCrumb from "../../../subcomponent/block-breadcrumb/block-breadcrumb";
import PreviewCodeSection from "../../../subcomponent/PreviewCode/PreviceCodeSection";

import InputGroups1 from "../../../components/application-ui/forms/input-groups/input_with_add_on";
import InputGroups2 from "../../../components/application-ui/forms/input-groups/input_with_corner_hint";
import InputGroups3 from "../../../components/application-ui/forms/input-groups/input_with_disabled_state";
import InputGroups4 from "../../../components/application-ui/forms/input-groups/input_with_gray_background_and_bottom_border";
import InputGroups5 from "../../../components/application-ui/forms/input-groups/input_with_hidden_label";
import InputGroups6 from "../../../components/application-ui/forms/input-groups/input_with_inline_add_on";
import InputGroups7 from "../../../components/application-ui/forms/input-groups/input_with_inline_leading_add_on_and_trailing_dropdown";
import InputGroups8 from "../../../components/application-ui/forms/input-groups/input_with_inline_leading_and_trailing_add_ons";
import InputGroups9 from "../../../components/application-ui/forms/input-groups/input_with_inline_leading_dropdown";
import InputGroups10 from "../../../components/application-ui/forms/input-groups/input_with_inset_label";
import InputGroups11 from "../../../components/application-ui/forms/input-groups/input_with_keyboard_shortcut";
import InputGroups12 from "../../../components/application-ui/forms/input-groups/input_with_label";
import InputGroups13 from "../../../components/application-ui/forms/input-groups/input_with_label_and_help_text";
import InputGroups14 from "../../../components/application-ui/forms/input-groups/input_with_leading_icon";
import InputGroups15 from "../../../components/application-ui/forms/input-groups/input_with_leading_icon_and_trailing_button";
import InputGroups16 from "../../../components/application-ui/forms/input-groups/input_with_overlapping_label";
import InputGroups17 from "../../../components/application-ui/forms/input-groups/input_with_pill_shape";
import InputGroups18 from "../../../components/application-ui/forms/input-groups/input_with_trailing_icon";
import InputGroups19 from "../../../components/application-ui/forms/input-groups/input_with_validation_error";
import InputGroups20 from "../../../components/application-ui/forms/input-groups/inputs_with_inset_labels_and_shared_borders";
import InputGroups21 from "../../../components/application-ui/forms/input-groups/inputs_with_shared_borders";

// Dynamic changes based on the number of import statements
import InputGroupsReact1 from "!!raw-loader!!../../../components/application-ui/forms/input-groups/input_with_add_on";
import InputGroupsReact2 from "!!raw-loader!!../../../components/application-ui/forms/input-groups/input_with_corner_hint";
import InputGroupsReact3 from "!!raw-loader!!../../../components/application-ui/forms/input-groups/input_with_disabled_state";
import InputGroupsReact4 from "!!raw-loader!!../../../components/application-ui/forms/input-groups/input_with_gray_background_and_bottom_border";
import InputGroupsReact5 from "!!raw-loader!!../../../components/application-ui/forms/input-groups/input_with_hidden_label";
import InputGroupsReact6 from "!!raw-loader!!../../../components/application-ui/forms/input-groups/input_with_inline_add_on";
import InputGroupsReact7 from "!!raw-loader!!../../../components/application-ui/forms/input-groups/input_with_inline_leading_add_on_and_trailing_dropdown";
import InputGroupsReact8 from "!!raw-loader!!../../../components/application-ui/forms/input-groups/input_with_inline_leading_and_trailing_add_ons";
import InputGroupsReact9 from "!!raw-loader!!../../../components/application-ui/forms/input-groups/input_with_inline_leading_dropdown";
import InputGroupsReact10 from "!!raw-loader!!../../../components/application-ui/forms/input-groups/input_with_inset_label";
import InputGroupsReact11 from "!!raw-loader!!../../../components/application-ui/forms/input-groups/input_with_keyboard_shortcut";
import InputGroupsReact12 from "!!raw-loader!!../../../components/application-ui/forms/input-groups/input_with_label";
import InputGroupsReact13 from "!!raw-loader!!../../../components/application-ui/forms/input-groups/input_with_label_and_help_text";
import InputGroupsReact14 from "!!raw-loader!!../../../components/application-ui/forms/input-groups/input_with_leading_icon";
import InputGroupsReact15 from "!!raw-loader!!../../../components/application-ui/forms/input-groups/input_with_leading_icon_and_trailing_button";
import InputGroupsReact16 from "!!raw-loader!!../../../components/application-ui/forms/input-groups/input_with_overlapping_label";
import InputGroupsReact17 from "!!raw-loader!!../../../components/application-ui/forms/input-groups/input_with_pill_shape";
import InputGroupsReact18 from "!!raw-loader!!../../../components/application-ui/forms/input-groups/input_with_trailing_icon";
import InputGroupsReact19 from "!!raw-loader!!../../../components/application-ui/forms/input-groups/input_with_validation_error";
import InputGroupsReact20 from "!!raw-loader!!../../../components/application-ui/forms/input-groups/inputs_with_inset_labels_and_shared_borders";
import InputGroupsReact21 from "!!raw-loader!!../../../components/application-ui/forms/input-groups/inputs_with_shared_borders";

// Second changes
import InputGroupsVUE1 from "!!raw-loader!!../../../vue/components/application-ui/forms/input-groups/input_with_add_on.vue";
import InputGroupsVUE2 from "!!raw-loader!!../../../vue/components/application-ui/forms/input-groups/input_with_corner_hint.vue";
import InputGroupsVUE3 from "!!raw-loader!!../../../vue/components/application-ui/forms/input-groups/input_with_disabled_state.vue";
import InputGroupsVUE4 from "!!raw-loader!!../../../vue/components/application-ui/forms/input-groups/input_with_gray_background_and_bottom_border.vue";
import InputGroupsVUE5 from "!!raw-loader!!../../../vue/components/application-ui/forms/input-groups/input_with_hidden_label.vue";
import InputGroupsVUE6 from "!!raw-loader!!../../../vue/components/application-ui/forms/input-groups/input_with_inline_add_on.vue";
import InputGroupsVUE7 from "!!raw-loader!!../../../vue/components/application-ui/forms/input-groups/input_with_inline_leading_add_on_and_trailing_dropdown.vue";
import InputGroupsVUE8 from "!!raw-loader!!../../../vue/components/application-ui/forms/input-groups/input_with_inline_leading_and_trailing_add_ons.vue";
import InputGroupsVUE9 from "!!raw-loader!!../../../vue/components/application-ui/forms/input-groups/input_with_inline_leading_dropdown.vue";
import InputGroupsVUE10 from "!!raw-loader!!../../../vue/components/application-ui/forms/input-groups/input_with_inset_label.vue";
import InputGroupsVUE11 from "!!raw-loader!!../../../vue/components/application-ui/forms/input-groups/input_with_keyboard_shortcut.vue";
import InputGroupsVUE12 from "!!raw-loader!!../../../vue/components/application-ui/forms/input-groups/input_with_label.vue";
import InputGroupsVUE13 from "!!raw-loader!!../../../vue/components/application-ui/forms/input-groups/input_with_label_and_help_text.vue";
import InputGroupsVUE14 from "!!raw-loader!!../../../vue/components/application-ui/forms/input-groups/input_with_leading_icon.vue";
import InputGroupsVUE15 from "!!raw-loader!!../../../vue/components/application-ui/forms/input-groups/input_with_leading_icon_and_trailing_button.vue";
import InputGroupsVUE16 from "!!raw-loader!!../../../vue/components/application-ui/forms/input-groups/input_with_overlapping_label.vue";
import InputGroupsVUE17 from "!!raw-loader!!../../../vue/components/application-ui/forms/input-groups/input_with_pill_shape.vue";
import InputGroupsVUE18 from "!!raw-loader!!../../../vue/components/application-ui/forms/input-groups/input_with_trailing_icon.vue";
import InputGroupsVUE19 from "!!raw-loader!!../../../vue/components/application-ui/forms/input-groups/input_with_validation_error.vue";
import InputGroupsVUE20 from "!!raw-loader!!../../../vue/components/application-ui/forms/input-groups/inputs_with_inset_labels_and_shared_borders.vue";
import InputGroupsVUE21 from "!!raw-loader!!../../../vue/components/application-ui/forms/input-groups/inputs_with_shared_borders.vue";

// Third changes
import InputGroupsHTML1 from "!!raw-loader!!../../../html/components/application-ui/forms/input-groups/input_with_add_on.html";
import InputGroupsHTML2 from "!!raw-loader!!../../../html/components/application-ui/forms/input-groups/input_with_corner_hint.html";
import InputGroupsHTML3 from "!!raw-loader!!../../../html/components/application-ui/forms/input-groups/input_with_disabled_state.html";
import InputGroupsHTML4 from "!!raw-loader!!../../../html/components/application-ui/forms/input-groups/input_with_gray_background_and_bottom_border.html";
import InputGroupsHTML5 from "!!raw-loader!!../../../html/components/application-ui/forms/input-groups/input_with_hidden_label.html";
import InputGroupsHTML6 from "!!raw-loader!!../../../html/components/application-ui/forms/input-groups/input_with_inline_add_on.html";
import InputGroupsHTML7 from "!!raw-loader!!../../../html/components/application-ui/forms/input-groups/input_with_inline_leading_add_on_and_trailing_dropdown.html";
import InputGroupsHTML8 from "!!raw-loader!!../../../html/components/application-ui/forms/input-groups/input_with_inline_leading_and_trailing_add_ons.html";
import InputGroupsHTML9 from "!!raw-loader!!../../../html/components/application-ui/forms/input-groups/input_with_inline_leading_dropdown.html";
import InputGroupsHTML10 from "!!raw-loader!!../../../html/components/application-ui/forms/input-groups/input_with_inset_label.html";
import InputGroupsHTML11 from "!!raw-loader!!../../../html/components/application-ui/forms/input-groups/input_with_keyboard_shortcut.html";
import InputGroupsHTML12 from "!!raw-loader!!../../../html/components/application-ui/forms/input-groups/input_with_label.html";
import InputGroupsHTML13 from "!!raw-loader!!../../../html/components/application-ui/forms/input-groups/input_with_label_and_help_text.html";
import InputGroupsHTML14 from "!!raw-loader!!../../../html/components/application-ui/forms/input-groups/input_with_leading_icon.html";
import InputGroupsHTML15 from "!!raw-loader!!../../../html/components/application-ui/forms/input-groups/input_with_leading_icon_and_trailing_button.html";
import InputGroupsHTML16 from "!!raw-loader!!../../../html/components/application-ui/forms/input-groups/input_with_overlapping_label.html";
import InputGroupsHTML17 from "!!raw-loader!!../../../html/components/application-ui/forms/input-groups/input_with_pill_shape.html";
import InputGroupsHTML18 from "!!raw-loader!!../../../html/components/application-ui/forms/input-groups/input_with_trailing_icon.html";
import InputGroupsHTML19 from "!!raw-loader!!../../../html/components/application-ui/forms/input-groups/input_with_validation_error.html";
import InputGroupsHTML20 from "!!raw-loader!!../../../html/components/application-ui/forms/input-groups/inputs_with_inset_labels_and_shared_borders.html";
import InputGroupsHTML21 from "!!raw-loader!!../../../html/components/application-ui/forms/input-groups/inputs_with_shared_borders.html";

const ComponentData = [
  {
    id: 1,
    component: InputGroups1,
    rawString_VUE: InputGroupsVUE1,
    rawString_React: InputGroupsReact1,
    rawString_HTML: InputGroupsHTML1,
    title: capitalizeString("input_with_add_on"),
  },
  {
    id: 2,
    component: InputGroups2,
    rawString_VUE: InputGroupsVUE2,
    rawString_React: InputGroupsReact2,
    rawString_HTML: InputGroupsHTML2,
    title: capitalizeString("input_with_corner_hint"),
  },
  {
    id: 3,
    component: InputGroups3,
    rawString_VUE: InputGroupsVUE3,
    rawString_React: InputGroupsReact3,
    rawString_HTML: InputGroupsHTML3,
    title: capitalizeString("input_with_disabled_state"),
  },
  {
    id: 4,
    component: InputGroups4,
    rawString_VUE: InputGroupsVUE4,
    rawString_React: InputGroupsReact4,
    rawString_HTML: InputGroupsHTML4,
    title: capitalizeString("input_with_gray_background_and_bottom_border"),
  },
  {
    id: 5,
    component: InputGroups5,
    rawString_VUE: InputGroupsVUE5,
    rawString_React: InputGroupsReact5,
    rawString_HTML: InputGroupsHTML5,
    title: capitalizeString("input_with_hidden_label"),
  },
  {
    id: 6,
    component: InputGroups6,
    rawString_VUE: InputGroupsVUE6,
    rawString_React: InputGroupsReact6,
    rawString_HTML: InputGroupsHTML6,
    title: capitalizeString("input_with_inline_add_on"),
  },
  {
    id: 7,
    component: InputGroups7,
    rawString_VUE: InputGroupsVUE7,
    rawString_React: InputGroupsReact7,
    rawString_HTML: InputGroupsHTML7,
    title: capitalizeString(
      "input_with_inline_leading_add_on_and_trailing_dropdown"
    ),
  },
  {
    id: 8,
    component: InputGroups8,
    rawString_VUE: InputGroupsVUE8,
    rawString_React: InputGroupsReact8,
    rawString_HTML: InputGroupsHTML8,
    title: capitalizeString("input_with_inline_leading_and_trailing_add_ons"),
  },
  {
    id: 9,
    component: InputGroups9,
    rawString_VUE: InputGroupsVUE9,
    rawString_React: InputGroupsReact9,
    rawString_HTML: InputGroupsHTML9,
    title: capitalizeString("input_with_inline_leading_dropdown"),
  },
  {
    id: 10,
    component: InputGroups10,
    rawString_VUE: InputGroupsVUE10, // You can add VUE import here if needed
    rawString_React: InputGroupsReact10,
    rawString_VUE: InputGroupsHTML10, // You can add HTML import here if needed
    title: "Input With Inset Label",
  },
  {
    id: 11,
    component: InputGroups11,
    rawString_VUE: InputGroupsVUE11, // You can add VUE import here if needed
    rawString_React: InputGroupsReact11,
    rawString_VUE: InputGroupsHTML11, // You can add HTML import here if needed
    title: "Input With Keyboard Shortcut",
  },
  {
    id: 12,
    component: InputGroups12,
    rawString_VUE: InputGroupsVUE12, // You can add VUE import here if needed
    rawString_React: InputGroupsReact12,
    rawString_VUE: InputGroupsHTML12, // You can add HTML import here if needed
    title: "Input With Label",
  },
  {
    id: 13,
    component: InputGroups13,
    rawString_VUE: InputGroupsVUE13, // You can add VUE import here if needed
    rawString_React: InputGroupsReact13,
    rawString_VUE: InputGroupsHTML13, // You can add HTML import here if needed
    title: "Input With Label and Help Text",
  },
  {
    id: 14,
    component: InputGroups14,
    rawString_VUE: InputGroupsVUE14, // You can add VUE import here if needed
    rawString_React: InputGroupsReact14,
    rawString_VUE: InputGroupsHTML14, // You can add HTML import here if needed
    title: "Input With Leading Icon",
  },
  {
    id: 15,
    component: InputGroups15,
    rawString_VUE: InputGroupsVUE15, // You can add VUE import here if needed
    rawString_React: InputGroupsReact15,
    rawString_VUE: InputGroupsHTML15, // You can add HTML import here if needed
    title: "Input With Leading Icon and Trailing Button",
  },
  {
    id: 16,
    component: InputGroups16,
    rawString_VUE: InputGroupsVUE16, // You can add VUE import here if needed
    rawString_React: InputGroupsReact16,
    rawString_VUE: InputGroupsHTML16, // You can add HTML import here if needed
    title: "Input With Overlapping Label",
  },
  {
    id: 17,
    component: InputGroups17,
    rawString_VUE: InputGroupsVUE17, // You can add VUE import here if needed
    rawString_React: InputGroupsReact17,
    rawString_VUE: InputGroupsHTML17, // You can add HTML import here if needed
    title: "Input With Pill Shape",
  },
  {
    id: 18,
    component: InputGroups18,
    rawString_VUE: InputGroupsVUE18, // You can add VUE import here if needed
    rawString_React: InputGroupsReact18,
    rawString_VUE: InputGroupsHTML18, // You can add HTML import here if needed
    title: "Input With Trailing Icon",
  },
  {
    id: 19,
    component: InputGroups19,
    rawString_VUE: InputGroupsVUE19, // You can add VUE import here if needed
    rawString_React: InputGroupsReact19,
    rawString_HTML: InputGroupsReact19, // You can add HTML import here if needed
    title: "Input With Validation Error",
  },
  {
    id: 20,
    component: InputGroups20,
    rawString_VUE: InputGroupsVUE20, // You can add VUE import here if needed
    rawString_React: InputGroupsReact20,
    rawString_VUE: InputGroupsHTML20, // You can add HTML import here if needed
    title: "Inputs With Inset Labels and Shared Borders",
  },
  {
    id: 21,
    component: InputGroups21,
    rawString_VUE: InputGroupsVUE21, // You can add VUE import here if needed
    rawString_React: InputGroupsReact21,
    rawString_VUE: InputGroupsHTML21, // You can add HTML import here if needed
    title: "Inputs With Shared Borders",
  },
];

// Additional changes or modifications can be made as per your requirements.

const InputGroups = () => {
  return (
    <>
      <BlockBreadCrumb title={"Checkbox "} />
      {ComponentData.map((obj) => {
        return (
          <PreviewCodeSection
            key={obj?.id}
            Component={obj?.component}
            rawString_VUE={obj?.rawString_VUE}
            rawString_React={obj?.rawString_React}
            rawString_HTML={obj?.rawString_HTML}
            title={obj?.title}
            height={"25vh"}
            classList={"flex justify-center  py-16 px-8  "}
          />
        );
      })}
    </>
  );
};

export default InputGroups;
