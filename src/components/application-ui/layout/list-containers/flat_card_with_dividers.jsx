const items = [
  { id: 1 },
  { id: 2 },
  { id: 3 },
  // More items...
]

export default function Example() {
  return (
    <div className="overflow-hidden rounded-md border border-gray-300 bg-white">
      <ul role="list" className="divide-y divide-gray-300">
        {items.map((item) => (
          <li key={item.id} className=" px-6 py-2 border-b  ">
            {/* Your content */}
            <div className="diagonal-lines   "></div>
          </li>
        ))}
      </ul>
    </div>
  )
}
