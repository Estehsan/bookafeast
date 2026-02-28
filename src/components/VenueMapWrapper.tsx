"use client";

import dynamic from "next/dynamic";

const VenueMap = dynamic(() => import("@/components/VenueMap"), { ssr: false });

interface Props {
  lat: number;
  lng: number;
  name: string;
  address: string;
}

export default function VenueMapWrapper(props: Props) {
  return <VenueMap {...props} />;
}
