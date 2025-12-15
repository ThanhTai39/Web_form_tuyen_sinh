import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home";
import About from "../pages/About";

import Registration from "../pages/Registration";
import RegistrationForm2 from "../pages/form2/RegistrationForm2";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="registration" element={<Registration />} />
          <Route path="registration-form2" element={<RegistrationForm2 />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
