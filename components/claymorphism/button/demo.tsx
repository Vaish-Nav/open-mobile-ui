import { Button, IconButton } from "./Button";
import { Icon } from "../_shared/pouf/Icon";

export default function Demo() {
  return (
    <div className="flex w-full flex-col gap-4">
      <Button tone="pink" size="lg" block>Start lesson</Button>
      <Button tone="mint" block>Practice again</Button>
      <Button tone="yellow" variant="quiet" block>Maybe later</Button>
      <div className="flex gap-3">
        <IconButton icon={<Icon name="heart" />} label="Like" tone="pink" />
        <IconButton icon={<Icon name="comment" />} label="Comment" tone="blue" />
        <IconButton icon={<Icon name="play" />} label="Play" tone="mint" />
      </div>
    </div>
  );
}
