import { Link } from "react-router-dom";
import { Avatar } from "../../../../component/Avatar";
import { CommerceTable } from "../../../../component/CommerceTable";
import { orderDate, orders } from "../../../../mock-data/commerce";

export default function OrderListPage() {
  return (
    <CommerceTable
      label="Order List"
      headings={["Customer", "Product", "Id", "SKU", "Status", "Date"]}
    >
      {orders.map((order) => (
        <tr key={order.id}>
          <td>
            <Link
              className="commerce-list-identity"
              to={"/commerce/orders/" + order.id}
            >
              <Avatar name={order.customer} />
              <span>
                <strong>{order.customer}</strong>
                <small>{order.email}</small>
              </span>
            </Link>
          </td>
          <td>{order.product}</td>
          <td>
            <Link
              className="hover:text-brand"
              to={"/commerce/orders/" + order.id}
            >
              #{order.number}
            </Link>
          </td>
          <td>{order.sku}</td>
          <td>
            <span className="commerce-order-status" data-status={order.status}>
              {order.status}
            </span>
          </td>
          <td>
            <time dateTime={order.date}>
              {orderDate
                .format(new Date(order.date))
                .replace(/ ([0-9]{4})$/, ", $1")}
            </time>
          </td>
        </tr>
      ))}
    </CommerceTable>
  );
}
