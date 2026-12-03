import { prisma } from "@/lib/prisma";
import NewProductsGallery from "./NewProductsGallery";

export default async function NewProducts() {
  const products = await prisma.product.findMany({
    where: {
      status: "ACTIVE",
    },
    include: {
      category: true,
      images: {
        where: {
          variantId: null,
        },
        orderBy: {
          order: "asc",
        },
      },
      variants: {
        include: {
          images: {
            orderBy: {
              order: "asc",
            },
          },
        },
        orderBy: {
          createdAt: "asc",
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
    take: 5,
  });

  if (products.length === 0) {
    return null;
  }

  const productItems = products.map((product) => {
    const productImage =
      product.variants.flatMap((variant) => variant.images)[0]?.url ??
      "/images/placeholder.jpg";

    const lifestyleImage =
      product.images.find((image) => image.url !== productImage)?.url ?? null;

    return {
      id: product.id,
      title: product.title,
      slug: product.slug,
      description: product.description ?? "",
      price: product.price,
      category: product.category?.name ?? "Product",
      image: productImage,
      lifestyleImage,
    };
  });

  return (
    <section
      id="new-products"
      className="
        noise-bg
        bg-[#fbfbf9]
        text-[#1a1817]
      "
    >
      <NewProductsGallery products={productItems} />
    </section>
  );
}
