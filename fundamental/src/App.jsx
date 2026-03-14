import Funding,{Profile,Settings,Up} from './User'
function  App(){
  return (<div>
    <Funding/>
    <Settings/>
    <Profile/>
    <h1>hey</h1>
    <h2>hi</h2>
    <h3>{Up}</h3>
 </div> )
}
export default App;