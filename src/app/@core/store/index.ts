import { environment } from 'src/environments/environment';

export const logger = (reducer: any) => (state: any, action: any): any => {
    const currentState = reducer(state, action);
    // console.groupCollapsed(`%c ${action.type}`, 'text-transform: uppercase');
    // console.warn('previous state: ', state);
    // console.warn('action: ', action);
    // console.warn('current state: ', currentState);
    // console.groupEnd();

    return currentState;
};

export const clearApPState = (reducer: any) => (state: any, action: any): any => {
    if (action.type === 'LOGOUT_ACTION_TYPE') {
        state = undefined;
    }

    return reducer(state, action);
};


export * from './app.state';
export * from './pessoa';
export * from './ferramenta';
export * from './pesquisa';
export * from './dropbox';

export const metaReducers = environment.production ? [clearApPState] : [logger, clearApPState];
