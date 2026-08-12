import client from './client';

export interface RFQPayload {
  contact_name: string;
  phone: string;
  email?: string;
  company_name?: string;
  gst_number?: string;
  requirement: string;
  quantity?: string;
  needed_by?: string;
  category_id?: string;
  product_id?: string;
}

export const submitRFQ = async (payload: RFQPayload) => {
  const { data } = await client.post('/rfq', payload);
  return data;
};

export const getBuyerRFQs = async () => {
  const { data } = await client.get('/rfq');
  return data.data as any[];
};
