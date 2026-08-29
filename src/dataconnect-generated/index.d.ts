import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, ExecuteQueryOptions, MutationRef, MutationPromise, DataConnectSettings } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;
export const dataConnectSettings: DataConnectSettings;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface Agent_Key {
  id: UUIDString;
  __typename?: 'Agent_Key';
}

export interface CreateAgentData {
  agent_insert: Agent_Key;
}

export interface CreateAgentVariables {
  name: string;
  version: string;
  env: string;
}

export interface CreateEventData {
  event_insert: Event_Key;
}

export interface CreateEventVariables {
  type: string;
  time: TimestampString;
  payload: string;
  traceId: UUIDString;
}

export interface CreateFailureDiagnosisData {
  failureDiagnosis_insert: FailureDiagnosis_Key;
}

export interface CreateFailureDiagnosisVariables {
  root: string;
  score: number;
  traceId: UUIDString;
}

export interface CreateRegressionTestData {
  regressionTest_insert: RegressionTest_Key;
}

export interface CreateRegressionTestVariables {
  name: string;
  out: string;
  agentId: UUIDString;
  traceId: UUIDString;
}

export interface CreateTraceData {
  trace_insert: Trace_Key;
}

export interface CreateTraceVariables {
  timestamp: TimestampString;
  status: string;
  input: string;
  output: string;
  agentId: UUIDString;
}

export interface DeleteAgentData {
  agent_delete?: Agent_Key | null;
}

export interface DeleteAgentVariables {
  id: UUIDString;
}

export interface DeleteDiagnosisData {
  failureDiagnosis_delete?: FailureDiagnosis_Key | null;
}

export interface DeleteDiagnosisVariables {
  id: UUIDString;
}

export interface DeleteEventData {
  event_delete?: Event_Key | null;
}

export interface DeleteEventVariables {
  id: UUIDString;
}

export interface DeleteTestData {
  regressionTest_delete?: RegressionTest_Key | null;
}

export interface DeleteTestVariables {
  id: UUIDString;
}

export interface DeleteTraceData {
  trace_delete?: Trace_Key | null;
}

export interface DeleteTraceVariables {
  id: UUIDString;
}

export interface Event_Key {
  id: UUIDString;
  __typename?: 'Event_Key';
}

export interface FailureDiagnosis_Key {
  id: UUIDString;
  __typename?: 'FailureDiagnosis_Key';
}

export interface GetAgentData {
  agent?: {
    name: string;
    version: string;
    environment: string;
    description?: string | null;
  };
}

export interface GetAgentVariables {
  id: UUIDString;
}

export interface GetDiagnosisData {
  failureDiagnosis?: {
    rootCauseSummary: string;
    confidenceScore: number;
    suggestedFix?: string | null;
  };
}

export interface GetDiagnosisVariables {
  id: UUIDString;
}

export interface GetEventData {
  event?: {
    type: string;
    timestamp: TimestampString;
    payload: string;
  };
}

export interface GetEventVariables {
  id: UUIDString;
}

export interface GetTestData {
  regressionTest?: {
    name: string;
    expectedOutput: string;
    lastRunStatus?: string | null;
  };
}

export interface GetTestVariables {
  id: UUIDString;
}

export interface GetTraceData {
  trace?: {
    status: string;
    latencyMs?: number | null;
    modelUsed?: string | null;
  };
}

export interface GetTraceVariables {
  id: UUIDString;
}

export interface ListAgentsData {
  agents: ({
    name: string;
    version: string;
    environment: string;
  })[];
}

export interface ListDiagnosesData {
  failureDiagnoses: ({
    rootCauseSummary: string;
    confidenceScore: number;
  })[];
}

export interface ListEventsData {
  events: ({
    type: string;
    timestamp: TimestampString;
  })[];
}

export interface ListTestsData {
  regressionTests: ({
    name: string;
    lastRunStatus?: string | null;
  })[];
}

export interface ListTracesData {
  traces: ({
    timestamp: TimestampString;
    status: string;
    modelUsed?: string | null;
  })[];
}

export interface RegressionTest_Key {
  id: UUIDString;
  __typename?: 'RegressionTest_Key';
}

export interface Trace_Key {
  id: UUIDString;
  __typename?: 'Trace_Key';
}

export interface UpdateAgentData {
  agent_update?: Agent_Key | null;
}

export interface UpdateAgentVariables {
  id: UUIDString;
  description?: string | null;
}

