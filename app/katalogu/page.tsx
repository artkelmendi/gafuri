import type { Metadata } from "next";

import {
  CatalogClient,
  type CatalogItem,
  type CatalogCategory,
} from "@/components/catalog/CatalogClient";
import { productCategories, products } from "@/data/products";
import { absoluteUrl, SITE_NAME } from "@/lib/site";

export const dynamic = "force-static";

const CATALOG_DESCRIPTION =
  "Shfleto produktet e dokumentuara të GAFURI Auto Dekor sipas kategorisë dhe modelit të veturës. Çmimi dhe përshtatja konfirmohen drejtpërdrejt.";

export const metadata: Metadata = {
  title: "Katalogu",
  description: CATALOG_DESCRIPTION,
  alternates: {
    canonical: absoluteUrl("/katalogu/"),
  },
  openGraph: {
    type: "website",
    url: absoluteUrl("/katalogu/"),
    siteName: SITE_NAME,
    title: `Katalogu | ${SITE_NAME}`,
    description: CATALOG_DESCRIPTION,
    images: [
      {
        url: absoluteUrl("/og.png"),
        width: 1200,
        height: 630,
        alt: "GAFURI Auto Dekor — katalogu i produkteve të dokumentuara",
      },
    ],
  },
};

const catalogItems: CatalogItem[] = products.map((product) => ({
  id: product.id,
  name: product.name,
  category: product.categoryLabel,
  categoryIds: [...product.categories],
  tags: [...product.tags],
  vehicleBrand: product.vehicleBrand,
  vehicleModel: product.vehicleModel,
  compatibleYears: product.compatibleYears,
  price: product.price,
  currency: product.currency,
  image: product.image,
  imagePosition: product.imagePosition,
  imageFit: product.imageFit,
  imageAlt: `Fotografi e ${product.name} nga postimi zyrtar i GAFURI Auto Dekor`,
  description: `${product.description} ${product.compatibilityNote}`,
  instagramUrl: product.instagramUrl,
}));

const categories: CatalogCategory[] = productCategories.map((category) => ({
  id: category.id,
  label: category.label,
}));

export default function CatalogPage() {
  return <CatalogClient products={catalogItems} categories={categories} />;
}
