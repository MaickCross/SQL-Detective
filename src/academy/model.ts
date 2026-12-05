import type {Cell} from '../sql/types';
import type {AcademyLesson as Legacy} from './legacy-lessons';
export interface Example {title:string;sql:string;mode:'query'|'illustration';dialect:string;explanation:string;parts:[string,string][];columns:string[];rows:Cell[][];ordered?:boolean;before?:{columns:string[];rows:Cell[][]};verification?:{setup:string;action:string;read:string;expectError?:boolean};}
export type Practice={mode:'query'}|{mode:'comprehension';options:string[];answer:number;feedback:string[]};
export interface Lesson extends Legacy {sourceURL?:string;sourceTopic?:string;supplement?:boolean;examples:Example[];sections:{title:string;paragraphs:string[]}[];mistake:{query?:string;text:string;correction:string};exercise:Practice;coverage:string[];}
