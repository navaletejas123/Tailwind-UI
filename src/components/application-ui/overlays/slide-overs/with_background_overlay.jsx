import { Fragment, useState } from "react";
import { Dialog, Transition } from "@headlessui/react";
import { ArchiveIcon, XIcon } from "@heroicons/react/outline";

export default function Example() {
  const [open, setOpen] = useState(true);
  const handleClose = () => {
    setOpen(false);
    setTimeout(() => {
      setOpen(true);
    }, 1000);
  };

  return (
    <Transition.Root show={open} as={Fragment}>
      {/* Change Blow Line to <Dialog as="div" className="relative z-10" onClose={setOpen}> */}
      <div as="div" className="relative z-10" onClose={setOpen}>
        <Transition.Child
          as={Fragment}
          enter="ease-in-out duration-500"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in-out duration-500"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          {/* Add position fixed  */}
          <div className=" inset-0 bg-gray-500 bg-opacity-75 transition-opacity" />
        </Transition.Child>
        {/* Add position fixed  */}
        <div className=" inset-0 overflow-hidden">
          {/* Add position absolute  and remove style */}
          <div
            className=" inset-0 overflow-hidden"
            style={{ display: "flex", justifyContent: "flex-end" }}
          >
            {/* Add position fixed  */}
            <div className="pointer-events-none  inset-y-0 right-0 flex max-w-full pl-10">
              <Transition.Child
                as={Fragment}
                enter="transform transition ease-in-out duration-500 sm:duration-700"
                enterFrom="translate-x-full"
                enterTo="translate-x-0"
                leave="transform transition ease-in-out duration-500 sm:duration-700"
                leaveFrom="translate-x-0"
                leaveTo="translate-x-full"
              >
                {/* Change Blow Line to <Dialog.Panel className="pointer-events-auto w-screen max-w-md"> */}
                <div className="pointer-events-auto w-screen max-w-md">
                  <div className="flex h-full flex-col overflow-y-scroll bg-white py-6 shadow-xl">
                    <div className="px-4 sm:px-6">
                      <div className="flex items-start justify-between">
                        {/* <Dialog.Title className="text-base font-semibold leading-6 text-gray-900"> */}
                        <div className="text-base font-semibold leading-6 text-gray-900">
                          Panel title
                        </div>
                        <div className="ml-3 flex h-7 items-center">
                          <button
                            type="button"
                            className="rounded-md bg-white text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                            onClick={() => handleClose()}
                          >
                            <span className="sr-only">Close panel</span>
                            <ArchiveIcon
                              className="h-6 w-6"
                              aria-hidden="true"
                            />
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className="relative mt-6 flex-1 px-4 sm:px-6">
                      {/* Your content */}
                      <div className="h-[46vh] diagonal-lines rounded-xl "></div>
                    </div>
                  </div>
                </div>
              </Transition.Child>
            </div>
          </div>
        </div>
      </div>
    </Transition.Root>
  );
}
