export const createAsyncAction =
  (serviceFn, types) => (data) => async (dispatch) => {
    try {
      dispatch({ type: types.LOADING });

      const response = await serviceFn(data);

      if (response?.status === 200) {
        dispatch({ type: types.SUCCESS, data: response.data });
        return response.data;
      }
    } catch (error) {
      dispatch({
        type: types.ERROR,
        data: error?.response?.data?.message || "Something went wrong",
      });
      throw error;
    }
  };
