import { createApi, fetchBaseQuery, BaseQueryFn, FetchArgs, FetchBaseQueryError } from '@reduxjs/toolkit/query/react';
import { logOut, setCredentials } from '../slices/authSlice';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const baseQuery = fetchBaseQuery({
  baseUrl: API_URL,
  prepareHeaders: (headers, { getState }) => {
    // Get the JWT token from the Redux state
    const token = (getState() as any).auth.token;
    if (token) {
      headers.set('authorization', `Bearer ${token}`);
    }
    return headers;
  },
});

const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  let result = await baseQuery(args, api, extraOptions);

  // If a 401 error is received, attempt to refresh the session token
  if (result.error && result.error.status === 401) {
    console.log('[API Reauth]: Access token expired. Attempting token refresh...');
    
    // Call the refresh token route
    const refreshResult = await baseQuery(
      {
        url: '/auth/refresh',
        method: 'POST',
      },
      api,
      extraOptions
    );

    if (refreshResult.data) {
      console.log('[API Reauth]: Token refresh successful.');
      const data = refreshResult.data as any;
      
      // Save new credentials in state and localStorage
      api.dispatch(
        setCredentials({
          user: data.data.user,
          accessToken: data.data.accessToken,
        })
      );

      // Retry the original failed request
      result = await baseQuery(args, api, extraOptions);
    } else {
      console.warn('[API Reauth]: Token refresh failed. Revoking session.');
      api.dispatch(logOut());
    }
  }

  return result;
};

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['User', 'Doctor', 'Hospital', 'Appointment'],
  endpoints: () => ({}),
});
export default baseApi;
