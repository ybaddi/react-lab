import { useState } from 'react';
export default function Switcher(){
    
    var [disabled, setDisabled] = useState(true);
    var [enabled, setEnabled] = useState(true);

    const switchState= () => {
        console.log("state disabled : "+ disabled);
        setDisabled(state => !state);
        setEnabled(state => !state);
        console.log("state disabled : "+ disabled);

    }

    return (
        <>
        <h1>CNSS Switcher</h1>
        <button disabled={disabled} onClick={switchState}>On</button>
        
        <button disabled={!disabled} onClick={switchState}>off</button>

        </>
    );

}