export interface UpdateDiagnosisData {
  failureDiagnosis_update?: FailureDiagnosis_Key | null;
}

export interface UpdateDiagnosisVariables {
  id: UUIDString;
  fix?: string | null;
}

export interface UpdateTestStatusData {
  regressionTest_update?: RegressionTest_Key | null;
}

export interface UpdateTestStatusVariables {
  id: UUIDString;
  status: string;
}

export interface UpdateTraceData {
  trace_update?: Trace_Key | null;
}

export interface UpdateTraceVariables {
  id: UUIDString;
  latency?: number | null;
}

interface CreateAgentRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateAgentVariables): MutationRef<CreateAgentData, CreateAgentVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateAgentVariables): MutationRef<CreateAgentData, CreateAgentVariables>;
  operationName: string;
}
export const createAgentRef: CreateAgentRef;

export function createAgent(vars: CreateAgentVariables): MutationPromise<CreateAgentData, CreateAgentVariables>;
export function createAgent(dc: DataConnect, vars: CreateAgentVariables): MutationPromise<CreateAgentData, CreateAgentVariables>;

interface UpdateAgentRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateAgentVariables): MutationRef<UpdateAgentData, UpdateAgentVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateAgentVariables): MutationRef<UpdateAgentData, UpdateAgentVariables>;
  operationName: string;
}
export const updateAgentRef: UpdateAgentRef;

export function updateAgent(vars: UpdateAgentVariables): MutationPromise<UpdateAgentData, UpdateAgentVariables>;
export function updateAgent(dc: DataConnect, vars: UpdateAgentVariables): MutationPromise<UpdateAgentData, UpdateAgentVariables>;

interface DeleteAgentRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteAgentVariables): MutationRef<DeleteAgentData, DeleteAgentVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteAgentVariables): MutationRef<DeleteAgentData, DeleteAgentVariables>;
  operationName: string;
}
export const deleteAgentRef: DeleteAgentRef;

export function deleteAgent(vars: DeleteAgentVariables): MutationPromise<DeleteAgentData, DeleteAgentVariables>;
export function deleteAgent(dc: DataConnect, vars: DeleteAgentVariables): MutationPromise<DeleteAgentData, DeleteAgentVariables>;

interface GetAgentRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetAgentVariables): QueryRef<GetAgentData, GetAgentVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetAgentVariables): QueryRef<GetAgentData, GetAgentVariables>;
  operationName: string;
}
export const getAgentRef: GetAgentRef;

export function getAgent(vars: GetAgentVariables, options?: ExecuteQueryOptions): QueryPromise<GetAgentData, GetAgentVariables>;
export function getAgent(dc: DataConnect, vars: GetAgentVariables, options?: ExecuteQueryOptions): QueryPromise<GetAgentData, GetAgentVariables>;

interface ListAgentsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListAgentsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListAgentsData, undefined>;
  operationName: string;
}
export const listAgentsRef: ListAgentsRef;

export function listAgents(options?: ExecuteQueryOptions): QueryPromise<ListAgentsData, undefined>;
export function listAgents(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListAgentsData, undefined>;

interface CreateTraceRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateTraceVariables): MutationRef<CreateTraceData, CreateTraceVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateTraceVariables): MutationRef<CreateTraceData, CreateTraceVariables>;
  operationName: string;
}
export const createTraceRef: CreateTraceRef;

export function createTrace(vars: CreateTraceVariables): MutationPromise<CreateTraceData, CreateTraceVariables>;
export function createTrace(dc: DataConnect, vars: CreateTraceVariables): MutationPromise<CreateTraceData, CreateTraceVariables>;

interface UpdateTraceRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateTraceVariables): MutationRef<UpdateTraceData, UpdateTraceVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateTraceVariables): MutationRef<UpdateTraceData, UpdateTraceVariables>;
  operationName: string;
}
export const updateTraceRef: UpdateTraceRef;

export function updateTrace(vars: UpdateTraceVariables): MutationPromise<UpdateTraceData, UpdateTraceVariables>;
export function updateTrace(dc: DataConnect, vars: UpdateTraceVariables): MutationPromise<UpdateTraceData, UpdateTraceVariables>;

interface DeleteTraceRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteTraceVariables): MutationRef<DeleteTraceData, DeleteTraceVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteTraceVariables): MutationRef<DeleteTraceData, DeleteTraceVariables>;
  operationName: string;
}
export const deleteTraceRef: DeleteTraceRef;

