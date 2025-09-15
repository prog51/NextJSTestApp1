"use client";

import { useState } from "react";


export default function contact(){


    const [test, setTest] = useState(0);

    const number = (num:number)=>{
        
        setTest(num);
    }


    //number(2);

    return(

        <>
                <h1>Contact page</h1>   

                <button onClick = {()=>{number(1)}}>Button</button>   
                <button onClick = {()=>{number(2)}}>Button2</button> 

                <div>{test}</div>       


        </>
    );
} 