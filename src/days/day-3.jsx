import { DayLayout } from "@/components/day-layout";
import { DayForm } from "@/components/day-form";
import { content } from "./content";

const { title, questions } = content[3];

export default function Day3() {
  return (
    <DayLayout title={title} image="/images/day-3.jpg">
      <DayForm day={3} questions={questions} />
    </DayLayout>
  );
}
