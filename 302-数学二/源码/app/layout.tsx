import './globals.css'
export const metadata={title:'Mercyou Academy · 数学二',description:'每天五题，练习数学二',manifest:'/app.webmanifest',icons:{icon:'/favicon.svg',apple:'/icon.png'},appleWebApp:{capable:true,title:'Mercyou'}}
export default function Layout({children}:{children:React.ReactNode}){return <html lang="zh-CN"><body>{children}</body></html>}
