import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const AdminPurchases = () => {
  const [users, setUsers] = useState([]);
  const [showPopup, setShowPopup] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchPurchases = async () => {
      const res = await fetch(
        "http://localhost:4000/api/user/purchases"
      );
      const data = await res.json();
      setUsers(data.data);
    };
    fetchPurchases();
  }, []);

  const openPopup = (user) => {
    setSelectedUser(user);
    setShowPopup(true);
  };

  const closePopup = () => {
    setShowPopup(false);
    setSelectedUser(null);
  };

  return (
    <div className="pt-16 px-6">
      <h2 className="text-2xl font-semibold mb-6">
        Users Who Placed Orders
      </h2>

      <table className="w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2">Name</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user._id}>
              <td className="border p-2">
                {user.firstName} {user.lastName}
              </td>
              <td className="border p-2">{user.email}</td>
              <td className="border p-2 flex gap-2 justify-center">
                <button
                  onClick={() =>
                    navigate(`/Details/${user._id}`)
                  }
                  className="px-3 py-1 bg-black text-white text-sm"
                >
                  View Orders
                </button>

            
                <button
                  onClick={() => openPopup(user)}
                  className="px-3 py-1 bg-blue-600 text-white text-sm"
                >
                  User Details
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {showPopup && selectedUser && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-md p-6 rounded shadow-lg">
            <h3 className="text-xl font-semibold mb-4">
              User Details
            </h3>

            <p><b>Name:</b> {selectedUser.firstName} {selectedUser.lastName}</p>
            <p><b>Email:</b> {selectedUser.email}</p>
            <p><b>Mobile:</b> {selectedUser.mobile}</p>

            <div className="mt-3">
              <p className="font-medium">Address:</p>
              <p>{selectedUser.street}</p>
              <p>{selectedUser.city}, {selectedUser.state}</p>
              <p>{selectedUser.zip}, {selectedUser.country}</p>
            </div>

            <div className="mt-6 text-right">
              <button
                onClick={closePopup}
                className="px-4 py-1 bg-red-600 text-white text-sm"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPurchases;
