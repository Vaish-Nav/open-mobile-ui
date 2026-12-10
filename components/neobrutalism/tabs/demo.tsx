import { Tabs, TabsContent, TabsList, TabsTrigger } from "./tabs";

export default function Demo() {
  return (
    <Tabs defaultValue="learn" className="w-full">
      <TabsList className="w-full">
        <TabsTrigger value="learn">Learn</TabsTrigger>
        <TabsTrigger value="practice">Practice</TabsTrigger>
        <TabsTrigger value="league">League</TabsTrigger>
      </TabsList>
      <TabsContent value="learn" className="pt-4">Pick up where you left off: Unit 2, lesson 4.</TabsContent>
      <TabsContent value="practice" className="pt-4">Review 14 words you got wrong this week.</TabsContent>
      <TabsContent value="league" className="pt-4">You are 3rd in the Gold league.</TabsContent>
    </Tabs>
  );
}
