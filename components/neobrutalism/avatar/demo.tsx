import { Avatar, AvatarFallback, AvatarGroup } from "./avatar";

export default function Demo() {
  return (
    <AvatarGroup>
      {["AK", "MS", "RV", "JP"].map((n) => (
        <Avatar key={n}><AvatarFallback>{n}</AvatarFallback></Avatar>
      ))}
    </AvatarGroup>
  );
}
