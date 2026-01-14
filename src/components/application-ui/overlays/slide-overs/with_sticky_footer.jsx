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
      {/* Change Blow Line to  <Dialog as="div" className="relative z-10" onClose={setOpen}> */}
      <div as="div" className="relative z-10" onClose={setOpen}>
        {/* Add position fixed  */}
        <div className=" inset-0" />
        {/* Add position fixed  */}
        <div className=" inset-0 overflow-hidden">
          {/* Add position absolute  */}
          <div className=" inset-0 overflow-hidden">
            {/* Add position absolute  and remove style */}
            <div
              className="pointer-events-none  inset-y-0 right-0 flex max-w-full pl-10"
              style={{ display: "flex", justifyContent: "flex-end" }}
            >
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
                  <div className="flex h-full flex-col divide-y divide-gray-200 bg-white shadow-xl">
                    <div className="flex min-h-0 flex-1 flex-col overflow-y-scroll py-6">
                      <div className="px-4 sm:px-6">
                        <div className="flex items-start justify-between">
                          {/*Change Blow Line to <Dialog.Title className="text-base font-semibold leading-6 text-gray-900"> */}
                          <div className="text-base font-semibold leading-6 text-gray-900">
                            Panel title
                          </div>
                          <div className="ml-3 flex h-7 items-center">
                            <button
                              type="button"
                              className="rounded-md bg-white text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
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
                    <div className="flex flex-shrink-0 justify-end px-4 py-4">
                      <button
                        type="button"
                        className="rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:ring-gray-400"
                        onClick={() => handleClose()}
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="ml-4 inline-flex justify-center rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                      >
                        Save
                      </button>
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
