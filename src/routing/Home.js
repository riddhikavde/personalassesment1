import { Link } from "react-router-dom";
import "./home.css"
import ModuleTable from "./ModuleTable";
import Mock from "./Mock";
import Asses from "./Asses";
import Assign from "./Assign";
const Home=()=>
{



    return (
    <div style={{color:"goldenrod", backgroundColor:"ButtonBorder",
    "justify-content": "center",width:"750px", height:"250px"}}>
    <h1>Personal Assesment</h1>

   <div className="home">
        <Link to = '/module' element={<ModuleTable/>}>
            <button class="btn btn-secondary btn-lg">Module</button> 
        </Link>
        <Link to = '/assign' element={<Assign/>}>
            <button class="btn btn-secondary btn-lg">Assignment</button><br/>
        </Link>
   </div>
   <div className="home">
        <Link to = '/asses' element={<Asses/>}>
            <button class="btn btn-secondary btn-lg">Assesment</button>
        </Link>
        <Link to = '/mock' element={<Mock/>}>
            <button class="btn btn-secondary btn-lg">Mock</button>
        </Link>
    </div>

    
    </div>)
}
export default Home;