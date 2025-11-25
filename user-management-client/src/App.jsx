import './App.css'
import Users from './components/Users'
const usersPromice = fetch("http://localhost:3000/users").then(res => res.json())
function App() {

  return (
    <>
      <h1>User Management Syetem</h1>
      <Users usersPromice={usersPromice}></Users>

    </>
  )
}

export default App
