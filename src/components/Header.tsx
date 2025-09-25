import { Navbar } from "./Navbar";

export function Header() {
  return (
    <header className="shadow-md bg-white">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-600">MyShop</h1>
        <Navbar />
      </div>
    </header>
  );
}
