import {DayLayout} from "@/components/day-layout";
import {DayForm} from "@/components/day-form";
import {content} from "./content";

const {title, description, questions} = content[5];

export default function Day5() {
    return (
        <DayLayout description={description} title={title} image="/images/day-5.jpg">
            <DayForm day={5} questions={questions} />
        </DayLayout>
    );
}
