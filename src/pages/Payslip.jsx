import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import "../styles/Payslip.css";

function Payslip() {
  const data = JSON.parse(localStorage.getItem("payslipData"));

  const totalEarnings =
    Number(data.basic) + Number(data.hra) + Number(data.da);

  const netSalary = totalEarnings - Number(data.deduction);

  const downloadPDF = () => {
    const input = document.getElementById("payslip");
    html2canvas(input).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF();
      pdf.addImage(imgData, "PNG", 10, 10, 190, 0);
      pdf.save("Payslip.pdf");
    });
  };

  return (
    <div className="container">
      <div id="payslip" className="payslip">
        <h2>Company Name Pvt Ltd</h2>
        <p>Payslip for {data.month}</p>

        <table>
          <tbody>
            <tr>
              <td>Employee Name</td>
              <td>{data.name}</td>
            </tr>
            <tr>
              <td>Employee ID</td>
              <td>{data.id}</td>
            </tr>
            <tr>
              <td>Designation</td>
              <td>{data.designation}</td>
            </tr>
          </tbody>
        </table>

        <h3>Earnings</h3>
        <table>
          <tbody>
            <tr>
              <td>Basic</td>
              <td>₹{data.basic}</td>
            </tr>
            <tr>
              <td>HRA</td>
              <td>₹{data.hra}</td>
            </tr>
            <tr>
              <td>DA</td>
              <td>₹{data.da}</td>
            </tr>
            <tr>
              <td><strong>Total Earnings</strong></td>
              <td><strong>₹{totalEarnings}</strong></td>
            </tr>
          </tbody>
        </table>

        <h3>Deductions</h3>
        <table>
          <tbody>
            <tr>
              <td>Total Deductions</td>
              <td>₹{data.deduction}</td>
            </tr>
          </tbody>
        </table>

        <h3>Net Salary: ₹{netSalary}</h3>
      </div>

      <button onClick={() => window.print()}>Print</button>
      <button onClick={downloadPDF}>Download PDF</button>
    </div>
  );
}

export default Payslip;