export function deleteTrace(vars: DeleteTraceVariables): MutationPromise<DeleteTraceData, DeleteTraceVariables>;
export function deleteTrace(dc: DataConnect, vars: DeleteTraceVariables): MutationPromise<DeleteTraceData, DeleteTraceVariables>;

interface GetTraceRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetTraceVariables): QueryRef<GetTraceData, GetTraceVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetTraceVariables): QueryRef<GetTraceData, GetTraceVariables>;
  operationName: string;
}
export const getTraceRef: GetTraceRef;

export function getTrace(vars: GetTraceVariables, options?: ExecuteQueryOptions): QueryPromise<GetTraceData, GetTraceVariables>;
export function getTrace(dc: DataConnect, vars: GetTraceVariables, options?: ExecuteQueryOptions): QueryPromise<GetTraceData, GetTraceVariables>;

interface ListTracesRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListTracesData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListTracesData, undefined>;
  operationName: string;
}
export const listTracesRef: ListTracesRef;

export function listTraces(options?: ExecuteQueryOptions): QueryPromise<ListTracesData, undefined>;
export function listTraces(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListTracesData, undefined>;

interface CreateEventRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateEventVariables): MutationRef<CreateEventData, CreateEventVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateEventVariables): MutationRef<CreateEventData, CreateEventVariables>;
  operationName: string;
}
export const createEventRef: CreateEventRef;

export function createEvent(vars: CreateEventVariables): MutationPromise<CreateEventData, CreateEventVariables>;
export function createEvent(dc: DataConnect, vars: CreateEventVariables): MutationPromise<CreateEventData, CreateEventVariables>;

interface DeleteEventRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteEventVariables): MutationRef<DeleteEventData, DeleteEventVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteEventVariables): MutationRef<DeleteEventData, DeleteEventVariables>;
  operationName: string;
}
export const deleteEventRef: DeleteEventRef;

export function deleteEvent(vars: DeleteEventVariables): MutationPromise<DeleteEventData, DeleteEventVariables>;
export function deleteEvent(dc: DataConnect, vars: DeleteEventVariables): MutationPromise<DeleteEventData, DeleteEventVariables>;

interface GetEventRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetEventVariables): QueryRef<GetEventData, GetEventVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetEventVariables): QueryRef<GetEventData, GetEventVariables>;
  operationName: string;
}
export const getEventRef: GetEventRef;

export function getEvent(vars: GetEventVariables, options?: ExecuteQueryOptions): QueryPromise<GetEventData, GetEventVariables>;
export function getEvent(dc: DataConnect, vars: GetEventVariables, options?: ExecuteQueryOptions): QueryPromise<GetEventData, GetEventVariables>;

interface ListEventsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListEventsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListEventsData, undefined>;
  operationName: string;
}
export const listEventsRef: ListEventsRef;

export function listEvents(options?: ExecuteQueryOptions): QueryPromise<ListEventsData, undefined>;
export function listEvents(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListEventsData, undefined>;

interface CreateFailureDiagnosisRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateFailureDiagnosisVariables): MutationRef<CreateFailureDiagnosisData, CreateFailureDiagnosisVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateFailureDiagnosisVariables): MutationRef<CreateFailureDiagnosisData, CreateFailureDiagnosisVariables>;
  operationName: string;
}
export const createFailureDiagnosisRef: CreateFailureDiagnosisRef;

export function createFailureDiagnosis(vars: CreateFailureDiagnosisVariables): MutationPromise<CreateFailureDiagnosisData, CreateFailureDiagnosisVariables>;
export function createFailureDiagnosis(dc: DataConnect, vars: CreateFailureDiagnosisVariables): MutationPromise<CreateFailureDiagnosisData, CreateFailureDiagnosisVariables>;

interface UpdateDiagnosisRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateDiagnosisVariables): MutationRef<UpdateDiagnosisData, UpdateDiagnosisVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateDiagnosisVariables): MutationRef<UpdateDiagnosisData, UpdateDiagnosisVariables>;
  operationName: string;
}
export const updateDiagnosisRef: UpdateDiagnosisRef;

export function updateDiagnosis(vars: UpdateDiagnosisVariables): MutationPromise<UpdateDiagnosisData, UpdateDiagnosisVariables>;
export function updateDiagnosis(dc: DataConnect, vars: UpdateDiagnosisVariables): MutationPromise<UpdateDiagnosisData, UpdateDiagnosisVariables>;

