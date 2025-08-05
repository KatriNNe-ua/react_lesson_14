import { routes } from "@/routes/routes";
import { NavLink } from "react-router";

function getItemsForMainMenu(routesList, basePath) {
  const resList = [];
  routesList.forEach((route) => {
    if (route?.handle?.label) {
      resList.push({
        path: route.index ? basePath : basePath + route.path,
        label: route.handle.label,
      });
    }
    if (route.children) {
      resList.push(
        ...getItemsForMainMenu(
          route.children,
          basePath ? basePath + route.path + "/" : route.path
        )
      );
    }
  });
  return resList;
}

function MainMenu() {
  const labelList = getItemsForMainMenu(routes, "");
  return (
    <nav className="header__menu menu">
      <ul className="menu__list">
        {labelList.map((item, index) => (
          <li className="menu__item" key={index}>
            <NavLink
              to={item.path}
              className={({ isActive }) =>
                isActive ? "menu__link menu__link--active" : "menu__link"
              }
            >
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default MainMenu;
