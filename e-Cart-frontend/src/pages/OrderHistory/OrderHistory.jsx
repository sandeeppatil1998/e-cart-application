import React, { useEffect, useState } from "react";
import axios from "axios";
import { latestOrders } from "../../service/OrderService";
import "./OrderHistory.css";

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await latestOrders();
        setOrders(response.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const formatItems = (items) => {
    return items.map((item) => `${item.name} x ${item.quantity}`).join(", ");
  };

  const formatDate = (dateString) => {
    const options = {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    };
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", options);
  };


  if (loading) return <div className="text-center py-4">Loading order history...</div>;

  if (orders.length === 0)
    return <div className="text-center py-4">No past orders found.</div>;

  return (
    <div className="orders-history-container">
      <h2 className="text-light mb-2">Order History</h2>

      <div className="table-responsive">
      <table className="table table-dark table-striped table-hover">
        <thead className="table-dark">
          <tr>
            <th>Order ID</th>
            <th>Customer</th>
            <th>Items</th>
            <th>Total</th>
            <th>Payment</th>
            <th>Status</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.orderId}>
              <td>{order.orderId}</td>
              <td>{order.customerName} <br />
                <small className="text-white">{order.phoneNumber}</small>
              </td>
              <td>{formatItems(order.items)}</td>
              <td>₹{order.grandTotal}</td>
              <td>{order.paymentMethod}</td>
              <td>
                <span className={`badge ${order.paymentDetails?.status === "COMPLETED" ? "bg-success" : "bg-warning text-dark"}`}>{order.paymentDetails?.status || "PENDING"}</span>
              </td>
              <td>{formatDate(order.createdAt)}</td>
            </tr>
          ))}
        </tbody>
      </table>
          </div>
    </div>
  );
};

export default OrderHistory;
