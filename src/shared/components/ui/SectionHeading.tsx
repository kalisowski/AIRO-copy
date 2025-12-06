export default function SectionHeading({ heading }: { heading: string }) {
  return (
    <div className="text-white-bright font-fira flex items-center text-2xl font-bold">
      {heading}
    </div>
  );
}
