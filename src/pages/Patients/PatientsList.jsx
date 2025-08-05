import { useGetPatientsQuery } from "@/api";
import PatientItem from "./PatientItem";
import { useNavigate } from "react-router";
import { frontRoutes } from "@/routes/frontRoutes";
import { useState } from "react";

function PatientsList() {
  const [searchPatient, setSearchPatient] = useState("");
  const navigate = useNavigate();
  //======================================================
  const { data: patientsList = [], isLoading, isError } = useGetPatientsQuery();
//=========================================================
  const onSearch = (e) => {
    setSearchPatient(e.target.value);
  };
  const listPatientsFilter = patientsList?.filter((patient) =>
    patient.fullName.toLowerCase().includes(searchPatient.toLowerCase().trim())
  );
  //========================================================
  return (
    <div className="patient">
      <div className="patient__container">
        <div className="patient__wrapper">
          <h1 className="patient__title">Список пацієнтів:</h1>
          <button
            className="btn btn--blue"
            onClick={() => navigate(frontRoutes.navigate.patients.create)}
          >
            + Додати нового паціента
          </button>
        </div>
        <div className="patient__search">
          <input
            type="search"
            placeholder="Search..."
            value={searchPatient}
            onChange={onSearch}
          />
        </div>
        {isLoading && <div className="loader"></div>}
        {isError && <h2>Помилка завантаження</h2>}
        <ul className="patient__list">
          {listPatientsFilter.map((item) => (
            <li key={item.id}>
              <PatientItem patientData={item} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default PatientsList;
