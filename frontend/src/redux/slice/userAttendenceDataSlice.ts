import {createSlice,createAsyncThunk} from "@reduxjs/toolkit"
import axios from "axios"
const SERVER_URL=import.meta.env.VITE_SERVER_URL;

export const fetchUsersAttendence=createAsyncThunk<any,string,{rejectValue:String}>('fetchUsersAttendence',
    async (authorization,{rejectWithValue})=>{
        try{
            const response=await axios.get(`${SERVER_URL}/api/attendence`,{headers:{authorization}});
            return response.data;
        }catch(e:any){
            return rejectWithValue(e?.response?.data?.message || "server error");
        }
    }
)

interface userAttendence{
    id:number,name:string,rollNumber:string,totalDays:number,present:number,absent:number,percentPresent:number
}

const userAttendenceInitialData:userAttendence[]=[];

const userAttendenceInitialState={
    loading:false,
    data:userAttendenceInitialData,
    error:""
}

const userAttendenceSlice=createSlice({
    name:'userAttendenceSlice',
    initialState:userAttendenceInitialState,
    reducers:{},
    extraReducers: (builder)=>{
        builder.addCase(fetchUsersAttendence.pending,(state,action)=>{
            state.loading=true;
            state.error="";
        })
        .addCase(fetchUsersAttendence.fulfilled,(state,action)=>{
            state.loading=false;
            state.data=action.payload;
        })
        .addCase(fetchUsersAttendence.rejected,(state,action:any)=>{
            state.loading=false;
            state.error=action.payload;
        })
    }
})

export default userAttendenceSlice.reducer;