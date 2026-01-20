import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import EmployeeForm from "./pages/EmployeeForm";
import Payslip from "./pages/Payslip";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/form" element={<EmployeeForm />} />
      <Route path="/payslip" element={<Payslip />} />
    </Routes>
  );
}

export default App;
