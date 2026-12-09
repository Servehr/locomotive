"use client"

import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { ReactQueryDevtools } from "@tanstack/react-query-devtools"



export const revalidate = 0


const AutoHubProvider = ({ children }) => 
{
    const queryClient = new QueryClient();

    return (
        <QueryClientProvider 
          client={queryClient}
        >
          { children }
          <ReactQueryDevtools initialIsOpen={false} />
        </QueryClientProvider>
    )
}

export default AutoHubProvider