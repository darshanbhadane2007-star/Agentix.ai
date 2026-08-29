# Basic Usage

Always prioritize using a supported framework over using the generated SDK
directly. Supported frameworks simplify the developer experience and help ensure
best practices are followed.




### React
For each operation, there is a wrapper hook that can be used to call the operation.

Here are all of the hooks that get generated:
```ts
import { useCreateAgent, useUpdateAgent, useDeleteAgent, useGetAgent, useListAgents, useCreateTrace, useUpdateTrace, useDeleteTrace, useGetTrace, useListTraces } from '@dataconnect/generated/react';
// The types of these hooks are available in react/index.d.ts

const { data, isPending, isSuccess, isError, error } = useCreateAgent(createAgentVars);

const { data, isPending, isSuccess, isError, error } = useUpdateAgent(updateAgentVars);

const { data, isPending, isSuccess, isError, error } = useDeleteAgent(deleteAgentVars);

const { data, isPending, isSuccess, isError, error } = useGetAgent(getAgentVars);

const { data, isPending, isSuccess, isError, error } = useListAgents();

const { data, isPending, isSuccess, isError, error } = useCreateTrace(createTraceVars);

const { data, isPending, isSuccess, isError, error } = useUpdateTrace(updateTraceVars);

const { data, isPending, isSuccess, isError, error } = useDeleteTrace(deleteTraceVars);

const { data, isPending, isSuccess, isError, error } = useGetTrace(getTraceVars);

const { data, isPending, isSuccess, isError, error } = useListTraces();

```

Here's an example from a different generated SDK:

```ts
import { useListAllMovies } from '@dataconnect/generated/react';

function MyComponent() {
  const { isLoading, data, error } = useListAllMovies();
  if(isLoading) {
    return <div>Loading...</div>
  }
  if(error) {
    return <div> An Error Occurred: {error} </div>
  }
}

// App.tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import MyComponent from './my-component';

function App() {
  const queryClient = new QueryClient();
  return <QueryClientProvider client={queryClient}>
    <MyComponent />
  </QueryClientProvider>
}
```



## Advanced Usage
If a user is not using a supported framework, they can use the generated SDK directly.

Here's an example of how to use it with the first 5 operations:

```js
import { createAgent, updateAgent, deleteAgent, getAgent, listAgents, createTrace, updateTrace, deleteTrace, getTrace, listTraces } from '@dataconnect/generated';


// Operation CreateAgent:  For variables, look at type CreateAgentVars in ../index.d.ts
const { data } = await CreateAgent(dataConnect, createAgentVars);

// Operation UpdateAgent:  For variables, look at type UpdateAgentVars in ../index.d.ts
const { data } = await UpdateAgent(dataConnect, updateAgentVars);

// Operation DeleteAgent:  For variables, look at type DeleteAgentVars in ../index.d.ts
const { data } = await DeleteAgent(dataConnect, deleteAgentVars);

// Operation GetAgent:  For variables, look at type GetAgentVars in ../index.d.ts
const { data } = await GetAgent(dataConnect, getAgentVars);

// Operation ListAgents: 
const { data } = await ListAgents(dataConnect);

// Operation CreateTrace:  For variables, look at type CreateTraceVars in ../index.d.ts
const { data } = await CreateTrace(dataConnect, createTraceVars);

// Operation UpdateTrace:  For variables, look at type UpdateTraceVars in ../index.d.ts
const { data } = await UpdateTrace(dataConnect, updateTraceVars);

// Operation DeleteTrace:  For variables, look at type DeleteTraceVars in ../index.d.ts
const { data } = await DeleteTrace(dataConnect, deleteTraceVars);

// Operation GetTrace:  For variables, look at type GetTraceVars in ../index.d.ts
const { data } = await GetTrace(dataConnect, getTraceVars);

// Operation ListTraces: 
const { data } = await ListTraces(dataConnect);


```