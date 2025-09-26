import { useSelector } from "react-redux";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { itemActions } from "../store/itemSlice";
import { fetchStatusAction } from "../store/FetchStatusSlice";

const FetchItems = ()=>{
    const fetchStatus = useSelector(store => store.fetchStatus)

    const dispatch = useDispatch();

    useEffect(()=>{
        if (fetchStatus.fetchDone) return;

        dispatch(fetchStatusAction.markFetchingStarted())

        fetch("http://localhost:5000/items")
        .then(res=>res.json())
        .then(({items})=>{
            dispatch(fetchStatusAction.markFetchDone())
            dispatch(fetchStatusAction.markFetchingFinished())
            dispatch(itemActions.addInitialItems(items))
        })

    },[fetchStatus])



    return(
        <div>
            {/* Fetch Done :{fetchStatus.fetchDone}
            Currently Fetching : {fetchStatus.currentlyFetching} */}
        </div>
    )
}

export default FetchItems;