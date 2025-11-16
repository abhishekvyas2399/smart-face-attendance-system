import { Suspense } from "react"
import {Route,Routes} from "react-router-dom"

import LoadingAnimation from "../component/LoadingAnimation"
import Login from "../pages/LoginPgae"
import Register from "../pages/RegisterPage"
import NotFound from "../pages/NotFoundPage"
import ProtectedRoute from "../component/ProtectedRoute"
import HomePage from "../pages/HomePage"
import PublicAttendancePage from "../pages/PublicAttendencePage"
import UserAddEdit from "../pages/UserAddEditPage"

export default function AppRoute(){
    return (
        <Routes>
            <Route  path="/login"  element={<Suspense fallback={<LoadingAnimation/>}> <Login/> </Suspense>}/>
            <Route  path="/register" element={<Suspense fallback={<LoadingAnimation/>}> <Register/> </Suspense>}/>
            <Route  path="/" element={<Suspense fallback={<LoadingAnimation/>}> <ProtectedRoute> <HomePage/> </ProtectedRoute> </Suspense>}/>
            <Route  path="/userAddEdit" element={<Suspense fallback={<LoadingAnimation/>}> <ProtectedRoute> <UserAddEdit/> </ProtectedRoute> </Suspense>}/>
            <Route  path="/attendence" element={<Suspense fallback={<LoadingAnimation/>}> <PublicAttendancePage/> </Suspense>}/>
            <Route  path="/*" element={<Suspense fallback={<LoadingAnimation/>}> <NotFound/> </Suspense>}/>
        </Routes>
    )
}