import React from "react";
import carsData from "@/data/carsData";
import Back from "@/components/icons/Back";
import Card from "@/components/module/Card";
import Link from "next/link";

async function CarTip({ params }) {
  const { modelName } = await params;

  const filteredCar = carsData.filter((car) => car.category == modelName);
  console.log(filteredCar);

  return (
    <div>
      <Link href={"/cars"}>
        <div className="p-4 bg-indigo-400 rounded-md flex items-center gap-x-2 w-fit">
          <Back />
          Back
        </div>
      </Link>
      <div className="w-full flex justify-center">
        <div className="w-full max-w-7xl mt-8 flex flex-wrap gap-6 justify-center">
          {filteredCar.map((item) => (
            <Card key={item.id} {...item} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default CarTip;
