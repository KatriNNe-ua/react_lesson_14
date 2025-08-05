import { useNavigate, useParams } from "react-router";

import { useEffect, useState } from "react";

import { frontRoutes } from "@/routes/frontRoutes";
import {
  useCreateAppointmentMutation,
  useGetAppointmentByIdQuery,
  useGetDoctorsQuery,
  useGetPatientsQuery,
  useUpdateAppointmentMutation,
} from "@/api";
import SelectStatus from "./components/SelectStatus";

function AppointmentForm() {
  const [formData, setFormData] = useState({
    patientId: "",
    doctorId: "",
    date: "",
    reason: "",
    status: "scheduled",
  });
  const { id } = useParams();

  const navigate = useNavigate();
  //=============================
 const [createAppointment, { isLoading: creating }] =
    useCreateAppointmentMutation();
  const [updateAppointment, { isLoading: saving }] =
    useUpdateAppointmentMutation();
  const { data: appointmentData, isLoading } = useGetAppointmentByIdQuery(id, {
    skip: !id,
  });
  const { data: doctorList, isLoading: isLoadingDoctor } = useGetDoctorsQuery();
  const { data: patientsList, isLoading: isLoadingPatients } =
    useGetPatientsQuery();
  console.log(patientsList);
  //=============================
  useEffect(() => {
    if (appointmentData)
      setFormData((prev) => ({ ...prev, ...appointmentData }));
  }, [appointmentData]);
  //=============================
  const saveButtonTitle = id ? "Зберегти" : "Створити";
  const isDisabled = Object.values(formData).some((value) => value === "");
  //=============================
  const handleData = (e) => {
    setFormData((prevData) => ({
      ...prevData,
      [e.target.name]: e.target.value,
    }));
  };
  //===================================
  const onSave = async (e) => {
    e.preventDefault();
    try {
      if (id) await updateAppointment(formData).unwrap();
      else await createAppointment(formData).unwrap();
    } catch (error) {
      console.log(error);
    } finally {
      navigate(frontRoutes.navigate.appointments.list);
    }
  };

  return (
    <div className="appointment__container">
      <h1 className="appointment__title">Дані запису:</h1>
      {isLoading || (id && !appointmentData) ? (
        <div className="loader"></div>
      ) : (
        <div className="appointment__block">
          <form onSubmit={onSave} className="appointment__form form">
            <div className="form__item">
              <label htmlFor="patientId">Паціент: </label>
              {isLoadingPatients ? (
                "Завантаження..."
              ) : (
                <select
                  name="patientId"
                  id="patientId"
                  onChange={handleData}
                  value={formData.patientId}
                >
                  <option value="">Оберіть пацієнта</option>
                  {patientsList?.map((patient) => (
                    <option value={patient.id} key={patient.id}>
                      {patient.fullName}
                    </option>
                  ))}
                </select>
              )}
            </div>
            <div className="form__item">
              <label htmlFor="doctorId">Доктор: </label>
              {isLoadingDoctor ? (
                "Завантаження..."
              ) : (
                <select
                  name="doctorId"
                  id="doctorId"
                  onChange={handleData}
                  value={formData.doctorId}
                >
                  <option value="">Оберіть доктора</option>
                  {doctorList?.map((doctor) => (
                    <option value={doctor.id} key={doctor.id}>
                      {doctor.fullName}
                    </option>
                  ))}
                </select>
              )}
            </div>
            <div className="form__item">
              <label htmlFor="date">Дата:</label>
              <input
                id="date"
                name="date"
                type="datetime-local"
                value={formData.date?.slice(0, 16)}
                onChange={handleData}
              />
            </div>
            <div className="form__item">
              <label htmlFor="reason">Причина звернення:</label>
              <input
                id="reason"
                name="reason"
                type="text"
                value={formData.reason}
                onChange={handleData}
              />
            </div>
            {id && (
              <div className="form__item">
                <SelectStatus
                  onSelectStatus={handleData}
                  statusData={formData.status}
                  saving={saving || creating}
                />
              </div>
            )}
            <button
              type="submit"
              className="btn btn--blue"
              disabled={isDisabled}
            >
              {saving || creating ? "Збереження..." : saveButtonTitle}
            </button>
          </form>
          <div className="appointment__img">
            <img src="/search.svg" alt="img" />
          </div>
        </div>
      )}
    </div>
  );
}

export default AppointmentForm;
