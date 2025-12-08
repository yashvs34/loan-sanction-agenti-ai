import { useState } from "react"
import Message from "./Message";

export default function AllMessages () {
    const [message, setMessage] = useState([{
        role : "bot",
        message : "Hello user"
    }]);

    return (
        <div>
            {message.map((item, index) => {
                return <Message className={`${item.role}`} key={index}/>
            })}
        </div>
    )
}