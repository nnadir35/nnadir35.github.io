import '@fontsource-variable/inter'
import './style.css'
import Script from 'next/script'
const GA_ID='G-6VB04BWE7K'
export const metadata={title:'Nadircan Alkış — Mobil, Web & AI',description:'İzmir merkezli yazılım geliştirici. Mobil uygulamalar, web panelleri ve yapay zekâ entegrasyonları.'}
export default function Root({children}:{children:React.ReactNode}){return <html lang="tr"><body>{children}
<Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive"/>
<Script id="google-analytics" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}</Script>
</body></html>}
