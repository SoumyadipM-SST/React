import React, { useEffect, useState } from "react";
import axios from "axios";

const App = () => {
  const [data, setData] = useState([]);
  const [type, setType] = useState("all");
  const [selected, setSelected] = useState(null);
  const [sort, setSort] = useState(true);

  const fetchData = async () => {
    try {
      const res = await axios.get("https://jsonplaceholder.typicode.com/users");
      let arr = [];

      for (let i = 0; i < 5; i++) {
        for (let j = 0; j < res.data.length; j++) {
          arr.push({
            ...res.data[j],
            id: i * res.data.length + j + 1,
            name: `${res.data[j].name} ${i + 1}`, 
            attendance: Math.floor(Math.random() * 101),
          });
        }
      }
      setData(arr);
    } catch (error) {
      console.error("Data fetch karne mein error aaya:", error);
    }
  };

  useEffect(() => {
    fetchData(); 
  }, []);

  function status(a) {
    if (a >= 75) return "Present";
    else return "Absent";
  }

  let list = data.filter((item) => {
    if (type === "present") return item.attendance >= 75;
    if (type === "absent") return item.attendance < 75;
    return true;
  });

  list.sort((a, b) => {
    if (sort) return a.attendance - b.attendance;
    else return b.attendance - a.attendance;
  });

  return (
    <div className="min-h-screen bg-gray-50 flex items-start justify-center pt-12 px-6">
      <div className="w-full max-w-6xl bg-white shadow-xl rounded-2xl p-8">
        
        <h2 className="text-4xl font-bold text-center mb-8 tracking-wide">
          <span className="bg-gradient-to-r from-cyan-500 to-cyan-700 bg-clip-text text-transparent">
            Student Attendance Viewer
          </span>
        </h2>

        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex gap-2">
            <button
              onClick={() => setType("all")}
              className={`px-4 py-1.5 rounded-full text-sm ${
                type === "all"
                  ? "bg-gray-800 text-white"
                  : "bg-gray-200"
              }`}
            >
              All
            </button>

            <button
              onClick={() => setType("present")}
              className={`px-4 py-1.5 rounded-full text-sm ${
                type === "present"
                  ? "bg-green-600 text-white"
                  : "bg-green-100 text-green-700"
              }`}
            >
              Present (≥75%)
            </button>

            <button
              onClick={() => setType("absent")}
              className={`px-4 py-1.5 rounded-full text-sm ${
                type === "absent"
                  ? "bg-red-600 text-white"
                  : "bg-red-100 text-red-700"
              }`}
            >
              Absent (&lt;75%)
            </button>
          </div>

          <button
            onClick={() => setSort(!sort)}
            className="px-4 py-1.5 text-sm rounded-lg bg-blue-600 text-white"
          >
            Sort %
          </button>
        </div>

        <div className="overflow-hidden rounded-xl border border-gray-200 max-h-[500px] overflow-y-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-100 text-gray-600 text-xs sticky top-0">
              <tr>
                <th className="px-6 py-3">Name</th>
                <th className="px-6 py-3">Attendance</th>
                <th className="px-6 py-3">Status</th>
              </tr>
            </thead>

            <tbody>
              {list.map((item) => (
                <tr
                  key={item.id}
                  onClick={() => setSelected(item.id)}
                  className={
                    selected === item.id
                      ? "bg-cyan-50 cursor-pointer"
                      : "hover:bg-gray-50 cursor-pointer"
                  }
                >
                  <td className="px-6 py-4">{item.name}</td>
                  <td className="px-6 py-4">{item.attendance}%</td>
                  <td className="px-6 py-4">
                    <span
                      className={
                        item.attendance >= 75
                          ? "px-3 py-1 text-xs bg-green-100 text-green-700 rounded-full"
                          : "px-3 py-1 text-xs bg-red-100 text-red-700 rounded-full"
                      }
                    >
                      {status(item.attendance)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
};

export default App;