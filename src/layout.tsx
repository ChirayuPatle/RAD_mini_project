import Header from './reusable-components/Header'
import Footer from './reusable-components/Footer'
import { Outlet } from 'react-router-dom'

function Layout() {
  return (
    <>
      <Header /> 
      <Outlet/>
      <Footer />
    </>
  )
}

export default Layout
