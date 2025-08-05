import { useDeleteAppointmentMutation, useGetDoctorByIdQuery, useGetPatientsByIdQuery, useUpdateAppointmentMutation } from "@/api";
import { frontRoutes } from "@/routes/frontRoutes";
import { useState } from "react";
import { useNavigate } from "react-router";
import SelectStatus from "./components/SelectStatus";

function AppointmentItem({ appointmentData }) {
  const navigate = useNavigate();
  const [statusData, setStatusDate] = useState(()=>appointmentData?.status);
  //==========================================
  const [deleteAppointment, { isLoading }] = useDeleteAppointmentMutation();
  const { data: doctorData, isLoading: isLoadingDoctor } = useGetDoctorByIdQuery(
    appointmentData.doctorId,
    {
      skip: !appointmentData.doctorId,
    }
  );
  const { data: patientData, isLoading: isLoadingPatient } = useGetPatientsByIdQuery(
    appointmentData.patientId,
    {
      skip: !appointmentData.patientId,
    }
  );
   const [updateAppointment, { isLoading: saving }] =
     useUpdateAppointmentMutation();
  //======================================================
  const onSelectStatus = async (e)=>{
	const valueStatus = e.target.value
	setStatusDate(valueStatus);
	try {
		await updateAppointment({ ...appointmentData, status: valueStatus }).unwrap()
	} catch (error) {
		console.log(error);
	}
  }
  //=====================================================
  return (
    <div className="appointment__item">
      <div className="appointment__info">
        <div className="appointment__full-name">
          {isLoadingPatient ? "Завантаження..." : patientData?.fullName}
        </div>
        <div className="appointment__full-name">
          {isLoadingDoctor ? "Завантаження..." : doctorData?.fullName}
        </div>
        <div className="appointment__date">{appointmentData.date}</div>
        <div className="appointment__reason">{appointmentData.reason}</div>
        <SelectStatus
          onSelectStatus={onSelectStatus}
          statusData={statusData}
          saving={saving}
        />
      </div>
      <div className="appointment__btn">
        <button
          className="btn"
          onClick={() =>
            navigate(frontRoutes.navigate.appointments.edit(appointmentData.id))
          }
        >
          Редагувати
        </button>
        <button
          className="btn"
          onClick={() => deleteAppointment(appointmentData.id)}
        >
          {isLoading ? "Видалeння..." : "Видалити"}
        </button>
      </div>
    </div>
  );
}

export default AppointmentItem;
