import { useNavigate, useParams } from "react-router";
import { patientInputFields, emptyPatientData } from "./settingsPatients";
import { useEffect, useState } from "react";
import {
  useCreatePatientMutation,
  useGetPatientsByIdQuery,
  useUpdatePatientMutation,
} from "@/api";
import { frontRoutes } from "@/routes/frontRoutes";

function PatientForm() {
  const [formData, setFormData] = useState(() => emptyPatientData);
  console.log(formData);
  const { id } = useParams();
  const navigate = useNavigate();
  //=============================
  const [createPatient, { isLoading: creating }] = useCreatePatientMutation();
  const [updatePatient, { isLoading: saving }] = useUpdatePatientMutation();
  const { data: patientData, isLoading } = useGetPatientsByIdQuery(id, {
    skip: !id,
  });
  //=============================
  useEffect(() => {
    if (patientData) setFormData(patientData);
  }, [patientData]);
  //=============================
  const saveButtonTitle = id ? "Зберегти" : "Створити";
  const isDisabled = Object.entries(formData)
    .filter(([key]) => key !== "notes")
    .some(([, value]) => value === "");
  //=============================
  const handleInput = (e) => {
    setFormData((prevData) => ({
      ...prevData,
      [e.target.name]: e.target.value,
    }));
  };
  const onSave = async (e) => {
    e.preventDefault();
    try {
      if (id) await updatePatient(formData).unwrap();
      else await createPatient(formData).unwrap();
    } catch (error) {
      console.log(error);
    } finally {
      navigate(frontRoutes.navigate.patients.list);
    }
  };
  //=============================
  return (
    <div className="patient__container">
      <h1 className="patient__title">Карта паціента:</h1>
      {isLoading ? (
        <div className="loader"></div>
      ) : (
        <div className="patient__block">
          <form onSubmit={onSave} className="patient__form form">
            {patientInputFields.map((field, index) => (
              <div key={index} className="form__item">
                <label htmlFor="field.name">{field.placeholder}:</label>
                <input
                  id="field.name"
                  name={field.name}
                  type={field.type}
                  value={formData[field.name]}
                  onChange={handleInput}
                />
              </div>
            ))}
            <button
              type="submit"
              className="btn btn--blue"
              disabled={isDisabled}
            >
              {saving || creating ? "Збереження..." : saveButtonTitle}
            </button>
          </form>
          <div className="patient__img">
            <img src="/description.png" alt="img" />
          </div>
        </div>
      )}
    </div>
  );
}

export default PatientForm;
