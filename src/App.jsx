
import LoginPage from "./pages/LoginPage" ;
import AdminPanel from "./pages/AdminPanel";
import { BrowserRouter, Route, Routes } from "react-router-dom";


function app(){
  return(
    <BrowserRouter>
        
        <Routes>
           <Route path="/" element={<LoginPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/admin/*" element={<AdminPanel />} />
        </Routes>


    </BrowserRouter>
  )

}

export default app;