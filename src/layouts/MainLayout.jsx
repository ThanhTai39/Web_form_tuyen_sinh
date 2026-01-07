import { Outlet } from 'react-router-dom'
import Footer from '../components/Footer'
import Header from '../components/Header'
import ZaloContact from '../components/ZaloContact'
import ScrollToTop from '../components/ScrollToTop'

export default function MainLayout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <ZaloContact
        zaloLink="https://zalo.me/0347336293"
        position="bottom-right"
        size="medium"
      />
      <ScrollToTop
        showAfter={300}
        position="bottom-left"
        size="medium"
      />
    </>
  )
}
