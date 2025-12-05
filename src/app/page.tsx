import HeroSection from "@/components/heroSection";
import DepartmentCarousel from "./clinicalDepartment/page";
import HmsFeatureSection from "@/components/HmsFeatureSection";
import HospitalStaffGrid from "./clinicLocation/page";
import FeedbackPage from "./feedback/page";

export default function Home() {
  return (
    <>
    <HeroSection/>
    <DepartmentCarousel/>
    <HospitalStaffGrid/>
    <HmsFeatureSection/>
    <FeedbackPage/>
    </>
  );
}
