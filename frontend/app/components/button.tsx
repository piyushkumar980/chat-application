"use client";

import { ReactNode } from "react";

interface ButtonProps {
 size:"small" | "medium" | "large",
 variance: "primary" | "secondary" ,
 onclick: any
 children:string
}

export const Button = ({ children,size, variance,onclick}: ButtonProps) => {
   const getSize = () => {
    switch (size) {
      case 'small':
        return { paddingTop: "5px" ,paddingBottom:"5px", paddingLeft:"7px" ,paddingRight:"7px"};
      case 'medium':
        return { paddingTop: "10px" ,paddingBottom:"10px", paddingLeft:"15px" ,paddingRight:"15px"};
      case 'large':
        return { paddingTop: "20px" ,paddingBottom:"20px", paddingLeft:"30px" ,paddingRight:"30px"};
    }
  };

   const background = () => {
    switch (variance) {
      case 'primary':
        return { backgroundColor: "#009c7e" ,color:"#ebfef7", fontWeight: "600"};
      case 'secondary':
        return { backgroundColor: "#cffcea" , color: "#009c7e", borderColor:"#009c7e" };
    }
  };

  return (
    <button
      onClick={onclick}
      style={{
        ...background(),
        ...getSize(),
        borderRadius: "6px",
        borderWidth:"2px",
        borderStyle:"solid",
        cursor:"pointer",
        margin: "8px"
      }}
    >
      {children}
    </button>
  );

};
