import { Route, Routes } from 'react-router-dom'
import MainLayout from './main/MainLayout'
import AuthLayout from './auth/AuthLayout'
import AuthSignin from './auth/AuthSignin'
import AuthSignup from './auth/AuthSignup'
import MainPage from './main/MainPage'
import Profile from './profile/Profile'

export function AppLayout() {
    return (
        <>
            <Routes>
                <Route path='/' element={<MainLayout />}>
                    <Route index element={<MainPage />} />
                </Route>
                <Route path='/auth' element={<AuthLayout />}>
                    <Route index element={<AuthSignin />} />
                    <Route path='signin' element={<AuthSignin />} />
                    <Route path='signup' element={<AuthSignup />} />
                </Route>
                <Route path='/profile' element={<Profile />} />
            </Routes>
        </>
    )
}