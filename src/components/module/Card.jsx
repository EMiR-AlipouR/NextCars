import Link from "next/link";
import Location from "../icons/Location";
function Card(props) {
    console.log(props)
    const {id,name,model,year,distance,price,location,image}=props;

  return (
    <Link href={`/cars/${id}`}>
    <div className="flex flex-col bg-white mb-4 p-4 rounded-md">
        <img src={image} alt={image} className="h-62 w-full object-cover rounded-md" />
        <p className=" font-bold tracking-widest pt-2 ">{name} {model}</p>
        <p className=" text-gray-500 font-light tracking-tighter text-sm py-4 ">{year} - {distance} km</p>
        <div className=" flex justify-between items-center ">
            <p className=" bg-indigo-400 p-1 rounded-xl  font-bold tracking-wider">{price}$</p>
            <p className=" flex">{location} <span><Location/></span> </p>
        </div>
    </div>
    </Link>
  )
}

export default Card