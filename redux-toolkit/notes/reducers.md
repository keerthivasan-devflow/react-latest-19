## How does createSlice() connect to createReducer()?

- Refer - `01-create-slice.png`

## 1. Reducers

An object containing Redux "case reducer" functions (functions intended to handle a specific action type, equivalent to a single case statement in a switch). The keys in the object will be used to generate string action type constants, and these will show up in the Redux DevTools Extension when they are dispatched. This object will be passed to createReducer, so the reducers may safely "mutate" the state they are given.

Here, createSlice() automatically:

- Creates action creators such as buyCake() and restockCake().
- Generates action types such as "cake/buyCake" and "cake/restockCake".
- Calls createReducer() internally to create the slice reducer. You don't have to call createReducer() explicitly.

## Case Reducer Functions

- Case reducer functions are functions that define how the state should change when a particular action is dispatched.
- Each case reducer is a handler for one specific action type.
- Each case reducer function will receive two parameters like state, action.

## Customizing Generated Action Creators

By default, action creators generate actions with type and payload properties.

```js
{
  type: "cake/restockCake",
  payload: 100
}
```

- Using a prepare callback allows you to customize the payload and add extra properties, such as meta or error.

- You don’t get a chance to transform, enrich, or validate that argument before it becomes the payload. Instead of writing the reducer as a function, you provide an object with two keys:
  - reducer: the actual case reducer function (how state changes).
  - prepare: a function that takes arguments and returns an object with { payload, meta, error }
  - Calling restockCake(100) runs the prepare function first and builds the payload object.
  - That payload is passed into the reducer. The reducer pushes it into the state array.

1. Basically, each case reducer is a function that receives state and action as its parameters and updates the state based on the action.

2. Alternatively, instead of providing a function directly — you can provide an object with two properties: reducer and prepare. The value of the `reducer` field should be the case reducer function while the value of the `prepare` field should be the prepare callback function.

## Action Value as Object — orderCake() action example

In Redux Toolkit's prepare callback, the officially supported return properties are:

1. payload – Main data passed to the reducer.
2. meta – Additional metadata associated with the action.
3. error – Indicates whether the action represents an error.

You cannot directly add arbitrary top-level properties to the prepared action using the prepare callback. However, you can add any custom properties inside payload or meta.

## 2. The reducers "creator callback" notation

- Alternatively, the reducers field can be a callback which receives a "create" object. The main benefit of this is that you can create async thunks as part of your slice. The create object you see contains three properties:
  1. create.reducer() — creates a normal reducer and its action.
  2. create.preparedReducer() — creates an action with a prepare callback to customize its payload.
  3. create.asyncThunk() — creates an async thunk for asynchronous operations.

- create.asyncThunk(payloadCreator, lifecycleReducers) where payload creator is an async callback that performs the asynchronous operation.

## Important Note

1. createSlice() generates one reducer function for the slice | cakeSlice.reducer = Like a switch case statement
2. Redux Toolkit generates an action creator for every reducer method you define | cakeSlice.actions
