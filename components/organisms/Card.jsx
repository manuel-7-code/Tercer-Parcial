import { Image } from "../atoms/Image";
import { Info } from "../molecules/Info";
import {ChevronIcon} from "../atoms/ChevronIcon";

export function Card({ exercise, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect?.(exercise)}
      className="w-full flex items-center gap-4 bg-[#262629] hover:bg-[#2f2f33] transition-colors p-3 rounded-xl text-left cursor-pointer"
    >
      <Image src={exercise.image} alt={exercise.title} />
      <Info title={exercise.title} details={exercise.details} />
      <ChevronIcon />
    </button>
  );
}