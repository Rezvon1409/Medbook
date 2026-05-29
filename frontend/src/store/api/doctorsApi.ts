import baseApi from './baseApi';
import { Doctor, DoctorSlot } from 'shared';

export const doctorsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getDoctors: builder.query<{ data: Doctor[] }, { search?: string; specialisation?: string; city?: string; rating?: string } | void>({
      query: (params) => ({
        url: '/doctors',
        method: 'GET',
        params: params || {},
      }),
      providesTags: ['Doctor'],
    }),
    getDoctorById: builder.query<{ data: Doctor & { slots: DoctorSlot[] } }, string>({
      query: (id) => `/doctors/${id}`,
      providesTags: (result, error, id) => [{ type: 'Doctor', id }],
    }),
    getDoctorSlots: builder.query<{ data: DoctorSlot[] }, string>({
      query: (id) => `/doctors/${id}/slots`,
      providesTags: (result, error, id) => [{ type: 'Doctor', id }],
    }),
  }),
});

export const { useGetDoctorsQuery, useGetDoctorByIdQuery, useGetDoctorSlotsQuery } = doctorsApi;
