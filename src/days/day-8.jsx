import {DayLayout} from "@/components/day-layout";
import {DayForm} from "@/components/day-form";
import {content} from "./content";

const {title, description, questions} = content[8];

export default function Day8() {
    return (
        <DayLayout description={description} title={title} image="/images/day-8.jpg">
            <DayForm day={8} questions={questions} />
        </DayLayout>
    );
}
