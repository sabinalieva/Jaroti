import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const authApi = createApi({
    reducerPath: 'authApi',
    baseQuery: fetchBaseQuery({ baseUrl: `${import.meta.env.VITE_API_URL}/admin` }),
    tagTypes: ["Products"],
  endpoints: (builder) => ({
        login: builder.mutation({
            query: (data) => ({
                url:"/auth/login",
                method: "POST",
                body:data,
            })   
        }),
    }),
})

 export const {
useLoginMutation
 } = authApi