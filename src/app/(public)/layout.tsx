import React from "react";
import Image from "next/image";
import Footer from "../../component/ui/Footer/Footer";

const PublicLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 h-screen">
      {/* Left Column with Background Image */}
      <div className="relative hidden md:block">
        <Image
          src="/background.png"
          alt="Background Image"
          fill
          style={{ objectFit: "cover", objectPosition: "left" }}
        />

        {/* Overlay Image */}
        <Image
          src={"/banner-chart.svg"}
          alt="Overlay Image"
          fill
          className="absolute top-10 left-10" // adjust as needed
        />
      </div>

      {/* Right Column */}
      <div className="flex flex-col justify-between h-full relative overflow-y-auto px-4 py-8">
        {/* Content */}
        <div>{children}</div>

        {/* Footer at bottom center */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
          <Footer />
        </div>
      </div>
    </div>
  );
};

export default PublicLayout;
