# Generated TypeScript README
This README will guide you through the process of using the generated JavaScript SDK package for the connector `example`. It will also provide examples on how to use your generated SDK to call your Data Connect queries and mutations.

**If you're looking for the `React README`, you can find it at [`dataconnect-generated/react/README.md`](./react/README.md)**

***NOTE:** This README is generated alongside the generated SDK. If you make changes to this file, they will be overwritten when the SDK is regenerated.*

# Table of Contents
- [**Overview**](#generated-javascript-readme)
- [**Accessing the connector**](#accessing-the-connector)
  - [*Connecting to the local Emulator*](#connecting-to-the-local-emulator)
- [**Queries**](#queries)
  - [*GetAgent*](#getagent)
  - [*ListAgents*](#listagents)
  - [*GetTrace*](#gettrace)
  - [*ListTraces*](#listtraces)
  - [*GetEvent*](#getevent)
  - [*ListEvents*](#listevents)
  - [*GetDiagnosis*](#getdiagnosis)
  - [*ListDiagnoses*](#listdiagnoses)
  - [*GetTest*](#gettest)
  - [*ListTests*](#listtests)
- [**Mutations**](#mutations)
  - [*CreateAgent*](#createagent)
  - [*UpdateAgent*](#updateagent)
  - [*DeleteAgent*](#deleteagent)
  - [*CreateTrace*](#createtrace)
  - [*UpdateTrace*](#updatetrace)
  - [*DeleteTrace*](#deletetrace)
  - [*CreateEvent*](#createevent)
  - [*DeleteEvent*](#deleteevent)
  - [*CreateFailureDiagnosis*](#createfailurediagnosis)
  - [*UpdateDiagnosis*](#updatediagnosis)
  - [*DeleteDiagnosis*](#deletediagnosis)
  - [*CreateRegressionTest*](#createregressiontest)
  - [*UpdateTestStatus*](#updateteststatus)
  - [*DeleteTest*](#deletetest)

# Accessing the connector
A connector is a collection of Queries and Mutations. One SDK is generated for each connector - this SDK is generated for the connector `example`. You can find more information about connectors in the [Data Connect documentation](https://firebase.google.com/docs/data-connect#how-does).

You can use this generated SDK by importing from the package `@dataconnect/generated` as shown below. Both CommonJS and ESM imports are supported.

You can also follow the instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#set-client).

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
```

## Connecting to the local Emulator
By default, the connector will connect to the production service.

To connect to the emulator, you can use the following code.
You can also follow the emulator instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#instrument-clients).

```typescript
import { connectDataConnectEmulator, getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
connectDataConnectEmulator(dataConnect, 'localhost', 9399);
```

After it's initialized, you can call your Data Connect [queries](#queries) and [mutations](#mutations) from your generated SDK.

# Queries

There are two ways to execute a Data Connect Query using the generated Web SDK:
- Using a Query Reference function, which returns a `QueryRef`
  - The `QueryRef` can be used as an argument to `executeQuery()`, which will execute the Query and return a `QueryPromise`
- Using an action shortcut function, which returns a `QueryPromise`
  - Calling the action shortcut function will execute the Query and return a `QueryPromise`

The following is true for both the action shortcut function and the `QueryRef` function:
- The `QueryPromise` returned will resolve to the result of the Query once it has finished executing
- If the Query accepts arguments, both the action shortcut function and the `QueryRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Query
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each query. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-queries).

## GetAgent
You can execute the `GetAgent` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getAgent(vars: GetAgentVariables, options?: ExecuteQueryOptions): QueryPromise<GetAgentData, GetAgentVariables>;

interface GetAgentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetAgentVariables): QueryRef<GetAgentData, GetAgentVariables>;
}
export const getAgentRef: GetAgentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getAgent(dc: DataConnect, vars: GetAgentVariables, options?: ExecuteQueryOptions): QueryPromise<GetAgentData, GetAgentVariables>;

interface GetAgentRef {
  ...
  (dc: DataConnect, vars: GetAgentVariables): QueryRef<GetAgentData, GetAgentVariables>;
}
export const getAgentRef: GetAgentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getAgentRef:
```typescript
const name = getAgentRef.operationName;
console.log(name);
```

### Variables
The `GetAgent` query requires an argument of type `GetAgentVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetAgentVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetAgent` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetAgentData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetAgentData {
  agent?: {
    name: string;
    version: string;
    environment: string;
    description?: string | null;
  };
}
```
### Using `GetAgent`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getAgent, GetAgentVariables } from '@dataconnect/generated';

// The `GetAgent` query requires an argument of type `GetAgentVariables`:
const getAgentVars: GetAgentVariables = {
  id: ..., 
};

// Call the `getAgent()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getAgent(getAgentVars);
// Variables can be defined inline as well.
const { data } = await getAgent({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getAgent(dataConnect, getAgentVars);

console.log(data.agent);

// Or, you can use the `Promise` API.
getAgent(getAgentVars).then((response) => {
  const data = response.data;
  console.log(data.agent);
});
```

### Using `GetAgent`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getAgentRef, GetAgentVariables } from '@dataconnect/generated';

// The `GetAgent` query requires an argument of type `GetAgentVariables`:
const getAgentVars: GetAgentVariables = {
  id: ..., 
};

// Call the `getAgentRef()` function to get a reference to the query.
const ref = getAgentRef(getAgentVars);
// Variables can be defined inline as well.
const ref = getAgentRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getAgentRef(dataConnect, getAgentVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.agent);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.agent);
});
```

## ListAgents
You can execute the `ListAgents` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listAgents(options?: ExecuteQueryOptions): QueryPromise<ListAgentsData, undefined>;

interface ListAgentsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListAgentsData, undefined>;
}
export const listAgentsRef: ListAgentsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listAgents(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListAgentsData, undefined>;

interface ListAgentsRef {
  ...
  (dc: DataConnect): QueryRef<ListAgentsData, undefined>;
}
export const listAgentsRef: ListAgentsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listAgentsRef:
```typescript
const name = listAgentsRef.operationName;
console.log(name);
```

### Variables
The `ListAgents` query has no variables.
### Return Type
Recall that executing the `ListAgents` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListAgentsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListAgentsData {
  agents: ({
    name: string;
    version: string;
    environment: string;
  })[];
}
```
### Using `ListAgents`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listAgents } from '@dataconnect/generated';


// Call the `listAgents()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listAgents();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listAgents(dataConnect);

console.log(data.agents);

// Or, you can use the `Promise` API.
listAgents().then((response) => {
  const data = response.data;
  console.log(data.agents);
});
```

### Using `ListAgents`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listAgentsRef } from '@dataconnect/generated';


// Call the `listAgentsRef()` function to get a reference to the query.
const ref = listAgentsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listAgentsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.agents);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.agents);
});
```

## GetTrace
You can execute the `GetTrace` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getTrace(vars: GetTraceVariables, options?: ExecuteQueryOptions): QueryPromise<GetTraceData, GetTraceVariables>;

interface GetTraceRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetTraceVariables): QueryRef<GetTraceData, GetTraceVariables>;
}
export const getTraceRef: GetTraceRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getTrace(dc: DataConnect, vars: GetTraceVariables, options?: ExecuteQueryOptions): QueryPromise<GetTraceData, GetTraceVariables>;

interface GetTraceRef {
  ...
  (dc: DataConnect, vars: GetTraceVariables): QueryRef<GetTraceData, GetTraceVariables>;
}
export const getTraceRef: GetTraceRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getTraceRef:
```typescript
const name = getTraceRef.operationName;
console.log(name);
```

### Variables
The `GetTrace` query requires an argument of type `GetTraceVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetTraceVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetTrace` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetTraceData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetTraceData {
  trace?: {
    status: string;
    latencyMs?: number | null;
    modelUsed?: string | null;
  };
}
```
### Using `GetTrace`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getTrace, GetTraceVariables } from '@dataconnect/generated';

// The `GetTrace` query requires an argument of type `GetTraceVariables`:
const getTraceVars: GetTraceVariables = {
  id: ..., 
};

// Call the `getTrace()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getTrace(getTraceVars);
// Variables can be defined inline as well.
const { data } = await getTrace({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getTrace(dataConnect, getTraceVars);

console.log(data.trace);

// Or, you can use the `Promise` API.
getTrace(getTraceVars).then((response) => {
  const data = response.data;
  console.log(data.trace);
});
```

### Using `GetTrace`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getTraceRef, GetTraceVariables } from '@dataconnect/generated';

// The `GetTrace` query requires an argument of type `GetTraceVariables`:
const getTraceVars: GetTraceVariables = {
  id: ..., 
};

// Call the `getTraceRef()` function to get a reference to the query.
const ref = getTraceRef(getTraceVars);
// Variables can be defined inline as well.
const ref = getTraceRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getTraceRef(dataConnect, getTraceVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.trace);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.trace);
});
```

## ListTraces
You can execute the `ListTraces` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listTraces(options?: ExecuteQueryOptions): QueryPromise<ListTracesData, undefined>;

interface ListTracesRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListTracesData, undefined>;
}
export const listTracesRef: ListTracesRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listTraces(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListTracesData, undefined>;

interface ListTracesRef {
  ...
  (dc: DataConnect): QueryRef<ListTracesData, undefined>;
}
export const listTracesRef: ListTracesRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listTracesRef:
```typescript
const name = listTracesRef.operationName;
console.log(name);
```

### Variables
The `ListTraces` query has no variables.
### Return Type
Recall that executing the `ListTraces` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListTracesData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListTracesData {
  traces: ({
    timestamp: TimestampString;
    status: string;
    modelUsed?: string | null;
  })[];
}
```
### Using `ListTraces`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listTraces } from '@dataconnect/generated';


// Call the `listTraces()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listTraces();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listTraces(dataConnect);

console.log(data.traces);

// Or, you can use the `Promise` API.
listTraces().then((response) => {
  const data = response.data;
  console.log(data.traces);
});
```

### Using `ListTraces`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listTracesRef } from '@dataconnect/generated';


// Call the `listTracesRef()` function to get a reference to the query.
const ref = listTracesRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listTracesRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.traces);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.traces);
});
```

## GetEvent
You can execute the `GetEvent` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getEvent(vars: GetEventVariables, options?: ExecuteQueryOptions): QueryPromise<GetEventData, GetEventVariables>;

interface GetEventRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetEventVariables): QueryRef<GetEventData, GetEventVariables>;
}
export const getEventRef: GetEventRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getEvent(dc: DataConnect, vars: GetEventVariables, options?: ExecuteQueryOptions): QueryPromise<GetEventData, GetEventVariables>;

interface GetEventRef {
  ...
  (dc: DataConnect, vars: GetEventVariables): QueryRef<GetEventData, GetEventVariables>;
}
export const getEventRef: GetEventRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getEventRef:
```typescript
const name = getEventRef.operationName;
console.log(name);
```

### Variables
The `GetEvent` query requires an argument of type `GetEventVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetEventVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetEvent` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetEventData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetEventData {
  event?: {
    type: string;
    timestamp: TimestampString;
    payload: string;
  };
}
```
### Using `GetEvent`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getEvent, GetEventVariables } from '@dataconnect/generated';

// The `GetEvent` query requires an argument of type `GetEventVariables`:
const getEventVars: GetEventVariables = {
  id: ..., 
};

// Call the `getEvent()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getEvent(getEventVars);
// Variables can be defined inline as well.
const { data } = await getEvent({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getEvent(dataConnect, getEventVars);

console.log(data.event);

// Or, you can use the `Promise` API.
getEvent(getEventVars).then((response) => {
  const data = response.data;
  console.log(data.event);
});
```

### Using `GetEvent`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getEventRef, GetEventVariables } from '@dataconnect/generated';

// The `GetEvent` query requires an argument of type `GetEventVariables`:
const getEventVars: GetEventVariables = {
  id: ..., 
};

// Call the `getEventRef()` function to get a reference to the query.
const ref = getEventRef(getEventVars);
// Variables can be defined inline as well.
const ref = getEventRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getEventRef(dataConnect, getEventVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.event);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.event);
});
```

## ListEvents
You can execute the `ListEvents` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listEvents(options?: ExecuteQueryOptions): QueryPromise<ListEventsData, undefined>;

interface ListEventsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListEventsData, undefined>;
}
export const listEventsRef: ListEventsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listEvents(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListEventsData, undefined>;

interface ListEventsRef {
  ...
  (dc: DataConnect): QueryRef<ListEventsData, undefined>;
}
export const listEventsRef: ListEventsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listEventsRef:
```typescript
const name = listEventsRef.operationName;
console.log(name);
```

### Variables
The `ListEvents` query has no variables.
### Return Type
Recall that executing the `ListEvents` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListEventsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListEventsData {
  events: ({
    type: string;
    timestamp: TimestampString;
  })[];
}
```
### Using `ListEvents`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listEvents } from '@dataconnect/generated';


// Call the `listEvents()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listEvents();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listEvents(dataConnect);

console.log(data.events);

// Or, you can use the `Promise` API.
listEvents().then((response) => {
  const data = response.data;
  console.log(data.events);
});
```

### Using `ListEvents`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listEventsRef } from '@dataconnect/generated';


// Call the `listEventsRef()` function to get a reference to the query.
const ref = listEventsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listEventsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.events);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.events);
});
```

## GetDiagnosis
You can execute the `GetDiagnosis` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getDiagnosis(vars: GetDiagnosisVariables, options?: ExecuteQueryOptions): QueryPromise<GetDiagnosisData, GetDiagnosisVariables>;

interface GetDiagnosisRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetDiagnosisVariables): QueryRef<GetDiagnosisData, GetDiagnosisVariables>;
}
export const getDiagnosisRef: GetDiagnosisRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getDiagnosis(dc: DataConnect, vars: GetDiagnosisVariables, options?: ExecuteQueryOptions): QueryPromise<GetDiagnosisData, GetDiagnosisVariables>;

interface GetDiagnosisRef {
  ...
  (dc: DataConnect, vars: GetDiagnosisVariables): QueryRef<GetDiagnosisData, GetDiagnosisVariables>;
}
export const getDiagnosisRef: GetDiagnosisRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getDiagnosisRef:
```typescript
const name = getDiagnosisRef.operationName;
console.log(name);
```

### Variables
The `GetDiagnosis` query requires an argument of type `GetDiagnosisVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetDiagnosisVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetDiagnosis` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetDiagnosisData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetDiagnosisData {
  failureDiagnosis?: {
    rootCauseSummary: string;
    confidenceScore: number;
    suggestedFix?: string | null;
  };
}
```
### Using `GetDiagnosis`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getDiagnosis, GetDiagnosisVariables } from '@dataconnect/generated';

// The `GetDiagnosis` query requires an argument of type `GetDiagnosisVariables`:
const getDiagnosisVars: GetDiagnosisVariables = {
  id: ..., 
};

// Call the `getDiagnosis()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getDiagnosis(getDiagnosisVars);
// Variables can be defined inline as well.
const { data } = await getDiagnosis({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getDiagnosis(dataConnect, getDiagnosisVars);

console.log(data.failureDiagnosis);

// Or, you can use the `Promise` API.
getDiagnosis(getDiagnosisVars).then((response) => {
  const data = response.data;
  console.log(data.failureDiagnosis);
});
```

### Using `GetDiagnosis`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getDiagnosisRef, GetDiagnosisVariables } from '@dataconnect/generated';

// The `GetDiagnosis` query requires an argument of type `GetDiagnosisVariables`:
const getDiagnosisVars: GetDiagnosisVariables = {
  id: ..., 
};

// Call the `getDiagnosisRef()` function to get a reference to the query.
const ref = getDiagnosisRef(getDiagnosisVars);
// Variables can be defined inline as well.
const ref = getDiagnosisRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getDiagnosisRef(dataConnect, getDiagnosisVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.failureDiagnosis);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.failureDiagnosis);
});
```

## ListDiagnoses
You can execute the `ListDiagnoses` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listDiagnoses(options?: ExecuteQueryOptions): QueryPromise<ListDiagnosesData, undefined>;

interface ListDiagnosesRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListDiagnosesData, undefined>;
}
export const listDiagnosesRef: ListDiagnosesRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listDiagnoses(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListDiagnosesData, undefined>;

interface ListDiagnosesRef {
  ...
  (dc: DataConnect): QueryRef<ListDiagnosesData, undefined>;
}
export const listDiagnosesRef: ListDiagnosesRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listDiagnosesRef:
```typescript
const name = listDiagnosesRef.operationName;
console.log(name);
```

### Variables
The `ListDiagnoses` query has no variables.
### Return Type
Recall that executing the `ListDiagnoses` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListDiagnosesData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListDiagnosesData {
  failureDiagnoses: ({
    rootCauseSummary: string;
    confidenceScore: number;
  })[];
}
```
### Using `ListDiagnoses`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listDiagnoses } from '@dataconnect/generated';


// Call the `listDiagnoses()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listDiagnoses();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listDiagnoses(dataConnect);

console.log(data.failureDiagnoses);

// Or, you can use the `Promise` API.
listDiagnoses().then((response) => {
  const data = response.data;
  console.log(data.failureDiagnoses);
});
```

### Using `ListDiagnoses`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listDiagnosesRef } from '@dataconnect/generated';


// Call the `listDiagnosesRef()` function to get a reference to the query.
const ref = listDiagnosesRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listDiagnosesRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.failureDiagnoses);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.failureDiagnoses);
});
```

## GetTest
You can execute the `GetTest` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getTest(vars: GetTestVariables, options?: ExecuteQueryOptions): QueryPromise<GetTestData, GetTestVariables>;

interface GetTestRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetTestVariables): QueryRef<GetTestData, GetTestVariables>;
}
export const getTestRef: GetTestRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getTest(dc: DataConnect, vars: GetTestVariables, options?: ExecuteQueryOptions): QueryPromise<GetTestData, GetTestVariables>;

interface GetTestRef {
  ...
  (dc: DataConnect, vars: GetTestVariables): QueryRef<GetTestData, GetTestVariables>;
}
export const getTestRef: GetTestRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getTestRef:
```typescript
const name = getTestRef.operationName;
console.log(name);
```

### Variables
The `GetTest` query requires an argument of type `GetTestVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetTestVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetTest` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetTestData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetTestData {
  regressionTest?: {
    name: string;
    expectedOutput: string;
    lastRunStatus?: string | null;
  };
}
```
### Using `GetTest`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getTest, GetTestVariables } from '@dataconnect/generated';

// The `GetTest` query requires an argument of type `GetTestVariables`:
const getTestVars: GetTestVariables = {
  id: ..., 
};

// Call the `getTest()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getTest(getTestVars);
// Variables can be defined inline as well.
const { data } = await getTest({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getTest(dataConnect, getTestVars);

console.log(data.regressionTest);

// Or, you can use the `Promise` API.
getTest(getTestVars).then((response) => {
  const data = response.data;
  console.log(data.regressionTest);
});
```

### Using `GetTest`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getTestRef, GetTestVariables } from '@dataconnect/generated';

// The `GetTest` query requires an argument of type `GetTestVariables`:
const getTestVars: GetTestVariables = {
  id: ..., 
};

// Call the `getTestRef()` function to get a reference to the query.
const ref = getTestRef(getTestVars);
// Variables can be defined inline as well.
const ref = getTestRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getTestRef(dataConnect, getTestVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.regressionTest);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.regressionTest);
});
```

## ListTests
You can execute the `ListTests` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listTests(options?: ExecuteQueryOptions): QueryPromise<ListTestsData, undefined>;

interface ListTestsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListTestsData, undefined>;
}
export const listTestsRef: ListTestsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listTests(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListTestsData, undefined>;

interface ListTestsRef {
  ...
  (dc: DataConnect): QueryRef<ListTestsData, undefined>;
}
export const listTestsRef: ListTestsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listTestsRef:
```typescript
const name = listTestsRef.operationName;
console.log(name);
```

### Variables
The `ListTests` query has no variables.
### Return Type
Recall that executing the `ListTests` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListTestsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListTestsData {
  regressionTests: ({
    name: string;
    lastRunStatus?: string | null;
  })[];
}
```
### Using `ListTests`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listTests } from '@dataconnect/generated';


// Call the `listTests()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listTests();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listTests(dataConnect);

console.log(data.regressionTests);

// Or, you can use the `Promise` API.
listTests().then((response) => {
  const data = response.data;
  console.log(data.regressionTests);
});
```

### Using `ListTests`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listTestsRef } from '@dataconnect/generated';


// Call the `listTestsRef()` function to get a reference to the query.
const ref = listTestsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listTestsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.regressionTests);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.regressionTests);
});
```

# Mutations

There are two ways to execute a Data Connect Mutation using the generated Web SDK:
- Using a Mutation Reference function, which returns a `MutationRef`
  - The `MutationRef` can be used as an argument to `executeMutation()`, which will execute the Mutation and return a `MutationPromise`
- Using an action shortcut function, which returns a `MutationPromise`
  - Calling the action shortcut function will execute the Mutation and return a `MutationPromise`

The following is true for both the action shortcut function and the `MutationRef` function:
- The `MutationPromise` returned will resolve to the result of the Mutation once it has finished executing
- If the Mutation accepts arguments, both the action shortcut function and the `MutationRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Mutation
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each mutation. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-mutations).

## CreateAgent
You can execute the `CreateAgent` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createAgent(vars: CreateAgentVariables): MutationPromise<CreateAgentData, CreateAgentVariables>;

interface CreateAgentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateAgentVariables): MutationRef<CreateAgentData, CreateAgentVariables>;
}
export const createAgentRef: CreateAgentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createAgent(dc: DataConnect, vars: CreateAgentVariables): MutationPromise<CreateAgentData, CreateAgentVariables>;

interface CreateAgentRef {
  ...
  (dc: DataConnect, vars: CreateAgentVariables): MutationRef<CreateAgentData, CreateAgentVariables>;
}
export const createAgentRef: CreateAgentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createAgentRef:
```typescript
const name = createAgentRef.operationName;
console.log(name);
```

### Variables
The `CreateAgent` mutation requires an argument of type `CreateAgentVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateAgentVariables {
  name: string;
  version: string;
  env: string;
}
```
### Return Type
Recall that executing the `CreateAgent` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateAgentData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateAgentData {
  agent_insert: Agent_Key;
}
```
### Using `CreateAgent`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createAgent, CreateAgentVariables } from '@dataconnect/generated';

// The `CreateAgent` mutation requires an argument of type `CreateAgentVariables`:
const createAgentVars: CreateAgentVariables = {
  name: ..., 
  version: ..., 
  env: ..., 
};

// Call the `createAgent()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createAgent(createAgentVars);
// Variables can be defined inline as well.
const { data } = await createAgent({ name: ..., version: ..., env: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createAgent(dataConnect, createAgentVars);

console.log(data.agent_insert);

// Or, you can use the `Promise` API.
createAgent(createAgentVars).then((response) => {
  const data = response.data;
  console.log(data.agent_insert);
});
```

### Using `CreateAgent`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createAgentRef, CreateAgentVariables } from '@dataconnect/generated';

// The `CreateAgent` mutation requires an argument of type `CreateAgentVariables`:
const createAgentVars: CreateAgentVariables = {
  name: ..., 
  version: ..., 
  env: ..., 
};

// Call the `createAgentRef()` function to get a reference to the mutation.
const ref = createAgentRef(createAgentVars);
// Variables can be defined inline as well.
const ref = createAgentRef({ name: ..., version: ..., env: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createAgentRef(dataConnect, createAgentVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.agent_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.agent_insert);
});
```

## UpdateAgent
You can execute the `UpdateAgent` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateAgent(vars: UpdateAgentVariables): MutationPromise<UpdateAgentData, UpdateAgentVariables>;

interface UpdateAgentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateAgentVariables): MutationRef<UpdateAgentData, UpdateAgentVariables>;
}
export const updateAgentRef: UpdateAgentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateAgent(dc: DataConnect, vars: UpdateAgentVariables): MutationPromise<UpdateAgentData, UpdateAgentVariables>;

interface UpdateAgentRef {
  ...
  (dc: DataConnect, vars: UpdateAgentVariables): MutationRef<UpdateAgentData, UpdateAgentVariables>;
}
export const updateAgentRef: UpdateAgentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateAgentRef:
```typescript
const name = updateAgentRef.operationName;
console.log(name);
```

### Variables
The `UpdateAgent` mutation requires an argument of type `UpdateAgentVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateAgentVariables {
  id: UUIDString;
  description?: string | null;
}
```
### Return Type
Recall that executing the `UpdateAgent` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateAgentData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateAgentData {
  agent_update?: Agent_Key | null;
}
```
### Using `UpdateAgent`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateAgent, UpdateAgentVariables } from '@dataconnect/generated';

// The `UpdateAgent` mutation requires an argument of type `UpdateAgentVariables`:
const updateAgentVars: UpdateAgentVariables = {
  id: ..., 
  description: ..., // optional
};

// Call the `updateAgent()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateAgent(updateAgentVars);
// Variables can be defined inline as well.
const { data } = await updateAgent({ id: ..., description: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateAgent(dataConnect, updateAgentVars);

console.log(data.agent_update);

// Or, you can use the `Promise` API.
updateAgent(updateAgentVars).then((response) => {
  const data = response.data;
  console.log(data.agent_update);
});
```

### Using `UpdateAgent`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateAgentRef, UpdateAgentVariables } from '@dataconnect/generated';

// The `UpdateAgent` mutation requires an argument of type `UpdateAgentVariables`:
const updateAgentVars: UpdateAgentVariables = {
  id: ..., 
  description: ..., // optional
};

// Call the `updateAgentRef()` function to get a reference to the mutation.
const ref = updateAgentRef(updateAgentVars);
// Variables can be defined inline as well.
const ref = updateAgentRef({ id: ..., description: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateAgentRef(dataConnect, updateAgentVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.agent_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.agent_update);
});
```

## DeleteAgent
You can execute the `DeleteAgent` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteAgent(vars: DeleteAgentVariables): MutationPromise<DeleteAgentData, DeleteAgentVariables>;

interface DeleteAgentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteAgentVariables): MutationRef<DeleteAgentData, DeleteAgentVariables>;
}
export const deleteAgentRef: DeleteAgentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteAgent(dc: DataConnect, vars: DeleteAgentVariables): MutationPromise<DeleteAgentData, DeleteAgentVariables>;

interface DeleteAgentRef {
  ...
  (dc: DataConnect, vars: DeleteAgentVariables): MutationRef<DeleteAgentData, DeleteAgentVariables>;
}
export const deleteAgentRef: DeleteAgentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteAgentRef:
```typescript
const name = deleteAgentRef.operationName;
console.log(name);
```

### Variables
The `DeleteAgent` mutation requires an argument of type `DeleteAgentVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteAgentVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteAgent` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteAgentData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteAgentData {
  agent_delete?: Agent_Key | null;
}
```
### Using `DeleteAgent`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteAgent, DeleteAgentVariables } from '@dataconnect/generated';

// The `DeleteAgent` mutation requires an argument of type `DeleteAgentVariables`:
const deleteAgentVars: DeleteAgentVariables = {
  id: ..., 
};

// Call the `deleteAgent()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteAgent(deleteAgentVars);
// Variables can be defined inline as well.
const { data } = await deleteAgent({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteAgent(dataConnect, deleteAgentVars);

console.log(data.agent_delete);

// Or, you can use the `Promise` API.
deleteAgent(deleteAgentVars).then((response) => {
  const data = response.data;
  console.log(data.agent_delete);
});
```

### Using `DeleteAgent`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteAgentRef, DeleteAgentVariables } from '@dataconnect/generated';

// The `DeleteAgent` mutation requires an argument of type `DeleteAgentVariables`:
const deleteAgentVars: DeleteAgentVariables = {
  id: ..., 
};

// Call the `deleteAgentRef()` function to get a reference to the mutation.
const ref = deleteAgentRef(deleteAgentVars);
// Variables can be defined inline as well.
const ref = deleteAgentRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteAgentRef(dataConnect, deleteAgentVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.agent_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.agent_delete);
});
```

## CreateTrace
You can execute the `CreateTrace` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createTrace(vars: CreateTraceVariables): MutationPromise<CreateTraceData, CreateTraceVariables>;

interface CreateTraceRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateTraceVariables): MutationRef<CreateTraceData, CreateTraceVariables>;
}
export const createTraceRef: CreateTraceRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createTrace(dc: DataConnect, vars: CreateTraceVariables): MutationPromise<CreateTraceData, CreateTraceVariables>;

interface CreateTraceRef {
  ...
  (dc: DataConnect, vars: CreateTraceVariables): MutationRef<CreateTraceData, CreateTraceVariables>;
}
export const createTraceRef: CreateTraceRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createTraceRef:
```typescript
const name = createTraceRef.operationName;
console.log(name);
```

### Variables
The `CreateTrace` mutation requires an argument of type `CreateTraceVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateTraceVariables {
  timestamp: TimestampString;
  status: string;
  input: string;
  output: string;
  agentId: UUIDString;
}
```
### Return Type
Recall that executing the `CreateTrace` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateTraceData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateTraceData {
  trace_insert: Trace_Key;
}
```
### Using `CreateTrace`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createTrace, CreateTraceVariables } from '@dataconnect/generated';

// The `CreateTrace` mutation requires an argument of type `CreateTraceVariables`:
const createTraceVars: CreateTraceVariables = {
  timestamp: ..., 
  status: ..., 
  input: ..., 
  output: ..., 
  agentId: ..., 
};

// Call the `createTrace()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createTrace(createTraceVars);
// Variables can be defined inline as well.
const { data } = await createTrace({ timestamp: ..., status: ..., input: ..., output: ..., agentId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createTrace(dataConnect, createTraceVars);

console.log(data.trace_insert);

// Or, you can use the `Promise` API.
createTrace(createTraceVars).then((response) => {
  const data = response.data;
  console.log(data.trace_insert);
});
```

### Using `CreateTrace`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createTraceRef, CreateTraceVariables } from '@dataconnect/generated';

// The `CreateTrace` mutation requires an argument of type `CreateTraceVariables`:
const createTraceVars: CreateTraceVariables = {
  timestamp: ..., 
  status: ..., 
  input: ..., 
  output: ..., 
  agentId: ..., 
};

// Call the `createTraceRef()` function to get a reference to the mutation.
const ref = createTraceRef(createTraceVars);
// Variables can be defined inline as well.
const ref = createTraceRef({ timestamp: ..., status: ..., input: ..., output: ..., agentId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createTraceRef(dataConnect, createTraceVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.trace_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.trace_insert);
});
```

## UpdateTrace
You can execute the `UpdateTrace` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateTrace(vars: UpdateTraceVariables): MutationPromise<UpdateTraceData, UpdateTraceVariables>;

interface UpdateTraceRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateTraceVariables): MutationRef<UpdateTraceData, UpdateTraceVariables>;
}
export const updateTraceRef: UpdateTraceRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateTrace(dc: DataConnect, vars: UpdateTraceVariables): MutationPromise<UpdateTraceData, UpdateTraceVariables>;

interface UpdateTraceRef {
  ...
  (dc: DataConnect, vars: UpdateTraceVariables): MutationRef<UpdateTraceData, UpdateTraceVariables>;
}
export const updateTraceRef: UpdateTraceRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateTraceRef:
```typescript
const name = updateTraceRef.operationName;
console.log(name);
```

### Variables
The `UpdateTrace` mutation requires an argument of type `UpdateTraceVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateTraceVariables {
  id: UUIDString;
  latency?: number | null;
}
```
### Return Type
Recall that executing the `UpdateTrace` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateTraceData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateTraceData {
  trace_update?: Trace_Key | null;
}
```
### Using `UpdateTrace`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateTrace, UpdateTraceVariables } from '@dataconnect/generated';

// The `UpdateTrace` mutation requires an argument of type `UpdateTraceVariables`:
const updateTraceVars: UpdateTraceVariables = {
  id: ..., 
  latency: ..., // optional
};

// Call the `updateTrace()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateTrace(updateTraceVars);
// Variables can be defined inline as well.
const { data } = await updateTrace({ id: ..., latency: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateTrace(dataConnect, updateTraceVars);

console.log(data.trace_update);

// Or, you can use the `Promise` API.
updateTrace(updateTraceVars).then((response) => {
  const data = response.data;
  console.log(data.trace_update);
});
```

### Using `UpdateTrace`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateTraceRef, UpdateTraceVariables } from '@dataconnect/generated';

// The `UpdateTrace` mutation requires an argument of type `UpdateTraceVariables`:
const updateTraceVars: UpdateTraceVariables = {
  id: ..., 
  latency: ..., // optional
};

// Call the `updateTraceRef()` function to get a reference to the mutation.
const ref = updateTraceRef(updateTraceVars);
// Variables can be defined inline as well.
const ref = updateTraceRef({ id: ..., latency: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateTraceRef(dataConnect, updateTraceVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.trace_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.trace_update);
});
```

## DeleteTrace
You can execute the `DeleteTrace` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteTrace(vars: DeleteTraceVariables): MutationPromise<DeleteTraceData, DeleteTraceVariables>;

interface DeleteTraceRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteTraceVariables): MutationRef<DeleteTraceData, DeleteTraceVariables>;
}
export const deleteTraceRef: DeleteTraceRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteTrace(dc: DataConnect, vars: DeleteTraceVariables): MutationPromise<DeleteTraceData, DeleteTraceVariables>;

interface DeleteTraceRef {
  ...
  (dc: DataConnect, vars: DeleteTraceVariables): MutationRef<DeleteTraceData, DeleteTraceVariables>;
}
export const deleteTraceRef: DeleteTraceRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteTraceRef:
```typescript
const name = deleteTraceRef.operationName;
console.log(name);
```

### Variables
The `DeleteTrace` mutation requires an argument of type `DeleteTraceVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteTraceVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteTrace` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteTraceData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteTraceData {
  trace_delete?: Trace_Key | null;
}
```
### Using `DeleteTrace`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteTrace, DeleteTraceVariables } from '@dataconnect/generated';

// The `DeleteTrace` mutation requires an argument of type `DeleteTraceVariables`:
const deleteTraceVars: DeleteTraceVariables = {
  id: ..., 
};

// Call the `deleteTrace()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteTrace(deleteTraceVars);
// Variables can be defined inline as well.
const { data } = await deleteTrace({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteTrace(dataConnect, deleteTraceVars);

console.log(data.trace_delete);

// Or, you can use the `Promise` API.
deleteTrace(deleteTraceVars).then((response) => {
  const data = response.data;
  console.log(data.trace_delete);
});
```

### Using `DeleteTrace`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteTraceRef, DeleteTraceVariables } from '@dataconnect/generated';

// The `DeleteTrace` mutation requires an argument of type `DeleteTraceVariables`:
const deleteTraceVars: DeleteTraceVariables = {
  id: ..., 
};

// Call the `deleteTraceRef()` function to get a reference to the mutation.
const ref = deleteTraceRef(deleteTraceVars);
// Variables can be defined inline as well.
const ref = deleteTraceRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteTraceRef(dataConnect, deleteTraceVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.trace_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.trace_delete);
});
```

## CreateEvent
You can execute the `CreateEvent` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createEvent(vars: CreateEventVariables): MutationPromise<CreateEventData, CreateEventVariables>;

interface CreateEventRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateEventVariables): MutationRef<CreateEventData, CreateEventVariables>;
}
export const createEventRef: CreateEventRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createEvent(dc: DataConnect, vars: CreateEventVariables): MutationPromise<CreateEventData, CreateEventVariables>;

interface CreateEventRef {
  ...
  (dc: DataConnect, vars: CreateEventVariables): MutationRef<CreateEventData, CreateEventVariables>;
}
export const createEventRef: CreateEventRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createEventRef:
```typescript
const name = createEventRef.operationName;
console.log(name);
```

### Variables
The `CreateEvent` mutation requires an argument of type `CreateEventVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateEventVariables {
  type: string;
  time: TimestampString;
  payload: string;
  traceId: UUIDString;
}
```
### Return Type
Recall that executing the `CreateEvent` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateEventData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateEventData {
  event_insert: Event_Key;
}
```
### Using `CreateEvent`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createEvent, CreateEventVariables } from '@dataconnect/generated';

// The `CreateEvent` mutation requires an argument of type `CreateEventVariables`:
const createEventVars: CreateEventVariables = {
  type: ..., 
  time: ..., 
  payload: ..., 
  traceId: ..., 
};

// Call the `createEvent()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createEvent(createEventVars);
// Variables can be defined inline as well.
const { data } = await createEvent({ type: ..., time: ..., payload: ..., traceId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createEvent(dataConnect, createEventVars);

console.log(data.event_insert);

// Or, you can use the `Promise` API.
createEvent(createEventVars).then((response) => {
  const data = response.data;
  console.log(data.event_insert);
});
```

### Using `CreateEvent`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createEventRef, CreateEventVariables } from '@dataconnect/generated';

// The `CreateEvent` mutation requires an argument of type `CreateEventVariables`:
const createEventVars: CreateEventVariables = {
  type: ..., 
  time: ..., 
  payload: ..., 
  traceId: ..., 
};

// Call the `createEventRef()` function to get a reference to the mutation.
const ref = createEventRef(createEventVars);
// Variables can be defined inline as well.
const ref = createEventRef({ type: ..., time: ..., payload: ..., traceId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createEventRef(dataConnect, createEventVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.event_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.event_insert);
});
```

## DeleteEvent
You can execute the `DeleteEvent` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteEvent(vars: DeleteEventVariables): MutationPromise<DeleteEventData, DeleteEventVariables>;

interface DeleteEventRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteEventVariables): MutationRef<DeleteEventData, DeleteEventVariables>;
}
export const deleteEventRef: DeleteEventRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteEvent(dc: DataConnect, vars: DeleteEventVariables): MutationPromise<DeleteEventData, DeleteEventVariables>;

interface DeleteEventRef {
  ...
  (dc: DataConnect, vars: DeleteEventVariables): MutationRef<DeleteEventData, DeleteEventVariables>;
}
export const deleteEventRef: DeleteEventRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteEventRef:
```typescript
const name = deleteEventRef.operationName;
console.log(name);
```

### Variables
The `DeleteEvent` mutation requires an argument of type `DeleteEventVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteEventVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteEvent` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteEventData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteEventData {
  event_delete?: Event_Key | null;
}
```
### Using `DeleteEvent`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteEvent, DeleteEventVariables } from '@dataconnect/generated';

// The `DeleteEvent` mutation requires an argument of type `DeleteEventVariables`:
const deleteEventVars: DeleteEventVariables = {
  id: ..., 
};

// Call the `deleteEvent()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteEvent(deleteEventVars);
// Variables can be defined inline as well.
const { data } = await deleteEvent({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteEvent(dataConnect, deleteEventVars);

console.log(data.event_delete);

// Or, you can use the `Promise` API.
deleteEvent(deleteEventVars).then((response) => {
  const data = response.data;
  console.log(data.event_delete);
});
```

### Using `DeleteEvent`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteEventRef, DeleteEventVariables } from '@dataconnect/generated';

// The `DeleteEvent` mutation requires an argument of type `DeleteEventVariables`:
const deleteEventVars: DeleteEventVariables = {
  id: ..., 
};

// Call the `deleteEventRef()` function to get a reference to the mutation.
const ref = deleteEventRef(deleteEventVars);
// Variables can be defined inline as well.
const ref = deleteEventRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteEventRef(dataConnect, deleteEventVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.event_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.event_delete);
});
```

## CreateFailureDiagnosis
You can execute the `CreateFailureDiagnosis` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createFailureDiagnosis(vars: CreateFailureDiagnosisVariables): MutationPromise<CreateFailureDiagnosisData, CreateFailureDiagnosisVariables>;

interface CreateFailureDiagnosisRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateFailureDiagnosisVariables): MutationRef<CreateFailureDiagnosisData, CreateFailureDiagnosisVariables>;
}
export const createFailureDiagnosisRef: CreateFailureDiagnosisRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createFailureDiagnosis(dc: DataConnect, vars: CreateFailureDiagnosisVariables): MutationPromise<CreateFailureDiagnosisData, CreateFailureDiagnosisVariables>;

interface CreateFailureDiagnosisRef {
  ...
  (dc: DataConnect, vars: CreateFailureDiagnosisVariables): MutationRef<CreateFailureDiagnosisData, CreateFailureDiagnosisVariables>;
}
export const createFailureDiagnosisRef: CreateFailureDiagnosisRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createFailureDiagnosisRef:
```typescript
const name = createFailureDiagnosisRef.operationName;
console.log(name);
```

### Variables
The `CreateFailureDiagnosis` mutation requires an argument of type `CreateFailureDiagnosisVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateFailureDiagnosisVariables {
  root: string;
  score: number;
  traceId: UUIDString;
}
```
### Return Type
Recall that executing the `CreateFailureDiagnosis` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateFailureDiagnosisData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateFailureDiagnosisData {
  failureDiagnosis_insert: FailureDiagnosis_Key;
}
```
### Using `CreateFailureDiagnosis`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createFailureDiagnosis, CreateFailureDiagnosisVariables } from '@dataconnect/generated';

// The `CreateFailureDiagnosis` mutation requires an argument of type `CreateFailureDiagnosisVariables`:
const createFailureDiagnosisVars: CreateFailureDiagnosisVariables = {
  root: ..., 
  score: ..., 
  traceId: ..., 
};

// Call the `createFailureDiagnosis()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createFailureDiagnosis(createFailureDiagnosisVars);
// Variables can be defined inline as well.
const { data } = await createFailureDiagnosis({ root: ..., score: ..., traceId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createFailureDiagnosis(dataConnect, createFailureDiagnosisVars);

console.log(data.failureDiagnosis_insert);

// Or, you can use the `Promise` API.
createFailureDiagnosis(createFailureDiagnosisVars).then((response) => {
  const data = response.data;
  console.log(data.failureDiagnosis_insert);
});
```

### Using `CreateFailureDiagnosis`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createFailureDiagnosisRef, CreateFailureDiagnosisVariables } from '@dataconnect/generated';

// The `CreateFailureDiagnosis` mutation requires an argument of type `CreateFailureDiagnosisVariables`:
const createFailureDiagnosisVars: CreateFailureDiagnosisVariables = {
  root: ..., 
  score: ..., 
  traceId: ..., 
};

// Call the `createFailureDiagnosisRef()` function to get a reference to the mutation.
const ref = createFailureDiagnosisRef(createFailureDiagnosisVars);
// Variables can be defined inline as well.
const ref = createFailureDiagnosisRef({ root: ..., score: ..., traceId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createFailureDiagnosisRef(dataConnect, createFailureDiagnosisVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.failureDiagnosis_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.failureDiagnosis_insert);
});
```

## UpdateDiagnosis
You can execute the `UpdateDiagnosis` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateDiagnosis(vars: UpdateDiagnosisVariables): MutationPromise<UpdateDiagnosisData, UpdateDiagnosisVariables>;

interface UpdateDiagnosisRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateDiagnosisVariables): MutationRef<UpdateDiagnosisData, UpdateDiagnosisVariables>;
}
export const updateDiagnosisRef: UpdateDiagnosisRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateDiagnosis(dc: DataConnect, vars: UpdateDiagnosisVariables): MutationPromise<UpdateDiagnosisData, UpdateDiagnosisVariables>;

interface UpdateDiagnosisRef {
  ...
  (dc: DataConnect, vars: UpdateDiagnosisVariables): MutationRef<UpdateDiagnosisData, UpdateDiagnosisVariables>;
}
export const updateDiagnosisRef: UpdateDiagnosisRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateDiagnosisRef:
```typescript
const name = updateDiagnosisRef.operationName;
console.log(name);
```

### Variables
The `UpdateDiagnosis` mutation requires an argument of type `UpdateDiagnosisVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateDiagnosisVariables {
  id: UUIDString;
  fix?: string | null;
}
```
### Return Type
Recall that executing the `UpdateDiagnosis` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateDiagnosisData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateDiagnosisData {
  failureDiagnosis_update?: FailureDiagnosis_Key | null;
}
```
### Using `UpdateDiagnosis`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateDiagnosis, UpdateDiagnosisVariables } from '@dataconnect/generated';

// The `UpdateDiagnosis` mutation requires an argument of type `UpdateDiagnosisVariables`:
const updateDiagnosisVars: UpdateDiagnosisVariables = {
  id: ..., 
  fix: ..., // optional
};

// Call the `updateDiagnosis()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateDiagnosis(updateDiagnosisVars);
// Variables can be defined inline as well.
const { data } = await updateDiagnosis({ id: ..., fix: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateDiagnosis(dataConnect, updateDiagnosisVars);

console.log(data.failureDiagnosis_update);

// Or, you can use the `Promise` API.
updateDiagnosis(updateDiagnosisVars).then((response) => {
  const data = response.data;
  console.log(data.failureDiagnosis_update);
});
```

### Using `UpdateDiagnosis`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateDiagnosisRef, UpdateDiagnosisVariables } from '@dataconnect/generated';

// The `UpdateDiagnosis` mutation requires an argument of type `UpdateDiagnosisVariables`:
const updateDiagnosisVars: UpdateDiagnosisVariables = {
  id: ..., 
  fix: ..., // optional
};

// Call the `updateDiagnosisRef()` function to get a reference to the mutation.
const ref = updateDiagnosisRef(updateDiagnosisVars);
// Variables can be defined inline as well.
const ref = updateDiagnosisRef({ id: ..., fix: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateDiagnosisRef(dataConnect, updateDiagnosisVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.failureDiagnosis_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.failureDiagnosis_update);
});
```

## DeleteDiagnosis
You can execute the `DeleteDiagnosis` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteDiagnosis(vars: DeleteDiagnosisVariables): MutationPromise<DeleteDiagnosisData, DeleteDiagnosisVariables>;

interface DeleteDiagnosisRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteDiagnosisVariables): MutationRef<DeleteDiagnosisData, DeleteDiagnosisVariables>;
}
export const deleteDiagnosisRef: DeleteDiagnosisRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteDiagnosis(dc: DataConnect, vars: DeleteDiagnosisVariables): MutationPromise<DeleteDiagnosisData, DeleteDiagnosisVariables>;

interface DeleteDiagnosisRef {
  ...
  (dc: DataConnect, vars: DeleteDiagnosisVariables): MutationRef<DeleteDiagnosisData, DeleteDiagnosisVariables>;
}
export const deleteDiagnosisRef: DeleteDiagnosisRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteDiagnosisRef:
```typescript
const name = deleteDiagnosisRef.operationName;
console.log(name);
```

### Variables
The `DeleteDiagnosis` mutation requires an argument of type `DeleteDiagnosisVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteDiagnosisVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteDiagnosis` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteDiagnosisData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteDiagnosisData {
  failureDiagnosis_delete?: FailureDiagnosis_Key | null;
}
```
### Using `DeleteDiagnosis`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteDiagnosis, DeleteDiagnosisVariables } from '@dataconnect/generated';

// The `DeleteDiagnosis` mutation requires an argument of type `DeleteDiagnosisVariables`:
const deleteDiagnosisVars: DeleteDiagnosisVariables = {
  id: ..., 
};

// Call the `deleteDiagnosis()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteDiagnosis(deleteDiagnosisVars);
// Variables can be defined inline as well.
const { data } = await deleteDiagnosis({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteDiagnosis(dataConnect, deleteDiagnosisVars);

console.log(data.failureDiagnosis_delete);

// Or, you can use the `Promise` API.
deleteDiagnosis(deleteDiagnosisVars).then((response) => {
  const data = response.data;
  console.log(data.failureDiagnosis_delete);
});
```

### Using `DeleteDiagnosis`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteDiagnosisRef, DeleteDiagnosisVariables } from '@dataconnect/generated';

// The `DeleteDiagnosis` mutation requires an argument of type `DeleteDiagnosisVariables`:
const deleteDiagnosisVars: DeleteDiagnosisVariables = {
  id: ..., 
};

// Call the `deleteDiagnosisRef()` function to get a reference to the mutation.
const ref = deleteDiagnosisRef(deleteDiagnosisVars);
// Variables can be defined inline as well.
const ref = deleteDiagnosisRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteDiagnosisRef(dataConnect, deleteDiagnosisVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.failureDiagnosis_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.failureDiagnosis_delete);
});
```

## CreateRegressionTest
You can execute the `CreateRegressionTest` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createRegressionTest(vars: CreateRegressionTestVariables): MutationPromise<CreateRegressionTestData, CreateRegressionTestVariables>;

interface CreateRegressionTestRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateRegressionTestVariables): MutationRef<CreateRegressionTestData, CreateRegressionTestVariables>;
}
export const createRegressionTestRef: CreateRegressionTestRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createRegressionTest(dc: DataConnect, vars: CreateRegressionTestVariables): MutationPromise<CreateRegressionTestData, CreateRegressionTestVariables>;

interface CreateRegressionTestRef {
  ...
  (dc: DataConnect, vars: CreateRegressionTestVariables): MutationRef<CreateRegressionTestData, CreateRegressionTestVariables>;
}
export const createRegressionTestRef: CreateRegressionTestRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createRegressionTestRef:
```typescript
const name = createRegressionTestRef.operationName;
console.log(name);
```

### Variables
The `CreateRegressionTest` mutation requires an argument of type `CreateRegressionTestVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateRegressionTestVariables {
  name: string;
  out: string;
  agentId: UUIDString;
  traceId: UUIDString;
}
```
### Return Type
Recall that executing the `CreateRegressionTest` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateRegressionTestData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateRegressionTestData {
  regressionTest_insert: RegressionTest_Key;
}
```
### Using `CreateRegressionTest`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createRegressionTest, CreateRegressionTestVariables } from '@dataconnect/generated';

// The `CreateRegressionTest` mutation requires an argument of type `CreateRegressionTestVariables`:
const createRegressionTestVars: CreateRegressionTestVariables = {
  name: ..., 
  out: ..., 
  agentId: ..., 
  traceId: ..., 
};

// Call the `createRegressionTest()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createRegressionTest(createRegressionTestVars);
// Variables can be defined inline as well.
const { data } = await createRegressionTest({ name: ..., out: ..., agentId: ..., traceId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createRegressionTest(dataConnect, createRegressionTestVars);

console.log(data.regressionTest_insert);

// Or, you can use the `Promise` API.
createRegressionTest(createRegressionTestVars).then((response) => {
  const data = response.data;
  console.log(data.regressionTest_insert);
});
```

### Using `CreateRegressionTest`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createRegressionTestRef, CreateRegressionTestVariables } from '@dataconnect/generated';

// The `CreateRegressionTest` mutation requires an argument of type `CreateRegressionTestVariables`:
const createRegressionTestVars: CreateRegressionTestVariables = {
  name: ..., 
  out: ..., 
  agentId: ..., 
  traceId: ..., 
};

// Call the `createRegressionTestRef()` function to get a reference to the mutation.
const ref = createRegressionTestRef(createRegressionTestVars);
// Variables can be defined inline as well.
const ref = createRegressionTestRef({ name: ..., out: ..., agentId: ..., traceId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createRegressionTestRef(dataConnect, createRegressionTestVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.regressionTest_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.regressionTest_insert);
});
```

## UpdateTestStatus
You can execute the `UpdateTestStatus` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateTestStatus(vars: UpdateTestStatusVariables): MutationPromise<UpdateTestStatusData, UpdateTestStatusVariables>;

interface UpdateTestStatusRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateTestStatusVariables): MutationRef<UpdateTestStatusData, UpdateTestStatusVariables>;
}
export const updateTestStatusRef: UpdateTestStatusRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateTestStatus(dc: DataConnect, vars: UpdateTestStatusVariables): MutationPromise<UpdateTestStatusData, UpdateTestStatusVariables>;

interface UpdateTestStatusRef {
  ...
  (dc: DataConnect, vars: UpdateTestStatusVariables): MutationRef<UpdateTestStatusData, UpdateTestStatusVariables>;
}
export const updateTestStatusRef: UpdateTestStatusRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateTestStatusRef:
```typescript
const name = updateTestStatusRef.operationName;
console.log(name);
```

### Variables
The `UpdateTestStatus` mutation requires an argument of type `UpdateTestStatusVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateTestStatusVariables {
  id: UUIDString;
  status: string;
}
```
### Return Type
Recall that executing the `UpdateTestStatus` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateTestStatusData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateTestStatusData {
  regressionTest_update?: RegressionTest_Key | null;
}
```
### Using `UpdateTestStatus`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateTestStatus, UpdateTestStatusVariables } from '@dataconnect/generated';

// The `UpdateTestStatus` mutation requires an argument of type `UpdateTestStatusVariables`:
const updateTestStatusVars: UpdateTestStatusVariables = {
  id: ..., 
  status: ..., 
};

// Call the `updateTestStatus()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateTestStatus(updateTestStatusVars);
// Variables can be defined inline as well.
const { data } = await updateTestStatus({ id: ..., status: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateTestStatus(dataConnect, updateTestStatusVars);

console.log(data.regressionTest_update);

// Or, you can use the `Promise` API.
updateTestStatus(updateTestStatusVars).then((response) => {
  const data = response.data;
  console.log(data.regressionTest_update);
});
```

### Using `UpdateTestStatus`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateTestStatusRef, UpdateTestStatusVariables } from '@dataconnect/generated';

// The `UpdateTestStatus` mutation requires an argument of type `UpdateTestStatusVariables`:
const updateTestStatusVars: UpdateTestStatusVariables = {
  id: ..., 
  status: ..., 
};

// Call the `updateTestStatusRef()` function to get a reference to the mutation.
const ref = updateTestStatusRef(updateTestStatusVars);
// Variables can be defined inline as well.
const ref = updateTestStatusRef({ id: ..., status: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateTestStatusRef(dataConnect, updateTestStatusVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.regressionTest_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.regressionTest_update);
});
```

## DeleteTest
You can execute the `DeleteTest` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteTest(vars: DeleteTestVariables): MutationPromise<DeleteTestData, DeleteTestVariables>;

interface DeleteTestRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteTestVariables): MutationRef<DeleteTestData, DeleteTestVariables>;
}
export const deleteTestRef: DeleteTestRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteTest(dc: DataConnect, vars: DeleteTestVariables): MutationPromise<DeleteTestData, DeleteTestVariables>;

interface DeleteTestRef {
  ...
  (dc: DataConnect, vars: DeleteTestVariables): MutationRef<DeleteTestData, DeleteTestVariables>;
}
export const deleteTestRef: DeleteTestRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteTestRef:
```typescript
const name = deleteTestRef.operationName;
console.log(name);
```

### Variables
The `DeleteTest` mutation requires an argument of type `DeleteTestVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteTestVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteTest` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteTestData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteTestData {
  regressionTest_delete?: RegressionTest_Key | null;
}
```
### Using `DeleteTest`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteTest, DeleteTestVariables } from '@dataconnect/generated';

// The `DeleteTest` mutation requires an argument of type `DeleteTestVariables`:
const deleteTestVars: DeleteTestVariables = {
  id: ..., 
};

// Call the `deleteTest()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteTest(deleteTestVars);
// Variables can be defined inline as well.
const { data } = await deleteTest({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteTest(dataConnect, deleteTestVars);

console.log(data.regressionTest_delete);

// Or, you can use the `Promise` API.
deleteTest(deleteTestVars).then((response) => {
  const data = response.data;
  console.log(data.regressionTest_delete);
});
```

### Using `DeleteTest`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteTestRef, DeleteTestVariables } from '@dataconnect/generated';

// The `DeleteTest` mutation requires an argument of type `DeleteTestVariables`:
const deleteTestVars: DeleteTestVariables = {
  id: ..., 
};

// Call the `deleteTestRef()` function to get a reference to the mutation.
const ref = deleteTestRef(deleteTestVars);
// Variables can be defined inline as well.
const ref = deleteTestRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteTestRef(dataConnect, deleteTestVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.regressionTest_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.regressionTest_delete);
});
```

