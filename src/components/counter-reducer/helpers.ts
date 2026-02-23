import { State, Action } from './types';
export function reducer(state: State, action: Action): State {
    switch (action.type) {
        case 'increment': {
            return {
                ...state,
                count: state.count + action.payload,
                incrementationCount: state.incrementationCount + 1,
            };
        }
        case 'decrement': {
            return {
                ...state,
                count: state.count - action.payload,
                decrementationCount: state.decrementationCount + 1,
            };
        }
        case 'reset': {
            return {
                ...state,
                count: 0,
                incrementationCount: 0,
                decrementationCount: 0,
            };
        }
        default: {
            throw new Error(`Unhandled action type: ${action}`);
        }
    }
}
