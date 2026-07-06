import { money } from '@/lib/site';
import { Offer } from '@/lib/types';

export default function OfferTable({ offers }: { offers: Offer[] }) {
  return (
    <div className="offer-table-wrap">
      <table className="offer-table">
        <thead>
          <tr>
            <th>Store</th>
            <th>Trust</th>
            <th>Badge</th>
            <th>Price</th>
            <th>Status</th>
            <th>Buy</th>
          </tr>
        </thead>
        <tbody>
          {offers.map((o) => {
            const finalPrice = Number(o.sale_price || o.price);
            return (
              <tr key={o.id}>
                <td data-label="Store"><strong>{o.store_name}</strong></td>
                <td data-label="Trust"><span className="trust-score">{o.trust_score}%</span><small>{o.trust_badge}</small></td>
                <td data-label="Badge"><span className="pill green">{o.official_badge}</span></td>
                <td data-label="Price">
                  <strong>{money(finalPrice, o.currency)}</strong>
                  {o.sale_price ? <small className="strike">{money(Number(o.price), o.currency)}</small> : null}
                </td>
                <td data-label="Status">{o.stock_status}</td>
                <td data-label="Buy"><a className="btn" href={`/api/redirect/${o.id}`} rel="nofollow sponsored">Buy from store</a></td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
