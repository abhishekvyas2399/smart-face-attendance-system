import {useEffect, type ReactNode} from "react"
import { useSelector } from "react-redux";
import type { ReduxStoreType } from "../redux/store";
import { useNavigate } from "react-router-dom";

interface ProtectedRouteProp{
    children:ReactNode,
}

export default function ProtectedRoute({children}:ProtectedRouteProp){
    const navigate=useNavigate();
    const userInfo=useSelector((state:ReduxStoreType)=>state.organizationData.OrganizationInfo);
    const token = userInfo?.token;
    useEffect(()=>{
        if(!token)  navigate('/login');
    },[token]);

    return <>{children}</>;
}