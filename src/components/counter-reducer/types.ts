import { Reducer } from 'react';

export type State = {
    count: number;
    incrementationCount: number;
    decrementationCount: number;
};

export type Action =
    | {
          type: 'increment' | 'decrement';
          payload: number;
      }
    | {
          type: 'reset';
      };

export type ReducerType = Reducer<State, Action>;
