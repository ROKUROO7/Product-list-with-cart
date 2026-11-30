import { Menu } from "./components/Menu/Menu"
import { Cart } from "./components/Cart/Cart"
import { MainContextProvider } from "./contexts/MainContextProvider"

function App() {
  return (
    <MainContextProvider>
      <main className="w-full max-w-360 p-6 flex flex-col gap-8 lg:flex-row lg:py-20"> 
        <Menu />
        <Cart />
      </main>
    </MainContextProvider>
  )
}

export default App
