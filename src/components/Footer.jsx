import { profile } from "../data";

export default function Footer() {
  return (
    <footer>
      <div className="container">
        <span>© {new Date().getFullYear()} {profile.name}. All rights reserved.</span>
        <span className="mono">Built with React + Framer Motion</span>
      </div>
    </footer>
  );
}
