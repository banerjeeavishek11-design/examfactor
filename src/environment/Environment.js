import dev from '../../env.dev.json';
import uat from '../../env.uat.json';
import prod from '../../env.prod.json';
import { current } from '../../env.current.json';
const env = current === 'dev' ? dev : current === 'uat' ? uat : prod;
 
export const host = env.HOST;
export const rootApiUrl = env.ROOT_API_URL;
export const issuer = env.ISSUER;
 
export const storyService = `${rootApiUrl}/story-service`;
export const carouselService = `${rootApiUrl}/carousel-service`;
export const assessmentService = `${rootApiUrl}/assessment-service`;
export const productService = `${rootApiUrl}/product-service`;
export const chooseYourGoalServive = `${rootApiUrl}/master-data-service`;
export const couponService = `${rootApiUrl}/coupon-service`;
export const testimonialService = `${rootApiUrl}/testimonial-service`;
export const orderService = `${rootApiUrl}/order-service`;
export const studentService = `${rootApiUrl}/student-service`;