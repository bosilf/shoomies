export default function Loading() {
  return (
    <main className="bg-[url(/tree-2.png)] min-h-screen bg-cover bg-repeat-y relative p-6 flex-1 pb-16">
      <ul className="flex flex-col gap-6">
        {Array.from({ length: 5 }).map((_, index) => (
          <li
            className="relative h-full w-full odd:rotate-2 even:-rotate-1 origin-top-center"
            key={index}
          >
            <div
              className={`${index % 2 === 0 ? "bg-radial from-red-400 from-40% to-fuchsia-700 mx-[48%]" : "mx-[47.5%] bg-radial from-green-400 from-40% to-green-800"}  drop-shadow-sm/50 absolute inset-x-0 top-2 aspect-square rounded-full z-40`}
            ></div>
            <div className="animate-pulse bg-white/10 rounded-lg drop-shadow-md/50 relative h-full w-full">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 border-4 border-t-transparent border-white rounded-full animate-spin"></div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );  
}