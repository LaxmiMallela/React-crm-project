import React, { useEffect, useState } from "react";
import apiClient from "../api/apiClient";

function PublicEnquiries() {
  const [enquiries, setEnquiries] = useState([]);

  useEffect(() => {
    const fetchEnquiries = async () => {
      try {
        const res = await apiClient.get("/public-enquiries");
        setEnquiries(res.data);
      } catch (err) {
        console.error("Error fetching enquiries:", err);
      }
    };

    fetchEnquiries();
  }, []);

  return (
    <div>
      <h2>Public Enquiries</h2>
      <ul>
        {enquiries.length > 0
          ? enquiries.map((enq) => <li key={enq._id}>{enq.message}</li>)
          : <p>No public enquiries yet.</p>}
      </ul>
    </div>
  );
}

export default PublicEnquiries;
