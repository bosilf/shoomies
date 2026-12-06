export default function MenuHoles() {
  return (
    <div className="relative w-full h-full row-start-2">
      <div className="absolute overflow-hidden rounded-tl-xs bg-transparent h-full w-full grid border-r border-dashed border-stone-500 grid-rows-[8fr_1fr_3fr_1fr_9fr_1fr_3fr_1fr_8fr]">
        <div className="bg-white" />
        <div className="bg-white aspect-square mask-[radial-gradient(circle_closest-side_at_center,transparent_50%,black_54%)]" />
        <div className="bg-white" />
        <div className="bg-white aspect-square mask-[radial-gradient(circle_closest-side_at_center,transparent_50%,black_54%)]" />
        <div className="bg-white" />
        <div className="bg-white aspect-square mask-[radial-gradient(circle_closest-side_at_center,transparent_50%,black_54%)]" />
        <div className="bg-white" />
        <div className="bg-white aspect-square mask-[radial-gradient(circle_closest-side_at_center,transparent_50%,black_54%)]" />
        <div className="bg-white" />
      </div>
    </div>
  );
}
