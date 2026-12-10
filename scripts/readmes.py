"""Generates README.md for every component folder, plus THIRD_PARTY_NOTICES.md.
Run from the repo root: python3 scripts/readmes.py"""
import os, re, json

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
C = os.path.join(ROOT, "components")
REPO = "https://github.com/Vaish-Nav/open-mobile-ui"

SOURCES = {
    "magicui": ("Magic UI", "https://github.com/magicuidesign/magicui", "MIT", "Magic UI"),
    "motion-primitives": ("Motion Primitives", "https://github.com/ibelick/motion-primitives", "MIT", "ibelick"),
    "neobrutalism": ("neobrutalism-components", "https://github.com/ekmas/neobrutalism-components", "MIT", "Samuel Breznjak"),
    "pouf": ("1st-Pouf", "https://github.com/moji2002/1st-pouf", "MIT", "Mojtaba Beheshti"),
    "lgcl": ("Liquid Glass Component Library", "https://github.com/ObaidQatan/liquid-glass-component-library", "MIT", "ObekasApps"),
    "lgwebgl": ("Liquid Glass UI (WebGL)", "https://github.com/bilalgursen/liquid-glass", "MIT", "Bilal Abdullah Gürşen"),
    "original": ("Open Mobile UI (original)", REPO, "MIT", "Vaish-Nav"),
}
MAGIC = {"number-ticker", "blur-fade", "shimmer-button", "animated-list", "animated-circular-progress-bar",
         "pulsating-button", "ripple-button", "marquee", "sparkles-text"}

CATS = {
    "liquid-glass": "Liquid Glass", "playful-pop": "Playful Pop", "animations": "Motion & Animations",
    "mobile-patterns": "Mobile Patterns", "neobrutalism": "Neobrutalism", "claymorphism": "Claymorphism", "mascots": "Mascots",
}
EXTRA = {  # notes for folders built on top of npm packages
    "bottom-sheet": "Built on [Vaul](https://github.com/emilkowalski/vaul) (MIT).",
    "toast": "Built on [Sonner](https://github.com/emilkowalski/sonner) (MIT).",
    "konsta-ios-settings": "Built on [Konsta UI](https://github.com/konstaui/konsta) (MIT). Add `@import \"konsta/react/theme.css\";` to your Tailwind CSS.",
    "konsta-material-list": "Built on [Konsta UI](https://github.com/konstaui/konsta) (MIT). Reuses `../konsta-ios-settings/SettingsScreen` with `theme=\"material\"`.",
    "konsta-tabbar": "Built on [Konsta UI](https://github.com/konstaui/konsta) (MIT). Add `@import \"konsta/react/theme.css\";` to your Tailwind CSS.",
    "heroui-plan-card": "Built on [HeroUI v3](https://github.com/heroui-inc/heroui) (Apache-2.0). Add `@import \"@heroui/styles\";` to your Tailwind CSS.",
    "heroui-controls": "Built on [HeroUI v3](https://github.com/heroui-inc/heroui) (Apache-2.0). Add `@import \"@heroui/styles\";` to your Tailwind CSS.",
    "kawaii-mascot": "Characters from [react-kawaii](https://github.com/elizabetdev/react-kawaii) (MIT).",
    "mascot-speech": "Uses the `kawaii-mascot` component for the character in the demo.",
    "rive-rating": "Plays `rating.riv` from the [rive-react](https://github.com/rive-app/rive-react) examples (MIT). Make your own `.riv` in the Rive editor or with the Rive CLI.",
    "rive-avatar": "Plays `avatars.riv` from the [rive-react](https://github.com/rive-app/rive-react) examples (MIT).",
    "chunky-button": "Variant pattern adapted from [sanidhyy/duolingo-clone](https://github.com/sanidhyy/duolingo-clone) (MIT), rewritten with motion and our own palette.",
}


def source_of(cat, cid):
    if cat == "animations":
        return "magicui" if cid in MAGIC else "motion-primitives"
    if cat == "neobrutalism":
        return "neobrutalism"
    if cat == "claymorphism":
        return "pouf"
    if cat == "liquid-glass":
        return "lgwebgl" if cid.startswith("webgl-") else "lgcl"
    return "original"


def packages(folder):
    pk = set()
    for f in os.listdir(folder):
        if f.endswith((".ts", ".tsx")) and f != "demo.tsx":
            for m in re.finditer(r"""from\s+['"]([^'".][^'"]*)['"]""", open(os.path.join(folder, f)).read()):
                s = m.group(1)
                if s.startswith("@/"):
                    continue
                parts = s.split("/")
                pk.add("/".join(parts[:2]) if s.startswith("@") else parts[0])
    pk -= {"react", "react-dom"}
    return sorted(pk)


def summary(folder):
    for f in sorted(os.listdir(folder)):
        if f.endswith(".tsx") and f != "demo.tsx":
            lines = open(os.path.join(folder, f)).read().split("\n")
            out = []
            for l in lines:
                if l.startswith("//") and not out and "use client" in l:
                    continue
                if l.startswith("//"):
                    out.append(l[2:].strip())
                elif out or not l.strip() or l.startswith(("'use client'", '"use client"')):
                    if out:
                        break
                else:
                    break
            if out:
                return " ".join(out)
    return None


