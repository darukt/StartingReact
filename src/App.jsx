import { useOutletContext } from "react-router-dom";

const Overview = () => {
  const product = useOutletContext();
  return <p>{product.description}</p>;
};

const Reviews = () => {
  const product = useOutletContext();
  return (
    <ul>
      {product.reviews?.map((r, i) => (
        <li key={i}>{r.comment} — ⭐{r.rating}</li>
      ))}
    </ul>
  );
};

<Route path="/products/:id" element={<ProductDetail />}>
  <Route index element={<Overview />} />
  <Route path="reviews" element={<Reviews />} />
  <Route path="meta" element={<div>Stock: {id} | Warranty: 1 year</div>} />
</Route>
