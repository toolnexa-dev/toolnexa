"use client";

import { useState } from "react";
import { QRCodeCanvas } from "qrcode.react";


export default function QRGenerator(){


const [text,setText]=useState("");
const [qr,setQr]=useState("");



const generateQR=()=>{


if(!text.trim()){

alert("Please enter text or URL");

return;

}


setQr(text);


};





const downloadQR=()=>{


const canvas=document.getElementById(
"qr-code"
) as HTMLCanvasElement;


const url=canvas.toDataURL(
"image/png"
);



const link=document.createElement("a");


link.href=url;


link.download="ToolNexa-QR-Code.png";


link.click();



};





return (

<main className="min-h-screen bg-gray-950 text-white p-8">


<div className="max-w-4xl mx-auto">



<h1 className="text-5xl font-bold">

QR

<span className="text-cyan-400">
{" "}Code Generator
</span>

</h1>



<p className="text-gray-400 mt-3">

Create QR codes for links, text and business

</p>





<div className="mt-10 bg-white/10 border border-cyan-400 rounded-3xl p-8">



<input

value={text}

onChange={(e)=>setText(e.target.value)}

placeholder="Enter URL or text..."

className="w-full bg-black p-4 rounded-xl"

/>





<button

onClick={generateQR}

className="mt-6 bg-cyan-400 text-black px-8 py-3 rounded-xl font-bold"

>

Generate QR

</button>






{

qr &&

<div className="mt-10 text-center">



<div className="bg-white inline-block p-5 rounded-xl">


<QRCodeCanvas

id="qr-code"

value={qr}

size={250}

/>


</div>




<br />


<button

onClick={downloadQR}

className="mt-6 bg-green-400 text-black px-8 py-3 rounded-xl font-bold"

>

Download QR

</button>



</div>


}




</div>



</div>


</main>

);


}