interface DeleteDiagnosisRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteDiagnosisVariables): MutationRef<DeleteDiagnosisData, DeleteDiagnosisVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteDiagnosisVariables): MutationRef<DeleteDiagnosisData, DeleteDiagnosisVariables>;
  operationName: string;
}
export const deleteDiagnosisRef: DeleteDiagnosisRef;

export function deleteDiagnosis(vars: DeleteDiagnosisVariables): MutationPromise<DeleteDiagnosisData, DeleteDiagnosisVariables>;
export function deleteDiagnosis(dc: DataConnect, vars: DeleteDiagnosisVariables): MutationPromise<DeleteDiagnosisData, DeleteDiagnosisVariables>;

interface GetDiagnosisRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetDiagnosisVariables): QueryRef<GetDiagnosisData, GetDiagnosisVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetDiagnosisVariables): QueryRef<GetDiagnosisData, GetDiagnosisVariables>;
  operationName: string;
}
export const getDiagnosisRef: GetDiagnosisRef;

export function getDiagnosis(vars: GetDiagnosisVariables, options?: ExecuteQueryOptions): QueryPromise<GetDiagnosisData, GetDiagnosisVariables>;
export function getDiagnosis(dc: DataConnect, vars: GetDiagnosisVariables, options?: ExecuteQueryOptions): QueryPromise<GetDiagnosisData, GetDiagnosisVariables>;

interface ListDiagnosesRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListDiagnosesData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListDiagnosesData, undefined>;
  operationName: string;
}
export const listDiagnosesRef: ListDiagnosesRef;

export function listDiagnoses(options?: ExecuteQueryOptions): QueryPromise<ListDiagnosesData, undefined>;
export function listDiagnoses(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListDiagnosesData, undefined>;

interface CreateRegressionTestRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateRegressionTestVariables): MutationRef<CreateRegressionTestData, CreateRegressionTestVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateRegressionTestVariables): MutationRef<CreateRegressionTestData, CreateRegressionTestVariables>;
  operationName: string;
}
export const createRegressionTestRef: CreateRegressionTestRef;

export function createRegressionTest(vars: CreateRegressionTestVariables): MutationPromise<CreateRegressionTestData, CreateRegressionTestVariables>;
export function createRegressionTest(dc: DataConnect, vars: CreateRegressionTestVariables): MutationPromise<CreateRegressionTestData, CreateRegressionTestVariables>;

interface UpdateTestStatusRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateTestStatusVariables): MutationRef<UpdateTestStatusData, UpdateTestStatusVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateTestStatusVariables): MutationRef<UpdateTestStatusData, UpdateTestStatusVariables>;
  operationName: string;
}
export const updateTestStatusRef: UpdateTestStatusRef;

export function updateTestStatus(vars: UpdateTestStatusVariables): MutationPromise<UpdateTestStatusData, UpdateTestStatusVariables>;
export function updateTestStatus(dc: DataConnect, vars: UpdateTestStatusVariables): MutationPromise<UpdateTestStatusData, UpdateTestStatusVariables>;

interface DeleteTestRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteTestVariables): MutationRef<DeleteTestData, DeleteTestVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteTestVariables): MutationRef<DeleteTestData, DeleteTestVariables>;
  operationName: string;
}
export const deleteTestRef: DeleteTestRef;

export function deleteTest(vars: DeleteTestVariables): MutationPromise<DeleteTestData, DeleteTestVariables>;
export function deleteTest(dc: DataConnect, vars: DeleteTestVariables): MutationPromise<DeleteTestData, DeleteTestVariables>;

interface GetTestRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetTestVariables): QueryRef<GetTestData, GetTestVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetTestVariables): QueryRef<GetTestData, GetTestVariables>;
  operationName: string;
}
export const getTestRef: GetTestRef;

export function getTest(vars: GetTestVariables, options?: ExecuteQueryOptions): QueryPromise<GetTestData, GetTestVariables>;
export function getTest(dc: DataConnect, vars: GetTestVariables, options?: ExecuteQueryOptions): QueryPromise<GetTestData, GetTestVariables>;

interface ListTestsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListTestsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListTestsData, undefined>;
  operationName: string;
}
export const listTestsRef: ListTestsRef;

export function listTests(options?: ExecuteQueryOptions): QueryPromise<ListTestsData, undefined>;
export function listTests(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListTestsData, undefined>;

