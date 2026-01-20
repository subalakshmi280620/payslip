import { useNavigate } from "react-router-dom";

function EmployeeForm() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const data = Object.fromEntries(new FormData(e.target));
    localStorage.setItem("payslipData", JSON.stringify(data));

    navigate("/payslip");
  };

  return (
    <div className="container">
      <h2>Employee Details</h2>

      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Employee Name" required />
        <input name="id" placeholder="Employee ID" required />
        <input name="designation" placeholder="Designation" required />
        <input name="month" placeholder="Salary Month" required />

        <input name="basic" placeholder="salary" required />
       <input name="hra" placeholder="HRA" required />
       <input name="incentive" placeholder="Incentive" required />

        <button>Generate Payslip</button>
      </form>
    </div>
  );
}

export default EmployeeForm;
