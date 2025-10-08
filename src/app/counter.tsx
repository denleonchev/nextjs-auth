"use client";

import { useAuth, useUser } from "@clerk/nextjs";
import React, { useState } from "react";

export default function Counter() {
    const [count, setCount] = useState(0);
    const authObj = useAuth();
    const userObj = useUser();
    
    console.log("authObj", authObj);
    console.log("userObj", userObj);

    if (!userObj.isSignedIn) {
        return null;
    }

    return (
        <div>
            <p>Count: {count}</p>
            <button onClick={() => setCount(count + 1)}>Increment</button>
            <button onClick={() => setCount(count - 1)}>Decrement</button>
            <button onClick={() => setCount(0)}>Reset</button>
        </div>
    );
}