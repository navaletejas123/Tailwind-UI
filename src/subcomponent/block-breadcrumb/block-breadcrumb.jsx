import React, { useEffect, useState } from "react";
import { Breadcrumb } from "flowbite-react";
import { HomeIcon } from "@heroicons/react/outline/";
import { capitalizeString } from "../../common/StringOpration/capitalizeString";

const BlockBreadCrumb = ({ title, description }) => {
  const [path, setPath] = useState([]);

  const handleSetPath = (pathUrl) => {
    setPath(pathUrl);
  };

  useEffect(() => {
    let pathUrl = window?.location.pathname.split("/");
    console.log("pathUrl => ", pathUrl);
    handleSetPath(pathUrl);
  }, []);

  return (
    <div className="px-28 mb-6 flex flex-col gap-3 pt-6 max-w-screen-2xl mx-auto">
      <Breadcrumb>
        {path.length > 0 &&
          path.map((val, idx) => {
            console.log(idx);
            if (val) {
              return (
                <Breadcrumb.Item icon={idx === 1 ? HomeIcon : ""}>
                  {" "}
                  {capitalizeString(val)}
                </Breadcrumb.Item>
              );
            }
            return "";
          })}
      </Breadcrumb>
      <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">
        React {title}
      </h1>

      <hr className="dark:border-gray-800 border-gray-100 mt-4" />
    </div>
  );
};

export default BlockBreadCrumb;
