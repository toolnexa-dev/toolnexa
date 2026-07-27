"use client";

import { useState } from "react";


export default function AIImagePrompt(){


const [subject,setSubject]=useState("");
const [style,setStyle]=useState("Realistic");
const [type,setType]=useState("Portrait");

const [prompt,setPrompt]=useState("");
const [loading,setLoading]=useState(false);



const generatePrompt=()=>{


if(!subject.trim()){

alert("Please enter subject");

return;

}


setLoading(true);



setTimeout(()=>{


const result = `

Create a high quality ${type} image of ${subject}.

Style: ${style}

Details:
- Ultra realistic details
- Professional lighting
- High resolution
- Cinematic composition
- Sharp focus
- Detailed background
- Premium quality

Camera quality and realistic textures with professional visual effects.

`;



setPrompt(result);


setLoading(false);



},1000);


};





const copyPrompt=()=>{


navigator.clipboard.writeText(prompt);

alert("Prompt copied ✅");


};





return (

<main className="min-h-screen bg-gray-950 text-white p-8">


<div className="max-w-5xl mx-auto">


<h1 className="text-5xl font-bold">

AI

<span className="text-cyan-400">
{" "}Image Prompt
</span>

</h1>


<p className="text-gray-400 mt-3">

Generate professional AI image prompts

</p>




<div className="mt-10 grid md:grid-cols-2 gap-6">



<div className="bg-white/10 border border-cyan-400 rounded-3xl p-8">



<label>Image Type</label>

<select

value={type}

onChange={(e)=>setType(e.target.value)}

className="w-full bg-black p-3 rounded-xl mt-2"

>

<option>Portrait</option>
<option>Landscape</option>
<option>Product</option>
<option>Logo</option>
<option>Fantasy</option>

</select>





<label className="block mt-5">

Style

</label>


<select

value={style}

onChange={(e)=>setStyle(e.target.value)}

className="w-full bg-black p-3 rounded-xl mt-2"

>

<option>Realistic</option>
<option>Cinematic</option>
<option>Anime</option>
<option>3D Render</option>
<option>Minimal</option>

</select>





<input

value={subject}

onChange={(e)=>setSubject(e.target.value)}

placeholder="Example: Futuristic city, luxury car..."

className="w-full bg-black p-4 rounded-xl mt-5"

/>





<button

onClick={generatePrompt}

disabled={loading}

className="mt-6 bg-cyan-400 text-black px-8 py-3 rounded-xl font-bold"

>

{

loading

?

"Generating..."

:

"Generate Prompt"

}

</button>



</div>







<div className="bg-white/10 border border-green-400 rounded-3xl p-8">


<h2 className="text-xl font-bold">

Generated Prompt

</h2>



<textarea

value={prompt}

readOnly

className="mt-5 w-full h-80 bg-black/40 rounded-xl p-4"

/>




{

prompt &&

<button

onClick={copyPrompt}

className="mt-5 bg-green-400 text-black px-8 py-3 rounded-xl font-bold"

>

Copy Prompt

</button>

}



</div>



</div>


</div>


</main>

);


}