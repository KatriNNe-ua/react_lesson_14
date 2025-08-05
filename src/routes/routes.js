import Layout from "@/components/Layout";
import { frontRoutes } from "./frontRoutes";
import Home from "@/pages/Home";
import PatientsList from "@/pages/Patients/PatientsList";
import DoctorsList from "@/pages/Doctors/DoctorsList";
import PatientForm from "@/pages/Patients/PatientForm";
import DoctorsForm from "@/pages/Doctors/DoctorsForm";
import AppointmentForm from "@/pages/Appointments/AppointmentForm";
import Page404 from "@/pages/Page404";
import { createBrowserRouter } from "react-router";
import AppointmentsList from "@/pages/Appointments/AppointmentsList";
import PatientCart from "@/pages/Patients/PatientCart";

export const routes = [
  {
    path: frontRoutes.pages.home,
    Component: Layout,
    children: [
      {
        index: true,
        Component: Home,
        handle: {
          label: "Головна",
        },
      },
      {
        path: frontRoutes.pages.patients.base,
        children: [
          {
            index: true,
            Component: PatientsList,
            handle: {
              label: "Пацієнти",
            },
          },
          {
            path: frontRoutes.pages.patients.edit,
            Component: PatientForm,
          },
          {
            path: frontRoutes.pages.patients.card,
            Component: PatientCart,
          },
        ],
      },
      {
        path: frontRoutes.pages.doctors.base,
        children: [
          {
            index: true,
            Component: DoctorsList,
            handle: {
              label: "Лікарі",
            },
          },
          {
            path: frontRoutes.pages.doctors.edit,
            Component: DoctorsForm,
          },
        ],
      },
      {
        path: frontRoutes.pages.appointments.base,
        children: [
          {
            index: true,
            Component: AppointmentsList,
            handle: {
              label: "Записи на прийом",
            },
          },
          {
            path: frontRoutes.pages.appointments.edit,
            Component: AppointmentForm,
          },
        ],
      },
      {
        path: "*",
        Component: Page404,
      },
    ],
  },
];

const router = createBrowserRouter(routes);

export default router;
