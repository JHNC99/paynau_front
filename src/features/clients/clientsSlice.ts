import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { ClientRequest, ClientsState } from "./types";
import * as clientsAPI from "../../api/clients";


const initialState : ClientsState = {
  clients: [],
  genders: [],
  loading: false, 
  error: null,
};

export const fetchClientsAsync = createAsyncThunk("clients/fetchAll", async (_, { rejectWithValue }) => {
  try {
    return await clientsAPI.getClients();
  } catch (err: any) {
    return rejectWithValue(err.message);
  }
});

export const fetchClientGenderAsync = createAsyncThunk("clients/read", async (_, { rejectWithValue }) => {
  try {
    return await clientsAPI.getGender();
  } catch (err: any) {
    return rejectWithValue(err.message);
  }
});

export const createClientAsync = createAsyncThunk("clients/create", async (person: ClientRequest, { rejectWithValue }) => {
  try {
    return await clientsAPI.createClient(person);
  } catch (err: any) {
    return rejectWithValue(err.message);
  }
});

export const updateClientAsync = createAsyncThunk("clients/update", async (person: ClientRequest, { rejectWithValue }) => {
  try {
    return await clientsAPI.updateClient(person);
  } catch (err: any) {
    return rejectWithValue(err.message);
  }
});

export const deleteClientAsync = createAsyncThunk(
  "clients/delete",
  async (id: string, { rejectWithValue }) => {
    try {
      await clientsAPI.deleteClient(id);
      return id; 
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

const clientsSlice = createSlice({
  name: "clients",
  initialState,
  reducers: {
    setClients: (state, action) => {
      state.clients = action.payload;
    },
    addClient: (state, action) => {
      const {gender_id, ...rest} = action.payload
      const gender = state.genders.find(g => g.id == gender_id)
      rest.gender = gender
      state.clients.push(rest);
    },
    removeClient: (state, action) => {
      state.clients = state.clients.filter(
        (person) => person.id !== action.payload
      );
    },
    updateClient: (state, action) => {
      const index = state.clients.findIndex(p => p.id === action.payload.id);
      if (index !== -1) {
        const {gender_id, ...rest} = action.payload
        const gender = state.genders.find(g => g.id == gender_id)
        rest.gender = gender
        state.clients[index] = rest;
      }
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchClientsAsync.pending, (state) => { state.loading = true; })
      .addCase(fetchClientsAsync.fulfilled, (state, action) => { 
          state.loading = false; 
          // @ts-ignore
          state.clients = action.payload.data;
      })
      .addCase(fetchClientsAsync.rejected, (state, action) => { 
          state.loading = false; 
          state.error = action.payload as string;
      });
    builder
      .addCase(fetchClientGenderAsync.pending, (state) => { state.loading = true; })
      .addCase(fetchClientGenderAsync.fulfilled, (state, action) => { 
          state.loading = false; 
          state.genders = action.payload.data;
      })
      .addCase(fetchClientGenderAsync.rejected, (state, action) => { 
          state.loading = false; 
          state.error = action.payload as string;
      });
    builder
      .addCase(createClientAsync.pending, (state) => { state.loading = true; })
      .addCase(createClientAsync.fulfilled, (state, action) => {
        state.loading = false;
      })
      .addCase(createClientAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
    builder
      .addCase(updateClientAsync.pending, (state) => { state.loading = true; })
      .addCase(updateClientAsync.fulfilled, (state, action) => {
        state.loading = false;
      })
      .addCase(updateClientAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
    builder
      .addCase(deleteClientAsync.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteClientAsync.fulfilled, (state, action) => {
        state.loading = false;
        state.clients = state.clients.filter(person => person.id !== action.payload);
      })
      .addCase(deleteClientAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  }
});

// Exportamos las acciones
export const { setClients, addClient, removeClient, updateClient, setLoading, setError } =
  clientsSlice.actions;

// Exportamos el reducer para usarlo en el store
export default clientsSlice.reducer;
