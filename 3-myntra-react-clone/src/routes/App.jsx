import Footer from "../components/Footer";
import Header from "../components/Header";
import { Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import FetchItems from '../components/FetchItems';
import Loading from "../components/Loading";

function App() {

  const fetchStatus = useSelector(store => store.fetchStatus)

  return (
    <>
      <Header/>
      <FetchItems/>
      {fetchStatus.currentlyFetching ? <Loading/>: <Outlet/>}
      
      <Footer/>
    </>
  );
}

export default App;
