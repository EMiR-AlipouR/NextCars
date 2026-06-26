"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

function SearchBar() {
    const router=useRouter();

    const [min,setMin]=useState("");
    const [max,setMax]=useState("");

    const searchHandler=()=>{
        if(min&&max){
        router.push(`/priceFilter/${min}/${max}`)
        }else{
            alert("warning : min & max is empty.")
        }
    }
  return (
    <div className="mt-4">
      <div className="flex justify-between items-center">
        <div className=" flex flex-col mr-4 w-full">
          <input
            type="number"
            placeholder="inter min-price"
            value={min}
            onChange={(e)=>setMin(e.target.value)}

            className="p-2 border border-indigo-400 rounded-md m-1  outline-0 text-indigo-600 "
          />
          <input
            type="number"
            placeholder="inter max-price"
              value={max}
            onChange={(e)=>setMax(e.target.value)}
            className="p-2 border border-indigo-400 rounded-md m-1  outline-0 text-indigo-600 "
          />
        </div>
        <button className="bg-indigo-600 text-white  p-4 rounded-lg cursor-pointer"  onClick={searchHandler}> 
          Search
        </button>
      </div>
    </div>
  );
}

export default SearchBar;
