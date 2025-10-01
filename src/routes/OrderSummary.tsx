import { Link, useParams, useSearchParams } from "react-router";
import "../styles/OrderSummary.scss";
import { useMemo } from "react";

export const OrderSummary = () => {
  const { orderId } = useParams();
  const [sp] = useSearchParams();

  const formattedTotal = useMemo(() => {
    const total = sp.get("total");
    return total ? `$${Number(total).toFixed(2)}` : "$0.00";
  }, [sp]);

  return (
    <div className="page order-summary">
      <h2>Order #{orderId}</h2>
      <div className="items">
        <h4>Apples</h4>
        <p>{sp.get("apples")}</p>
        <h4>Oranges</h4>
        <p>{sp.get("oranges")}</p>
        <h4>Total</h4>
        <p>{formattedTotal}</p>
      </div>
      <Link to="/">Back to Home</Link>
    </div>
  );
};
