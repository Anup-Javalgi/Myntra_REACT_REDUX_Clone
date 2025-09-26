import HomeItem from "../components/Homeitem";
import { useSelector } from "react-redux";

const Home = () => {
  const items = useSelector((store) => store.items);
  console.log(items)
  return (
    <main className="items-container">
      <div className="items-container"></div>
      {items.map((item) => (
        <HomeItem key={item.id} item={item} />
      ))}
    </main>
  );
};

export default Home;
