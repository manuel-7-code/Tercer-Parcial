import { SectionBadge } from "../atoms/SectionBadge";

export function SectionHeader({title, count}){
    return(
        <div className="flex items-center justify-between mb-3">
            <h2 className="text-zinc-200 font-bold text-base">
                {title}
            </h2>
            <SectionBadge count={count}/>
        </div>
    );
}