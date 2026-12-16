import type { Metadata } from "next";
import "./globals.css";
export const metadata:Metadata={title:"DIGI — цифровые товары и услуги",description:"Понятные цифровые услуги, настройки и материалы без лишней суеты."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="ru"><body>{children}</body></html>}