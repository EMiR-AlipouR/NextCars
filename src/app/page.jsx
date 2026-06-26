import carsData from "@/data/carsData";
import CarsPage from "@/components/template/CarsPage";
import Categorys from "@/components/module/Categorys";
import AllCarsbtn from "@/components/module/AllCarsbtn";


export default function Home() {
  const cars = carsData.slice(0,3);
  return (
    <div className="flex justify-center items-center flex-col w-full">
      <Categorys/>
      <AllCarsbtn/>
      <CarsPage data={cars}/>
    </div>
  );
}
