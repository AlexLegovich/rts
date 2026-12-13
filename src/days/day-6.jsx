import {DayLayout} from "@/components/day-layout";
import {DayForm} from "@/components/day-form";
import {content} from "./content";

const {title, description, questions} = content[6];

export default function Day6() {
    return (
        <DayLayout description={description} title={title} image="/images/day-6.jpg">
            <DayForm day={6} questions={questions} />
        </DayLayout>
    );
}
