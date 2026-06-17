import {useState} from "react";
import { FcLike } from "react-icons/fc";
const reactionArray=[
"😁",
"😅",
"😋",
"🤓",
"🥶",
"🫠",
"😐",
"🙄",
"🫣",
"🤫",
"🤑",
"😭"
];
function Emoji(){
    const[count,setCount]=useState(0);
const handleClick=()=>{
    setCount(count+1);
};
let emoji=reactionArray[count];
if(count>=reactionArray.length){
  emoji=reactionArray[reactionArray.length-1];
}

  return (
    <div className="container">
        <h2>
            Likes: {count}
            {reactionArray[count]}
        </h2>
        <FcLike
        size={40}
        onClick={handleClick}
        style={{cursor: "pointer"}}
        />
    </div>
  );
}

export default Emoji