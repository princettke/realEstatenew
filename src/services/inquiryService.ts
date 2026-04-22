import api from "./api";

export interface InquiryPayload {
  propertyId: string;
  name: string;
  email: string;
  phone: string;
  message: string;
}

export interface InquiryData {
  _id: string;
  property: { _id: string; title: string };
  name: string;
  email: string;
  phone: string;
  message: string;
  createdAt: string;
}

const inquiryService = {
  create: (data: InquiryPayload) => api.post<InquiryData>("/inquiries", data),
  getAll: () => api.get<InquiryData[]>("/inquiries"),
  getByProperty: (propertyId: string) =>
    api.get<InquiryData[]>(`/inquiries/property/${propertyId}`),
};

export default inquiryService;
