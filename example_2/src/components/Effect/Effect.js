import { useEffect, useState } from "react";
export default function Effect() {
let [x,setX] = useState(0);
const test = () => {
    console.log(x)
    if (x < 2) {
        setX(x=> x+1)
    }else 
        setX(x);
}
useEffect(() => {
console.log('useEffect third button')
}, [x])
return (
<div>
<h2>Effect</h2>
<button onClick={test}>
test
</button>
</div>
)
}