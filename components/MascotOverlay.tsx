export default function MascotOverlay({ src }: { src: string }) {
  return (
    <div className="pointer-events-none absolute inset-0">
      <img
        src={src}
        alt=""
        draggable={false}
        className="h-full w-full"
      />
    </div>
  );
}
