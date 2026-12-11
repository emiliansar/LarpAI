import { Toaster } from 'sonner'
import './App.css'
import { AppLayout } from './components/AppLayout'
import { AppContextProvider } from './context/app-context'
import { AuthContextProvider } from './context/auth-context'
import { InputContextProvider } from './context/input-context'
import { Provider } from './context/provider'
import { BrowserRouter } from 'react-router-dom'

function App() {

  return (
    <>
      <BrowserRouter>
        <Provider>
          <AppContextProvider>
            <AuthContextProvider>
              <InputContextProvider>
                <AppLayout />
              </InputContextProvider>
            </AuthContextProvider>
          </AppContextProvider>
        </Provider>
        <Toaster position="top-center" richColors />
      </BrowserRouter>
    </>
  )
}

export default App
