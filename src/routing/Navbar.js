import React from "react";
import { Link } from "react-router-dom";
import ModuleTable from "./ModuleTable";
import Mock from "./Mock";
import Assign from "./Assign";
import Asses from "./Asses";

const Navbar=()=>{
    return(
<div>
    <Link to='/module' element={<ModuleTable/>}/>
    <Link to='/asses' element={<Asses/>}/>
    <Link to='/assign' element={<Assign/>}/>
    <Link to='/mock' element={<Mock/>}/>

</div>
    )
}
export default Navbar