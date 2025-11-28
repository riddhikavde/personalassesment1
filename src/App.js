import './App.css';

import { Route, Routes } from 'react-router-dom';
import Home from './routing/Home';
import ModuleTable from './routing/ModuleTable';
import Mock from './routing/Mock';
import Assign from './routing/Assign';
import Asses from './routing/Asses';

function App() {
  return (

        <div className="App">
		
			<Routes>
				<Route path='/' element={<Home/>}></Route>
				<Route path='/module' element={<ModuleTable/>}></Route>
        <Route path='/asses' element={<Asses/>}></Route>
        <Route path='/assign' element={<Assign/>}></Route>
        <Route path='/mock' element={<Mock/>}></Route>
			</Routes> <br/>
		
     {  

    }
		

    </div>
  );
  
}export default App;
