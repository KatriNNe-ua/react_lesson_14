export const frontRoutes = {
  pages: {
    home: "/",
    patients: {
      base: "patients",
      edit: "edit/:id?",
      card: "card/:id",
    },
    doctors: {
      base: "doctors",
      edit: "edit/:id?",
    },
    appointments: {
      base: "appointments",
      edit: "edit/:id?",
    },
  },
  navigate: {
    patients: {
      list: "/patients",
      edit: (id) => `/patients/edit/${id}`,
      create: "edit",
      card: (id) => `card/${id}`,
    },
    doctors: {
      list: "/doctors",
      edit: (id) => `/doctors/edit/${id}`,
      create: "edit",
    },
    appointments: {
      list: "/appointments",
      edit: (id) => `edit/${id}`,
      create: "edit",
    },
  },
};