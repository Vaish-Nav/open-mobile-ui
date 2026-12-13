import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "./gallery.css"
import { categories, componentsOf, title } from "./catalog"

const REPO = "https://github.com/Vaish-Nav/open-mobile-ui"

function Gallery() {
  return (
    <div className="wrap">
      <header>
        <h1>Open Mobile UI</h1>
        <p>
          An open collection of mobile UI components for React and Tailwind CSS. Every component lives in its own folder:
          copy it into your app and make it yours. <a href={REPO}>GitHub</a>
        </p>
        <video className="launch" src="open-mobile-ui-launch.mp4" poster="open-mobile-ui-launch.jpg" autoPlay muted loop playsInline controls aria-label="Open Mobile UI in 15 seconds" />
      </header>
      <nav>
        {categories.map((c) => (
          <a key={c.id} href={`#${c.id}`}>{c.title} · {componentsOf(c.id).length}</a>
        ))}
      </nav>
      {categories.map((c) => (
        <section key={c.id} id={c.id}>
          <h2>{c.title}</h2>
          <p>{c.blurb}</p>
          <div className="grid">
            {componentsOf(c.id).map((id) => (
              <div className="card" key={id}>
                <div className="phone">
                  <div className="screen">
                    <iframe title={id} loading="lazy" src={`frame.html?c=${c.id}/${id}`} />
                  </div>
                </div>
                <div className="meta">
                  <strong>{title(id)}</strong>
                  <a href={`${REPO}/tree/main/components/${c.id}/${id}`}>source</a>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
      <footer>MIT licensed. Third-party components keep their original licenses; see THIRD_PARTY_NOTICES.md.</footer>
    </div>
  )
}

createRoot(document.getElementById("root")!).render(<StrictMode><Gallery /></StrictMode>)
