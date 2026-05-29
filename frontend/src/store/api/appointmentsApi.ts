import baseApi from './baseApi';
import { Appointment, BookAppointmentInput } from 'shared';

export const appointmentsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAppointments: builder.query<{ data: Appointment[] }, void>({
      query: () => '/appointments',
      providesTags: ['Appointment'],
    }),
    bookAppointment: builder.mutation<{ data: Appointment; message: string }, BookAppointmentInput>({
      query: (booking) => ({
        url: '/appointments',
        method: 'POST',
        body: booking,
      }),
      invalidatesTags: ['Appointment', 'Doctor'],
    }),
    cancelAppointment: builder.mutation<{ success: boolean; message: string }, string>({
      query: (id) => ({
        url: `/appointments/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Appointment', 'Doctor'],
    }),
  }),
});

export const { useGetAppointmentsQuery, useBookAppointmentMutation, useCancelAppointmentMutation } = appointmentsApi;
