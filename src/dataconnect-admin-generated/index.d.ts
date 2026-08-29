import { ConnectorConfig, DataConnect, OperationOptions, ExecuteOperationResponse } from 'firebase-admin/data-connect';

export const connectorConfig: ConnectorConfig;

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

/** Generated Node Admin SDK operation action function for the 'CreateAgent' Mutation. Allow users to execute without passing in DataConnect. */
export function createAgent(dc: DataConnect, vars: CreateAgentVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateAgentData>>;
/** Generated Node Admin SDK operation action function for the 'CreateAgent' Mutation. Allow users to pass in custom DataConnect instances. */
export function createAgent(vars: CreateAgentVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateAgentData>>;

/** Generated Node Admin SDK operation action function for the 'UpdateAgent' Mutation. Allow users to execute without passing in DataConnect. */
export function updateAgent(dc: DataConnect, vars: UpdateAgentVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateAgentData>>;
/** Generated Node Admin SDK operation action function for the 'UpdateAgent' Mutation. Allow users to pass in custom DataConnect instances. */
export function updateAgent(vars: UpdateAgentVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateAgentData>>;

/** Generated Node Admin SDK operation action function for the 'DeleteAgent' Mutation. Allow users to execute without passing in DataConnect. */
export function deleteAgent(dc: DataConnect, vars: DeleteAgentVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteAgentData>>;
/** Generated Node Admin SDK operation action function for the 'DeleteAgent' Mutation. Allow users to pass in custom DataConnect instances. */
export function deleteAgent(vars: DeleteAgentVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteAgentData>>;

/** Generated Node Admin SDK operation action function for the 'GetAgent' Query. Allow users to execute without passing in DataConnect. */
export function getAgent(dc: DataConnect, vars: GetAgentVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetAgentData>>;
/** Generated Node Admin SDK operation action function for the 'GetAgent' Query. Allow users to pass in custom DataConnect instances. */
export function getAgent(vars: GetAgentVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetAgentData>>;

/** Generated Node Admin SDK operation action function for the 'ListAgents' Query. Allow users to execute without passing in DataConnect. */
export function listAgents(dc: DataConnect, options?: OperationOptions): Promise<ExecuteOperationResponse<ListAgentsData>>;
/** Generated Node Admin SDK operation action function for the 'ListAgents' Query. Allow users to pass in custom DataConnect instances. */
export function listAgents(options?: OperationOptions): Promise<ExecuteOperationResponse<ListAgentsData>>;

/** Generated Node Admin SDK operation action function for the 'CreateTrace' Mutation. Allow users to execute without passing in DataConnect. */
export function createTrace(dc: DataConnect, vars: CreateTraceVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateTraceData>>;
/** Generated Node Admin SDK operation action function for the 'CreateTrace' Mutation. Allow users to pass in custom DataConnect instances. */
export function createTrace(vars: CreateTraceVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateTraceData>>;

/** Generated Node Admin SDK operation action function for the 'UpdateTrace' Mutation. Allow users to execute without passing in DataConnect. */
export function updateTrace(dc: DataConnect, vars: UpdateTraceVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateTraceData>>;
/** Generated Node Admin SDK operation action function for the 'UpdateTrace' Mutation. Allow users to pass in custom DataConnect instances. */
export function updateTrace(vars: UpdateTraceVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateTraceData>>;

/** Generated Node Admin SDK operation action function for the 'DeleteTrace' Mutation. Allow users to execute without passing in DataConnect. */
export function deleteTrace(dc: DataConnect, vars: DeleteTraceVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteTraceData>>;
/** Generated Node Admin SDK operation action function for the 'DeleteTrace' Mutation. Allow users to pass in custom DataConnect instances. */
export function deleteTrace(vars: DeleteTraceVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteTraceData>>;

/** Generated Node Admin SDK operation action function for the 'GetTrace' Query. Allow users to execute without passing in DataConnect. */
export function getTrace(dc: DataConnect, vars: GetTraceVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetTraceData>>;
/** Generated Node Admin SDK operation action function for the 'GetTrace' Query. Allow users to pass in custom DataConnect instances. */
export function getTrace(vars: GetTraceVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetTraceData>>;

/** Generated Node Admin SDK operation action function for the 'ListTraces' Query. Allow users to execute without passing in DataConnect. */
export function listTraces(dc: DataConnect, options?: OperationOptions): Promise<ExecuteOperationResponse<ListTracesData>>;
/** Generated Node Admin SDK operation action function for the 'ListTraces' Query. Allow users to pass in custom DataConnect instances. */
export function listTraces(options?: OperationOptions): Promise<ExecuteOperationResponse<ListTracesData>>;

/** Generated Node Admin SDK operation action function for the 'CreateEvent' Mutation. Allow users to execute without passing in DataConnect. */
export function createEvent(dc: DataConnect, vars: CreateEventVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateEventData>>;
/** Generated Node Admin SDK operation action function for the 'CreateEvent' Mutation. Allow users to pass in custom DataConnect instances. */
export function createEvent(vars: CreateEventVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateEventData>>;

/** Generated Node Admin SDK operation action function for the 'DeleteEvent' Mutation. Allow users to execute without passing in DataConnect. */
export function deleteEvent(dc: DataConnect, vars: DeleteEventVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteEventData>>;
/** Generated Node Admin SDK operation action function for the 'DeleteEvent' Mutation. Allow users to pass in custom DataConnect instances. */
export function deleteEvent(vars: DeleteEventVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteEventData>>;

/** Generated Node Admin SDK operation action function for the 'GetEvent' Query. Allow users to execute without passing in DataConnect. */
export function getEvent(dc: DataConnect, vars: GetEventVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetEventData>>;
/** Generated Node Admin SDK operation action function for the 'GetEvent' Query. Allow users to pass in custom DataConnect instances. */
export function getEvent(vars: GetEventVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetEventData>>;

/** Generated Node Admin SDK operation action function for the 'ListEvents' Query. Allow users to execute without passing in DataConnect. */
export function listEvents(dc: DataConnect, options?: OperationOptions): Promise<ExecuteOperationResponse<ListEventsData>>;
/** Generated Node Admin SDK operation action function for the 'ListEvents' Query. Allow users to pass in custom DataConnect instances. */
export function listEvents(options?: OperationOptions): Promise<ExecuteOperationResponse<ListEventsData>>;

/** Generated Node Admin SDK operation action function for the 'CreateFailureDiagnosis' Mutation. Allow users to execute without passing in DataConnect. */
export function createFailureDiagnosis(dc: DataConnect, vars: CreateFailureDiagnosisVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateFailureDiagnosisData>>;
/** Generated Node Admin SDK operation action function for the 'CreateFailureDiagnosis' Mutation. Allow users to pass in custom DataConnect instances. */
export function createFailureDiagnosis(vars: CreateFailureDiagnosisVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateFailureDiagnosisData>>;

/** Generated Node Admin SDK operation action function for the 'UpdateDiagnosis' Mutation. Allow users to execute without passing in DataConnect. */
export function updateDiagnosis(dc: DataConnect, vars: UpdateDiagnosisVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateDiagnosisData>>;
/** Generated Node Admin SDK operation action function for the 'UpdateDiagnosis' Mutation. Allow users to pass in custom DataConnect instances. */
export function updateDiagnosis(vars: UpdateDiagnosisVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateDiagnosisData>>;

/** Generated Node Admin SDK operation action function for the 'DeleteDiagnosis' Mutation. Allow users to execute without passing in DataConnect. */
export function deleteDiagnosis(dc: DataConnect, vars: DeleteDiagnosisVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteDiagnosisData>>;
/** Generated Node Admin SDK operation action function for the 'DeleteDiagnosis' Mutation. Allow users to pass in custom DataConnect instances. */
export function deleteDiagnosis(vars: DeleteDiagnosisVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteDiagnosisData>>;

/** Generated Node Admin SDK operation action function for the 'GetDiagnosis' Query. Allow users to execute without passing in DataConnect. */
export function getDiagnosis(dc: DataConnect, vars: GetDiagnosisVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetDiagnosisData>>;
/** Generated Node Admin SDK operation action function for the 'GetDiagnosis' Query. Allow users to pass in custom DataConnect instances. */
export function getDiagnosis(vars: GetDiagnosisVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetDiagnosisData>>;

/** Generated Node Admin SDK operation action function for the 'ListDiagnoses' Query. Allow users to execute without passing in DataConnect. */
export function listDiagnoses(dc: DataConnect, options?: OperationOptions): Promise<ExecuteOperationResponse<ListDiagnosesData>>;
/** Generated Node Admin SDK operation action function for the 'ListDiagnoses' Query. Allow users to pass in custom DataConnect instances. */
export function listDiagnoses(options?: OperationOptions): Promise<ExecuteOperationResponse<ListDiagnosesData>>;

/** Generated Node Admin SDK operation action function for the 'CreateRegressionTest' Mutation. Allow users to execute without passing in DataConnect. */
export function createRegressionTest(dc: DataConnect, vars: CreateRegressionTestVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateRegressionTestData>>;
/** Generated Node Admin SDK operation action function for the 'CreateRegressionTest' Mutation. Allow users to pass in custom DataConnect instances. */
export function createRegressionTest(vars: CreateRegressionTestVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateRegressionTestData>>;

/** Generated Node Admin SDK operation action function for the 'UpdateTestStatus' Mutation. Allow users to execute without passing in DataConnect. */
export function updateTestStatus(dc: DataConnect, vars: UpdateTestStatusVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateTestStatusData>>;
/** Generated Node Admin SDK operation action function for the 'UpdateTestStatus' Mutation. Allow users to pass in custom DataConnect instances. */
export function updateTestStatus(vars: UpdateTestStatusVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateTestStatusData>>;

/** Generated Node Admin SDK operation action function for the 'DeleteTest' Mutation. Allow users to execute without passing in DataConnect. */
export function deleteTest(dc: DataConnect, vars: DeleteTestVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteTestData>>;
/** Generated Node Admin SDK operation action function for the 'DeleteTest' Mutation. Allow users to pass in custom DataConnect instances. */
export function deleteTest(vars: DeleteTestVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteTestData>>;

/** Generated Node Admin SDK operation action function for the 'GetTest' Query. Allow users to execute without passing in DataConnect. */
export function getTest(dc: DataConnect, vars: GetTestVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetTestData>>;
/** Generated Node Admin SDK operation action function for the 'GetTest' Query. Allow users to pass in custom DataConnect instances. */
export function getTest(vars: GetTestVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetTestData>>;

/** Generated Node Admin SDK operation action function for the 'ListTests' Query. Allow users to execute without passing in DataConnect. */
export function listTests(dc: DataConnect, options?: OperationOptions): Promise<ExecuteOperationResponse<ListTestsData>>;
/** Generated Node Admin SDK operation action function for the 'ListTests' Query. Allow users to pass in custom DataConnect instances. */
export function listTests(options?: OperationOptions): Promise<ExecuteOperationResponse<ListTestsData>>;

