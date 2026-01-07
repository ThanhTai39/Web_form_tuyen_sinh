import { BrowserRouter, Route, Routes } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import RegistrationForm2 from '../pages/form2/RegistrationForm2'
import Home from '../pages/Home'
import Registration from '../pages/Registration'
import TraCuuThongTin from '../pages/TraCuuThongTin'

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path='registration' element={<Registration />} />
          <Route path='registration-form2' element={<RegistrationForm2 />} />
          <Route path='tracuuthongtin' element={<TraCuuThongTin />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
