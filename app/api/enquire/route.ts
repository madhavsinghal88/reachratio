import {getDb} from '../../../db'
import {enquiries} from '../../../db/schema'
import {z} from 'zod'
const short=z.string().trim().max(120)
const schema=z.object({name:short.min(1),email:z.string().trim().email().max(254),brand:short,services:z.array(short).max(12),reference:short,message:z.string().trim().min(1).max(2000),website:z.literal('')})
export async function POST(req:Request){
 if(!req.headers.get('content-type')?.startsWith('application/json'))return new Response(null,{status:415})
 const parsed=schema.safeParse(await req.json().catch(()=>null))
 if(!parsed.success)return Response.json({error:'Please check your details.'},{status:400})
 const {website,services,...data}=parsed.data
 await getDb().insert(enquiries).values({...data,services:services.join(', '),created:new Date().toISOString(),id:crypto.randomUUID()})
 return Response.json({ok:true},{status:201})
}
