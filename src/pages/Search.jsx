import { use, useEffect, useState } from "react";
import { Link, useSearchParams, useLocation } from "react-router-dom";

function Home(){
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [searchParams] = useSearchParams();
    const location = useLocation();

    const searchQuery = searchParams.get("search") || "";   
    const sortQuery = searchParams.get("sort") || "";

    useEffect(() => {
        async function loadProducts(){
            try{
                setLoading(true);
                const url = searchQuery ? `https://dummyjson.com/products/search?q=${searchQuery}`
          : "https://dummyjson.com/products?limit=30";
                const response = axios.get(url, {
                    params: searchQuery ? {q: searchQuery} : { limit: 12 }
                })
                setProducts(response.data.products);
            }            catch(e){
                setError(e.message || "Ошибка");
            }
            finally{
                setLoading(false);
            }
        }
        loadProducts();
    }, [searchQuery]);
    
    const sortedProducts = [...products].sort((a, b) => {
        if(sortQuery === "price_asc") return a.price - b.price;
        if(sortQuery === "price_desc") return b.price - a.price;
        return 0;
    });
    const updateParams = (key, value) => {
        const newParams = new URLSearchParams(searchParams);
        if(value && value !== "none"){
            newParams.set(key, value);
        }
        else{
            newParams.delete(key);
        }
        setSearchParams(newParams);
    }
    if (loading) return <p>Загрузка...</p>;

    return (
    <div>
      <h1>Каталог</h1>
      <div style={{ marginBottom: "15px", display: "flex", gap: "10px" }}>
        <input
          type="text"
          placeholder="Поиск..."
          value={searchQuery}
          onChange={(e) => updateParams("search", e.target.value)}
        />
        <select value={sortQuery} onChange={(e) => updateParams("sort", e.target.value)}>
          <option value="none">По умолчанию</option>
          <option value="price_asc">Сначала дешевые</option>
          <option value="price_desc">Сначала дорогие</option>
        </select>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "15px" }}>
        {sortedProducts.map((p) => (
          <div key={p.id} style={{ border: "1px solid #ddd", padding: "10px" }}>
            <img src={p.thumbnail} alt={p.title} width="100%" />
            <h4>{p.title}</h4>
            <p>{p.price} $</p>
            <Link to={`/products/${p.id}`} state={{ from: location.pathname + location.search }}>
              Детали
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;