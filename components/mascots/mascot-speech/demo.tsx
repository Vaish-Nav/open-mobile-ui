import { MascotSpeech } from "./MascotSpeech"
import { KawaiiMascot } from "../kawaii-mascot/KawaiiMascot"

export default function Demo() {
  return (
    <div className="flex w-full flex-col gap-6">
      <MascotSpeech mascot={<KawaiiMascot character="cat" mood="excited" size={96} />} text="Hi! Ready for today's 5-minute lesson?" />
      <MascotSpeech side="right" mascot={<KawaiiMascot character="ghost" mood="blissful" size={80} color="#E0E4E8" />} text="Let's keep your streak going!" />
    </div>
  )
}
