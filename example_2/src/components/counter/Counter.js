import { useEffect, useState } from 'react';
export default function Counter(){
    
    var [counter, setCounter] = useState(0);
    var [signe, setSigne] = useState('nul');

    useEffect(() => {
        if(counter > 0){
            setSigne('positif');
        } else if(counter < 0){
            setSigne('negatif');
        }else{
            setSigne('nul');
        }
        console.log("useeffect");
    }, [])

    const decrementer= () => {
        console.log("befor dec : "+ counter);
        const tempCounter = counter -1;
        setCounter(tempCounter );
        // updateSigne(tempCounter);
                console.log("after dec : "+ counter);

    }

    const incrementer= () => {
        console.log("befor inc : "+ counter);
const tempCounter = counter +1;
        setCounter(tempCounter );
        // updateSigne(tempCounter);
        console.log("after inc : "+ counter);

    }

    const reset= () => {
        console.log("befor res : "+ counter);
        const tempCounter = 0;
        setCounter(tempCounter );
        // updateSigne(tempCounter);

        console.log("after res : "+ counter);

    }

    return (
        <>
        <h1>CNSS Counter</h1>
        <h2>{counter} ({signe})</h2>
        <button onClick={decrementer}>-</button>
        <button onClick={reset}>R</button>
        <button onClick={incrementer}>+</button>

        </>
    );

}