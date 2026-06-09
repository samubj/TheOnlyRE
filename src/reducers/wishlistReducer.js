export const initialState = [];

export function wishlistReducer(state, action) {
  switch (action.type) {
    case "ADD_BIKE":
      return [...state, action.payload];

    case "REMOVE_BIKE":
      return state.filter(
        (bike) => bike.id !== action.payload
      );

    default:
      return state;
  }
}