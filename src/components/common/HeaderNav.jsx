export default function HeaderNav() {
  const navItems = ["HOME", "DISPENSER", "PRODUCT", "SOLUTION", "COMPANY", "CONTACT"];

  return (
    <nav>
      <ul className="flex items-center gap-12 text-white font-bold">
        {navItems.map((item) => (
          <li key={item}>
            <a href="#">{item}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
