import { createStore, applyMiddleware } from "redux";
import { thunk } from "redux-thunk";
import pkg from "redux-logger";

const { createLogger } = pkg;
const logger = createLogger();

const FETCH_USER_REQUEST = "FETCH_USER_REQUEST";
const FETCH_USER_SUCCESS = "FETCH_USER_SUCCESS";
const FETCH_USER_FAILURE = "FETCH_USER_FAILURE";

const initialState = {
  loading: false,
  data: [],
  error: "",
};

const fetchUserReducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_USER_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case FETCH_USER_SUCCESS:
      return {
        ...state,
        loading: false,
        data: action.payload,
        error: null,
      };
    case FETCH_USER_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
        data: [],
      };
    default:
      return state;
  }
};

const fetchUsers = () => {
  return async (dispatch) => {
    dispatch({ type: FETCH_USER_REQUEST });
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/post/4",
      );
      if (!response.ok) {
        throw new Error("Error occured due to invalid API Endpoint");
      }
      const result = await response.json();
      dispatch({ type: FETCH_USER_SUCCESS, payload: result });
    } catch (err) {
      dispatch({ type: FETCH_USER_FAILURE, payload: err });
    }
  };
};

const store = createStore(fetchUserReducer, applyMiddleware(thunk, logger));
console.log(store.getState());
store.subscribe(() => {});
store.dispatch(fetchUsers());
