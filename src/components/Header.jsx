import { useLocation } from "react-router-dom";

const Header = () => {
  const data = useLocation();
  
  return (
    <div className="py-2">
      <h1 className="font-semibold text-3xl">Hello {data.state.username}!!!</h1>
      <p>I help you manage your activities:)</p>
    </div>
  );
};

export default Header;
