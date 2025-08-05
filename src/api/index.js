import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { apiRoutes } from "./apiRoutes";

export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://react-electronic-medical-backend-14.onrender.com",
  }),
  tagTypes: ["Patients", "Doctors", "Appointments"],
  endpoints: (builder) => ({
    getPatients: builder.query({
      query: () => apiRoutes.patients.getAll,
      providesTags: ["Patients"],
    }),
    //==============================
    getPatientsById: builder.query({
      query: (id) => apiRoutes.patients.getById(id),
      providesTags: (result, error, id) => [{ type: "Patients", id }],
    }),
    //==============================
    createPatient: builder.mutation({
      query: (data) => ({
        url: apiRoutes.patients.create,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Patients"],
    }),
    //==============================
    updatePatient: builder.mutation({
      query: ({ id, ...data }) => ({
        url: apiRoutes.patients.update(id),
        method: "PUT",
        body: data,
      }),
      invalidatesTags: (result, error, id) => [
        "Patients",
        { type: "Patients", id },
      ],
    }),
    //==============================
    deletePatient: builder.mutation({
      query: (id) => ({
        url: apiRoutes.patients.delete(id),
        method: "DELETE",
      }),
      invalidatesTags: (result, error, id) => [
        "Patients",
        { type: "Patients", id },
      ],
    }),
    //========================================================================
    getDoctors: builder.query({
      query: () => apiRoutes.doctors.getAll,
      providesTags: ["Doctors"],
    }),
    //=====================================================
    getDoctorById: builder.query({
      query: (id) => apiRoutes.doctors.getById(id),
      providesTags: (result, error, id) => [{ type: "Doctors", id }],
    }),
    //====================================================
    createDoctor: builder.mutation({
      query: (data) => ({
        url: apiRoutes.doctors.create,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Doctors"],
    }),
    //==============================
    updateDoctor: builder.mutation({
      query: ({ id, ...data }) => ({
        url: apiRoutes.doctors.update(id),
        method: "PUT",
        body: data,
      }),
      invalidatesTags: (result, error, id) => [
        "Doctors",
        { type: "Doctors", id },
      ],
    }),
    //=====================================================
    deleteDoctor: builder.mutation({
      query: (id) => ({
        url: apiRoutes.doctors.delete(id),
        method: "DELETE",
      }),
      invalidatesTags: (result, error, id) => [
        "Doctors",
        { type: "Doctors", id },
      ],
    }),
    //========================================================================
    getAppointments: builder.query({
      query: () => apiRoutes.appointments.getAll,
      providesTags: ["Appointments"],
    }),
    getAppointmentById: builder.query({
      query: (id) => apiRoutes.appointments.getById(id),
      providesTags: (result, error, id) => [{ type: "Appointments", id }],
    }),
    //====================================================
    createAppointment: builder.mutation({
      query: (data) => ({
        url: apiRoutes.appointments.create,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Appointments"],
    }),
    //==============================
    updateAppointment: builder.mutation({
      query: ({ id, ...data }) => ({
        url: apiRoutes.appointments.update(id),
        method: "PUT",
        body: data,
      }),
      invalidatesTags: (result, error, id) => [
        "Appointments",
        { type: "Appointments", id },
      ],
    }),
    //=====================================================
    deleteAppointment: builder.mutation({
      query: (id) => ({
        url: apiRoutes.appointments.delete(id),
        method: "DELETE",
      }),
      invalidatesTags: (result, error, id) => [
        "Appointments",
        { type: "Appointments", id },
      ],
    }),
  }),
});

export const {
  useGetPatientsQuery,
  useGetPatientsByIdQuery,
  useDeletePatientMutation,
  useCreatePatientMutation,
  useUpdatePatientMutation,
  useGetDoctorsQuery,
  useDeleteDoctorMutation,
  useCreateDoctorMutation,
  useGetDoctorByIdQuery,
  useUpdateDoctorMutation,
  useGetAppointmentsQuery,
  useGetAppointmentByIdQuery,
  useCreateAppointmentMutation,
  useDeleteAppointmentMutation,
  useUpdateAppointmentMutation,
} = api;
