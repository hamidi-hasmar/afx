"use client";

import { useEffect, useState } from "react";

type Data = {
  date: string;
  refId: string;
  to: string;
  trans_type: string;
  amount: number;
};

function page() {
  const [data, setData] = useState<Data[]>([]);

  function formatDate(dateStr: string) {
    const [day, month, year] = dateStr.split("-").map(Number);
    const date = new Date(year, month - 1, day);
    return new Intl.DateTimeFormat("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(date);
  }
  useEffect(() => {
    try {
      const getData = async () => {
        const result = await fetch("api/transaction-history");
        const data = await result.json();
        setData(data.data);
      };
      getData();
    } catch (error) {
      alert(error);
    }
  }, []);

  console.log(data);
  return (
    <div className="flex justify-center items-center my-4 p-5">
      <table className="min-w-full border border-gray-200">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-4 py-2 text-left">Date</th>
            <th className="px-4 py-2 text-left">Reference ID</th>
            <th className="px-4 py-2 text-left">To</th>
            <th className="px-4 py-2 text-left">Transaction Type</th>
            <th className="px-4 py-2 text-end">Amount</th>
          </tr>
        </thead>
        <tbody>
          {data.map((user, index) => (
            <tr key={index} className="border-b border-gray-200">
              <td className="px-4 py-2">{formatDate(user.date)}</td>
              <td className="px-4 py-2">{user.refId}</td>
              <td className="px-4 py-2">
                {user.to}
                <p className="text-xs text-gray-300">
                  Recepient reference will go here
                </p>
              </td>
              <td className="px-4 py-2">{user.trans_type}</td>
              <td className="px-4 py-2 text-end">
                RM{" "}
                {user.amount.toLocaleString("en-US", {
                  minimumFractionDigits: 2,
                })}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default page;
