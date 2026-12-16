import { ListChecks, Calendar } from "lucide-react";
import "./Header.css";

function Header() {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <header className="header">
      <div className="brand">
        <div className="brand-mark">
          <ListChecks size={18} strokeWidth={1.8} color="white" />
        </div>
        <span className="brand-name">Daylist</span>
      </div>

      <div className="date-pill">
        <Calendar size={16} strokeWidth={1.8} color="#695683" />
        <span>{today}</span>
      </div>
    </header>
  );
}

export default Header;