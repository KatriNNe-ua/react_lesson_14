import { useDeletePatientMutation, useGetPatientsByIdQuery } from "@/api";
import { useNavigate, useParams } from "react-router";
import { patientInputFields } from "./settingsPatients";
import { frontRoutes } from "@/routes/frontRoutes";

function PatientCart() {
  const { id } = useParams();
  const navigate = useNavigate();
  //===============================
  const { data, isLoading } = useGetPatientsByIdQuery(id, {
    skip: !id,
  });
  const [deletePatient, { isLoading: deleteLoading }] =
    useDeletePatientMutation();
  //===============================
  const onDelete = async () => {
    try {
      await deletePatient(id);
    } catch (error) {
      console.log(error);
    } finally {
      navigate(frontRoutes.navigate.patients.list);
    }
  };
  //===============================
  return (
    <div className="patient__container">
      <h1 className="patient__title">Карта паціента:</h1>
      {isLoading ? (
        <div className="loader"></div>
      ) : (
        <div className="patient__block">
          <div className="patient__card card">
            <ul className="card__list">
              {patientInputFields.map((field, index) => (
                <li key={index} className="card__item">
                  <div className="card__label">{field.placeholder}:</div>
                  <div className="card__data">{data[field.name]}</div>
                </li>
              ))}
            </ul>
            <div className="card__btns">
              <button
                className="btn"
                onClick={() => navigate(frontRoutes.navigate.patients.edit(id))}
              >
                Редагувати
              </button>
              <button className="btn" onClick={onDelete}>
                {deleteLoading ? "Видалeння..." : "Видалити"}
              </button>
            </div>
          </div>

          <div className="patient__img">
            <img src="/register.svg" alt="img" />
          </div>
        </div>
      )}
    </div>
  );
}

export default PatientCart;
