import './App.css'
import Timer from './components/Timer'
import Photo from './components/Photo'
import Video from './components/Video'

function App() {

  return (
    <div className='app'>
      <h1>Hello World</h1>
      <Timer 
      Start='Start'
      Stop='Stop' 
      Reset='Reset' 
      />

      <Photo/>
      <Video/>
      </div>
  )
}
export default App