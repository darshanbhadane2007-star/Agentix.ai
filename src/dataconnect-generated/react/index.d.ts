import { CreateAgentData, CreateAgentVariables, UpdateAgentData, UpdateAgentVariables, DeleteAgentData, DeleteAgentVariables, GetAgentData, GetAgentVariables, ListAgentsData, CreateTraceData, CreateTraceVariables, UpdateTraceData, UpdateTraceVariables, DeleteTraceData, DeleteTraceVariables, GetTraceData, GetTraceVariables, ListTracesData, CreateEventData, CreateEventVariables, DeleteEventData, DeleteEventVariables, GetEventData, GetEventVariables, ListEventsData, CreateFailureDiagnosisData, CreateFailureDiagnosisVariables, UpdateDiagnosisData, UpdateDiagnosisVariables, DeleteDiagnosisData, DeleteDiagnosisVariables, GetDiagnosisData, GetDiagnosisVariables, ListDiagnosesData, CreateRegressionTestData, CreateRegressionTestVariables, UpdateTestStatusData, UpdateTestStatusVariables, DeleteTestData, DeleteTestVariables, GetTestData, GetTestVariables, ListTestsData } from '../';
import { UseDataConnectQueryResult, useDataConnectQueryOptions, UseDataConnectMutationResult, useDataConnectMutationOptions} from '@tanstack-query-firebase/react/data-connect';
import { UseQueryResult, UseMutationResult} from '@tanstack/react-query';
import { DataConnect } from 'firebase/data-connect';
import { FirebaseError } from 'firebase/app';


export function useCreateAgent(options?: useDataConnectMutationOptions<CreateAgentData, FirebaseError, CreateAgentVariables>): UseDataConnectMutationResult<CreateAgentData, CreateAgentVariables>;
export function useCreateAgent(dc: DataConnect, options?: useDataConnectMutationOptions<CreateAgentData, FirebaseError, CreateAgentVariables>): UseDataConnectMutationResult<CreateAgentData, CreateAgentVariables>;

export function useUpdateAgent(options?: useDataConnectMutationOptions<UpdateAgentData, FirebaseError, UpdateAgentVariables>): UseDataConnectMutationResult<UpdateAgentData, UpdateAgentVariables>;
export function useUpdateAgent(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateAgentData, FirebaseError, UpdateAgentVariables>): UseDataConnectMutationResult<UpdateAgentData, UpdateAgentVariables>;

export function useDeleteAgent(options?: useDataConnectMutationOptions<DeleteAgentData, FirebaseError, DeleteAgentVariables>): UseDataConnectMutationResult<DeleteAgentData, DeleteAgentVariables>;
export function useDeleteAgent(dc: DataConnect, options?: useDataConnectMutationOptions<DeleteAgentData, FirebaseError, DeleteAgentVariables>): UseDataConnectMutationResult<DeleteAgentData, DeleteAgentVariables>;

export function useGetAgent(vars: GetAgentVariables, options?: useDataConnectQueryOptions<GetAgentData>): UseDataConnectQueryResult<GetAgentData, GetAgentVariables>;
export function useGetAgent(dc: DataConnect, vars: GetAgentVariables, options?: useDataConnectQueryOptions<GetAgentData>): UseDataConnectQueryResult<GetAgentData, GetAgentVariables>;

export function useListAgents(options?: useDataConnectQueryOptions<ListAgentsData>): UseDataConnectQueryResult<ListAgentsData, undefined>;
export function useListAgents(dc: DataConnect, options?: useDataConnectQueryOptions<ListAgentsData>): UseDataConnectQueryResult<ListAgentsData, undefined>;

export function useCreateTrace(options?: useDataConnectMutationOptions<CreateTraceData, FirebaseError, CreateTraceVariables>): UseDataConnectMutationResult<CreateTraceData, CreateTraceVariables>;
export function useCreateTrace(dc: DataConnect, options?: useDataConnectMutationOptions<CreateTraceData, FirebaseError, CreateTraceVariables>): UseDataConnectMutationResult<CreateTraceData, CreateTraceVariables>;

