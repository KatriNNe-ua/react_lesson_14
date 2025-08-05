import { Outlet } from "react-router";
import Header from "./Header";
import Footer from "./Footer";

function Layout() {
  return (
    <>
      <header className="header">
		<Header/>
	  </header>
      <main className="main">
        <Outlet />
      </main>
      <footer className="footer">
		<Footer/>
	  </footer>
    </>
  );
}

export default Layout;
