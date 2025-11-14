import {configureStore} from "@reduxjs/toolkit"
import organizationDataReducer from "./slice/OrganizationDataSlice"
import usersDataReducer from "./slice/usersDataSlice"
import userAttendenceReducer from "./slice/userAttendenceDataSlice"

export const store=configureStore({
    reducer:{
        organizationData:organizationDataReducer,
        usersData:usersDataReducer,
        userAttendence:userAttendenceReducer,
    }
})

export type ReduxStoreType= ReturnType<typeof store.getState>;
export type ReduxDispatchType= typeof store.dispatch;