export const createAsyncReducer = (
  types,
  initialState = { payload: null, loading: false, error: null }
) => (state = initialState, action) => {
  switch (action.type) {
    case types.LOADING:
      return { ...state, loading: true };

    case types.SUCCESS:
      return { payload: action.data, loading: false, error: null };

    case types.ERROR:
      return { payload: null, loading: false, error: action.data };

    default:
      return state;
  }
};
