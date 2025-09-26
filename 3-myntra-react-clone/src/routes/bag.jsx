import { useSelector } from "react-redux";
import BagItem from "../components/BagItem";
import BagSummary from "../components/BagSummary";


const Bag = () => {
  const bag = useSelector(store=>store.bag)
  const items = useSelector(store=>store.items)

  const finalItems = items.filter((item)=>{
    const itemIndex = bag.indexOf(item.id);
    return itemIndex>=0;
  })


  return (
    <div>
    
      <main>
        <div className="bag-page">
          <div className="bag-items-container">
            {finalItems.map(item=>
            <BagItem key={item.id} item={item}/>
            )}
          </div>
          <div className="bag-summary"><BagSummary/></div>
        </div>
      </main>

    </div>
  );
};

export default Bag;
