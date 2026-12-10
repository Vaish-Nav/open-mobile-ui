import { LessonPath } from "./LessonPath"

export default function Demo() {
  return (
    <div className="w-full">
      <div className="font-pop mb-4 rounded-2xl border-b-4 border-pop-green-dark bg-pop-green p-4 text-white">
        <p className="text-xs font-extrabold uppercase opacity-80">Section 1, Unit 2</p>
        <p className="text-lg font-extrabold">Order food and drinks</p>
      </div>
      <LessonPath
        nodes={[
          { id: "1", state: "done" },
          { id: "2", state: "done" },
          { id: "3", state: "current" },
          { id: "4", state: "locked" },
          { id: "5", state: "locked" },
          { id: "6", state: "locked", kind: "crown" },
        ]}
      />
    </div>
  )
}
