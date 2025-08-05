import { useDeletePatientMutation } from "@/api";
import { frontRoutes } from "@/routes/frontRoutes";
import { useNavigate } from "react-router";

function PatientItem({ patientData }) {
	const navigate = useNavigate()
	//==========================================
	const [deletePatient, { isLoading }] = useDeletePatientMutation()
  return (
    <div className="patient__item">
      <div className="patient__name">{patientData.fullName}</div>
      <div className="patient__btn">
        <button className="btn" onClick={()=>navigate(frontRoutes.navigate.patients.card(patientData.id))}>Картка пацієнта</button>
        <button
          className="btn"
          onClick={() =>
            navigate(frontRoutes.navigate.patients.edit(patientData.id))
          }
        >
          Редагувати
        </button>
        <button className="btn" onClick={() => deletePatient(patientData.id)}>
          {isLoading ? "Видалeння..." : "Видалити"}
        </button>
      </div>
      <div className="patient__phone">Тел: {patientData.phone}</div>
    </div>
  );
}

export default PatientItem;