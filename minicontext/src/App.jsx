import Login from './Component/Login'
import Profile from './Component/profile'
import UserContextProvider from './Context/UserContextProvider'
import './App.css'

function App() {
  return (
    <UserContextProvider>
      <h1>App</h1>
      <Login />
      <Profile />
    </UserContextProvider>
  )
}

export default App
