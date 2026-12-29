import { useResource } from "../api";
import React from "react";
import { Link } from "react-router-dom";

const Orders = () => {
  const { data, loading, error } = useResource("/allOrders");
  if (loading) return <p>Loading orders...</p>;
  if (error) return <p role="alert">Unable to load orders.</p>;
  if (data.length) return <div className="order-table">
    <h3>Orders ({data.length})</h3>
    <table>
      <thead><tr><th>Instrument</th><th>Side</th><th>Qty.</th><th>Price</th></tr></thead>
      <tbody>{data.map(order => <tr key={order._id}>
        <td>{order.name}</td><td>{order.mode}</td><td>{order.qty}</td><td>{Number(order.price).toFixed(2)}</td>
      </tr>)}</tbody>
    </table>
  </div>;
  return (
    <div className="orders">
      <div className="no-orders">
        <p>You haven't placed any orders yet</p>

        <Link to={"/"} className="btn">
          Get started
        </Link>
      </div>
    </div>
  );
};

export default Orders;
