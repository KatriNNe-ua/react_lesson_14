import { useGetAppointmentsQuery} from "@/api";
import { frontRoutes } from "@/routes/frontRoutes";
import { useNavigate } from "react-router";
import AppointmentItem from "./AppointmentItem";

function AppointmentsList() {
  const navigate = useNavigate();
  const { data, isLoading, isError } = useGetAppointmentsQuery();
  //========================================================
  return (
    <div className="appointment">
      <div className="appointment__container">
        <div className="appointment__wrapper">
          <h1 className="appointment__title">Список записів:</h1>
          <button
            className="btn btn--blue"
            onClick={() => navigate(frontRoutes.navigate.appointments.create)}
          >
            + Додати новий запис
          </button>
        </div>
        <div className="appointment__table">
          <ul className="appointment__title-list">
            <li>Пацієнт</li>
            <li>Лікар</li>
            <li>Дата</li>
            <li>Причина</li>
            <li> Статус</li>
          </ul>
          {isLoading && <div className="loader"></div>}
          {isError && <h2>Помилка завантаження</h2>}
          <ul className="appointment__list">
            {data?.map((item) => (
              <li key={item.id}>
                <AppointmentItem appointmentData={item} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default AppointmentsList;
