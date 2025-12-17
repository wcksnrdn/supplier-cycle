export default function Navigation() {
  const navItems = [
    { name: "Suppliers", href: "/suppliers" },
    { name: "Products", href: "/products" },
    { name: "Orders", href: "/orders" },
  ];

  return (
    <div>
      <nav className="w-full">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-center space-x-4">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-gray-700 hover:text-blue-600"
              >
                {item.name}
              </a>
            ))}
          </div>
        </div>
      </nav>
    </div>
  );
}
