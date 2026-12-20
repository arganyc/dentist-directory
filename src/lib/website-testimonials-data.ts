import "server-only";
import testimonials from "../data/website-testimonials.json";
import { approvedWebsiteTestimonials } from "./website-testimonials";

export function getWebsiteTestimonialsForDentist(dentistId: string) {
  return approvedWebsiteTestimonials(testimonials, dentistId);
}
