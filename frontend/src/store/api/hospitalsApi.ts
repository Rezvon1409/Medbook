import baseApi from './baseApi';
import { Hospital, Doctor } from 'shared';

export const hospitalsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getHospitals: builder.query<{ data: Hospital[] }, { search?: string; city?: string } | void>({
      query: (params) => ({
        url: '/hospitals',
        method: 'GET',
        params: params || {},
      }),
      providesTags: ['Hospital'],
    }),
    getHospitalById: builder.query<{ data: Hospital & { doctors: Doctor[] } }, string>({
      query: (id) => `/hospitals/${id}`,
      providesTags: (result, error, id) => [{ type: 'Hospital', id }],
    }),
    getHospitalDoctors: builder.query<{ data: Doctor[] }, string>({
      query: (id) => `/hospitals/${id}/doctors`,
      providesTags: (result, error, id) => [{ type: 'Hospital', id }],
    }),
  }),
});

export const { useGetHospitalsQuery, useGetHospitalByIdQuery, useGetHospitalDoctorsQuery } = hospitalsApi;
