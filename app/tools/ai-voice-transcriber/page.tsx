"use client";

import { useState } from "react";


export default function AIVoiceTranscriber(){


const [file,setFile]=useState<File|null>(null);
const [text,setText]=useState("");
const [loading,setLoading]=useState(false);



const transcribeAudio=()=>{


if(!file){

alert("Please upload audio file");

return;

}


setLoading(true);



setTimeout(()=>{


setText(

`Transcript Result:

Audio file: ${file.name}


Hello, this is a demo transcription from ToolNexa AI Voice Transcriber.

Connect Whisper AI API to convert real speech into accurate text.

`

);



setLoading(false);



},1500);



};





const copyText=()=>{


navigator.clipboard.writeText(text);

alert("Copied ✅");


};





return (

<main className="min-h-screen bg-gray-950 text-white p-8">


<div className="max-w-5xl mx-auto">



<h1 className="text-5xl font-bold">

AI

<span className="text-cyan-400">
{" "}Voice Transcriber
</span>

</h1>



<p className="text-gray-400 mt-3">

Convert audio into text instantly

</p>





<div className="mt-10 grid md:grid-cols-2 gap-6">



<div className="bg-white/10 border border-cyan-400 rounded-3xl p-8">



<h2 className="text-xl font-bold mb-5">

Upload Audio

</h2>



<input

type="file"

accept="audio/*"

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

onClick={transcribeAudio}

disabled={loading}

className="mt-6 bg-cyan-400 text-black px-8 py-3 rounded-xl font-bold"

>


{

loading

?

"Transcribing..."

:

"Convert To Text"

}


</button>



</div>







<div className="bg-white/10 border border-green-400 rounded-3xl p-8">


<h2 className="text-xl font-bold">

Transcript

</h2>



<textarea

value={text}

readOnly

className="mt-5 w-full h-72 bg-black/40 rounded-xl p-4"

/>



{

text &&

<button

onClick={copyText}

className="mt-5 bg-green-400 text-black px-8 py-3 rounded-xl font-bold"

>

Copy Text

</button>

}



</div>




</div>


</div>


</main>

);


}