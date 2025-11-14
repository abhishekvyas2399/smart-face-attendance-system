import {createAsyncThunk,createSlice} from "@reduxjs/toolkit"
import axios from "axios"
const SERVER_URL=import.meta.env.VITE_SERVER_URL;

export const fetchUsers=createAsyncThunk<any,string,{rejectValue:string}>('fetchUser',async (authorization,{rejectWithValue})=>{
    try{
        const response=await axios.get(`${SERVER_URL}/api/attendence/users`,{headers:{authorization}});
        return response.data;
    }catch(e:any){
        return rejectWithValue(e?.response?.data?.message || "data fetching failed");
    }
})

export interface userType{
    id:number
    name:string
    rollNumber:number
    email:string
    userClass:Number
    embeddingCreated:boolean
    createdAt:string
    organizationId:number
}

interface usersDataState{
    loading:boolean,
    usersInfo:userType[],
    error:string
}
const usersDataIntialState:usersDataState={
    loading:false,
    usersInfo:[],
    error:""
}

const usersDataSlice=createSlice({
    name:"usersDataSlice",
    initialState:usersDataIntialState,
    reducers:{
        addUser:(state,action)=>{
            state.usersInfo.push(action.payload);
        },
        addUserEmbedding:(state,action)=>{
            state.usersInfo=state.usersInfo.map(user=>{
                if(user.id==action.payload){
                    user.embeddingCreated=true;
                    return user;
                }else   return user;
            })
        }
    },
    extraReducers:(builder)=>{
        builder.addCase(fetchUsers.fulfilled,(state,action)=>{
            state.usersInfo=action.payload;
        })
        .addMatcher((action)=>action.type.startsWith('fetchUsers/'),(state,action:any)=>{
            if(action.type.endsWith('/fulfilled'))
                state.loading=false;
            else if(action.type.endsWith('/pending')){
                state.loading=true;
                state.error='';
            }else if(action.type.endsWith('/rejected')){
                state.loading=false;
                state.error=action.payload  || "server error";
            }
        })
    }
});

export const {addUser,addUserEmbedding} =usersDataSlice.actions

export default usersDataSlice.reducer;