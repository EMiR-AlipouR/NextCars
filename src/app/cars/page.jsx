import carsData from "@/data/carsData";
import CarsPage from "@/components/template/CarsPage";
import Categorys from "@/components/module/Categorys";
function carDetails() {
  return (
    <div className="flex flex-col items-center">
      <Categorys/>
      <CarsPage data={carsData} />
    </div>
  );
}

export default carDetails;
