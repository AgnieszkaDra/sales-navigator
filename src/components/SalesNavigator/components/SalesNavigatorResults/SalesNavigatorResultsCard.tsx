import { Link } from "react-router-dom";

import type { SalesNavigatorResult } from "../../types/SalesNavigator";
import { STATUS_LABELS } from "../../constants";

type Props = {
  item: SalesNavigatorResult;
};

const slugify = (text: string): string =>
  text
    .toLowerCase()
    .trim()
    .replace(/ł/g, "l")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

const SalesNavigatorResultCard = ({ item }: Props) => {
  const title = item.title || item.name || `Mieszkanie ${item.id}`;

  const slug = slugify(item.title || item.name || "") || item.id;

  const offerPath = `/oferta/${slug}-${item.id}`;

  return (
  //   <div className="
  //     sales-navigator-results__item
  //     grid__item
  //     padding-item
  //     border-smoke-white
  //   ">
  //     <article className="sales-navigator-results__card">

  //       {/* Status */}
  //       <div className="sales-navigator-results__top">
  //         <span className={`
  //           sales-navigator-results__status
  //           h5-lead
  //           sales-navigator-results__status--${item.status}
  //           padding-item
  //           uppercase
  //         `}>
  //           {STATUS_LABELS[item.status]}
  //         </span>
  //       </div>

  //       {/* Zdjęcie */}
  //       {item.image && (
  //         <Link
  //           to={offerPath}
  //           target="_blank"
  //           rel="noopener noreferrer"
  //           className="sales-navigator-results__image-link"
  //           aria-label={`Otwórz ofertę: ${title}`}
  //         >
  //           <div className="sales-navigator-results__image-wrapper">
  //             <img
  //               src={item.image}
  //               alt=""
  //               className="sales-navigator-results__image"
  //               loading="lazy"
  //             />
  //           </div>
  //         </Link>
  //       )}

  //       {/* Nazwa */}
  //       <h4 className="uppercase h4-title">
  //         {title}
  //       </h4>

  //       {/* Cena */}
  //       {item.price != null && (
  //         <div className="
  //           sales-navigator-results__price
  //           btn
  //           background-orange-brown
  //           text-white
  //           padding-item--small
  //           margin-bottom-standard
  //         ">
  //           {item.price.toLocaleString("pl-PL")} zł
  //         </div>
  //       )}

  //       {/* Parametry */}
  //       <div className="sales-navigator-results__table-wrapper">
  //         <table
  //           className="sales-navigator-results__table"
  //           aria-label={`Parametry mieszkania: ${title}`}
  //         >
  //           <thead>
  //             <tr className="
  //               sales-navigator-results__table-row
  //               sales-navigator-results__table-row--header
  //             ">
  //               <th scope="col" className="padding-item background-smokeWhite">
  //                 Pokoje
  //               </th>

  //               <th scope="col" className="padding-item background-smokeWhite">
  //                 Powierzchnia
  //               </th>
  //             </tr>
  //           </thead>

  //           <tbody>
  //             <tr className="sales-navigator-results__table-row">
  //               <td className="sales-navigator-results__table-cell">
  //                 {item.rooms ?? "—"}
  //               </td>

  //               <td className="sales-navigator-results__table-cell">
  //                 {item.area != null ? `${item.area} m²` : "—"}
  //               </td>
  //             </tr>
  //           </tbody>
  //         </table>
  //       </div>

  //       {/* Przycisk */}
  //       {/* <div className="sales-navigator-results__actions">
  //         <Link
  //           to={offerPath}
  //           target="_blank"
  //           rel="noopener noreferrer"
  //           className="
  //             sales-navigator-results__button
  //             btn
  //             padding-item
  //           "
  //         >
  //           Zobacz mieszkanie
  //         </Link>
  //       </div> */}

  //       <div className="property-card__footer">
  // <Link
  //   to={offerPath}
  //   target="_blank"
  //   rel="noopener noreferrer"
  //   className="property-card__button btn padding-item"
  // >
  //   Zobacz mieszkanie
  // </Link>
  // </div>

  //     </article>
  //   </div>

  <div className="sales-result-card grid__item padding-item border-smoke-white">
  <article className="sales-result-card__content">

    {/* Status */}
    <div className="sales-result-card__header">
      <span
        className={`
          sales-result-card__status
          sales-result-card__status--${item.status}
          btn
          padding-item--small
          uppercase
        `}
      >
        {STATUS_LABELS[item.status]}
      </span>
    </div>

    {/* Zdjęcie */}
    {item.image && (
      <Link
        to={offerPath}
        target="_blank"
        rel="noopener noreferrer"
        className="sales-result-card__image-link"
        aria-label={`Otwórz ofertę: ${title}`}
      >
        <div className="sales-result-card__image-wrapper">
          <img
            src={item.image}
            alt=""
            className="sales-result-card__image"
            loading="lazy"
          />
        </div>
      </Link>
    )}

    {/* Nazwa */}
    <h4 className="sales-result-card__title uppercase h4-title margin-bottom-standard">
      {title}
    </h4>

    {/* Cena */}
    {item.price != null && (
      <div className="
        sales-result-card__price
        btn
        background-orange-brown
        text-white
        padding-item--small
        margin-bottom-standard
      ">
        {item.price.toLocaleString("pl-PL")} zł
      </div>
    )}

    {/* Parametry */}
    <div className="sales-result-card__specifications">
    
        {/* zawartość tabeli bez zmian */}
        <table
  className="sales-result-card__table"
  aria-label={`Parametry mieszkania: ${title}`}
>
  <thead>
    <tr className="sales-result-card__table-row sales-result-card__table-row--header">
      <th scope="col" className="sales-result-card__table-cell background-smokeWhite">
        Pokoje
      </th>

      <th scope="col" className="sales-result-card__table-cell background-smokeWhite">
        Powierzchnia
      </th>
    </tr>
  </thead>

  <tbody>
    <tr className="sales-result-card__table-row">
      <td className="sales-result-card__table-cell">
        {item.rooms ?? "—"}
      </td>

      <td className="sales-result-card__table-cell">
        {item.area != null ? `${item.area} m²` : "—"}
      </td>
    </tr>
  </tbody>
</table>
   
    </div>

    {/* Przycisk */}
    <div className="sales-result-card__footer btn background-orange-brown text-white padding-item--small">
      <Link
        to={offerPath}
        target="_blank"
        rel="noopener noreferrer"
        className="sales-result-card__button btn"
      >
        Zobacz mieszkanie
      </Link>
    </div>

  </article>
</div>
  );
};

export default SalesNavigatorResultCard;