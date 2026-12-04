import {Title} from "../atoms/Title";
import { Subtitle } from "../atoms/Subtitle";

export function Info({title, details}){
    return(
        <div className="flex flex-col flex-1 min-w-0">
            <Title>{title}</Title>
            <Subtitle>{details}</Subtitle>
        </div>
    );
}