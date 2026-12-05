export type Cell = string | number | null;
export interface QueryResult { id:number; columns:string[]; rows:Cell[][]; truncated:boolean; elapsed:number; error?:string }
export type WorkerReply = {kind:'ready'} | {kind:'init-error';error:string} | {kind:'result';result:QueryResult};
