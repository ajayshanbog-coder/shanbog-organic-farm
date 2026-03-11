import { useEffect, useState } from "react";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxCOSbcdRJ50y3MQkoCJjHEiXOb5B9s-SuELALiUnBPJdF_QMMYFX_tOdQX-5-3dQh8/exec";

const AdminDashboard = () => {
  const [orders, setOrders] = useState<any[]>([]);
  const [authorized, setAuthorized] = useState(false);
  const [password, setPassword] = useState("");

  const ADMIN_PASSWORD = "shanbog123"; // change if needed

  useEffect(() => {
    if (authorized) {
      fetch(GOOGLE_SCRIPT_URL)
        .then((res) => res.json())
        .then((data) => setOrders(data));
    }
  }, [authorized]);

  const downloadExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(orders);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Orders");

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });

    const data = new Blob([excelBuffer], {
      type: "application/octet-stream",
    });

    saveAs(data, "Shanbog_Orders.xlsx");
  };

  if (!authorized) {
    return (
      <div className="p-10 text-center">
        <h2 className="text-2xl font-bold mb-4">Admin Login</h2>
        <input
          type="password"
          placeholder="Enter Admin Password"
          className="border p-2 rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          onClick={() =>
            password === ADMIN_PASSWORD
              ? setAuthorized(true)
              : alert("Wrong Password")
          }
          className="ml-3 bg-green-600 text-white px-4 py-2 rounded"
        >
          Login
        </button>
      </div>
    );
  }

  return (
    <div className="p-10">
      <h2 className="text-3xl font-bold mb-6 text-green-700">
        Shanbog Organic Orders 📊
      </h2>

      <button
        onClick={downloadExcel}
        className="mb-6 bg-blue-600 text-white px-4 py-2 rounded"
      >
        Download Excel
      </button>

      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300">
          <thead className="bg-green-100">
            <tr>
              {orders[0] &&
                Object.keys(orders[0]).map((key) => (
                  <th key={key} className="border p-2">
                    {key}
                  </th>
                ))}
            </tr>
          </thead>
          <tbody>
            {orders.map((order, index) => (
              <tr key={index}>
                {Object.values(order).map((value, i) => (
                  <td key={i} className="border p-2">
                    {String(value)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboard;