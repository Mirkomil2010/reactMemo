import React, { useState } from "react";
import Child from "./Child";

function Parent() {
    const [count, setCount] = useState(0);
    const [text, setText] = useState("hi");

    return (
        <>
            <div className="flex flex-col gap-2">
                <p>Count: {count}</p>
                <button className="bg-sky-400 rounded-xl p-1 w-[150px]" onClick={() => setCount(count + 1)}>Count oshirish</button>

                <input
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Text kriting"
                    className="bg-[#f5f5f5] p-1 w-[150px] rounded-lg"
                />

                <Child text={text} />
            </div>
        </>
    );
}

export default Parent;
