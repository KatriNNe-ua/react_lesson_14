import { useGetDoctorsQuery } from "@/api";
import { frontRoutes } from "@/routes/frontRoutes";
import { useNavigate } from "react-router";
import DoctorItem from "./DoctorItem";

function DoctorsList() {
const navigate = useNavigate()
const{data, isLoading, isError} = useGetDoctorsQuery()
  //========================================================
  return (
    <div className="doctor">
      <div className="doctor__container">
        <div className="doctor__wrapper">
          <h1 className="doctor__title">Список докторів:</h1>
          <button
            className="btn btn--blue"
            onClick={() => navigate(frontRoutes.navigate.doctors.create)}
          >
            + Додати нового доктора
          </button>
        </div>
        {isLoading && <div className="loader"></div>}
        {isError && <h2>Помилка завантаження</h2>}
        <ul className="doctor__list">
          {data?.map((item) => (
            <li key={item.id}>
              <DoctorItem doctorData={item} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default DoctorsList;
