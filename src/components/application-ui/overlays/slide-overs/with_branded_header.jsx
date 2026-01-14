import { Fragment, useState } from 'react'
import { Dialog, Transition } from '@headlessui/react'
import { ArchiveIcon, XIcon } from '@heroicons/react/outline'

export default function Example() {
  const [open, setOpen] = useState(true)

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
          <div className=" inset-0 overflow-hidden" style={{ display: "flex", justifyContent: "flex-end" }}>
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
                  <div className="flex h-full flex-col overflow-y-scroll bg-white shadow-xl">
                    <div className="bg-indigo-700 px-4 py-6 sm:px-6">
                      <div className="flex items-center justify-between">
                        {/* Change Blow Line to <Dialog.Title className="text-base font-semibold leading-6 text-white"> */}
                        <div className="text-base font-semibold leading-6 text-white">
                          Panel title
                        </div>
                        <div className="ml-3 flex h-7 items-center">
                          <button
                            type="button"
                            className="rounded-md bg-indigo-700 text-indigo-200 hover:text-white focus:outline-none focus:ring-2 focus:ring-white"
                            onClick={() => handleClose()}
                          >
                            <span className="sr-only">Close panel</span>
                             <ArchiveIcon className="h-6 w-6" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                      <div className="mt-1">
                        <p className="text-sm text-indigo-300">
                          Lorem, ipsum dolor sit amet consectetur adipisicing elit aliquam ad hic recusandae soluta.
                        </p>
                      </div>
                    </div>
                    <div className="relative flex-1 px-4 py-6 sm:px-6">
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
  )
}
