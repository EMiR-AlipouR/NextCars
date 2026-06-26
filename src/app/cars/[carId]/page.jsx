import Calender from "@/components/icons/Calender";
import Company from "@/components/icons/Company";
import Location from "@/components/icons/Location";
import Model from "@/components/icons/Model";
import Money from "@/components/icons/Money";
import Road from "@/components/icons/Road";
import carsData from "@/data/carsData";
async function CarDetails({ params }) {
  //   console.log( await params)
  const { carId } = await params;
  const {
    id,
    name,
    model,
    image,
    distance,
    year,
    price,
    location,
    description,
  } = carsData[carId - 1];
  // console.log(carInfo)
  return (
    <div className="flex justify-center items-center">
      <div className="flex flex-col  w-3xl ">
        <img src={image} alt={image} className="w-3xl rounded-lg" />
        <h3 className="p-3 my-4 font-bold tracking-widest text-2xl">
          {name} {model}
        </h3>

        {/* //container */}

        <div className=" bg-white p-3 rounded-lg">
          <div className="flex justify-between p-2">
            <div className="flex justify-center items-center">
              <Company />
              <p className="px-2 pt-2 ">Company</p>
            </div>
            <p className=" text-gray-500">{name}</p>
          </div>

          <div className="flex justify-between p-2">
            <div className="flex justify-center items-center">
              <Model />
              <p className="px-2 pt-1.5 ">Model</p>
            </div>
            <p className=" text-gray-500">{model}</p>
          </div>

          <div className="flex justify-between p-2">
            <div className="flex justify-center items-center">
              <Calender />
              <p className="px-2 pt-1.5 ">First Regestration</p>
            </div>
            <p className=" text-gray-500">{year}</p>
          </div>

          <div className="flex justify-between p-2">
            <div className="flex justify-center items-center">
              <Road />
              <p className="px-2 pt-2 ">Kms Driven</p>
            </div>
            <p className=" text-gray-500">{distance}</p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg my-6 flex justify-between">
          <div className="flex ">
            <Location />
            <p className="pl-2">Location</p>
          </div>
          <p className=" text-gray-400">{location}</p>
        </div>

        <div className="bg-white p-4 rounded-lg  flex flex-col ">
          <p className="p-2  text-2xl font-bold tracking-widest">
            Extra Information
          </p>
          <h2 className=" text-gray-400">{description}</h2>
        </div>

        <div className="bg-white p-4 rounded-lg my-6 flex justify-between items-center">
          <div className="flex justify-center items-center ">
            <Money />
            <p className="pl-2 font-bold text-2xl">Price</p>
          </div>
          <p className=" text-gray-400 font-bold text-xl">$ {price}</p>
        </div>

        <button className=" bg-indigo-600 text-white p-3 rounded-lg cursor-pointer hover:bg-indigo-800 font-bold text-lg tracking-[18]">BUY</button>
      </div>
    </div>
  );
}

export default CarDetails;
