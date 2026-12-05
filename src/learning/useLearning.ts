import {useState} from 'react';
import {lessons} from './curriculum';
import {evaluateLesson,type LessonFeedback} from './evaluate';
import type {LearningState,LessonId} from './progress';
import type {QueryResult} from '../sql/types';
export function useLearning(state:LearningState,update:(reducer:(old:LearningState)=>LearningState)=>void){
 const [messages,setMessages]=useState<Partial<Record<LessonId,LessonFeedback>>>({});
 const current=lessons.find(l=>l.id===state.current)!;
 function receive(result:QueryResult,id:LessonId){
  const lesson=lessons.find(l=>l.id===id)!;const feedback=evaluateLesson(lesson,result);
  setMessages(m=>({...m,[id]:feedback}));
  update(old=>({...old,attempts:{...old.attempts,[id]:Math.min(10000,(old.attempts[id]??0)+1)},completed:feedback.kind==='success'?[...new Set([...old.completed,id])]:old.completed}));
 }
 function select(id:LessonId){update(old=>({...old,current:id}));}
 function reset(){setMessages({});}
 return {current,message:messages[state.current],receive,select,reset};
}
