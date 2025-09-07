import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import kurtiService from "../kurti/KurtiServices";

// CREATE
export const createkurtiThunk = createAsyncThunk(
  "kurti/create",
  async (data, thunkAPI) => {
    try {
      return await kurtiService.createkurti(data);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

// GET ALL
export const getAllkurtisThunk = createAsyncThunk(
  "kurti/getAll",
  async (_, thunkAPI) => {
    try {
      return await kurtiService.getAllkurtis();
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

// GET SINGLE
export const getSinglekurtiThunk = createAsyncThunk(
  "kurti/getSingle",
  async (id, thunkAPI) => {
    try {
      return await kurtiService.getkurtiById(id);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

// UPDATE
export const updatekurtiThunk = createAsyncThunk(
  "kurti/update",
  async ({ id, data }, thunkAPI) => {
    try {
      return await kurtiService.updatekurti({ id, data });
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

// DELETE
export const deletekurtiThunk = createAsyncThunk(
  "kurti/delete",
  async (id, thunkAPI) => {
    try {
      return await kurtiService.deletekurti(id);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

// GET BESTSELLER KURTIS
export const getBestsellerKurtisThunk = createAsyncThunk(
  "kurti/getBestsellers",
  async (categoryId, thunkAPI) => {
    try {
      return await kurtiService.getBestSellerKurtis(categoryId);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

const initialState = {
  kurtis: [],
  bestsellerKurtis: [],
  singlekurti: null,
  isLoading: false,
  isError: false,
  isSuccess: false,
  message: "",
};

const kurtiSlice = createSlice({
  name: "kurti",
  initialState,
  reducers: {
    resetkurtiState: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      // CREATE
      .addCase(createkurtiThunk.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(createkurtiThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.kurtis.push(action.payload.kurti || action.payload);
      })
      .addCase(createkurtiThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })

      // GET ALL
      .addCase(getAllkurtisThunk.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getAllkurtisThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.kurtis = action.payload.kurtis || action.payload;
      })
      .addCase(getAllkurtisThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })

      // GET SINGLE
      .addCase(getSinglekurtiThunk.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getSinglekurtiThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.singlekurti = action.payload.kurti || action.payload;
      })
      .addCase(getSinglekurtiThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })

      // UPDATE
      .addCase(updatekurtiThunk.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updatekurtiThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        const updated = action.payload.updated || action.payload;
        state.kurtis = state.kurtis.map((p) =>
          p._id === updated._id ? updated : p
        );
      })
      .addCase(updatekurtiThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })

      // DELETE
      .addCase(deletekurtiThunk.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deletekurtiThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        const id = action.meta.arg;
        state.kurtis = state.kurtis.filter((p) => p._id !== id);
      })
      .addCase(deletekurtiThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })

      // GET BESTSELLERS (fix: assign action.payload.products)
      .addCase(getBestsellerKurtisThunk.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getBestsellerKurtisThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.bestsellerKurtis = action.payload.products || [];
      })
      .addCase(getBestsellerKurtisThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      });
  },
});

export const { resetkurtiState } = kurtiSlice.actions;
export default kurtiSlice.reducer;