def usage(folder):
    d = os.path.join(folder, "demo.tsx")
    return open(d).read().strip() if os.path.exists(d) else ""


notices = {}
count = 0
for cat in CATS:
    for cid in sorted(os.listdir(os.path.join(C, cat))):
        folder = os.path.join(C, cat, cid)
        if cid.startswith("_") or not os.path.isdir(folder):
            continue
        src = source_of(cat, cid)
        name, url, lic, author = SOURCES[src]
        notices.setdefault(src, []).append(f"{cat}/{cid}")
        title = cid.replace("-", " ").title().replace("Webgl", "WebGL").replace("Heroui", "HeroUI")
        files = sorted(f for f in os.listdir(folder) if f not in ("README.md", "preview.png"))
        deps = packages(folder)
        desc = summary(folder) or f"{title} from {name}."
        shared = "`../_shared/`" if os.path.isdir(os.path.join(C, cat, "_shared")) else None
        lines = [f"# {title}", "", desc, "", f'<img src="preview.png" alt="{title} preview" width="300">', "", "## Files", ""]
        lines += [f"- `{f}`" for f in files]
        if shared:
            lines.append(f"- needs the helpers in {shared} and `../theme.css`")
        elif os.path.exists(os.path.join(C, cat, "theme.css")):
            lines.append("- needs `../theme.css` (tokens and keyframes for this category)")
        lines += ["", "## Install", "", "Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`)."]
        if deps:
            lines += ["", "```sh", "npm i " + " ".join(deps), "```"]
        lines += ["", "## Usage", "", "```tsx", usage(folder), "```", ""]
        if cid in EXTRA:
            lines += [EXTRA[cid], ""]
        lines += ["## Credit", "", f"From [{name}]({url}) by {author}, {lic} license." if src != "original" else f"Original component, {lic} license.", ""]
        open(os.path.join(folder, "README.md"), "w").write("\n".join(lines))
        count += 1

n = ["# Third-party notices", "",
     "Open Mobile UI is MIT licensed. Some folders contain code adapted from the projects below; that code keeps its original copyright and license. Full license texts are in [`licenses/`](licenses/).", "",
     "| Project | License | Author | Folders |", "|---|---|---|---|"]
lic_file = {"magicui": "magicui", "motion-primitives": "motion-primitives", "neobrutalism": "neobrutalism-components", "pouf": "1st-pouf", "lgcl": "liquid-glass-component-library", "lgwebgl": "liquid-glass"}
for src, folders in notices.items():
    if src == "original":
        continue
    name, url, lic, author = SOURCES[src]
    n.append(f"| [{name}]({url}) | {lic} ([text](licenses/{lic_file[src]}.LICENSE)) | {author} | {', '.join(f'`{x}`' for x in folders)} |")
n += ["", "Also adapted or bundled:", "",
      "- `components/claymorphism/theme.css`: from 1st-Pouf (MIT), whose visual language is adapted from [novusgfx/retro-design-system](https://github.com/novusgfx/retro-design-system) (MIT).",
      "- `components/neobrutalism/theme.css`: tokens from neobrutalism-components (MIT).",
      "- `components/liquid-glass/theme.css`: from Liquid Glass Component Library (MIT).",
      "- `components/animations/theme.css`: keyframes from Magic UI and Motion Primitives registries (MIT).",
      "- `components/playful-pop/chunky-button`: variant pattern from [sanidhyy/duolingo-clone](https://github.com/sanidhyy/duolingo-clone) (MIT, [text](licenses/duolingo-clone.LICENSE)).",
      "- `components/mascots/rive-*/*.riv`: example files from [rive-react](https://github.com/rive-app/rive-react) (MIT, [text](licenses/rive-react.LICENSE)).",
      "",
      "Used as npm dependencies (not copied): [Vaul](https://github.com/emilkowalski/vaul) (MIT), [Sonner](https://github.com/emilkowalski/sonner) (MIT), [Konsta UI](https://github.com/konstaui/konsta) (MIT), [HeroUI](https://github.com/heroui-inc/heroui) (Apache-2.0), [react-kawaii](https://github.com/elizabetdev/react-kawaii) (MIT), [@rive-app/react-canvas](https://github.com/rive-app/rive-react) (MIT), [liquid-glass-react](https://github.com/rdev/liquid-glass-react) (MIT), [motion](https://github.com/motiondivision/motion) (MIT), [Hugeicons free](https://hugeicons.com) (MIT), [lucide](https://lucide.dev) (ISC). Their license texts for the copied ones are also in `licenses/`.",
      "",
      "Not included: React Bits (MIT + Commons Clause, not open source) and DuoLingo_Clone by DhavalDudheliya (no license). Duolingo is a trademark of Duolingo, Inc.; this project is not affiliated with it and ships none of its logos, mascots or fonts.", ""]
open(os.path.join(ROOT, "THIRD_PARTY_NOTICES.md"), "w").write("\n".join(n))
print(count, "readmes")
