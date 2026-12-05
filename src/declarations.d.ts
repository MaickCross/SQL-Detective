declare module 'sqlite-parser' { const parse: (sql:string) => Record<string, unknown>; export default parse; }
