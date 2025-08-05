import { useNavigate, useParams } from "react-router";

import { useEffect, useState } from "react";

import { frontRoutes } from "@/routes/frontRoutes";
import { doctorInputFields, emptyDoctorData } from "./settingsDoctor";
import { useCreateDoctorMutation, useGetDoctorByIdQuery, useUpdateDoctorMutation } from "@/api";

function DoctorsForm() {
  const [formData, setFormData] = useState(() => emptyDoctorData);
  const { id } = useParams();

  const navigate = useNavigate();
  //=============================
  const [createDoctor, { isLoading: creating }] = useCreateDoctorMutation();
  const [updateDoctor, { isLoading: saving }] = useUpdateDoctorMutation();
  const { data: doctorData, isLoading } = useGetDoctorByIdQuery(id, {
    skip: !id,
  });
  console.log("---doctorData");
  console.log(doctorData);
  //=============================
  useEffect(() => {
    if (doctorData) setFormData(doctorData);
  }, [doctorData]);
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
      if (id) await updateDoctor(formData).unwrap();
      else await createDoctor(formData).unwrap();
    } catch (error) {
      console.log(error);
    } finally {
      navigate(frontRoutes.navigate.doctors.list);
    }
  };
  //=============================
  return (
    <div className="doctor__container">
      <h1 className="doctor__title">Дані лікаря:</h1>
      {isLoading ? (
        <div className="loader"></div>
      ) : (
        <div className="doctor__block">
          <form onSubmit={onSave} className="doctor__form form">
            {doctorInputFields.map((field, index) => (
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
          <div className="doctor__img">
            <img src="/search.svg" alt="img" />
          </div>
        </div>
      )}
    </div>
  );
}

export default DoctorsForm;
