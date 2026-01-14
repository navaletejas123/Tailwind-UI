import React from "react";
import { Route, Routes } from "react-router-dom";
import ActionPanels from "../../subContainerApplicationUI/Forms/action-panels/action-panels";
import Checkboxes from "../../subContainerApplicationUI/Forms/checkboxes/checkboxes";
import Comboboxes from "../../subContainerApplicationUI/Forms/comboboxes/comboboxes";
import FormLayouts from "../../subContainerApplicationUI/Forms/form-layouts/form-layouts";
import InputGroups from "../../subContainerApplicationUI/Forms/input-groups/input-groups";
import SelectMenus from "../../subContainerApplicationUI/Forms/select-menus/select-menus";
import SignInForms from "../../subContainerApplicationUI/Forms/sign-in-forms/sign-in-forms";
import TextAreas from "../../subContainerApplicationUI/Forms/textareas/textareas";
import Toggles from "../../subContainerApplicationUI/Forms/toggles/toggles";
import RadioGroups from "../../subContainerApplicationUI/Forms/radio-groups/radio-groups";
import Avatars from "../../subContainerApplicationUI/Elements/avatars/avatars";
import Badges from "../../subContainerApplicationUI/Elements/badges/badges";
import ButtonGroups from "../../subContainerApplicationUI/Elements/button-groups/button-groups";
import Buttons from "../../subContainerApplicationUI/Elements/buttons/buttons";
import Dropdowns from "../../subContainerApplicationUI/Elements/dropdowns/dropdowns";
import Containers from "../../subContainerApplicationUI/Layout/containers/containers";
import Dividers from "../../subContainerApplicationUI/Layout/dividers/dividers";
import ListContainers from "../../subContainerApplicationUI/Layout/list-containers/list-containers";
import MediaObjects from "../../subContainerApplicationUI/Layout/media-objects/media-objects";
import Panels from "../../subContainerApplicationUI/Layout/panels/panels";
import DetailScreens from "../../subContainerApplicationUI/page-examples/detail-screens/detail-screens";
import HomeScreens from "../../subContainerApplicationUI/page-examples/home-screens/home-screens";
import SettingsScreens from "../../subContainerApplicationUI/page-examples/settings-screens/settings-screens";

const ApplicationUIRoutes = () => {
  return (
    <Routes>
      {/* ============================ Forms ================== */}
      <Route path="/forms/action-panels" element={<ActionPanels />} />
      <Route path="/forms/checkboxes" element={<Checkboxes />} />
      <Route path="/forms/comboboxes" element={<Comboboxes />} />
      <Route path="/forms/form-layouts" element={<FormLayouts />} />
      <Route path="/forms/input-groups" element={<InputGroups />} />
      <Route path="/forms/select-menus" element={<SelectMenus />} />
      <Route path="/forms/sign-in-forms" element={<SignInForms />} />
      <Route path="/forms/textareas" element={<TextAreas />} />
      <Route path="/forms/toggles" element={<Toggles />} />
      <Route path="/forms/radio-groups" element={<RadioGroups />} />
      {/* ============================ Forms ================== */}

      {/* ============================ Elements ================== */}
      <Route path="/elements/avatars" element={<Avatars />} />
      <Route path="/elements/badges" element={<Badges />} />
      <Route path="/elements/button-groups" element={<ButtonGroups />} />
      <Route path="/elements/buttons" element={<Buttons />} />
      <Route path="/elements/dropdowns" element={<Dropdowns />} />
      {/* ============================ Elements ================== */}

      {/* ============================ Layouts ================== */}
      <Route path="/layout/containers" element={<Containers />} />
      <Route path="/layout/dividers" element={<Dividers />} />
      <Route path="/layout/list-containers" element={<ListContainers />} />
      <Route path="/layout/media-objects" element={<MediaObjects />} />
      <Route path="/layout/panels" element={<Panels />} />
      {/* ============================ Layouts ================== */}

      {/* ============================ Page Example ================== */}
      <Route path="/page-examples/detail-screens" element={<DetailScreens />} />
      <Route path="/page-examples/home-screens" element={<HomeScreens />} />
      <Route
        path="/page-examples/settings-screens"
        element={<SettingsScreens />}
      />

      {/* ============================ Page Example ================== */}
    </Routes>
  );
};

export default ApplicationUIRoutes;
