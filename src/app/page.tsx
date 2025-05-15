import Link from "next/link";

export default function Home() {
  const menuItems = [
    { href: "/new", label: "New note" },
    { href: "/saveList", label: "Save Notes" },
    { href: "/", label: "Quit" },
  ];

  return (
    <div>
      <div className="flex justify-center items-center h-screen w-screen">
        <div
          className="border-2 border-gray-500 w-1/2 h-1/2 rounded-lg flex flex-col 
         items-center p-4"
        >
          <div className="text-5xl mt-4 h-[20%] w-full text-center">Menu</div>
          <ul
            className="flex flex-col gap-y-6 items-center justify-center w-full
          h-[80%]"
          >
            {menuItems.map(({ href, label }) => (
              <li key={href} className="text-4xl">
                <Link href={href}>{label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
