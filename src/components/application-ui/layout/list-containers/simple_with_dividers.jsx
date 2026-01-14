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
        <li key={item.id} className=" px-6 py-4 border-b   ">
          {/* Your content */}
          <div className="diagonal-lines "></div>
        </li>
      ))}
    </ul>
  )
}
