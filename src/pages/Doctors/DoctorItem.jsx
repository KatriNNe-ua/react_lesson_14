import { useDeleteDoctorMutation } from "@/api";
import { frontRoutes } from "@/routes/frontRoutes";
import { useNavigate } from "react-router";

function DoctorItem({ doctorData }) {
  const navigate = useNavigate();
  //==========================================
  const [deleteDoctor, { isLoading }] = useDeleteDoctorMutation()
  return (
    <div className="doctor__item">
      <div className="doctor__top">
        <div className="doctor__info">
          <div className="doctor__name">{doctorData.fullName}</div>
          <div className="doctor__specialty">{doctorData.specialty}</div>
          <div className="doctor__room">Каб №{doctorData.room}</div>
          <div className="doctor__phone">Тел: {doctorData.phone}</div>
          <div className="doctor__email">mail: {doctorData.email}</div>
        </div>
        <div className="doctor__btn">
          <button
            className="btn"
            onClick={() =>
              navigate(frontRoutes.navigate.doctors.edit(doctorData.id))
            }
          >
            Редагувати
          </button>
          <button className="btn" onClick={() => deleteDoctor(doctorData.id)}>
            {isLoading ? "Видалeння..." : "Видалити"}
          </button>
        </div>
      </div>
      <div className="doctor__notes">{doctorData.notes? `Info: ${doctorData.notes}`: null}</div>
    </div>
  );
}

export default DoctorItem;
