import Image from "next/image";
import Link from "next/link";

const products = [
  {
    name: "Compost Universel Clean Earth",
    description:
      "Compost 100% naturel pour potager, plantes d’intérieur et jardin.",
    volume: "25 L",
    badge: "Sourced sustainably",
    price: "19,900 DT",
    slug: "compost-universel",
    image: "/images/products/compost-universel.png",
  },
  {
    name: "Compost Jardin & Gazon",
    description:
      "Idéal pour pelouses, massifs et plantations extérieures.",
    volume: "40 L",
    badge: "Rich en nutriments",
    price: "24,900 DT",
    slug: "compost-jardin-gazon",
    image: "/images/products/compost-jardin.png",
  },
  {
    name: "Compost Premium Potager",
    description:
      "Formule optimisée pour légumes, fruits et herbes aromatiques.",
    volume: "20 L",
    badge: "Bio-friendly",
    price: "22,500 DT",
    slug: "compost-premium-potager",
    image: "/images/products/compost-premium.png",
  },
];

export default function HomePage() {
  return (
    <div className="space-y-16">
      {/* HERO CLEAN EARTH */}
      <section className="mt-10 grid gap-10 md:grid-cols-2 items-center">
        {/* Texte */}
        <div className="space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-1 text-xs font-semibold text-green-800">
            <span className="h-2 w-2 rounded-full bg-green-600" />
            Clean Earth • Compostage durable
          </div>

          <h1 className="text-4xl md:text-5xl font-extrabold text-green-900 leading-tight">
            Compost propre, terre plus saine.
            <span className="block text-green-600">
              Bienvenue chez Clean Earth.
            </span>
          </h1>

          <p className="text-sm md:text-base text-gray-600 max-w-lg">
            Clean Earth propose des composts naturels et responsables pour vos
            plantes, votre potager et votre jardin. Réduisez vos déchets et
            nourrissez la terre avec des produits sourcés durablement.
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href="#products"
              className="px-6 py-3 rounded-lg bg-green-600 text-white text-sm font-semibold hover:bg-green-700 transition"
            >
              Découvrir les produits
            </a>
            <a
              href="/simulateur"
              className="px-6 py-3 rounded-lg border border-green-600 text-green-700 text-sm font-semibold hover:bg-green-50 transition"
            >
              Tester le simulateur de compostage
            </a>
          </div>

          <div className="flex flex-wrap gap-6 text-xs text-gray-500 pt-3">
            <div className="flex items-center gap-2">
              <span className="text-green-600">♻️</span>
              <span>Emballages recyclables</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-600">🌍</span>
              <span>Sourcé durablement</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-600">🌱</span>
              <span>Riche en nutriments</span>
            </div>
          </div>
        </div>

        {/* Image produit principale */}
        <div className="relative flex justify-center">
          <div className="relative w-64 h-80 md:w-72 md:h-96">
            <div className="absolute inset-0 rounded-3xl bg-green-100 blur-3xl opacity-60" />
            <div className="relative rounded-3xl bg-amber-50 shadow-lg border border-green-100 flex items-center justify-center p-4">
              <Image
                src="/images/branding/clean-earth-hero.png"
                alt="Packaging Clean Earth"
                width={620}
                height={680}
                className="object-contain drop-shadow-xl"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION PRODUITS */}
      <section id="products" className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-green-900">
              Nos composts Clean Earth
            </h2>
            <p className="text-sm text-gray-600 max-w-xl">
              Une gamme de composts adaptée à chaque besoin : potager, plantes
              d&apos;intérieur, jardin et gazon. Tous nos produits sont élaborés à
              partir de matières organiques soigneusement sélectionnées.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-gray-500">
            <span className="inline-flex h-6 items-center rounded-full bg-green-100 px-3 font-semibold text-green-800">
              NET 25L / 20L / 40L
            </span>
            <span>Certification interne Clean Earth</span>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {products.map((product) => (
            <article
              key={product.slug}
              className="group bg-white rounded-2xl border border-green-100 shadow-sm hover:shadow-md transition overflow-hidden flex flex-col"
            >
              <div className="relative h-40 bg-gradient-to-br from-green-50 to-amber-50 flex items-center justify-center">
                {/* Cadre fixe pour normaliser toutes les images */}
                <div className="relative w-32 h-32 md:w-36 md:h-36">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-contain group-hover:scale-105 transition"
                    sizes="(min-width: 768px) 9rem, 8rem"
                  />
                </div>
              </div>


              <div className="flex-1 p-4 space-y-3">
                <h3 className="font-semibold text-green-900 text-sm md:text-base">
                  {product.name}
                </h3>
                <p className="text-xs text-gray-600">{product.description}</p>

                <div className="flex items-center justify-between text-xs pt-1">
                  <span className="inline-flex items-center rounded-full bg-green-100 px-3 py-1 font-semibold text-green-800">
                    Volume : {product.volume}
                  </span>
                  <span className="font-semibold text-green-900">
                    {product.price}
                  </span>
                </div>

                <p className="text-[11px] text-gray-500">{product.badge}</p>
              </div>

              <div className="border-t border-green-100 bg-green-50 px-4 py-3 flex items-center justify-between text-xs">
                <span className="font-semibold text-green-900">
                  Disponible en stock
                </span>
                <Link
                  href={`/produits/${product.slug}`}
                  className="px-3 py-1.5 rounded-md bg-green-600 text-white text-[11px] font-semibold hover:bg-green-700 transition"
                >
                  Voir détails
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* BANNIÈRE INFO RAPIDE */}
      <section className="rounded-2xl bg-green-900 text-green-50 px-6 py-6 md:px-8 md:py-7 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold">
            Clean Earth, votre partenaire compostage.
          </h3>
          <p className="text-xs md:text-sm text-green-100 max-w-xl">
            Une terre en meilleure santé commence par des gestes simples :
            choisir un compost de qualité, réduire ses déchets et nourrir le sol
            au lieu de remplir les poubelles.
          </p>
        </div>
        <a
          href="/contact"
          className="px-5 py-2 rounded-lg bg-white text-green-900 text-xs md:text-sm font-semibold hover:bg-green-100 transition"
        >
          Contacter Clean Earth
        </a>
      </section>
    </div>
  );
}
