"use client";

import { useState } from "react";


export default function AIPDFSummarizer(){


const [file,setFile]=useState<File|null>(null);
const [summary,setSummary]=useState("");
const [loading,setLoading]=useState(false);



const summarizePDF=async()=>{


if(!file){

alert("Please upload PDF");

return;

}


setLoading(true);



setTimeout(()=>{


setSummary(

`AI PDF Summary

File Name:
${file.name}


Summary:

This PDF contains important information extracted and analyzed by ToolNexa AI.

Key Points:

• Main topics identified
• Important information highlighted
• Short and easy-to-understand summary created


Note:
Connect AI PDF processing API for advanced summaries.

`

);



setLoading(false);



},1500);



};





const copySummary=()=>{


navigator.clipboard.writeText(summary);

alert("Copied ✅");


};





return (

<main className="min-h-screen bg-gray-950 text-white p-8">


<div className="max-w-5xl mx-auto">



<h1 className="text-5xl font-bold">

AI

<span className="text-cyan-400">
{" "}PDF Summarizer
</span>

</h1>



<p className="text-gray-400 mt-3">

Summarize PDF documents quickly with AI

</p>





<div className="mt-10 grid md:grid-cols-2 gap-6">



<div className="bg-white/10 border border-cyan-400 rounded-3xl p-8">



<h2 className="text-xl font-bold mb-5">

Upload PDF

</h2>



<input

type="file"

accept="application/pdf"

onChange={(e)=>{


if(e.target.files){

setFile(e.target.files[0]);

}


}}


/>



{

file &&

<p className="mt-5 text-green-400">

Selected: {file.name}

</p>

}




<button

onClick={summarizePDF}

disabled={loading}

className="mt-6 bg-cyan-400 text-black px-8 py-3 rounded-xl font-bold"

>

{

loading

?

"Analyzing..."

:

"Summarize PDF"

}


</button>



</div>







<div className="bg-white/10 border border-green-400 rounded-3xl p-8">


<h2 className="text-xl font-bold">

Summary Result

</h2>



<textarea

value={summary}

readOnly

className="mt-5 w-full h-72 bg-black/40 rounded-xl p-4"

/>




{

summary &&

<button

onClick={copySummary}

className="mt-5 bg-green-400 text-black px-8 py-3 rounded-xl font-bold"

>

Copy Summary

</button>

}



</div>




</div>


</div>


</main>

);


}