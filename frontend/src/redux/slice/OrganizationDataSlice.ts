import {createSlice,createAsyncThunk} from "@reduxjs/toolkit"
import axios from "axios"
const SERVER_URL=import.meta.env.VITE_SERVER_URL;

// thunkAPI is 2nd argument here that have rejectWithValue for send custom error to .rejected case in reducers.
export const registerOrganization=createAsyncThunk<any,{name:string,email:string,password:string},{rejectValue:string}>(
    'registerOrganization',
    async(userData,{rejectWithValue})=>{
        try{
            const response=await axios.post(`${SERVER_URL}/api/auth/register`,userData);
            localStorage.setItem('authorization',"Bearer "+response.data.token);
            response.data.token="Bearer "+response.data.token;
            return response.data;
        }catch(e:any){
            return rejectWithValue(e?.response?.data?.message || "registration failed");
        }
    }
)

export const loginOrganization=createAsyncThunk<any,{email:string,password:string},{rejectValue:string}>(
    'loginOrganization',
    async(userData,{rejectWithValue})=>{
        try{
            const response=await axios.post(`${SERVER_URL}/api/auth/login`,userData);
            localStorage.setItem('authorization',"Bearer "+response.data.token);
            response.data.token="Bearer "+response.data.token;
            return response.data;
        }catch(e:any){
            return rejectWithValue(e?.response?.data?.message || "Login failed");
        }
})


export const verifyOrganization=createAsyncThunk<any,string,{rejectValue:string}>(
    'verifyOrganization',
    async(authorization,{rejectWithValue})=>{
        try{
            const response=await axios.post(`${SERVER_URL}/api/auth/verifyJWT`,{},{headers:{authorization}});
            localStorage.setItem('authorization',"Bearer "+response.data.token);
            response.data.token="Bearer "+response.data.token;
            return response.data;
        }catch(e:any){
            return rejectWithValue(e?.response?.data?.message || "Login failed");
        }
})


type Organization={
    name:string,
    email:string,
    role:string
}

type response={
    message:string,
    Organization:Organization,
    token:string
}

type OrganizationInfostate={
    OrganizationInfo:response,
    loading:boolean,
    error:string
}

const OrganizationInfoInitialState:OrganizationInfostate={
    OrganizationInfo:{message:"",Organization:{name:"",email:"",role:""},token:""},
    loading:false,
    error:""
}


const OrganizationInfoSlice=createSlice({
    name:"OrganizationInfoSlice",
    initialState:OrganizationInfoInitialState,
    reducers:{},
    extraReducers:(builder)=>{
        builder.addCase(registerOrganization.fulfilled,(state,action)=>{
            state.OrganizationInfo=action.payload;
        })
        .addCase(loginOrganization.fulfilled,(state,action)=>{
            state.OrganizationInfo=action.payload;
        })
        .addCase(verifyOrganization.fulfilled,(state,action)=>{
            state.OrganizationInfo=action.payload;
        })
        // instead of seprate 6 cases added all in one
        .addMatcher((action)=>action.type.startsWith('registerUser/') || action.type.startsWith('loginUser/')
        || action.type.startsWith('verifyUser/') ,(state,action:any)=>{
            if(action.type.endsWith('/fulfilled'))
                state.loading=false;
            else if(action.type.endsWith('/pending')){
                state.loading=true;
                state.error='';
            }else if(action.type.endsWith('/rejected')){
                state.loading=false;
                state.error=action.payload || "Server error";
            }
        })
    }
})

export default OrganizationInfoSlice.reducer;