import { menProducts, womenProducts } from "../../data/products.js";
import ProductCard from "../molecules/product-card.jsx";

export default function ProductCatalog() {
  const collections = [
    {
      id: "catalog-homme",
      title: "Parfums pour homme",
      description: "Des sillages boisés, épicés et affirmés.",
      products: menProducts,
    },
    {
      id: "catalog-femme",
      title: "Parfums pour femme",
      description: "Des notes florales, fraîches et lumineuses.",
      products: womenProducts,
    },
  ];

  return (
    <section aria-labelledby="collection-title" className="catalog" id="collection">
      <div className="catalog-heading">
        <div>
          <p className="eyebrow catalog-eyebrow">
            <span className="eyebrow-mark" aria-hidden="true" />
            Nos fragrances
          </p>
          <h2 id="collection-title">
            La collection <span>Matelor.</span>
          </h2>
        </div>
        <p className="catalog-intro">
          Deux univers olfactifs, une même signature.
        </p>
      </div>

      <div className="catalog-collections">
        {collections.map((collection) => (
          <section
            aria-labelledby={collection.id}
            className="catalog-group"
            key={collection.id}
          >
            <div className="catalog-group-heading">
              <h3 id={collection.id}>{collection.title}</h3>
              <p>{collection.description}</p>
            </div>
            <div
              aria-label={collection.title}
              className="product-list"
            >
              {collection.products.map((product, index) => (
                <ProductCard index={index} key={product.name} product={product} />
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="catalog-bottom">
        <span>Homme · Femme</span>
        <span className="catalog-rule" />
        <span>Composés avec soin. Pensés pour vous accompagner.</span>
      </div>
    </section>
  );
}
