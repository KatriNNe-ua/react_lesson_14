import MainMenu from "./MainMenu";

function Header() {
	return (
    <div className="header__container">
        <div className="header__img">
          <img src="/logo2.webp" alt="logo" />
        </div>

      <MainMenu />
    </div>
  );
}

export default Header;