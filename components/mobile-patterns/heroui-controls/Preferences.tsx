// Preferences — a mobile preferences panel from HeroUI v3 (Apache-2.0) controls:
// switch, slider, progress bar and a segmented toggle group.
import { Label, ProgressBar, Slider, Switch, ToggleButton, ToggleButtonGroup } from "@heroui/react"

export function Preferences() {
  return (
    <div className="flex w-full flex-col gap-6">
      <ToggleButtonGroup aria-label="Daily goal" defaultSelectedKeys={["regular"]} selectionMode="single" className="w-full">
        <ToggleButton id="casual" className="flex-1">5 min</ToggleButton>
        <ToggleButton id="regular" className="flex-1">10 min</ToggleButton>
        <ToggleButton id="serious" className="flex-1">20 min</ToggleButton>
      </ToggleButtonGroup>
      <Switch defaultSelected>
        <Switch.Content>
          <Switch.Control><Switch.Thumb /></Switch.Control>
          Practice reminders
        </Switch.Content>
      </Switch>
      <Switch>
        <Switch.Content>
          <Switch.Control><Switch.Thumb /></Switch.Control>
          Listening exercises
        </Switch.Content>
      </Switch>
      <Slider defaultValue={60}>
        <Label>Speech speed</Label>
        <Slider.Output />
        <Slider.Track><Slider.Fill /><Slider.Thumb /></Slider.Track>
      </Slider>
      <ProgressBar value={64}>
        <Label>Weekly goal</Label>
        <ProgressBar.Output />
        <ProgressBar.Track><ProgressBar.Fill /></ProgressBar.Track>
      </ProgressBar>
    </div>
  )
}
