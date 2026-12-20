import {DayLayout} from "@/components/day-layout";
import {DayForm} from "@/components/day-form";
import {content} from "./content";

const {title, description, questions} = content[7];

export default function Day7() {
    return (
        <DayLayout description={description} title={title} image="/images/day-7.jpg">
            <DayForm day={7} questions={questions} />
        </DayLayout>
    );
}
