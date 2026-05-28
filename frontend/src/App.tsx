import { BrowserRouter, Routes, Route } from "react-router-dom";
import AuthLayout from "./layouts/AuthLayout/AuthLayout";
import DashboardLayout from "./layouts/DashboardLayout/DashboardLayout";
import Login from "./pages/Login/Login";
import Dashboard from "./pages/DashboardPages/Dashboard/Dashboard";
import CashBox from "./pages/DashboardPages/CashBox/CashBox";
import  Agenda  from "./pages/DashboardPages/Agenda/Agenda";
import Stock from "./pages/DashboardPages/Stock/Stock";
import Personnel from "./pages/DashboardPages/Personnel/Personnel";
import Reports from "./pages/DashboardPages/Reports/Reports";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AuthLayout />}>
          <Route index element={<Login />}/>
        </Route>
        <Route path="/dashboard" element= {<DashboardLayout/>}>
          <Route index element={<Dashboard/>}></Route>
          <Route path="cashbox" element= {< CashBox />} ></Route>
          <Route path="agenda" element= {<Agenda />} ></Route>
          <Route path="stock" element= {<Stock />} ></Route>
          <Route path="personnel" element= {<Personnel />} ></Route>
          <Route path="reports" element= {<Reports/>}></Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
