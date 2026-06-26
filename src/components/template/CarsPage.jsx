import Card from "../module/Card";
// import Categorys from "../module/Categorys";
function CarsPage({ data }) {
  // console.log(data)
  return (
    <div className=" flex flex-wrap justify-around max-w-6xl mx-auto">
      {data.map((car) => (
        <Card key={car.id} {...car} />
      ))}
    </div>
  );
}

export default CarsPage;
