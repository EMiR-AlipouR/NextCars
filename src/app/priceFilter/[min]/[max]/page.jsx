import carsData from "@/data/carsData";
import Card from "@/components/module/Card";
import Link from "next/link";
import Back from "@/components/icons/Back";
async function MinMaxFilter({ params }) {
  const { min, max } = await params;
  const minNum = Number(min);
  const maxNum = Number(max);

  const filterPrice = carsData.filter(
    (item) => minNum < item.price && item.price < maxNum,
  );
  console.log(filterPrice);
  console.log(typeof minNum);

  if (!filterPrice.length) {
    return (
      <div className=" flex justify-center items-center  flex-col">
        <Link href={"/cars"}>
          <div className="p-4 bg-indigo-400 rounded-md flex items-center gap-x-2 w-fit">
            <Back />
            Back
          </div>
        </Link>
        <h1 className="text-6xl text-indigo-600 font-bold tracking-widest">
          NotFound yourDream Car
        </h1>
      </div>
    );
  }

  return (
    <div className=" flex justify-center gap-6 flex-wrap">
      {filterPrice.map((item) => (
        <Card key={item.id} {...item} />
      ))}
    </div>
  );
}

export default MinMaxFilter;
