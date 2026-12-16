export type Product = { id:string; title:string; slug:string; category:string; categorySlug:string; description:string; price:number; oldPrice?:number; featured?:boolean; delivery:"manual"|"automatic" };
export const demoProducts:Product[] = [
{id:"1",title:"Аудит Minecraft-сервера",slug:"minecraft-server-audit",category:"Minecraft",categorySlug:"minecraft",description:"Разбор производительности, конфигурации и основных проблем сервера.",price:299,featured:true,delivery:"manual"},
{id:"2",title:"Подбор плагинов Minecraft",slug:"minecraft-plugin-selection",category:"Minecraft",categorySlug:"minecraft",description:"Подбор совместимых плагинов под задачи и версию вашего сервера.",price:199,featured:true,delivery:"manual"},
{id:"3",title:"Концепция постройки Minecraft",slug:"minecraft-build-concept",category:"Minecraft",categorySlug:"minecraft",description:"Идея, референсы и план постройки под ваш мир.",price:249,delivery:"manual"},
{id:"4",title:"Настройка OBS Studio",slug:"obs-studio-setup",category:"Настройка",categorySlug:"setup",description:"Помощь с настройкой записи, стримов, звука и сцен.",price:299,delivery:"manual"},
{id:"5",title:"Диагностика Windows",slug:"windows-diagnostics",category:"Настройка",categorySlug:"setup",description:"Поиск причин тормозов и ошибок системы.",price:249,delivery:"manual"},
{id:"6",title:"Оформление Steam-профиля",slug:"steam-profile-design",category:"Дизайн",categorySlug:"design",description:"Подбор визуальной концепции профиля Steam.",price:149,delivery:"manual"},
{id:"7",title:"Набор игровых чек-листов",slug:"gaming-checklists",category:"Дизайн",categorySlug:"design",description:"Шаблоны для планирования игровых проектов и сообществ.",price:99,oldPrice:149,delivery:"automatic"},
{id:"8",title:"Структура Discord-сервера",slug:"discord-server-structure",category:"Настройка",categorySlug:"setup",description:"Роли, каналы и базовая логика сообщества.",price:399,delivery:"manual"}];
export async function getProducts():Promise<Product[]> {
 const url=process.env.NEXT_PUBLIC_SUPABASE_URL, key=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
 if(!url||!key)return demoProducts;
 try { const {createClient}=await import("@supabase/supabase-js"); const db=createClient(url,key);
 const {data,error}=await db.from("products").select("id,title,slug,short_description,price,old_price,delivery_type,is_featured,categories(name,slug)").eq("is_active",true).order("sort_order");
 if(error||!data?.length)return demoProducts;
 return data.map((p:any)=>({id:p.id,title:p.title,slug:p.slug,category:p.categories?.name??"Другое",categorySlug:p.categories?.slug??"other",description:p.short_description,price:Number(p.price),oldPrice:p.old_price?Number(p.old_price):undefined,featured:p.is_featured,delivery:p.delivery_type}));
 } catch{return demoProducts;}
}