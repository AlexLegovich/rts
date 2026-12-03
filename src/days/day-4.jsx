import { DayLayout } from "@/components/day-layout";
import { DayForm } from "@/components/day-form";
import { content } from "./content";

const { title, questions } = content[4];

export default function Day4() {
  return (
    <DayLayout title={title} image="/images/day-4.jpg">
      <DayForm day={4} questions={questions} />
    </DayLayout>
  );
}
