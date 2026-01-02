import { FaShoppingCart } from "react-icons/fa";

const Header = ({ cartCount }) => {
  return (
    <header className="bg-white shadow px-4 py-3 flex justify-between">
      <h1 className="font-semibold">UNI Resto Cafe</h1>

      <div className="relative">
        <FaShoppingCart size={20} />
        {cartCount > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs px-2 rounded-full">
            {cartCount}
          </span>
        )}
      </div>
    </header>
  );
};

export default Header;
