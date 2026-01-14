const items = [
  { id: 1 },
  { id: 2 },
  { id: 3 },
  // More items...
]

export default function Example() {
  return (
    <ul role="list" className="space-y-3">
      {items.map((item) => (
        <li key={item.id} className="overflow-hidden rounded-md bg-white  px-6 py-2 border-b  shadow">
          {/* Your content */}
          <div className="diagonal-lines   "></div>
        </li>
      ))}
    </ul>
  )
}
