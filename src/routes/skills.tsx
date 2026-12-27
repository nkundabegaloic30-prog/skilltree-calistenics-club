import {createFileRoute,Link,Outlet,useRouterState} from '@tanstack/react-router';
import {Search,Network,List,ArrowRight,ShieldCheck} from 'lucide-react';
import {PageHeading,disciplineInfo,SkillStatus} from '@/components/training/common';
import {SkillMap} from '@/components/training/skill-map';
import {useTraining} from '@/components/training/provider';
import {skills,disciplines,statusOf,type Discipline} from '@/lib/training';
import {Select,SelectContent,SelectItem,SelectTrigger,SelectValue} from '@/components/ui/select';
export const Route=createFileRoute('/skills')({validateSearch:(s:Record<string,unknown>):{tree?:string;q?:string;status?:string;view?:string}=>({...(typeof s['tree']==='string'?{tree:s['tree']}:{}) ,...(typeof s['q']==='string'?{q:s['q']}:{}) ,...(typeof s['status']==='string'?{status:s['status']}:{}) ,...(typeof s['view']==='string'?{view:s['view']}:{})}),head:()=>({meta:[{title:'Skill trees · AWAKEN PC'},{name:'description',content:'Explore four calisthenics progressions with safe beginner steps and clear prerequisites.'},{property:'og:title',content:'Skill trees · AWAKEN PC'},{property:'og:description',content:'Every skill has a path. Find yours.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),component:SkillsLayout});
function SkillsLayout(){return <Outlet/>;}
