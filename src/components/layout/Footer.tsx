import { personal } from '../../data/personal.ts'

export default function Footer() {
  return (
    <div className="wrap">
      <footer className="foot">
        <p>© 2026 {personal.name}</p>
        <nav aria-label="Footer">
          <a href={personal.github} target="_blank" rel="noopener">
            GitHub
          </a>
          <a href={personal.linkedin} target="_blank" rel="noopener">
            LinkedIn
          </a>
          <a href="#home">Back to top ↑</a>
        </nav>
      </footer>
    </div>
  )
}
