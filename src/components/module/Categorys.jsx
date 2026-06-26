import Link from "next/link";
import Hatchback from "../icons/Hatchback";
import Sedan from "../icons/Sedan";
import Sport from "../icons/Sport";
import Suv from "../icons/Suv";
import SearchBar from "./searchBar";

function Categorys() {
  return (
    <div className="m-4">
          <SearchBar/>
      <ul className="flex gap-6 m-4">
        <Link href={"/categorys/sedan"}>
          {" "}
          <li className=" w-22 bg-indigo-300 p-2 flex justify-center items-center flex-col rounded-md ">
            sedan <Sedan className=" text-white" />{" "}
          </li>
        </Link>
        <Link href={"/categorys/suv"}>
          {" "}
          <li className=" w-22 bg-indigo-300 p-2 flex justify-center items-center flex-col rounded-md ">
            Suv <Suv className=" text-white" />{" "}
          </li>
        </Link>
        <Link href={"/categorys/hatchback"}>
          {" "}
          <li className=" w-22 bg-indigo-300 p-2 flex justify-center items-center flex-col rounded-md ">
            Hatchback <Hatchback className=" text-white" />{" "}
          </li>
        </Link>
        <Link href={"/categorys/sport"}>
          <li className=" w-22 bg-indigo-300 p-2 flex justify-center items-center flex-col rounded-md ">
            Sport Car <Sport className=" text-white" />{" "}
          </li>
        </Link>
      </ul>
    </div>
  );
}

export default Categorys;
