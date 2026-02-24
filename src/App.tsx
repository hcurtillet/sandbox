import { Context } from '@/components/context';
import { Counter } from '@/components/counter';
import { PrdReader } from '@/components/prd-reader';
import { StyledImage } from '@/components/StyledImage';
import { FormPage } from '@/pages';
import { CounterSimple } from '@/components/counter-simple';
import { CounterReducer } from '@/components/counter-reducer';
import { Layout } from '@/components/layout';
import { LogButton, StyledLogButton } from '@/components/button/component';
import { VirtualList } from '@/components/virtual-list';
import { BiebogTest } from '@/components/biebog-test';
import { RefTest } from '@/components/ref-test';
import { ContextTest } from '@/components/context-test';
import { Astro } from '@components/astro';

function App() {
    return (
        <div
            className="App"
            style={{ padding: '2rem', width: '100%', height: '100vh' }}>
            <h1>Hello CodeSandbox</h1>
            <Astro />
            {/* <FormPage /> */}
            {/* <Counter />
            <Context />
            <PrdReader /> */}
            {/* <CounterReducer /> */}
            {/* <Layout /> */}
            {/* <LogButton
                label={'Click me to log'}
                logMessage={'Button was clicked!'}
            />
            <StyledLogButton
                label={'Click me to log'}
                logMessage={'Styled button was clicked!'}
            /> */}
        </div>
    );
}

export default App;
