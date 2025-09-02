import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  analyses: [],
  currentAnalysis: null,
  loading: false,
  error: null,
  chartData: null,
  chartConfig: {
    type: 'bar',
    xAxis: { column: '', label: '' },
    yAxis: { column: '', label: '' },
    zAxis: { column: '', label: '' },
    sheet: '',
    colors: ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6'],
    options: {}
  }
};

const analyticsSlice = createSlice({
  name: 'analytics',
  initialState,
  reducers: {
    setChartConfig: (state, action) => {
      state.chartConfig = { ...state.chartConfig, ...action.payload };
    },
    setChartData: (state, action) => {
      state.chartData = action.payload;
    },
    clearChartData: (state) => {
      state.chartData = null;
    },
    setCurrentAnalysis: (state, action) => {
      state.currentAnalysis = action.payload;
    },
    clearCurrentAnalysis: (state) => {
      state.currentAnalysis = null;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    }
  }
});

export const {
  setChartConfig,
  setChartData,
  clearChartData,
  setCurrentAnalysis,
  clearCurrentAnalysis,
  setLoading,
  setError,
  clearError
} = analyticsSlice.actions;

export default analyticsSlice.reducer;