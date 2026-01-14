const items = [
  { id: 1 },
  { id: 2 },
  { id: 3 },
  // More items...
];

export default function Example() {
  return (
    <div className=" overflow-hidden   rounded-md bg-white shadow">
      <ul role="list" className="">
        {items.map((item) => (
          <li key={item.id} className=" px-6 py-2 border-b   ">
            <div className="diagonal-lines   "></div>
          </li>
        ))}
      </ul>
    </div>
  );
}
