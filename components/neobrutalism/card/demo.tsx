import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./card";
import { Button } from "../button/button";

export default function Demo() {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Spanish · Unit 2</CardTitle>
        <CardDescription>Ordering food, 12 lessons</CardDescription>
      </CardHeader>
      <CardContent>
        <p>You are 3 lessons away from finishing this unit.</p>
      </CardContent>
      <CardFooter>
        <Button className="w-full">Continue</Button>
      </CardFooter>
    </Card>
  );
}
