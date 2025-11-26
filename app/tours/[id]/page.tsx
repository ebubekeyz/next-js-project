import img from "@/app/images/img1.jpg";

import Image from "next/image";

const url = "https://www.course-api.com/images/tours/tour-1.jpeg";

const page = async ({ params }: { params: { id: string } }) => {
  console.log(params.id);
  return (
    <div>
      <h1 className="text-4xl">ID : {params.id}</h1>
      <section className="flex gap-x-4 mt-4">
        {/* local */}
        <div>
          <Image
            src={img}
            alt="img"
            width={192}
            height={192}
            priority
            className="object-cover rounded w-48 h-48"
          />
          <h2>Local Image</h2>
        </div>
        {/* remote */}
        <Image
          src={url}
          alt="img"
          width={192}
          height={192}
          priority
          className="object-cover rounded w-48 h-48"
        />
        <div></div>
      </section>
    </div>
  );
};

export default page;
