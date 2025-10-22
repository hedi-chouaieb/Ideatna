import axios from 'axios';
import { fakeCategories } from './fakeData/fakeCategories';
import { fakeFeaturedCategories } from './fakeData/fakeFeaturedCategories';
import { fakeImpactTags } from './fakeData/fakeImpactTags';
import { fakeMaterials } from './fakeData/fakeMaterials';
import { fakeProductCards } from './fakeData/fakeProductCards';
import { fakeProductsDetails } from './fakeData/fakeProductsDetails';
import { fakeRegions } from './fakeData/fakeRegions';
import { Category, FeaturedCategory, FeaturedProduct, ImpactTag, Material, ProductCard, ProductsDetail, ProductsDetailRelatedProduct, Region } from './types';

const isFake = typeof process !== 'undefined' && process.env.NEXT_PUBLIC_FAKE_DATA === 'true';
const API_BASE_URL = process.env.NEXT_PUBLIC_BACK_URL || '';

export const fetchProductCards = async (): Promise<ProductCard[]> => {
  if (isFake) {
    return fakeProductCards;
  }
  const { data } = await axios.get<ProductCard[]>(`${API_BASE_URL}/api/products/cards`);
  return data;
};

export const fetchRegions = async (): Promise<Region[]> => {
  if (isFake) {
    return fakeRegions as Region[];
  }
  const { data } = await axios.get<Region[]>(`${API_BASE_URL}/api/products/regions`);
  return data;
};

export const fetchImpactTags = async (): Promise<ImpactTag[]> => {
  if (isFake) {
    return fakeImpactTags;
  }
  const { data } = await axios.get<ImpactTag[]>(`${API_BASE_URL}/api/products/impact-tags`);
  return data;
};

export const fetchBestSellers = async (): Promise<ProductCard[]> => {
  if (isFake) {
    return fakeProductCards.slice(20, 24);
  }
  const { data } = await axios.get<ProductCard[]>(`${API_BASE_URL}/api/products/best-sellers`);
  return data;
};

export const fetchProductsDetails = async (id: string | number): Promise<ProductsDetail | null> => {
  if (isFake) {
    const numId = typeof id === 'string' ? Number(id) : id;
    return (fakeProductsDetails as Record<number, ProductsDetail>)[numId] || null;
  }
  try {
    const { data } = await axios.get<ProductsDetail>(`${API_BASE_URL}/api/products/${id}`);
    return data;
  } catch (error) {
    console.error(`Failed to fetch product details for ID ${id}:`, error);

    return null;
  }
};

export const fetchFeaturedCategories = async (): Promise<FeaturedCategory[]> => {
  if (isFake) {
    return fakeFeaturedCategories;
  }
  const { data } = await axios.get<FeaturedCategory[]>(`${API_BASE_URL}/api/products/featured-categories`);
  return data;
};

export const fetchCategories = async (): Promise<Category[]> => {
  if (isFake) {
    return fakeCategories.map((name) => ({
      name,
      description: '',
      image: '',
      count: 0
    }));
  }
  const { data } = await axios.get<Category[]>(`${API_BASE_URL}/api/products/categories`);
  return data;
};

export const fetchFeaturedProducts = async (): Promise<FeaturedProduct[]> => {
  if (isFake) {
    return Object.values(fakeProductsDetails).slice(20, 26);
  }
  const { data } = await axios.get<FeaturedProduct[]>(`${API_BASE_URL}/api/products/featured`);
  return data;
};

export const fetchMaterials = async (): Promise<Material[]> => {
  if (isFake) {
    return fakeMaterials as Material[];
  }
  const { data } = await axios.get<Material[]>(`${API_BASE_URL}/api/products/materials`);
  return data;
};

export const fetchRelatedProducts = async (id: string | number): Promise<ProductsDetailRelatedProduct[]> => {
  if (isFake) {
    const numId = typeof id === 'string' ? Number(id) : id;
    const all = fakeProductsDetails as Record<number, ProductsDetail>;
    const requested = all[numId];
    if (!requested) return [];
    const artisanName = requested.artisan?.name;
    if (!artisanName) return [];

    const related = Object.entries(all)
      .filter(([key, value]) => Number(key) !== numId && value?.artisan?.name === artisanName)
      .map(([key, value]) => ({
        id: Number(key),
        name: value.name,
        price: value.price,
        image: value.heroImage || (value.gallery && value.gallery[0]) || ''
      })) as ProductsDetailRelatedProduct[];

    return related.slice(0, 4);
  }
  const { data } = await axios.get<ProductsDetailRelatedProduct[]>(`${API_BASE_URL}/api/products/related/${id}`);
  return data;
};