export function useUpdateTrace(options?: useDataConnectMutationOptions<UpdateTraceData, FirebaseError, UpdateTraceVariables>): UseDataConnectMutationResult<UpdateTraceData, UpdateTraceVariables>;
export function useUpdateTrace(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateTraceData, FirebaseError, UpdateTraceVariables>): UseDataConnectMutationResult<UpdateTraceData, UpdateTraceVariables>;

export function useDeleteTrace(options?: useDataConnectMutationOptions<DeleteTraceData, FirebaseError, DeleteTraceVariables>): UseDataConnectMutationResult<DeleteTraceData, DeleteTraceVariables>;
export function useDeleteTrace(dc: DataConnect, options?: useDataConnectMutationOptions<DeleteTraceData, FirebaseError, DeleteTraceVariables>): UseDataConnectMutationResult<DeleteTraceData, DeleteTraceVariables>;

export function useGetTrace(vars: GetTraceVariables, options?: useDataConnectQueryOptions<GetTraceData>): UseDataConnectQueryResult<GetTraceData, GetTraceVariables>;
export function useGetTrace(dc: DataConnect, vars: GetTraceVariables, options?: useDataConnectQueryOptions<GetTraceData>): UseDataConnectQueryResult<GetTraceData, GetTraceVariables>;

export function useListTraces(options?: useDataConnectQueryOptions<ListTracesData>): UseDataConnectQueryResult<ListTracesData, undefined>;
export function useListTraces(dc: DataConnect, options?: useDataConnectQueryOptions<ListTracesData>): UseDataConnectQueryResult<ListTracesData, undefined>;

export function useCreateEvent(options?: useDataConnectMutationOptions<CreateEventData, FirebaseError, CreateEventVariables>): UseDataConnectMutationResult<CreateEventData, CreateEventVariables>;
export function useCreateEvent(dc: DataConnect, options?: useDataConnectMutationOptions<CreateEventData, FirebaseError, CreateEventVariables>): UseDataConnectMutationResult<CreateEventData, CreateEventVariables>;

export function useDeleteEvent(options?: useDataConnectMutationOptions<DeleteEventData, FirebaseError, DeleteEventVariables>): UseDataConnectMutationResult<DeleteEventData, DeleteEventVariables>;
export function useDeleteEvent(dc: DataConnect, options?: useDataConnectMutationOptions<DeleteEventData, FirebaseError, DeleteEventVariables>): UseDataConnectMutationResult<DeleteEventData, DeleteEventVariables>;

export function useGetEvent(vars: GetEventVariables, options?: useDataConnectQueryOptions<GetEventData>): UseDataConnectQueryResult<GetEventData, GetEventVariables>;
export function useGetEvent(dc: DataConnect, vars: GetEventVariables, options?: useDataConnectQueryOptions<GetEventData>): UseDataConnectQueryResult<GetEventData, GetEventVariables>;

export function useListEvents(options?: useDataConnectQueryOptions<ListEventsData>): UseDataConnectQueryResult<ListEventsData, undefined>;
export function useListEvents(dc: DataConnect, options?: useDataConnectQueryOptions<ListEventsData>): UseDataConnectQueryResult<ListEventsData, undefined>;

export function useCreateFailureDiagnosis(options?: useDataConnectMutationOptions<CreateFailureDiagnosisData, FirebaseError, CreateFailureDiagnosisVariables>): UseDataConnectMutationResult<CreateFailureDiagnosisData, CreateFailureDiagnosisVariables>;
export function useCreateFailureDiagnosis(dc: DataConnect, options?: useDataConnectMutationOptions<CreateFailureDiagnosisData, FirebaseError, CreateFailureDiagnosisVariables>): UseDataConnectMutationResult<CreateFailureDiagnosisData, CreateFailureDiagnosisVariables>;

