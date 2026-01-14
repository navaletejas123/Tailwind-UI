const items = [
  { id: 1 },
  { id: 2 },
  { id: 3 },
  // More items...
]

export default function Example() {
  return (
    <ul role="list" className="divide-y divide-gray-200">
      {items.map((item) => (
        <li key={item.id} className=" px-6 py-2 border-b   sm:px-0">
          {/* Your content */}
          <div className="diagonal-lines   "></div>
        </li>
      ))}
    </ul>
  )
}
