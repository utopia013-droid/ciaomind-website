import Desk from './Desk';
import content from './copy.json';
import {pageMetadata} from '@/lib/seo';
type Params={params:{lang:string}};
function copy(lang:string){return content[lang as keyof typeof content]||content.en}
export function generateMetadata({params:{lang}}:Params){
 const {t}=copy(lang);
 const title='CIAOMIND | '+t[0];
 return {title:{absolute:title},description:t[1],alternates:pageMetadata(lang,'workspace').alternates,openGraph:{title,description:t[1],url:'/'+lang+'/workspace/'}};
}
export default function Workspace({params:{lang}}:Params){return <Desk lang={lang} data={copy(lang)}/>}