export function useUpdateDiagnosis(options?: useDataConnectMutationOptions<UpdateDiagnosisData, FirebaseError, UpdateDiagnosisVariables>): UseDataConnectMutationResult<UpdateDiagnosisData, UpdateDiagnosisVariables>;
export function useUpdateDiagnosis(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateDiagnosisData, FirebaseError, UpdateDiagnosisVariables>): UseDataConnectMutationResult<UpdateDiagnosisData, UpdateDiagnosisVariables>;

export function useDeleteDiagnosis(options?: useDataConnectMutationOptions<DeleteDiagnosisData, FirebaseError, DeleteDiagnosisVariables>): UseDataConnectMutationResult<DeleteDiagnosisData, DeleteDiagnosisVariables>;
export function useDeleteDiagnosis(dc: DataConnect, options?: useDataConnectMutationOptions<DeleteDiagnosisData, FirebaseError, DeleteDiagnosisVariables>): UseDataConnectMutationResult<DeleteDiagnosisData, DeleteDiagnosisVariables>;

export function useGetDiagnosis(vars: GetDiagnosisVariables, options?: useDataConnectQueryOptions<GetDiagnosisData>): UseDataConnectQueryResult<GetDiagnosisData, GetDiagnosisVariables>;
export function useGetDiagnosis(dc: DataConnect, vars: GetDiagnosisVariables, options?: useDataConnectQueryOptions<GetDiagnosisData>): UseDataConnectQueryResult<GetDiagnosisData, GetDiagnosisVariables>;

export function useListDiagnoses(options?: useDataConnectQueryOptions<ListDiagnosesData>): UseDataConnectQueryResult<ListDiagnosesData, undefined>;
export function useListDiagnoses(dc: DataConnect, options?: useDataConnectQueryOptions<ListDiagnosesData>): UseDataConnectQueryResult<ListDiagnosesData, undefined>;

export function useCreateRegressionTest(options?: useDataConnectMutationOptions<CreateRegressionTestData, FirebaseError, CreateRegressionTestVariables>): UseDataConnectMutationResult<CreateRegressionTestData, CreateRegressionTestVariables>;
export function useCreateRegressionTest(dc: DataConnect, options?: useDataConnectMutationOptions<CreateRegressionTestData, FirebaseError, CreateRegressionTestVariables>): UseDataConnectMutationResult<CreateRegressionTestData, CreateRegressionTestVariables>;

export function useUpdateTestStatus(options?: useDataConnectMutationOptions<UpdateTestStatusData, FirebaseError, UpdateTestStatusVariables>): UseDataConnectMutationResult<UpdateTestStatusData, UpdateTestStatusVariables>;
export function useUpdateTestStatus(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateTestStatusData, FirebaseError, UpdateTestStatusVariables>): UseDataConnectMutationResult<UpdateTestStatusData, UpdateTestStatusVariables>;

export function useDeleteTest(options?: useDataConnectMutationOptions<DeleteTestData, FirebaseError, DeleteTestVariables>): UseDataConnectMutationResult<DeleteTestData, DeleteTestVariables>;
export function useDeleteTest(dc: DataConnect, options?: useDataConnectMutationOptions<DeleteTestData, FirebaseError, DeleteTestVariables>): UseDataConnectMutationResult<DeleteTestData, DeleteTestVariables>;

export function useGetTest(vars: GetTestVariables, options?: useDataConnectQueryOptions<GetTestData>): UseDataConnectQueryResult<GetTestData, GetTestVariables>;
export function useGetTest(dc: DataConnect, vars: GetTestVariables, options?: useDataConnectQueryOptions<GetTestData>): UseDataConnectQueryResult<GetTestData, GetTestVariables>;

export function useListTests(options?: useDataConnectQueryOptions<ListTestsData>): UseDataConnectQueryResult<ListTestsData, undefined>;
export function useListTests(dc: DataConnect, options?: useDataConnectQueryOptions<ListTestsData>): UseDataConnectQueryResult<ListTestsData, undefined>;
