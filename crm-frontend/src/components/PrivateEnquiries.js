import React, { useEffect, useState } from "react";
import apiClient from "../api/apiClient";

function PrivateEnquiries() {
  const [enquiries, setEnquiries] = useState([]);

  useEffect(() => {
    const fetchEnquiries = async () => {
      try {
        const res = await apiClient.get("/private-enquiries", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        setEnquiries(res.data);
      } catch (err) {
        console.error("Error fetching enquiries:", err);
      }
    };

    fetchEnquiries();
  }, []);

  return (
    <div>
      <h2>Private Enquiries</h2>
      <ul>
        {enquiries.length > 0
          ? enquiries.map((enq) => <li key={enq._id}>{enq.message}</li>)
          : <p>No enquiries yet.</p>}
      </ul>
    </div>
  );
}

export default PrivateEnquiries;
