export default function DarkModeToggle() {
  const toggleDark = () => {
    document
      .querySelector(".admin-wrapper")
      ?.classList.toggle("dark");
  };

  return (
    <button className="btn btn-outline-light btn-sm" onClick={toggleDark}>
      🌙 Dark Mode
    </button>
  );
}
