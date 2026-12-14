import { serviceOfferings, type ServiceOfferingId } from "@/data/serviceCatalog";

export type ContactServiceId = ServiceOfferingId | "multiple-services" | "general-inquiry";
type Listener = () => void;

let selectedService: ContactServiceId | "" = "";
const listeners = new Set<Listener>();

export function getContactService() {
  return selectedService;
}

export function getServerContactService() {
  return "" as const;
}

export function subscribeContactService(listener: Listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function selectContactService(service: ContactServiceId | "") {
  if (service && !serviceOfferings.some((item) => item.id === service) && service !== "multiple-services" && service !== "general-inquiry") return;
  if (selectedService === service) return;
  selectedService = service;
  listeners.forEach((listener) => listener());
}
