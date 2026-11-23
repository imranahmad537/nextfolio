// import { servicesData } from "@/ServiceData/servicesData";
// import ServiceDetails from "@/components/ServiceDetail";
// // Tell Next.js which paths exist
// import { notFound } from 'next/navigation';

// // Generate static params for performance (optional but recommended)
// export async function generateStaticParams() {
//   return Object.keys(servicesData).map((id) => ({ id }));
// }
// export default async function ServicePage({ params }: { params: { id: string } }) {
//   // Access the dynamic id from the URL
//   const { id } = await params;
//   const data = servicesData[id];

//   // If the ID doesn't exist in your JSON, show a 404
//   if (!data) {
//     notFound();
//   }

//   return <ServiceDetails data={data} />;
// }
import { servicesData } from "@/ServiceData/servicesData"; // Adjust this path to your actual data location
import ServiceDetails from "@/components/ServiceDetail"; // Adjust this path to where you saved the code you provided
import { notFound } from 'next/navigation';

// 1. Tell Next.js which paths to pre-render for static builds
export async function generateStaticParams() {
  return Object.keys(servicesData).map((id) => ({ id }));
}

// 2. Main Page Component
export default async function ServicePage({ params }: { params: { id: string } }) {
  const { id } = await params;

  // Look up the service, or default to 'websites' if not found
  const data = servicesData[id as keyof typeof servicesData];

  // If the ID isn't in your JSON, trigger the 404 page
  if (!data) {
    notFound();
  }

  // Pass the found data as a prop to your UI component
  return <ServiceDetails data={data} />;
}