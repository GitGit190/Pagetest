import { formatDate } from "@/i18n/formatters";
import { useLocale } from "@/i18n/useLocale";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { Avatar } from "@/component/Avatar";
import { CommerceTable } from "@/component/CommerceTable";
import { orders } from "@/mock-data/commerce";

export default function OrderListPage() {
  const { t } = useTranslation("commerce");
  const locale = useLocale();
  return (
    <CommerceTable
      label={t("orderList")}
      headingAs="h5"
      headings={[
        t("copy.customer"),
        t("copy.product"),
        t("copy.id"),
        t("copy.status"),
        t("copy.revenue"),
        t("copy.date"),
      ]}
    >
      {orders.map((order) => (
        <tr key={order.id}>
          <td>
            <Link
              className="commerce-list-identity"
              to={"/commerce/orders/" + order.id}
            >
              <Avatar name={order.customer} image={order.avatar} />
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
          <td className="whitespace-nowrap tabular-nums">{order.sku}</td>
          <td>
            <span className="commerce-order-status" data-status={order.status}>
              {order.status}
            </span>
          </td>
          <td>
            <time dateTime={order.date}>{formatDate(order.date, locale)}</time>
          </td>
        </tr>
      ))}
    </CommerceTable>
  );
}
