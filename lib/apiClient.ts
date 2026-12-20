import axios from "axios";

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://api.joharfix.com/api";

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15_000,
  headers: {
    Accept: "application/json",
  },
});

export interface ApiCategory {
  id: number;
  name: string;
  slug: string;
  image: string;
  icon: string;
}

export interface ApiService {
  id: number;
  category_id: number;
  name: string;
  description: string | null;
  image: string;
  base_price: number;
  original_price: number | null;
  duration: string | null;
  rating: number;
  reviews_count: number;
  is_featured: boolean;
  is_bestseller: boolean;
  category?: ApiCategory | null;
}

export async function fetchCategories(): Promise<ApiCategory[]> {
  const { data } = await apiClient.get<{ success: boolean; data: ApiCategory[] }>(
    "/customer/categories"
  );
  return Array.isArray(data?.data) ? data.data : [];
}

export async function fetchServicesByCategory(categoryId: number): Promise<ApiService[]> {
  const { data } = await apiClient.get<{ success: boolean; data: ApiService[] }>(
    `/customer/categories/${categoryId}/services`
  );
  return Array.isArray(data?.data) ? data.data : [];
}

export async function fetchFeaturedServices(): Promise<ApiService[]> {
  const { data } = await apiClient.get<{ success: boolean; data: ApiService[] }>(
    "/customer/services/featured"
  );
  return Array.isArray(data?.data) ? data.data : [];
}

export interface DeleteAccountPayload {
  account_type: "customer" | "partner";
  name: string;
  phone: string;
  email?: string;
  reason?: string;
}

export interface DeleteAccountResponse {
  success: boolean;
  lead_id: number;
  message: string;
}

export interface PendingDeletionInfo {
  lead_id: number;
  account_type: "customer" | "partner";
  phone: string;
  submitted_at: string | null;
  message: string;
}

export interface UndoDeleteAccountPayload {
  account_type: "customer" | "partner";
  phone: string;
  lead_id?: number;
}

export interface UndoDeleteAccountResponse {
  success: boolean;
  lead_id: number;
  message: string;
}

export async function submitDeleteAccountRequest(
  payload: DeleteAccountPayload
): Promise<DeleteAccountResponse> {
  const { data } = await apiClient.post<DeleteAccountResponse>(
    "/public/delete-account",
    payload
  );
  return data;
}

export async function undoDeleteAccountRequest(
  payload: UndoDeleteAccountPayload
): Promise<UndoDeleteAccountResponse> {
  const { data } = await apiClient.post<UndoDeleteAccountResponse>(
    "/public/delete-account/undo",
    payload
  );
  return data;
}
