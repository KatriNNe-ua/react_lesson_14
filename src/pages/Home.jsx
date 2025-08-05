import { frontRoutes } from "@/routes/frontRoutes";
import { Link } from "react-router";

function Home() {
  return (
    <div className="home">
      <div className="home__container">
        <div className="home__top">
          <h1 className="home__title">Electronic Medical Records</h1>
          <div className="home__img">
            <img src="/landing-main.png" alt="img" />
          </div>
        </div>

        <div className="home__wrapper">
          <ul className="home__list">
            <li className="home__item">
              <Link
                to={frontRoutes.navigate.patients.list}
                className="home__link"
              >
                Пацієнти
              </Link>
            </li>
            <li className="home__item">
              <Link
                to={frontRoutes.navigate.doctors.list}
                className="home__link"
              >
                Лікарі
              </Link>
            </li>
            <li className="home__item">
              <Link
                to={frontRoutes.navigate.appointments.list}
                className="home__link"
              >
                Записи на прийом
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Home
